// Boot-/Smoke-Test: rendert die App in echtem Chrome (headless) via DevTools-Protokoll.
//   node tools/smoke.mjs          → Quelle (logbuch.js ueber harness.html)
//   node tools/smoke.mjs bundle   → ausgelieferte index.html
// Zusatz teil1 … teil5 startet nur diesen Teil. Die Teile sind unabhaengig
// (eigene Ports, eigenes Profil) und duerfen gleichzeitig laufen.
// Keine npm-Abhängigkeit — nutzt Node's native WebSocket + fetch.
import http from 'http';
import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import os from 'os';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const PAGE = process.argv.includes('bundle') ? '/index.html' : '/tools/harness.html';
const nur = process.argv.find(a => /^teil[12345]$/.test(a));
const TEIL1 = !nur || nur==='teil1', TEIL2 = !nur || nur==='teil2', TEIL3 = !nur || nur==='teil3', TEIL4 = !nur || nur==='teil4', TEIL5 = !nur || nur==='teil5';
let netz = 'ok';   // ok | 500 | haengt | weg — fuer die Offline-Tests
console.log('Seite:', PAGE);
// Windows, Linux (GitHub) und Mac; mit der Umgebungsvariable CHROME ueberschreibbar
const CHROME = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p => p && fs.existsSync(p));
if(!CHROME){ console.error('Google Chrome nicht gefunden. Pfad in der Umgebungsvariable CHROME angeben.'); process.exit(2); }
let PORT = 0, DBG = 0;   // vom System vergeben, damit mehrere Laeufe parallel gehen

const MIME = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.json':'application/json' };
const server = http.createServer((req, res) => {
  if(netz==='weg'){ req.socket.destroy(); return; }
  if(netz==='haengt') return;
  if(netz==='500'){ res.writeHead(500, {'Content-Type':'text/html'}); res.end('<h1>Serverfehler</h1>'); return; }
  let p = decodeURIComponent(req.url.split('?')[0]);
  if(p === '/') p = PAGE;
  p = p.replace(/^\/tools\/(sw\.js|vendor\/)/, '/$1');   // die Harness-Seite liegt eine Ebene tiefer
  const file = path.join(ROOT, p);
  fs.readFile(file, (err, data) => {
    if(err){ res.writeHead(404); res.end('404'); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
});

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function cdp(ws, method, params={}){
  const id = cdp._id = (cdp._id||0) + 1;
  return new Promise((res) => {
    cdp._pending = cdp._pending || new Map();
    cdp._pending.set(id, res);
    setTimeout(()=>{ if(cdp._pending.delete(id)) res({}); }, 12000).unref();   // nie endlos warten
    ws.send(JSON.stringify({ id, method, params }));
  });
}

async function run(){
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  PORT = server.address().port;
  const userDir = fs.mkdtempSync(path.join(os.tmpdir(), 'logbuch-chrome-'));
  const chrome = spawn(CHROME, [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
    `--remote-debugging-port=0`, `--user-data-dir=${userDir}`, 'about:blank'
  ], { stdio:'ignore' });

  setTimeout(()=>{ console.error('Testfehler: Gesamtzeit ueberschritten'); chrome.kill(); process.exit(2); }, 120000).unref();

  // Auf DevTools-Endpoint warten. Der erste Start auf einem frischen GitHub-Rechner dauert lange.
  let wsUrl = null;
  for(let i=0;i<225 && !wsUrl;i++){
    if(chrome.exitCode!=null) throw new Error('Chrome hat sich beendet, Code '+chrome.exitCode);
    try{
      DBG = fs.readFileSync(path.join(userDir, 'DevToolsActivePort'), 'utf8').split('\n')[0];
      const r = await fetch(`http://127.0.0.1:${DBG}/json/list`);
      const targets = await r.json();
      const page = targets.find(t => t.type === 'page');
      if(page) wsUrl = page.webSocketDebuggerUrl;
    }catch(e){}
    if(!wsUrl) await sleep(200);
  }
  if(!wsUrl) throw new Error('Chrome DevTools nicht erreichbar');

  const ws = new WebSocket(wsUrl);
  const errors = [];
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  ws.onmessage = ev => {
    const m = JSON.parse(ev.data);
    if(m.id && cdp._pending?.has(m.id)){ cdp._pending.get(m.id)(m.result || { cdpFehler: m.error?.message }); cdp._pending.delete(m.id); }   // waehrend eines Neuladens meldet Chrome einen Fehler statt eines Ergebnisses
    else if(m.method === 'Runtime.exceptionThrown'){
      errors.push('EXCEPTION: ' + (m.params.exceptionDetails?.exception?.description || m.params.exceptionDetails?.text));
    }
    else if(m.method === 'Log.entryAdded' && m.params.entry.level === 'error'){
      const txt = m.params.entry.text || '';
      // Netzwerk-404s auf fehlende Assets (Fonts/Icons im minimalen Harness) sind kein App-Fehler
      if(/Failed to load resource/i.test(txt)) return;
      errors.push('LOG-ERROR: ' + txt);
    }
  };
  await cdp(ws, 'Runtime.enable');
  await cdp(ws, 'Log.enable');
  await cdp(ws, 'Page.enable');

  let pass=0, fail=0;
  const check = (name, cond, got) => { if(cond){pass++;console.log('  ok  ',name);} else {fail++;console.log('  FAIL',name,'→',JSON.stringify(got));} };
  const evalJs = async expr => (await cdp(ws, 'Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result?.value;

  // Wartet, bis die neu geladene App fertig gestartet ist, statt fest zu schlafen (bis 30 s, GitHubs Rechner ist langsam).
  const ready = async () => {
    for(let i=0;i<600;i++){
      if(await evalJs(`!window.__alt && !!document.querySelector('logbuch-app')?.shadowRoot?.querySelector('#today')?.textContent && !!document.querySelector('logbuch-app').shadowRoot.querySelector('.view.on')`)) break;
      await sleep(50);
    }
    await sleep(150);
  };
  const reload = async () => { await evalJs('window.__alt=1'); await cdp(ws, 'Page.reload'); await ready(); };

  // --- Test A: Frischer Start ---
  await cdp(ws, 'Page.navigate', { url: `http://127.0.0.1:${PORT}${PAGE}` });
  await ready();
  const navCount = await evalJs(`document.querySelector('logbuch-app')?.shadowRoot?.querySelectorAll('nav button').length || 0`);
  check('Custom Element + Nav gerendert (4 Tabs)', navCount === 4, navCount);
  const hasHeader = await evalJs(`!!document.querySelector('logbuch-app')?.shadowRoot?.querySelector('header h1')`);
  check('Header vorhanden', hasHeader === true, hasHeader);
  check('Keine JS-Fehler beim Frischstart', errors.length === 0, errors);

  // --- Test B: Migration — altes Backup OHNE nutrition-Feld ---
  const oldBackup = JSON.stringify({
    exercises:['Bankdrücken'], workouts:[], splits:[], exGroups:{}, n8nUrl:'', mealTypes:['Frühstück'],
    body:[{date:'2026-06-01', weight:80, kcal:2400, protein:160, meals:[{id:'x',name:'Frühstück',kcal:500,protein:30}]}],
    goals:{sessions:3, setsPerMuscle:10}
    // absichtlich KEIN nutrition-Feld (wie ein Backup von vor dem Redesign)
  });
  errors.length = 0;
  await evalJs(`localStorage.setItem('logbuch.v1', ${JSON.stringify(oldBackup)})`);
  await reload();
  const navCount2 = await evalJs(`document.querySelector('logbuch-app')?.shadowRoot?.querySelectorAll('nav button').length || 0`);
  check('App startet mit altem Backup (Migration)', navCount2 === 4, navCount2);
  check('Keine JS-Fehler nach Migration', errors.length === 0, errors);

  // --- Test C: Regressionen Phase 1 ---
  const PRE = `
    const R=document.querySelector('logbuch-app').shadowRoot, q=s=>R.querySelector(s), qa=s=>[...R.querySelectorAll(s)];
    const sl=ms=>new Promise(r=>setTimeout(r,ms)); const dbNow=()=>JSON.parse(localStorage.getItem('logbuch.v1'));
    const menue=async(wo,i)=>{ q(wo+' [data-smenu]').click(); await sl(20); q('[data-choice="'+i+'"]').click(); await sl(20); };
    const tag=n=>{const d=new Date();d.setDate(d.getDate()+n);return new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);};
    window.confirm=()=>{throw new Error('Systemfenster');}; window.prompt=()=>null;
    if(!window.__ja){ window.__ja=new MutationObserver(()=>{ const b=q('.jaok'); if(b.closest('.pickov').style.display==='flex') b.click(); }); __ja.observe(q('.jaok').closest('.pickov'),{attributes:true}); }   // Rueckfragen bestaetigen
    HTMLAnchorElement.prototype.click=function(){};
    const imp=o=>q('#impJson').onchange({target:{files:[new File([typeof o==='string'?o:JSON.stringify(o)],'b.json')],value:''}});`;
  const step = async body => {
    const r = await cdp(ws, 'Runtime.evaluate', { expression: `(async()=>{${PRE}\n${body}})()`, returnByValue:true, awaitPromise:true });
    return r.exceptionDetails ? { fehler: r.exceptionDetails.exception?.description } : r.result ? r.result.value : { fehler: r.cdpFehler || 'Zeitlimit' };
  };
  const load = async state => {
    await evalJs(`localStorage.clear();${state===undefined?'':`localStorage.setItem('logbuch.v1', ${JSON.stringify(typeof state==='string'?state:JSON.stringify(state))})`}`);
    errors.length = 0; await reload();
  };
  const PLAN = { workouts:[], body:[], splits:[{id:'s',name:'PPL',days:[{id:'d',name:'Push',ex:['Bankdrücken','Latzug']}]}] };
  let r;

  if(TEIL1){
  // 1) Entwurf des laufenden Trainings
  await load(PLAN);
  await step(`q('.js-start').click(); await sl(50); q('[data-day=d]').click(); await sl(100);
    q('.at-w').value='80'; q('.at-r').value='8'; q('.at-rir').value='2'; q('.at-ok').click(); await sl(50);
    const n=q('#blocks .note'); n.value='Notiz "A"'; n.dispatchEvent(new Event('input',{bubbles:true}));`);
  await reload();
  r = await step(`return {rows:qa('#blocks .setrow').length, done:qa('#blocks .setrow[data-done="1"]').length,
    vals:qa('#blocks .setrow')[0]&&[...qa('#blocks .setrow')[0].querySelectorAll('input')].map(i=>i.value).join('/'),
    note:q('#blocks .note')?.value, day:q('#daySel').value, btn:q('.js-start').textContent};`);
  check('1 Entwurf überlebt Neustart', r?.rows===4 && r.done===1 && r.vals==='80/8/2' && r.note==='Notiz "A"' && r.day==='d' && /fortsetzen/.test(r.btn), r);
  r = await step(`await sl(800); await q('#saveW').onclick(); return {w:dbNow().workouts, draft:localStorage.getItem('logbuch.draft')};`);
  check('1 Speichern übernimmt Satz und löscht Entwurf', r?.w?.length===1 && r.w[0].sets.length===1 && r.w[0].day==='Push' && r.draft===null, r);
  await reload();
  r = await step(`return qa('#blocks .setrow').length;`);
  check('1 Nach dem Speichern kommt nichts zurück', r===0, r);
  await step(`q('.js-start').click(); await sl(50); q('[data-day=d]').click(); await sl(100); q('.at-w').value='80'; q('.at-r').value='8'; q('.at-ok').click(); q('.atcancel').click();`);
  await reload();
  r = await step(`return qa('#blocks .setrow').length;`);
  check('1 Abbrechen verwirft den Entwurf', r===0, r);
  // Bearbeitung einer alten Einheit: Neustart darf daraus keine zweite Einheit machen
  await load({ workouts:[{id:'w1',sessionId:'s1',date:'2026-01-05',exercise:'Latzug',sets:[{w:50,r:10}],note:null,day:'Pull'}], body:[] });
  await step(`await menue('#wlist',0); await sl(100);`);
  await reload();
  r = await step(`await sl(800); await q('#saveW').onclick(); return dbNow().workouts;`);
  check('1 Bearbeitung überlebt Neustart ohne Dublette', r?.length===1 && r[0].date==='2026-01-05' && r[0].day==='Pull', r);
  const heute1 = (n=0) => new Date(Date.now()+n*864e5-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
  // Speicherfehler: Saetze bleiben da, kein Abschluss, auch nach einem Neustart
  const VOLL = `window.__ja.disconnect(); if(!window.__set) window.__set=Storage.prototype.setItem;
    const voll=keys=>{ Storage.prototype.setItem=function(k,v){ if(keys.includes(k)) throw new DOMException('voll','QuotaExceededError'); return window.__set.call(this,k,v); }; };
    const ja=()=>q('.jaok').closest('.pickov').style.display==='flex', erg=()=>q('.ab-t').closest('.pickov').style.display!=='none';
    const stand=()=>({frage:ja(), abschluss:erg(), offen:q('#trainOv').style.display, saetze:qa('#blocks .setrow[data-done="1"]').length, w:dbNow().workouts, draft:!!localStorage.getItem('logbuch.draft')});`;
  await load(PLAN);
  r = await step(`${VOLL} q('.js-start').click(); await sl(50); q('[data-day=d]').click(); await sl(100);
    q('.at-w').value='80'; q('.at-r').value='8'; q('.at-ok').click(); await sl(800); voll(['logbuch.v1']); q('#saveW').click(); await sl(80); return stand();`);
  check('1 Speicherfehler: Sätze und Entwurf bleiben, kein Abschluss', r?.frage && !r.abschluss && r.offen==='flex' && r.saetze===1 && r.w.length===0 && r.draft, r);
  await reload();
  r = await step(`return {n:qa('#blocks .setrow[data-done="1"]').length, w:qa('#blocks .setrow input')[0]?.value};`);
  check('1 Speicherfehler: Sätze sind nach dem Neustart noch da', r?.n===1 && r.w==='80', r);
  r = await step(`${VOLL} await sl(800); voll(['logbuch.v1']); q('#saveW').click(); await sl(80); const vorher=ja(); voll([]); q('.jaok').click(); await sl(80); return {vorher, ...stand()};`);
  check('1 Nochmal versuchen speichert genau einmal', r?.vorher && !r.frage && r.abschluss && r.w.length===1 && r.w[0].sets.length===1 && !r.draft, r);
  // Beim Bearbeiten darf die alte Fassung nicht verschwinden
  await load({ workouts:[{id:'w1',sessionId:'s1',date:'2026-01-05',exercise:'Latzug',sets:[{w:50,r:10}],note:null,day:'Pull'}], body:[] });
  r = await step(`${VOLL} await menue('#wlist',0); await sl(100); qa('#blocks .setrow input')[0].value='55'; await sl(800); voll(['logbuch.v1']); q('#saveW').click(); await sl(80); const s=stand();
    voll([]); q('[data-w="250"]').click(); await sl(80); return {...s, danach:dbNow().workouts};`);
  check('1 Speicherfehler beim Bearbeiten: alte Einheit bleibt, Eingabe auch', r?.frage && r.saetze===1 && r.draft && r.danach.length===1 && r.danach[0].id==='w1' && r.danach[0].sets[0].w===50, r);
  // Laesst sich nicht einmal der Entwurf sichern, sagt die App das
  await load(PLAN);
  r = await step(`${VOLL} q('.js-start').click(); await sl(50); q('[data-day=d]').click(); await sl(100); voll(['logbuch.draft']);
    q('.at-w').value='80'; q('.at-r').value='8'; q('.at-ok').click(); await sl(30); return q('#toast').textContent;`);
  check('1 Warnung, wenn der Entwurf nicht gesichert werden kann', /nicht gesichert/.test(r), r);

  // 22) Essen bei vollem Speicher: keine Erfolgsmeldung, nichts geht verloren, Nochmal klappt
  const ESSEN = `${VOLL} const alles=['logbuch.v1','logbuch.auswahl'], meld=()=>q('#toast').textContent, heute=()=>dbNow().body.find(b=>b.date===tag(0)), zeile=()=>q('#mealList').textContent;
    const auf=()=>{ if(!q('[data-mdel]')) qa('#mealList [data-collapse]').find(b=>b.dataset.collapse==='Snack').click(); };`;
  const TELLER = { workouts:[], body:[{date:heute1(),kcal:100,protein:1,meals:[{id:'m1',name:'Snack',pname:'Keks',text:'Keks — 100 g',kcal:100,protein:1,k100:100,p100:1,g:100}]},{date:heute1(-1),kcal:300,meals:[{id:'m2',name:'Snack',pname:'Brot',text:'Brot',kcal:300}]}] };
  await load(TELLER);
  r = await step(`${ESSEN} q('#mealList [data-add]').click(); await sl(80); q('.freebtn').click(); q('.ff-name').value='Pizza'; q('.ff-kg').value='900'; voll(alles); q('.freeform .direkt').click(); await sl(80);
    const o={meld:meld(), n:heute().meals.length, offen:q('#foodOv').style.display, auswahl:q('.foodcart').offsetParent ? q('.foodcart').textContent : ''}; voll([]); q('.cartgo').click(); await sl(80); return {...o, meld2:meld(), kcal:heute().kcal, n2:heute().meals.length, zu:q('#foodOv').style.display};`);
  check('22 Voller Speicher: Essen wird nicht als eingetragen gemeldet, Auswahl bleibt', /nicht gespeichert/i.test(r?.meld) && r.n===1 && r.offen==='flex' && /Pizza/.test(r.auswahl), r);
  check('22 Danach trägt es genau einmal ein', r?.meld2==='Eingetragen' && r.kcal===1000 && r.n2===2 && r.zu==='none', r);
  await load(TELLER);
  r = await step(`${ESSEN} const o={}; auf(); voll(alles); q('[data-medit]').click(); await sl(30); q('.askinput').value='50'; q('.askok').click(); await sl(80); o.menge=[meld(), /100 g/.test(zeile())];
    auf(); q('[data-mdel]').click(); await sl(80); o.weg=[meld(), /Keks/.test(zeile())];
    q('#copyDayBtn').click(); await sl(30); q('#copyList [data-d]').click(); await sl(80); auf(); o.kopie=[meld(), !/Brot/.test(zeile())];
    voll([]); q('.dchip[data-w="250"]').click(); await sl(80); o.danach=heute(); return o;`);
  check('22 Menge, Löschen und Tag kopieren: Meldung ehrlich, Anzeige wie gespeichert', ['menge','weg','kopie'].every(k=>/fehlgeschlagen/.test(r?.[k]?.[0]) && r[k][1]) && r.danach.kcal===100 && r.danach.meals.length===1 && r.danach.meals[0].g===100, r);
  await load(TELLER);
  r = await step(`${ESSEN} const o={}; q('#mealList [data-add]').click(); await sl(80); q('.freebtn').click(); q('.ff-name').value='Pizza'; q('.ff-kg').value='900'; q('.ff-add').click(); await sl(30); voll(alles);
    q('.cart-save').click(); await sl(30); q('.askinput').value='Abend'; q('.askok').click(); await sl(80); o.mahl=meld(); o.liste=qa('.mealset').length;
    window.fetch=async()=>new Response('{"status":0}'); q('.scancode').value='4006381333931'; q('.scancode').dispatchEvent(new Event('input')); q('.scango').click(); await sl(150); q('.missnew').click(); q('.ff-name').value='Quark'; q('.ff-kc').value='67'; q('.ff-g').value='100'; q('.ff-add').click(); await sl(80); o.code=meld(); return o;`);
  check('22 Mahlzeit und Barcode gelten nur als gemerkt, wenn sie gespeichert sind', /fehlgeschlagen/.test(r?.mahl) && r.liste===0 && /fehlgeschlagen/.test(r.code), r);
  await load(TELLER);
  r = await step(`${ESSEN} voll(alles); const o={}; q('#kreatin').click(); await sl(80); o.voll=meld(); voll([]); q('[data-w="250"]').click(); await sl(80); o.dn=dbNow(); return o;`);
  check('22 Voller Speicher beim Abhaken wird gemeldet', /fehlgeschlagen/.test(r?.voll) && !!r.dn, r);
  await load(TELLER);
  r = await step(`${ESSEN} auf(); q('[data-mdel]').click(); await sl(80); return heute();`);
  check('22 Letzte Mahlzeit gelöscht: Tag hat keine 0 kcal', !!r && r.meals.length===0 && !('kcal' in r) && !('protein' in r), r);

  }
  if(TEIL2){
  // 24) Design: Auswahl beim ersten Start und in den Einstellungen, dunkel als Vorgabe
  const AUSSEHEN = `const host=document.querySelector('logbuch-app'), auf=()=>q('#designOv').style.display!=='none', stand=()=>({auf:auf(), theme:host.getAttribute('theme'), k:q('#designCss').dataset.k, bg:getComputedStyle(host).backgroundColor, seite:document.documentElement.style.background});`;
  await load();
  r = await step(AUSSEHEN+`const o={start:stand()}; o.anzahl=qa('#designOv [data-design]').length; q('#designOv [data-design=klar]').click(); await sl(30); o.klar=stand(); q('#designOv .ds-ok').click(); await sl(30); o.zu=!auf(); o.ui=dbNow().ui; return o;`);
  check('24 Erster Start: Auswahl aus vier, Eisen und dunkel voreingestellt', r?.start?.auf && r.anzahl===4 && r.start.theme==='dark' && r.start.k==='eisen' && r.start.bg==='rgb(18, 20, 23)' && r.start.seite===r.start.bg, r);
  check('24 Tippen zeigt das Design sofort und merkt es sich', r?.klar?.bg==='rgb(0, 0, 0)' && r.zu && r.ui.design==='klar' && r.ui.theme==='dark', r);
  await reload();
  r = await step(AUSSEHEN+`const o={neu:stand()}; q('#openData').click(); q('#v-data [data-design=markt]').click(); await sl(30); o.markt=stand(); o.css=q('#designCss').textContent; q('#v-data [data-t=auto]').click(); await sl(30); o.ui=dbNow().ui; return o;`);
  check('24 Neustart fragt nicht noch einmal, Einstellungen wechseln', r?.neu && !r.neu.auf && r.neu.k==='klar' && r.markt.bg==='rgb(28, 13, 37)' && r.css==='' && r.ui.design==='markt' && r.ui.theme==='auto', r);
  await reload();
  r = await step(AUSSEHEN+`return stand();`);
  check('24 Selbst gewähltes Auto bleibt', r?.theme==='auto' && !r.auf, r);
  await load({ workouts:[], body:[], ui:{theme:'auto'} });
  r = await step(AUSSEHEN+`const o={alt:stand()}; q('#designOv [data-design=garten]').click(); await sl(30); await imp({workouts:[], body:[{date:'2026-01-01',weight:80}], ui:{theme:'auto'}}); await sl(50); o.imp=stand(); await q('#wipe').onclick(); await sl(50); o.weg=stand(); return o;`);
  check('24 Alter Stand ohne Design startet dunkel, altes Backup lässt das Aussehen stehen', r?.alt?.theme==='dark' && r.alt.auf && r.imp.k==='garten' && r.imp.theme==='dark' && r.weg.k==='garten', r);
  await load({ workouts:[], body:[], ui:{theme:'light'} });
  r = await step(AUSSEHEN+`return stand();`);
  check('24 Bewusst gewähltes Hell bleibt hell', r?.theme==='light' && r.bg==='rgb(207, 211, 215)', r);

  // 2) Tageswechsel bei offener App
  const NEXT = `const D=Date; window.Date=class extends D{constructor(...a){ if(a.length) super(...a); else super(D.now()+864e5); } static now(){return D.now()+864e5;}};
    document.dispatchEvent(new Event('visibilitychange')); await sl(100);`;
  await load({ workouts:[], body:[] });
  r = await step(`const h0=q('#today').textContent; ${NEXT} return {b:q('#bdate').value, w:q('#wdate').value, soll:tag(0), kopf:q('#today').textContent!==h0};`);
  check('2 Datum springt auf den neuen Tag', r?.b===r?.soll && r.w===r.soll && r.kopf, r);
  await load(PLAN);
  r = await step(`const heute=tag(0); q('#bdate').value='2026-01-01'; q('.js-start').click(); await sl(50); q('[data-day=d]').click(); await sl(100);
    q('.at-w').value='80'; q('.at-r').value='8'; q('.at-ok').click(); ${NEXT} return {b:q('#bdate').value, w:q('#wdate').value, heute};`);
  check('2 Gewählter Tag und laufendes Training behalten ihr Datum', r?.b==='2026-01-01' && r.w===r.heute, r);

  // 3) Defektes Backup
  const GUT = { workouts:[{id:'a',date:'2026-01-05',exercise:'Latzug',sets:[{w:50,r:10}]}], body:[{date:'2026-01-05',weight:80}] };
  await load(GUT);
  r = await step(`const vor=localStorage.getItem('logbuch.v1'); const out=[];
    for(const x of ['kein json','null','{}',{workouts:[{id:'x'}],body:[]}]){ await imp(x); out.push(localStorage.getItem('logbuch.v1')===vor); } return out;`);
  check('3 Unbrauchbares Backup ändert nichts', Array.isArray(r) && r.every(Boolean), r);
  r = await step(`await imp({workouts:[{id:'ok',date:'2026-02-01',exercise:'Rudern',sets:[{w:1,r:1}]},{id:'x',date:'2026-02-01',exercise:'A'},null],body:[{date:'2026-02-01',weight:79},{date:'quatsch'}],splits:[{id:'s'}]});
    return {w:dbNow().workouts.length, b:dbNow().body.length, ring:q('#ringCard').textContent.length>0};`);
  check('3 Teilweise defektes Backup: gute Einträge kommen an', r?.w===1 && r.b===1 && r.ring, r);
  await load({ workouts:[{id:'x',date:'2026-02-01',exercise:'A'}], body:[{date:'2026-02-01',weight:79}] });
  r = await step(`return {ring:q('#ringCard').textContent.length>0, raw:!!localStorage.getItem('logbuch.v1.defekt')};`);
  check('3 Bereits beschädigter Speicher startet wieder, Original bleibt liegen', r?.ring && r.raw, r);
  await load('{kaputt');
  r = await step(`return localStorage.getItem('logbuch.v1.defekt');`);
  check('3 Unlesbarer Speicher wird aufgehoben', r==='{kaputt', r);

  // 5) Untergrenze
  await load({ workouts:[], body:[{date:'2026-01-05',weight:50}], sex:'w', age:60, height:155, nutrition:{phase:'cut',cutLevel:'aggressiv',mode:'auto'} });
  r = await step(`return {ring:q('#ringCard').textContent, meta:q('#targetMeta').textContent};`);
  check('5 Untergrenze 1.200 kcal mit Hinweis', /1\.200/.test(r?.ring) && /Untergrenze/.test(r.meta), r);
  await load({ workouts:[], body:[], sex:'m', nutrition:{mode:'manual',manualKcal:900} });
  r = await step(`return {ring:q('#ringCard').textContent, meta:q('#targetMeta').textContent};`);
  check('5 Manuelles Ziel bleibt, aber mit Warnung', /900/.test(r?.ring) && /1\.500/.test(r.meta), r);

  // 6) Frei eintragen
  await load({ workouts:[], body:[], customBarcodes:{'[object PointerEvent]':{name:'x',kc100:1},'4000000000001':{name:'Echt',kc100:100}} });
  r = await step(`q('#foodOv .freebtn').click(); await sl(80); const banner=!!q('.missbanner'); q('.ff-name').value='Brot'; q('[data-m=genau]').click(); q('.ff-kc').value='400'; q('.ff-g').value='100'; q('.ff-add').click(); await q('#foodOv .cartgo').onclick();
    return {banner, codes:Object.keys(dbNow().customBarcodes)};`);
  check('6 Kein falscher Barcode, Altlast entfernt', r?.banner===false && r.codes.join()==='4000000000001', r);

  // 27) Uebungen ohne Gewicht, nach Zeit und Ausdauer
  await load({ workouts:[], body:[], splits:[{id:'s',name:'P',days:[{id:'d',name:'Tag',ex:['Klimmzüge','Plank','Laufen']}]}], ui:{theme:'dark', design:'eisen'} });
  r = await step(`q('.js-start').click(); await sl(50); q('[data-day=d]').click(); await sl(100); const o={}, l=()=>qa('#trainOv .atnow-in span').map(x=>x.textContent).join('|');
    const satz=async(w,r,z)=>{ q('.at-w').value=w; q('.at-r').value=r; if(z) q('.at-rir').value=z; q('.at-ok').click(); await sl(50); };
    o.kl=l(); await satz('','8'); await satz('','9'); o.pl=l(); await satz('','60'); await satz('','45'); o.la=l(); await satz('5,0'.replace(',','.'),'30','140');
    q('.atsave').click(); await sl(150); o.ab=q('#abschlussOv .stats').textContent; q('.ab-ok').click(); o.w=dbNow().workouts.map(w=>[w.exercise,w.sets]);
    q('[data-einheit]').click(); await sl(50); o.liste=q('#wlist').textContent; return o;`);
  check('27 Eingabefelder passen zur Übung', r?.kl==='Zusatz kg|Wdh.|RIR' && r.pl==='Zusatz kg|Sek.' && r.la==='km|Min.|Puls', r);
  check('27 Ohne Gewicht, Sekunden und Strecke werden gespeichert', JSON.stringify(r?.w)==='[["Klimmzüge",[{"w":0,"r":8},{"w":0,"r":9}]],["Plank",[{"w":0,"r":60},{"w":0,"r":45}]],["Laufen",[{"w":5,"r":30,"p":140}]]]', r?.w);
  check('27 Verlauf schreibt Wdh., Sek. und km', /8 Wdh\./.test(r?.liste) && /60 Sek\./.test(r.liste) && /5 km · 30 Min\. · Puls 140/.test(r.liste) && !/Volumen/.test(r.ab), r);

  // 28) Kreatin, Schlaf und Tagesform, halber Tag, Backup erst nach Bestaetigung
  const heute28 = new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
  const vor28 = n => new Date(Date.parse(heute28)-n*864e5).toISOString().slice(0,10);
  await load({ workouts:[], body:[1,2,3,4,5,6].map(n=>({date:vor28(n), weight:80, kcal:n===1?400:2500, steps:5000, meas:{waist:80}})), ui:{theme:'dark', design:'eisen'} });
  r = await step(`const o={}, t=()=>dbNow().body.find(b=>b.date===q('#bdate').value)||{};
    q('#kreatin').click(); await sl(60); o.an=t().kreatin; q('#kreatin').click(); await sl(60); o.aus=!t().kreatin;
    q('#formHost [data-k=schlaf][data-v="4"]').click(); await sl(60); q('#formHost [data-k=form][data-v="2"]').click(); await sl(60); o.form=[t().schlaf,t().form];
    q('#bdate').value=tag(-1); q('#bdate').dispatchEvent(new Event('change')); await sl(60); o.halb=/zählt nicht/.test(q('#targetMeta').textContent); q('#tagVoll').click(); await sl(80); o.voll=t().voll;
    const b=q('.jaok').closest('.pickov'); window.__ja.disconnect(); q('#openData').click(); q('#expJson').click(); await sl(80); o.frage=q('.jaok').textContent; b.click(); await sl(80); o.nein=dbNow().lastExport;
    q('#expJson').click(); await sl(80); q('.jaok').click(); await sl(80); o.ja=dbNow().lastExport===tag(0); o.alt=dbNow().body.filter(x=>x.steps===5000 && x.meas.waist===80).length; o.weg=!q('#steps') && !q('#measCard') && !q('#csvFile'); return o;`);
  check('28 Kreatin und Tagesform werden gemerkt', r?.an===true && r.aus && JSON.stringify(r.form)==='[4,2]', r);
  check('28 Halber Tag lässt sich als vollständig markieren', r?.halb && r.voll===true, r);
  check('28 Backup zählt erst nach Bestätigung', r?.frage==='Ja, gespeichert' && !r.nein && r.ja, r);
  check('28 Import, Umfänge und Schritte sind weg, alte Werte bleiben', r?.weg && r.alt===6, r);
  await load({ body:[1,2,3,4,5,6].map(n=>({date:vor28(n), schlaf:n<4?5:1})), ui:{theme:'dark', design:'eisen'},
    workouts:[1,2,3,4,5,6].map(n=>({id:'w'+n, date:vor28(n), exercise:'Bankdrücken', sets:[{w:n<4?110:100,r:5}]})) });
  r = await step(`q('nav [data-v=an]').click(); q('#anSub [data-s=kraft]').click(); await sl(80); return q('#i-form').textContent;`);
  check('28 Kraft an guten und schlechten Schlaftagen wird verglichen', /Nach gutem Schlaf warst du 10 % stärker/.test(r), r);

  // 29) Messart selbst waehlen: im Katalog, im Training, beim Anlegen
  await load({ exercises:['Schlitten'], exGroups:{Schlitten:'Beine'}, body:[], splits:[{id:'s',name:'P',days:[{id:'d',name:'Tag',ex:['Schlitten','Laufen']}]}],
    workouts:[{id:'a',date:'2026-01-05',exercise:'Schlitten',sets:[{w:40,r:30}]}], ui:{theme:'dark', design:'eisen'} });
  r = await step(`const o={}, l=()=>qa('#trainOv .atnow-in span').map(x=>x.textContent).join('|');
    q('.js-start').click(); await sl(50); q('[data-day=d]').click(); await sl(100); o.vor=l();
    q('.atmehr').click(); q('[data-at=art]').click(); await sl(50); q('[data-choice="3"]').click(); await sl(120); o.nach=l(); o.art=dbNow().exArt.Schlitten; o.menue=q('[data-at=art]').textContent;
    q('.atnext').click(); await sl(400); q('.at-w').value='3'; q('.at-r').value=''; q('.at-ok').click(); await sl(80); q('.atsave').click(); await sl(150);
    q('.ab-ok')?.click(); o.lauf=dbNow().workouts.filter(w=>w.exercise==='Laufen').map(w=>w.sets);
    return o;`);
  check('29 Im Training umstellen ändert die Felder', /^kg/.test(r?.vor) && r.nach==='Zusatz kg|Min.' && r.art==='min' && /Min/.test(r.menue), r);
  check('29 Bei Strecke reichen Kilometer', JSON.stringify(r?.lauf)==='[[{"w":3,"r":0}]]', r);
  r = await step(`const o={}; window.__ja.disconnect(); q('nav [data-v=log]').click(); q('#logSub [data-s=plaene]').click(); await sl(50);
    q('#exSearch').value='Schlitten'; q('#exSearch').dispatchEvent(new Event('input')); q('[data-exmenu=Schlitten]').click(); await sl(80);
    o.stand=qa('.exed-arten .on, .exed-zeit .on').map(x=>x.textContent).join();
    q('[data-art=wdh]').click(); q('.exed-save').click(); await sl(100);
    const b=q('.jaok').getBoundingClientRect(); o.oben=R.elementFromPoint(b.x+b.width/2, b.y+b.height/2)===q('.jaok'); o.vorJa=dbNow().exArt.Schlitten;
    q('.jaok').click(); await sl(120); o.art=dbNow().exArt.Schlitten;
    q('#addExCat').click(); await sl(80); q('.exed-name').value='Wandsitz tief'; q('.exed-name').dispatchEvent(new Event('input')); o.neu=q('.exed-arten .on').textContent;
    q('.exed-name').value='Ziehen'; q('.exed-name').dispatchEvent(new Event('input')); q('[data-art=lauf]').click(); q('.exed-save').click(); await sl(100); o.eigen=dbNow().exArt.Ziehen;
    return o;`);
  check('29 Bearbeiten zeigt die Messart und fragt vor dem Umstellen', r?.stand==='Zeit,Minuten' && r.oben && r.vorJa==='min' && r.art==='wdh', r);
  check('29 Neue Übung: Name schlägt vor, Wahl wird gemerkt', r?.neu==='Zeit' && r.eigen==='lauf', r);

  // 30) Drei Einheitsarten im Wochenziel, Lauf ohne Plan, Hyrox mit Uhr
  const HEUTE = new Date().toLocaleDateString('sv');
  await load({ exercises:['Latzug','Laufen'], body:[], goals:{sessions:2, ausdauer:1}, splits:[{id:'s',name:'P',days:[{id:'h',name:'Halle',art:'hyrox',ex:[],stationen:[{n:'Laufen',z:'1 km'},{n:'Rudern',z:'1000 m',kg:20}]}]}],
    workouts:[{id:'a',date:HEUTE,exercise:'Latzug',sets:[{w:50,r:10}]}], ui:{theme:'dark', design:'eisen'} });
  r = await step(`const o={}, ziel=()=>q('#goals').textContent.replace(/\\s+/g,' ');
    q('nav [data-v=log]').click(); await sl(50); o.vor=ziel();
    q('.js-start').click(); await sl(50); q('[data-kachel=ausdauer]').click(); q('[data-day=__lauf__]').click(); await sl(150); q('[data-lauf=hand]').click(); await sl(150); o.ex=q('#trainOv .atex').textContent.trim();
    q('.at-w').value='5'; q('.at-r').value='30'; q('.at-ok').click(); await sl(80); q('.atsave').click(); await sl(150); q('.ab-ok')?.click(); await sl(50); o.nach=ziel();
    q('.js-start').click(); await sl(50); q('[data-day=h]') || q('[data-kachel=hyrox]').click(); q('[data-day=h]').click(); await sl(80); const h=()=>q('#hxOv');
    o.wartet=!!h().querySelector('[data-hx=los]'); h().querySelector('[data-hx=los]').click(); await sl(900);
    o.erste=h().querySelector('.hx-was').textContent; h().querySelector('[data-hx=ok]').click(); await sl(100);
    h().querySelector('[data-hx=ok]').click(); o.doppelt=h().querySelector('.hx-was')?.textContent; o.gemerkt=!!localStorage.getItem('logbuch.hyrox');
    h().querySelector('[data-hx=zurueck]').click(); o.zurueck=h().querySelector('.hx-was').textContent;
    h().querySelector('[data-hx=ok]').click(); await sl(900); h().querySelector('[data-hx=ok]').click(); await sl(80);
    h().querySelector('[data-hx=speichern]').click(); await sl(200); o.zu=h().style.display; o.leer=localStorage.getItem('logbuch.hyrox');
    o.w=dbNow().workouts.find(w=>w.exercise==='Hyrox'); o.ende=ziel(); return o;`);
  check('30 Wochenziel zählt jede Art für sich', /1 \/ 3/.test(r?.vor) && /Kraft 1\/2/.test(r.vor) && /Ausdauer 0\/1/.test(r.vor) && /2 \/ 3/.test(r.nach) && /Ausdauer 1\/1/.test(r.nach), r);
  check('30 Lauf starten geht ohne Plan', r?.ex.startsWith('Laufen'), r);
  check('30 Hyrox: Stationen, Zurück, Doppeltipp, Speichern', r?.wartet && r.erste==='Laufen' && r.doppelt==='Rudern' && r.gemerkt && r.zurueck==='Laufen' && r.zu==='none' && r.leer===null
    && r.w?.typ==='hyrox' && r.w.dayId==='h' && r.w.stationen.length===2 && r.w.stationen.every(s=>s.ms>0) && r.w.stationen[1].kg===20 && /Hyrox 1/.test(r.ende), r);
  r = await step(`const o={}; q('nav [data-v=log]').click(); q('#logSub [data-s=plaene]').click(); await sl(50);
    q('[data-tag=h]').click(); await sl(50); o.stationen=qa('#splits [data-stz]').map(x=>x.textContent).join('|'); o.an=q('.tagart .on').textContent;
    q('[data-a=addSt]').click(); await sl(50); q('[data-choice="1"]').click(); await sl(80); o.n=dbNow().splits[0].days[0].stationen.length;
    q('[data-typ=kraft]').click(); await sl(80); o.art=dbNow().splits[0].days[0].art; return o;`);
  check('30 Hyrox-Tag im Plan zeigt Stationen und lässt die Art ändern', r?.an==='Hyrox' && r.stationen==='1 km|1000 m · 20 kg' && r.n===3 && r.art==='kraft', r);

  // 31) Kreatin oben bis abgehakt, Analyse nach Art getrennt
  await load({ exercises:['Latzug','Laufen'], body:[{date:'2026-01-05', kreatin:true}], workouts:[{id:'a',date:HEUTE,exercise:'Latzug',sets:[{w:50,r:10}]},{id:'b',date:HEUTE,exercise:'Laufen',sets:[{w:5,r:30}]},
    {id:'c',date:HEUTE,exercise:'Hyrox',typ:'hyrox',day:'Halle',sets:[{w:0,r:1}],stationen:[{n:'Rudern',z:'1000 m',ms:60000}]}], ui:{theme:'dark', design:'eisen'} });
  r = await step(`const o={}, p=x=>q('#paOv '+x), tipp=async x=>{ p(x).click(); await sl(40); }, weiter=()=>tipp('[data-f=weiter]');
    q('nav [data-v=log]').click(); q('#logSub [data-s=plaene]').click(); await sl(50);
    q('#addSplit').click(); await sl(40); await tipp('[data-pa="2"]'); await tipp('[data-pa=kraft]');
    o.name=p('#paTagName').value; o.null=qa('#paOv .pa-st b').map(x=>x.textContent).join(''); o.zu=p('[data-f=weiter]').disabled;
    for(let i=0;i<2;i++){
      if(i) await tipp('[data-pa=kraft]'); await tipp('[data-plus=Brust]'); await tipp('[data-plus=Brust]'); await weiter(); if(!i) o.leer=qa('#paOv .pa-w[aria-pressed=true]').length;
      await tipp('[data-pa="Butterfly Maschine"]'); await tipp('[data-pa="Bankdrücken"]'); await tipp('[data-pa="Liegestütze"]');
      if(!i){ o.nr=qa('#paOv .pa-w[aria-pressed=true] .pa-nr').map(x=>x.textContent).sort().join();
        q('#paOv .pa-wz [data-anl="Bankdrücken"]').click(); await sl(60); o.hilfe=[q('#anlOv').style.display, q('#anlTitel').textContent].join(); q('.anl-zu').click(); }
      await weiter(); if(!i){ o.liste=qa('#paOv .pa-ex .li-t').map(x=>x.textContent).join(); await tipp('[data-plus="0"]'); } await weiter(); }
    await weiter(); await sl(100);
    const s=dbNow().splits.at(-1); o.plan=s.name; o.tage=s.days.map(d=>d.name+':'+d.ex.length).join(); o.satz=s.days[0].ziel['Butterfly Maschine'].s;
    q('#splits [data-a=addD]').click(); await sl(60); o.typ=p('#paH').textContent; await tipp('[data-pa=kraft]');
    o.neu=[p('#paH').textContent, p('#paTagName').value, qa('#paOv .pa-st b').map(x=>x.textContent).join('')].join('|');
    await tipp('[data-f=zurueck]'); await tipp('[data-pa=ausdauer]'); await tipp('.chip'); await weiter(); await sl(100);
    o.dazu=dbNow().splits.at(-1).days.map(d=>d.art||'kraft').join();
    q('#splits [data-a=zurueck]').click(); await sl(40); q('#splits [data-a=zurueck]').click(); await sl(40);
    o.liste2=[qa('#splits [data-plan]').length===dbNow().splits.length, q('#planUnten').style.display!=='none'].join();
    q('#addSplit').click(); await sl(40); await tipp('[data-pa="2"]');
    await tipp('[data-pa=ausdauer]'); await tipp('.chip'); await weiter();
    await tipp('[data-pa=hyrox]'); await tipp('[data-pa=selbst]'); await tipp('[data-pa="Schlitten ziehen"]'); await weiter();
    p('[data-kg]').value='80'; p('[data-kg]').dispatchEvent(new Event('input')); await weiter(); await weiter(); await sl(100);
    o.misch=dbNow().splits.at(-1).days.map(d=>d.art).join(); o.nur=[qa('#splits [data-plan]').length, q('#planUnten').style.display].join();
    o.hx=dbNow().splits.at(-1).days[1].stationen; return o;`);
  check('33 Assistent: nichts ist vorbereitet', r?.name==='Tag 1' && r.null==='0000000' && r.zu && r.leer===0 && r.neu==='Wie viele Übungen?||0000000' && r.typ==='Was für ein Training?' && r.dazu==='kraft,kraft,ausdauer', r);
  check('33 Assistent: Plan mit Ausdauer- und Hyrox-Tag, Planliste getrennt', r?.misch==='ausdauer,hyrox' && r.liste2==='true,true' && r.nur==='0,none', r);
  check('33 Assistent: Übungen in Reihenfolge wählen, Fragezeichen, Sätze', r?.nr==='1,2' && r.hilfe==='flex,Bankdrücken' && r.liste==='Butterfly Maschine,Bankdrücken' && r.plan.startsWith('Mein Plan') && r.tage==='Tag 1:2,Tag 2:2' && r.satz===3, r);
  check('33 Assistent: eigenes Hyrox mit Lauf und Gewicht', r?.hx.length===2 && r.hx[0].n==='Laufen' && r.hx[1].n==='Schlitten ziehen' && r.hx[1].kg===80, r);
  r = await step(`const o={}, oben=()=>q('#kreatinCard').style.display!=='none', unten=()=>!!q('#waterCard #kreatin');
    q('nav [data-v=body]').click(); await sl(50); o.vor=[oben(),unten()].join();
    q('#kreatin').click(); await sl(80); o.ab=[oben(),unten()].join();
    q('#kreatin').click(); await sl(80); o.zurueck=[oben(),unten()].join();
    q('nav [data-v=an]').click(); q('#anSub [data-s=kraft]').click(); await sl(80);
    const liste=()=>qa('#exUebersicht [data-uebung]').map(x=>x.dataset.uebung).join();
    o.kraft=liste(); q('#krArt [data-k=ausdauer]').click(); await sl(80); o.ausdauer=liste(); o.muskel=q('#muscleBal').closest('.card').style.display;
    q('#krArt [data-k=hyrox]').click(); await sl(80); o.hyrox=q('#anHyrox').textContent; o.listeWeg=q('#krListe').style.display;
    q('#krArt [data-k=kraft]').click(); await sl(80); o.wieder=[liste(), q('#anHyrox').style.display, q('#muscleBal').closest('.card').style.display].join('/'); return o;`);
  const zo = await step(`const g=new Event('gesturestart',{cancelable:true}); D.dispatchEvent(g);
    return {v:D.querySelector('meta[name=viewport]').content, t:D.documentElement.style.touchAction, g:g.defaultPrevented};`.replace(/D\b/g,'document'));
  check('32 Zoomen ist gesperrt', /user-scalable=no/.test(zo?.v) && zo.t==='pan-x pan-y' && zo.g, zo);
  check('31 Kreatin steht oben, abgehakt unten, abwählbar', r?.vor==='true,false' && r.ab==='false,true' && r.zurueck==='true,false', r);
  check('31 Analyse trennt Kraft, Ausdauer und Hyrox', r?.kraft==='Latzug' && r.ausdauer==='Laufen' && r.muskel==='none' && /Rudern/.test(r.hyrox) && /1:00/.test(r.hyrox) && r.listeWeg==='none' && r.wieder==='Latzug/none/', r);
  }
  if(TEIL3){
  // 8) Pause laeuft weiter, Bildschirm bleibt an
  const START = `let an=0, aus=0; Object.defineProperty(navigator,'wakeLock',{configurable:true,value:{request:async()=>{an++; return {released:false,addEventListener(){},release:async()=>{aus++;}};}}});
    q('.js-start').click(); await sl(50); q('[data-day=d]').click(); await sl(100); q('.at-w').value='80'; q('.at-r').value='8'; q('.at-ok').click(); await sl(50);
    const bar=()=>q('#resumeBar').style.display!=='none' && q('.rb-r').style.display!=='none' && /^\\d+:\\d\\d$/.test(q('.rb-r').textContent);`;
  await load(PLAN);
  r = await step(`${START} q('.atclose').click(); const imTraining=bar(); qa('nav button').find(b=>b.dataset.v==='body').click(); const sonst=bar();
    q('.rb-go').click(); await sl(50); return {imTraining, sonst, overlay:q('.atrest').style.display, an};`);
  check('8 Pause läuft nach dem Schließen sichtbar weiter', r?.imTraining && r.sonst && r.overlay==='block', r);
  check('8 Bildschirm bleibt im Training an', r?.an===1, r);
  await load(PLAN);
  r = await step(`${START} await sl(800); q('.atsave').click(); await sl(1200); return {n:dbNow().workouts.length, rest:q('.atrest').style.display, bar:q('#resumeBar').style.display, an, aus};`);
  check('8 Speichern beendet Pause und gibt den Bildschirm frei', r?.n===1 && r.rest==='none' && r.bar==='none' && r.an===1 && r.aus===1, r);

  // 9) Scanner: kein Netz ist etwas anderes als unbekannt
  await load({ workouts:[], body:[] });
  r = await step(`const scan=async f=>{ window.fetch=f; q('.scancode').value='4000000000009'; q('.scancode').dispatchEvent(new Event('input')); q('.scango').click(); await sl(1700); return {t:q('.freeform').textContent, nochmal:!!q('.missretry'), detail:q('.proddetail').textContent}; };
    const J=(s,o)=>async()=>new Response(JSON.stringify(o),{status:s});
    const offline=await scan(async()=>{throw new TypeError('Failed to fetch');});
    window.fetch=J(200,{status:1,product:{code:'1',product_name:'Keks',nutriments:{'energy-kcal_100g':480}}});
    q('.missretry')?.click(); await sl(300); const danach=q('.proddetail').textContent;
    let n=0; const fehlt=await scan(async()=>{n++; return new Response(JSON.stringify({status:0}),{status:404});});
    return {offline, danach, fehlt, n};`);
  check('9 Ohne Netz: "Keine Verbindung" mit Nochmal', /Keine Verbindung/.test(r?.offline?.t) && r.offline.nochmal && /Keks/.test(r.danach), r);
  check('9 Unbekanntes Produkt: klare Meldung, nur eine Anfrage', /Kein Produkt gefunden/.test(r?.fehlt?.t) && !r.fehlt.nochmal && r.n===1, r);

  // 34) Lauf mit GPS: Strecke, Pause, Kilometerzeit, Speichern, Ansehen
  await load({ workouts:[], body:[] });
  r = await step(`let gps; Object.defineProperty(navigator,'geolocation',{configurable:true, value:{watchPosition:f=>{gps=f; return 1;}, clearWatch(){}}});
    const o={}, x=s=>q('#lauOv '+s); let t0;
    const fix=(lon,sek,acc=5)=>gps({coords:{latitude:0, longitude:lon, accuracy:acc}, timestamp:t0+sek*1000});
    q('.js-start').click(); await sl(50); q('[data-kachel=ausdauer]').click(); q('[data-day=__lauf__]').click(); await sl(100);
    t0=Date.now(); x('[data-lauf=los]').click(); await sl(30);
    for(let i=0;i<=12;i++) fix(i*0.0009, i*30);
    fix(0.0108+0.00001, 390); fix(0.2, 391); fix(0.3, 392, 80);   // Zittern, Sprung, ungenau
    o.km=x('.lau-km').textContent; o.split=x('.lau-splits').textContent;
    x('[data-lauf=pause]').click(); fix(0.05, 500); x('[data-lauf=pause]').click(); o.nachPause=x('.lau-km').textContent;
    x('[data-lauf=ende]').click(); await sl(40); q('[data-choice="0"]').click(); await sl(100);
    const w=dbNow().workouts[0]; o.w=w.sets[0].w; o.splits=w.lauf.splits; o.pts=w.lauf.pts[0].length; o.titel=x('.hx-name').textContent; x('[data-lauf=fertig]').click(); o.zu=q('#lauOv').style.display; return o;`);
  check('34 GPS-Lauf: Strecke, Kilometerzeit, Pause zählt nicht, gespeichert', r?.km==='1,20 km' && r.nachPause==='1,20 km' && /Kilometer 1/.test(r.split) && r.w===1.2 && r.splits.length===1 && Math.abs(r.splits[0]-299500)<3000 && r.pts===13 && r.titel==='Lauf' && r.zu==='none', r);
  await reload();
  r = await step(`q('#wlist [data-einheit]').click(); await sl(40); q('#wlist [data-strecke]').click(); await sl(40); return {auf:q('#lauOv').style.display, linie:!!q('#lauOv polyline')};`);
  check('34 Gespeicherte Strecke übersteht Neuladen und ist ansehbar', r?.auf==='flex' && r.linie, r);

  // 35) Startfenster: Heute dran und vier Kacheln
  await load({ exercises:['Latzug'], workouts:[], body:[], splits:[{id:'s',name:'P',days:[{id:'d',name:'Zug',ex:['Latzug']}]}] });
  r = await step(`const o={}, auf=async()=>{ q('#startOv').style.display='none'; q('.js-start').click(); await sl(50); };
    await auf(); o.heute=q('#startList .heute').textContent; o.kacheln=qa('#startList .kachel4 b').map(x=>x.textContent).join();
    q('[data-kachel=kraft]').click(); o.kraft=q('#startList [data-day=d]')?.textContent; q('[data-kachel=""]').click(); o.zurueck=!!q('#startList .heute');
    q('[data-kachel=hyrox]').click(); q('[data-schnell="8"]').click(); await sl(80); o.hx=q('#hxOv .hx-name').textContent+'|'+qa('#hxOv .hx-liste li').length; q('#hxOv [data-hx=weg]').click(); await sl(50);
    await auf(); q('[data-kachel=ausdauer]').click(); q('[data-hand=Radfahren]').click(); await sl(100); o.rad=q('#trainOv .atex').textContent.trim()+'|'+q('#trainOv .at-w').closest('label').textContent; return o;`);
  check('35 Heute dran, vier Kacheln, Hyrox sofort, Cardio von Hand', /Heute dran\s*Zug/.test(r?.heute) && r.kacheln==='Kraft,Cardio,Hyrox,Frei' && /Zug/.test(r.kraft) && r.zurueck && r.hx==='Hyrox halb|8' && r.rad.startsWith('Radfahren') && r.rad.endsWith('km'), r);

  // 10) Kalender macht dem Bearbeiten Platz
  const heute = new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
  const MIT = { workouts:[{id:'w1',sessionId:'s1',date:heute,exercise:'Latzug',sets:[{w:50,r:10}],note:null,day:null}], splits:PLAN.splits,
    body:[{date:heute,kcal:100,protein:1,meals:[{id:'m1',name:'Snack',pname:'Keks',text:'Keks — 100 g',kcal:100,protein:1,k100:100,p100:1,g:100}]}] };
  await load(MIT);
  r = await step(`q('#today').click(); await menue('#calDayBody',0); await sl(50); return {kal:q('.calov').style.display, tab:q('#v-log').classList.contains('on'), n:qa('#blocks .block').length};`);
  check('10 Kalender schließt beim Bearbeiten', r?.kal==='none' && r.tab && r.n===1, r);

  // 11) Kein iPhone-Zoom: alle Felder mindestens 16 px
  await load({ ...MIT, nutrition:{mode:'manual'} });
  r = await step(`await menue('#wlist',0); q('#foodOv .freebtn').click(); await sl(80);
    return qa('input,select,textarea').filter(i=>i.type!=='file' && parseFloat(getComputedStyle(i).fontSize)<16).map(i=>(i.id||i.className)+' '+getComputedStyle(i).fontSize);`);
  check('11 Alle Eingabefelder haben mindestens 16 px', Array.isArray(r) && r.length===0, r);

  // 12) Eigene Dialoge statt Browser-Fenster
  await load(MIT);
  r = await step(`let alt=0; window.prompt=()=>{alt++; return null;}; const out={};
    const frag=async(btn,wert)=>{ btn.click(); await sl(30); const offen=q('.askinput').closest('.pickov').style.display==='flex'; if(offen){ q(btn.dataset.choice==='3'?'.askdate':'.askinput').value=wert; q('.askok').click(); await sl(80); } return offen; };
    out.menge=(qa('#mealList [data-collapse]').find(b=>b.dataset.collapse==='Snack').click(), await frag(q('[data-medit]'),'50')) && dbNow().body[0].kcal;
    q('#splits [data-a=planMenu]').click(); await sl(30); out.split=await frag(q('[data-choice="0"]'),'Neu') && dbNow().splits[0].name;
    out.protein=await frag(q('#nutriEdit'),'2,0/kg') && dbNow().goals.proteinPerKg;
    await menue('#wlist',2); await sl(30); const w=qa('[data-choice]').find(b=>/Push/.test(b.textContent)); if(w){ w.click(); await sl(80); } out.tag=dbNow().workouts[0].day;
    q('#today').click(); q('#calDayBody [data-smenu]').click(); out.datum=await frag(q('[data-choice="3"]'),'2026-01-05') && dbNow().workouts[0].date; q('.calclose').click();
    q('#goalEdit').click(); for(const [f,v] of [['#gSess','4'],['#gSets','12']]){ q(f).value=v; q(f).dispatchEvent(new Event('change')); await sl(50); } q('#goalClose').click(); out.ziele=dbNow().goals.sessions+'/'+dbNow().goals.setsPerMuscle;
    q('#splits [data-a=planMenu]').click(); await sl(30); q('[data-choice="0"]').click(); await sl(30); q('.askinput').value='Weg'; q('.askcancel').click(); await sl(50); out.abbruch=dbNow().splits[0].name;
    return {...out, alt};`);
  check('12 Eingaben laufen über den eigenen Dialog', r && r.menge===50 && r.split==='Neu' && r.protein===2 && r.tag==='Push' && r.datum==='2026-01-05' && r.ziele==='4/12' && r.abbruch==='Neu' && r.alt===0, r);
  // 23) Uebungen und Saetze im laufenden Training aendern
  await load({...PLAN, workouts:[{id:'a',sessionId:'a',date:'2026-01-05',exercise:'Kniebeuge',sets:[{w:100,r:5},{w:100,r:5},{w:90,r:6}],note:null}]});
  r = await step(`const o={}, saetze=()=>qa('#trainOv .atset, #trainOv .atnow').length, waehle=async n=>{ await sl(50); qa('.pickitem').find(b=>b.offsetParent&&b.textContent.trim()===n).click(); await sl(80); };
    q('.js-start').click(); await sl(50); q('[data-day=d]').click(); await sl(100);
    o.start=saetze(); q('.at-add').click(); o.dazu=saetze(); q('.at-weg').click(); o.weg=saetze();
    q('[data-at=tausch]').click(); await waehle('Kniebeuge'); o.name=q('.atex').textContent; o.getauscht=saetze(); o.kg=q('.at-w').value;
    q('.at-r').value='5'; q('.at-ok').click(); await sl(30);
    q('[data-at=neu]').click(); await waehle('Dips'); o.neu=q('.atcount').textContent; q('[data-at=weg]').click(); await sl(50); o.entfernt=q('.atcount').textContent;
    await sl(750); await q('#saveW').onclick(); o.w=dbNow().workouts.filter(w=>w.id!=='a').map(w=>[w.exercise,w.swapped,w.sets.length,w.sets[0].w]); return o;`);
  check('23 Satz dazu, Satz weg, tauschen, Übung dazu und weg', r?.start===2 && r.dazu===3 && r.weg===2 && r.name==='Kniebeuge' && r.getauscht===3 && r.kg==='100' && /von 3/.test(r.neu) && /von 2/.test(r.entfernt) && JSON.stringify(r.w)==='[["Kniebeuge","Bankdrücken",1,100]]', r);
  // 36) Heute schwerer: die naechsten gleich schweren Saetze folgen, der leichtere bleibt
  await load({...PLAN, workouts:[{id:'a',sessionId:'a',date:'2026-01-05',exercise:'Bankdrücken',sets:[{w:73,r:8},{w:73,r:7},{w:68,r:9}],note:null}]});
  r = await step(`const o=[], satz=async w=>{ if(w) q('.at-w').value=w; q('.at-ok').click(); await sl(30); o.push(q('.at-w').value); };
    q('.js-start').click(); await sl(50); q('[data-day=d]').click(); await sl(100); o.push(q('.at-w').value); await satz('75'); await satz(); return o;`);
  check('36 Nächster Satz übernimmt das heutige Gewicht', r?.join()==='73,75,68', r);
  r = await step(`return qa('#v-body > .card').map(c=>c.id||'meals').join();`);
  check('36 Mahlzeiten stehen direkt unter den Kalorien', r==='ringCard,meals,macroCard,waterCard', r);
  r = await step(`const o=!q('#ringCard #kreatin') && !!q('#waterCard #kreatin'); q('#kreatin').click(); await sl(80); q('#kreatin').click(); await sl(80); return o;`);
  check('36 Ohne Kreatin-Verlauf steht es nur leise beim Wasser', r===true, r);
  await load({ body:[{date:'2026-01-05', kreatin:true}], ui:{theme:'dark', design:'eisen'} });
  r = await step(`return !!q('#ringCard #kreatin');`);
  check('36 Kreatin zum Abhaken steht oben in der Kalorienkarte', r===true, r);
  // 38) Zuruecknehmen, wie gestern, Nachfrage bei Tippfehler, leere Felder, Empfehlung
  const g38=new Date(Date.now()-864e5-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
  await load({...PLAN, ui:{theme:'dark', design:'eisen'}, body:[{date:g38, kcal:298, meals:[{id:'m', name:'Frühstück', text:'Haferflocken', kcal:298}]}],
    workouts:[{id:'a',sessionId:'a',date:g38,exercise:'Bankdrücken',sets:[{w:80,r:8}]}]});
  r = await step(`const o={}, heute=()=>(dbNow().body.find(b=>b.date===tag(0))||{}).meals||[];
    q('[data-vortag="Frühstück"]').click(); await sl(100); o.wie=heute().length;
    q('[data-collapse="Frühstück"]').click(); await sl(50); q('#mealList [data-mdel]').click(); await sl(100); o.weg=heute().length;
    q('.toast-zurueck').click(); await sl(100); o.da=heute().length+'/'+(dbNow().body.find(b=>b.date===tag(0))||{}).kcal;
    q('.js-start').click(); await sl(50); q('[data-day=d]').click(); await sl(100);
    const saetze=()=>qa('#trainOv .atset, #trainOv .atnow').length, n=saetze();
    q('.at-weg').click(); o.satzWeg=n-saetze(); q('.toast-zurueck').click(); o.satzDa=n-saetze();
    q('.at-w').value=''; q('.at-r').value=''; q('.at-ok').click(); await sl(30); o.leer=qa('#trainOv .atnow-in input.fehlt').length;
    q('.at-w').value='800'; q('.at-r').value='8'; q('.at-ok').click(); await sl(60); o.frage=q('.jaok').textContent; return o;`);
  check('38 Wie gestern, Mahlzeit und Satz zurückholen', r?.wie===1 && r.weg===0 && r.da==='1/298' && r.satzWeg===1 && r.satzDa===0, r);
  check('38 Leere Felder markiert, 800 statt 80 wird nachgefragt', r?.leer===2 && r.frage==='Ja, stimmt', r);
  // 39) Notiz oben, Pause je Uebung, Wiederholungen nachfragen, Entfernen im Plan zuruecknehmen
  await load({...PLAN, ui:{theme:'dark', design:'eisen'}, exNotes:{'Bankdrücken':'Sitz auf 4'}});
  r = await step(`const o={};
    q('.js-start').click(); await sl(50); q('[data-day=d]').click(); await sl(100);
    o.oben=!!(q('.atmerk').compareDocumentPosition(q('.atsets')) & 4);
    q('[data-at=pause]').click(); await sl(60); q('.askinput').value='45'; q('.askinput').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true})); await sl(100); o.pause=(dbNow().exRest||{})['Bankdrücken'];
    q('.at-w').value='50'; q('.at-r').value='500'; q('.at-ok').click(); await sl(60); o.frage=q('.jaok').textContent; return o;`);
  check('39 Notiz oben, eigene Pause, 500 Wiederholungen werden nachgefragt', r?.oben && r.pause===45 && r.frage==='Ja, stimmt', r);
  await load({...PLAN, ui:{theme:'dark', design:'eisen'}});
  r = await step(`const o={}, ex=()=>dbNow().splits[0].days[0].ex.join();
    q('nav [data-v=log]').click(); q('#logSub [data-s=plaene]').click(); await sl(60);
    (q('#splits [data-plan]')||{click(){}}).click(); await sl(60); (q('#splits [data-day]')||q('#splits [data-tag]')).click(); await sl(60);
    q('#splits [data-weg="0"]').click(); await sl(80); o.weg=ex(); q('.toast-zurueck').click(); await sl(80); o.da=ex(); return o;`);
  check('39 Entfernte Übung im Plan zurückholen', r?.weg==='Latzug' && r.da==='Bankdrücken,Latzug', r);
  // 40) Gewichtssprung, abgelehnte Eingabe, Empfehlung und Grund im Assistenten
  await load({...PLAN, ui:{theme:'dark', design:'eisen'}, body:[{date:'2026-01-01', weight:80}]});
  r = await step(`__ja.disconnect(); window.__ja=null; const o={}, ok=async v=>{ q('.askinput').value=v; q('.askok').click(); await sl(100); }, kg=()=>dbNow().body.map(b=>b.weight).join();
    q('nav [data-v=body]').click(); await sl(60);
    [...qa('button')].find(b=>b.textContent.trim()==='Wiegen').click(); await sl(100);
    await ok('800'); o.hint=q('.askhint').textContent; o.wert=q('.askinput').value;
    await ok('180'); o.frage=q('.jaok').textContent; o.vorher=kg(); q('.jaok').click(); await sl(150); o.nachher=kg(); return o;`);
  check('40 Gewicht: Grund genannt, Eingabe bleibt, großer Sprung wird nachgefragt', /20 bis 400/.test(r?.hint) && r.wert==='800' && r.frage==='Ja, stimmt' && r.vorher==='80' && r.nachher==='80,180', r);
  await load({ui:{theme:'dark', design:'eisen'}});
  r = await step(`q('nav [data-v=log]').click(); q('#logSub [data-s=plaene]').click(); await sl(80); return {empf:!!q('#splits .heute[data-vorlage="0"]'), n:qa('#splits [data-vorlage]').length};`);
  check('40 Empfehlung auch unter Pläne', r?.empf && r.n===5, r);
  // 37) Offener Satz nur einmal; ein Erhaltungsbedarf; Abstand statt "0 %"; breite Felder; Ziel-Knopf
  const d37=n=>new Date(Date.now()+n*864e5-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
  await load({...PLAN, ui:{theme:'dark', design:'eisen'}, age:30, height:180,
    body:Array.from({length:43},(_,i)=>({date:d37(i-42), weight:85-i*(i<14?0.15:0.03), kcal:2000})),
    workouts:[{id:'a',sessionId:'a',date:'2026-01-05',exercise:'Bankdrücken',sets:[{w:73,r:8},{w:73,r:7},{w:68,r:9}],note:null}]});
  r = await step(`const o={};
    q('nav [data-v=body]').click(); await sl(50); o.pill=q('#phasePill').textContent; o.ziel=q('#targetMeta').textContent;
    q('nav [data-v=an]').click(); q('#anPeriod .chip:last-child').click(); await sl(80); o.an=q('#bodyStats').textContent;
    q('#anSub [data-s=ernaehrung]').click(); await sl(80); o.kcal=q('#i-kcal').textContent;
    q('nav [data-v=koerper]').click(); await sl(50); o.breite=Math.min(...qa('#formHost button').map(b=>b.getBoundingClientRect().width));
    q('nav [data-v=log]').click(); q('.js-start').click(); await sl(50); q('[data-day=d]').click(); await sl(100);
    o.liste=qa('#trainOv .atset').length; o.danach=q('#trainOv .atdanach')?.textContent; return o;`);
  const bedarf = r?.ziel?.match(/Erhalt ~([\d.]+)/)?.[1];
  check('37 Erhaltungsbedarf in Analyse und Essen gleich', !!bedarf && r.an.includes(bedarf), r);
  check('37 Abstand statt Trefferquote, Ziel-Knopf benannt', /kcal unter deinem Ziel/.test(r?.kcal) && /^Ziel: /.test(r.pill), r);
  check('37 Schlaf und Tagesform gut antippbar', r?.breite>=44, r);
  check('37 Offener Satz steht nur einmal, die kommenden sind beschriftet', r?.liste===2 && r.danach==='Danach, wie letztes Mal', r);
  await load({...PLAN, ui:{theme:'dark', design:'eisen'}});   // ohne Designwahl laege die noch darunter
  r = await step(`const taste=(k,shift)=>(R.activeElement||document.body).dispatchEvent(new KeyboardEvent('keydown',{key:k,shiftKey:!!shift,bubbles:true,composed:true,cancelable:true})), auf=x=>q(x).style.display!=='none';
    q('.js-start').click(); await sl(50); q('[data-day=d]').click(); await sl(100); const h=q('#trainOv .hilfe[data-term]'); h.focus(); h.click(); await sl(50);
    const o={offen:auf('#termOv')}; taste('Tab',true); o.tab=R.activeElement.className; taste('Escape'); await sl(50); o.zu=!auf('#termOv'); o.training=auf('#trainOv'); o.fokus=R.activeElement===h; taste('Escape'); await sl(50); o.danach=!auf('#trainOv'); return o;`);
  check('23 Escape schließt nur das oberste Fenster, Tab bleibt darin', r?.offen && r.tab==='term-ok' && r.zu && r.training && r.fokus && r.danach, r);
  }
  if(TEIL4){
  // 13) Manipuliertes Backup darf nichts ausfuehren und nichts ins HTML schmuggeln
  const X = '\'"><img src=x onerror="window.__x=1">';
  const heute4 = new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
  const boese = {
    exercises:['A'+X], mealTypes:['Snack'+X], exGroups:{['A'+X]:'G'+X}, exNotes:{['A'+X]:X}, exRest:{['A'+X]:X}, heat:{[heute4]:X}, sex:X, age:X, height:X,
    workouts:[0,1].map(i=>({id:'w'+i+X,sessionId:'s'+i+X,date:heute4,exercise:'A'+X,day:X,swapped:X,note:X,sets:[{w:'50'+X,r:'10'+X,rir:X},{w:60,r:8}]})),
    body:[{date:'2026-01-05',weight:80,kcal:X,steps:X},{date:heute4,weight:'80'+X,kcal:X,protein:X,fat:X,carbs:X,steps:X,water:X,note:X,meas:{waist:X,arm:30},meals:[{id:'m'+X,name:'Snack'+X,pname:X,text:X,kcal:X,protein:X,salt:X,fiber:X,g:X,k100:X}]}],
    splits:[{id:'p'+X,name:X,days:[{id:'d'+X,name:X,ex:['A'+X]}]}], foodFav:[{name:X,brand:X,kc100:X,qty:X,serving:X}], savedMeals:[{id:X,name:X,items:[{kc:X,pname:X}]}],
    customBarcodes:{[X]:{name:X,kc100:X}}, goals:{sessions:X,setsPerMuscle:X,kcalTarget:X,proteinTarget:X,proteinPerKg:X,restSec:X}, nutrition:{phase:X,mode:X,manualKcal:X,cutLevel:X,bulkLevel:X}, ui:{theme:X, design:X} };
  const RUNDGANG = `const bilder=()=>qa('img').length; let n=0; const schau=async()=>{ await sl(40); n+=bilder(); };
    for(const b of qa('nav button')){ b.click(); await schau(); }
    for(const b of qa('#anSub button')){ b.click(); await schau(); }
    qa('#mealList [data-collapse]').forEach(b=>b.click()); await schau();
    qa('#exlist [data-exg]').map(b=>b.dataset.exg).forEach(g=>qa('#exlist [data-exg]').find(b=>b.dataset.exg===g).click()); await schau();
    q('#today').click(); await schau(); q('.calclose').click(); q('#macroMore').click(); await schau();
    q('#copyDayBtn')?.click(); await schau(); q('#copyOv').style.display='none'; 
    q('#mealList [data-add]').click(); await schau(); q('.mealset')?.click(); await schau(); qa('.prod')[0]?.click(); await schau(); q('.foodclose').click();
    q('#phasePill').click(); await schau(); q('#goalOv').style.display='none';
    await menue('#wlist',2); await schau(); q('.choicecancel')?.click(); q('#anExBtn').click(); await schau(); q('.pickclose').click();
    q('.js-start').click(); await schau(); qa('#startList [data-day]')[0].click(); await sl(100); await schau(); q('.atclose').click(); q('.atcancel').click();
    await menue('#wlist',0); await schau();`;
  await load({ workouts:[], body:[] });
  r = await step(`await imp(${JSON.stringify(boese)}); const da=dbNow().workouts.length; ${RUNDGANG} return {da, bilder:n, x:window.__x||0};`);
  check('13 Manipuliertes Backup wird entschärft (Import)', r?.da===2 && r.bilder===0 && r.x===0, r);
  await load(boese);
  r = await step(`${RUNDGANG} const w=dbNow().workouts; return {bilder:n, x:window.__x||0, satz:w[0].sets[0]};`);
  check('13 Auch bereits gespeicherte Daten werden entschärft', r?.bilder===0 && r.x===0, r);
  await step(`q('.del').click(); return 1;`);
  await load({ workouts:[], body:[] });
  r = await step(`await imp({workouts:['a','b'].map(i=>({id:i+' <',sessionId:'gemeinsam <',date:'2026-01-05',exercise:i,sets:[{w:'52,5',r:8}]})),body:[]}); const w=dbNow().workouts; return {gleich:w[0].sessionId===w[1].sessionId, ids:w[0].id!==w[1].id, w:w[0].sets[0].w};`);
  check('13 Einheiten bleiben zusammen, Zahlen als Text werden Zahlen', r?.gleich && r.ids && r.w===52.5, r);

  // 14) Bibliotheken kommen vom eigenen Server
  await load({ workouts:[], body:[] });
  r = await step(`const lade=src=>new Promise((a,b)=>{const s=document.createElement('script');s.src=src;s.onload=a;s.onerror=()=>b(new Error('fehlt: '+src));document.head.appendChild(s);});
    delete window.BarcodeDetector; Object.defineProperty(navigator,'mediaDevices',{configurable:true,value:{getUserMedia:async()=>{throw new Error('keine Kamera');}}});
    q('#foodOv .scanbtn').click(); await sl(700);
    return {zx:typeof window.ZXing?.BrowserMultiFormatReader, stream:typeof window.ZXing?.BrowserMultiFormatReader?.prototype.decodeFromStream, fremd:[...document.scripts].map(s=>s.src).filter(s=>/^http/.test(s)&&!s.startsWith(location.origin))};`);
  check('14 Scanner-Code lokal, nichts von fremden Servern', r?.zx==='function' && r.stream==='function' && r.fremd.length===0, r);

  // 15) Offline — nur mit der echten Seite, der Service Worker gilt je Ordner
  if(PAGE==='/index.html'){
    const auf = async () => { errors.length=0; await evalJs('window.__alt=1'); const t=Date.now(); cdp(ws, 'Page.navigate', { url:`http://127.0.0.1:${PORT}/` }); await ready();   // nicht auf die Antwort warten: bei haengendem Netz kaeme keine
      errors.length=0;
      return { da: await evalJs(`!!document.querySelector('logbuch-app')?.shadowRoot?.querySelector('.view.on')`), ms: Date.now()-t }; };
    await evalJs(`(async()=>{ for(const r of await navigator.serviceWorker.getRegistrations()) await r.unregister(); for(const k of await caches.keys()) await caches.delete(k); })()`);
    await auf(); await evalJs(`navigator.serviceWorker.ready.then(()=>1)`); await sleep(300);
    netz='weg'; r = await auf();
    check('15 Startet offline schon nach dem ersten Besuch', r.da, r);
    r = await evalJs(`fetch('vendor/zxing.min.js').then(x=>x.status).catch(e=>String(e))`);
    check('15 Scanner-Code ist offline vorhanden', r===200, r);
    netz='500'; r = await auf(); const nach500 = r;
    netz='weg'; r = await auf();
    check('15 Fehlerseite verdrängt die gute Kopie nicht', nach500.da && r.da, [nach500, r]);
    netz='haengt'; r = await auf();
    check('15 Hängendes Netz: Start in unter 5 Sekunden', r.da && r.ms<5000, r);
    netz='ok'; server.closeAllConnections(); r = await auf();
    check('15 Mit Netz normal', r.da, r);
  }
  }
  if(TEIL4){
  // 21) Teilen: nichts Persoenliches in der Datei, nichts wird ueberschrieben
  const GEBER = { workouts:[{id:'w',sessionId:'s',date:'2026-01-05',exercise:'Bankdrücken',note:'GEHEIM',sets:[{w:80,r:8}]}], body:[{date:'2026-01-05',weight:77.7,note:'GEHEIM'}], exNotes:{Eigenbau:'GEHEIM'}, exGroups:{Eigenbau:'Brust'}, exercises:['Eigenbau'],
    age:33, splits:[{id:'geheimid',name:'Plan A',note:'GEHEIM',days:[{id:'d',name:'Tag 1',ex:['Eigenbau'],ziel:{Eigenbau:{s:3,r:8}}}]}], savedMeals:[{id:'geheimid2',name:'Frühstück',items:[{pname:'Hafer',text:'Hafer — 50 g',kc:180,pr:6,privat:'GEHEIM'}]}],
    customBarcodes:{'4006381333931':{name:'Quark',kc100:67,pr100:12,notiz:'GEHEIM'}} };
  await load(GEBER);
  const datei = await step(`let text=''; const alt=URL.createObjectURL; URL.createObjectURL=b=>{ window.__b=b; return alt.call(URL,b); }; navigator.canShare=()=>false;
    q('#teilAuswahl').click(); const zu=q('.te-ok').disabled; qa('.te-z').forEach(b=>b.click()); q('.te-ok').click(); await sl(50); return {zu, text:await window.__b.text()};`);
  check('21 Datei enthält die Auswahl, aber nichts Persönliches', datei?.zu && /Plan A/.test(datei.text) && /Quark/.test(datei.text) && /Hafer/.test(datei.text) && !/GEHEIM|geheimid|77\.7|2026-01-05|workouts|"age"/.test(datei.text), datei);
  await load({ workouts:[], body:[], splits:[{id:'mein',name:'Plan A',days:[{id:'x',name:'Meiner',ex:['Latzug']}]}], savedMeals:[{id:'m',name:'Frühstück',items:[{pname:'Ei',kc:80}]}], customBarcodes:{'4006381333931':{name:'Mein Quark',kc100:60}} });
  r = await step(`const gib=async t=>{ await q('#teilDatei').onchange({target:{files:[new File([t],'t.json')],value:''}}); await sl(30); }, T=${JSON.stringify(datei?.text||'')};
    const vor=localStorage.getItem('logbuch.v1'); await gib(T); const out={anzeige:q('.te-l').textContent, hinweis:q('.te-p').textContent, unberuehrt:vor===localStorage.getItem('logbuch.v1')};
    q('.te-ab').click(); out.abbruch=vor===localStorage.getItem('logbuch.v1');
    await imp(T); await sl(30); q('.te-ok').click(); await sl(80); const d=dbNow(); out.plaene=d.splits.map(s=>s.name+':'+s.days[0].ex[0]); out.mahl=d.savedMeals.map(m=>m.name+':'+m.items[0].pname); out.quark=d.customBarcodes['4006381333931'].name; out.gruppe=d.exGroups.Eigenbau; out.aktiv=q('#splits h2').textContent; out.ziel=d.splits[1]?.days[0].ziel;
    await gib(T); out.nochmal=q('#teilOv').style.display; out.n=dbNow().splits.length; return out;`);
  check('21 Empfänger sieht vorher, was dazukommt, und kann abbrechen', /Plan A/.test(r?.anzeige) && /Frühstück/.test(r.anzeige) && /schon da/.test(r.hinweis) && r.unberuehrt && r.abbruch, r);
  check('21 Nichts wird überschrieben, gleiche Namen bekommen eine Nummer', r?.plaene?.join()==='Plan A:Latzug,Plan A (2):Eigenbau' && r.mahl.join()==='Frühstück:Ei,Frühstück (2):Hafer' && r.quark==='Mein Quark' && r.gruppe==='Brust' && r.aktiv==='Plan A' && r.ziel?.Eigenbau?.s===3, r);
  check('21 Dieselbe Datei kommt nicht doppelt hinein', r?.nochmal==='none' && r.n===2, r);
  const X = '\'"><img src=x onerror="window.__x=1">';
  const boeseTeil = { logbuchTeil:1, workouts:[{id:'1',date:'2026-01-05',exercise:'A',sets:[]}], body:[{date:'2026-01-05',weight:1}], ui:{plan:X}, age:99, gruppen:{['A'+X]:'G'+X, __proto__x:1},
    produkte:[{code:X,name:'a',kc100:1},{code:'4006381333931',name:'P'+X,brand:{a:1},kc100:'50'+X,pr100:-5,ft100:1e300},{code:'40063813',name:'zu viel',kc100:99999},null,5],
    mahlzeiten:[{id:X,name:'M'+X,items:[{pname:'I'+X,text:X,kc:-900,pr:X,boese:X}]},{name:5,items:[{}]},{name:'leer',items:[]}], plaene:[{id:X,name:'S'+X,days:[{id:X,name:X,ex:['A'+X,5,'A'+X],ziel:{['A'+X]:{s:X,r:X}}}]},{name:'kaputt',days:'x'}] };
  await load({ workouts:[], body:[] });
  r = await step(`await q('#teilDatei').onchange({target:{files:[new File([${JSON.stringify(JSON.stringify(boeseTeil))}],'t.json')],value:''}}); await sl(50); let n=qa('img').length; q('.te-ok').click(); await sl(80);
    qa('nav button')[0].click(); qa('#logSub button')[1].click(); await sl(30); n+=qa('img').length; q('#splits [data-tag]')?.click(); await sl(30); n+=qa('img').length;
    qa('nav button')[1].click(); q('#mealList [data-add]').click(); await sl(50); n+=qa('img').length; const d=dbNow(); return {n, x:window.__x||0, w:d.workouts.length, b:d.body.length, age:d.age, plan:d.ui.plan||null, prod:d.customBarcodes, m:d.savedMeals.map(m=>m.items), ids:d.splits.map(s=>s.id), ex:d.splits[0]?.days[0].ex.length};`);
  check('21 Manipulierte Datei: kein Code, keine fremden Daten, keine Unsinnswerte', r?.n===0 && r.x===0 && r.w===0 && r.b===0 && !r.age && !r.plan && Object.keys(r.prod).join()==='4006381333931' && r.prod['4006381333931'].pr100==null && r.prod['4006381333931'].ft100==null && r.m.length===1 && r.m[0][0].kc==null && r.ids.every(i=>/^[\w.:-]+$/.test(i)) && r.ex===1, r);
  r = await step(`const toast=async t=>{ await q('#teilDatei').onchange({target:{files:[new File([t],'t.json')],value:''}}); await sl(30); return {t:q('#toast')?.textContent||q('.toast')?.textContent, auf:q('#teilOv').style.display}; }; return [await toast('kaputt{'), await toast('null'), await toast('{"logbuchTeil":1}'), await toast('{"workouts":[],"body":[]}')];`);
  check('21 Falsche Dateien öffnen nichts', r?.length===4 && r.every(x=>x.auf==='none') && /Backup/.test(r[3].t), r);
  }

  if(TEIL5){
  // 16) Speichern baut die unsichtbare Analyse nicht neu auf, beim Oeffnen ist sie aktuell
  const tagV = n => new Date(Date.now()-n*864e5-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
  await load({ workouts:[3,1].map(n=>({id:'w'+n,sessionId:'s'+n,date:tagV(n),exercise:'Bankdrücken',sets:[{w:80,r:8}]})), body:[3,2,1].map(n=>({date:tagV(n),weight:80,kcal:2000,water:2000})) });
  r = await step(`let n=0; const mo=new MutationObserver(l=>n+=l.length); for(const d of ['#c-weight','#bodyStats','#c-water','#c-vol']) mo.observe(q(d),{childList:true,subtree:true});
    q('.wadd').click(); await sl(30); q('.askinput').value='77.7'; q('.askok').click(); await sl(50); const beimSichern=n;
    qa('nav button').find(b=>b.dataset.v==='an').click(); await sl(50); const offen=q('#weightSel').textContent, wasser=q('#waterStats').textContent;
    q('#today').click(); q('.calclose').click(); await imp({workouts:[],body:[{date:tag(0),weight:66.6}]}); await sl(50);
    return {beimSichern, offen, wasser, sofort:q('#weightSel').textContent};`);
  check('16 Sichern lässt die unsichtbare Analyse in Ruhe', r?.beimSichern===0, r);
  check('16 Analyse ist beim Öffnen und in der offenen Ansicht aktuell', /77,7/.test(r?.offen) && /2,0/.test(r.wasser) && /66,6/.test(r.sofort), r);

  // 18) Suche: neues Antwortformat, Reihenfolge, Ausfall
  await load({ workouts:[], body:[] });
  r = await step(`const urls=[]; let antwort; window.fetch=async u=>{ urls.push(String(u)); return antwort(String(u)); };
    const f=q('.prodq'), suche=async t=>{ f.value=t; f.dispatchEvent(new Event('input',{bubbles:true})); await sl(30); f.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true})); await sl(900); };
    const n=(k)=>({'energy-kcal_100g':k});
    antwort=()=>new Response(JSON.stringify({hits:[{code:'1',product_name:'Testkeks spécial',lang:'fr',brands:['xx:marque'],nutriments:n(400)},{code:'2',product_name:'Testkeks special',lang:'de',brands:['xx:k-classic'],nutriments:n(410)},
      {code:'3',product_name:'Biscuit',product_name_de:'Testkeks special Hafer',lang:'de',brands:[],nutriments:{'energy-kj_100g':1000}},{code:'4',product_name:'Ganz anders',lang:'de',nutriments:n(1)}]}));
    q('#mealList [data-add]').click(); await suche('Testkeks OR special!'); const out={url:urls[0], namen:qa('.prod').map(b=>b.textContent)};
    antwort=u=>u.includes('search.openfoodfacts') ? new Response('',{status:503}) : new Response(JSON.stringify({products:[{code:'9',product_name:'Ersatzfund',brands:'Marke, Zwei',nutriments:n(99)}]}));
    await suche('ersatzfund'); out.ersatz=q('.prodlist').textContent;
    antwort=()=>new Response('',{status:503}); await suche('ausfall'); out.ausfall=q('.prodlist').textContent; out.frei=!!q('.suchmehr [data-zu=freebtn]').offsetParent;
    return out;`);
  check('18 Suche fragt die neue Adresse, Sonderzeichen sind entschärft', /^https:\/\/search\.openfoodfacts\.org\/search\?q=testkeks%20OR%20or%20OR%20special&/.test(r?.url), r);
  check('18 Deutsche Produkte zuerst, Marke lesbar, kJ umgerechnet, Unpassendes weg', r?.namen?.length===3 && /K Classic/.test(r.namen.slice(0,2).join()) && /spécial/.test(r.namen[2]) && /239 kcal/.test(r.namen.join()), r);
  check('18 Fällt die neue Suche aus, springt die alte ein', /Ersatzfund/.test(r?.ersatz) && /Marke/.test(r.ersatz), r);
  check('18 Bei Ausfall klare Meldung und freier Eintrag', /selbst eintragen/.test(r?.ausfall) && r.frei, r);

  // 19) Barcode bekannt, aber ohne Kalorien; merken; korrigieren
  await load({ workouts:[], body:[] });
  r = await step(`let n=0; window.fetch=async()=>{ n++; return new Response(JSON.stringify({status:1,product:{code:'4006381333931',product_name:'Testquark',brands:'Hof',nutriments:{proteins_100g:12,fat_100g:0.2}}})); };
    const scan=async c=>{ q('.scancode').value=c; q('.scancode').dispatchEvent(new Event('input')); q('.scango').click(); await sl(200); }, setze=(s,v)=>{ q(s).value=v; q(s).dispatchEvent(new Event('input',{bubbles:true})); };
    q('#mealList [data-add]').click(); await scan('4006381333931');
    const out={banner:q('.missbanner')?.textContent, name:q('.ff-name').value, pr:q('.ff-pr').value, kc:q('.ff-kc').value};
    setze('.ff-kc','2000'); q('.ff-nur').click(); await sl(30); out.zuviel=Object.keys(dbNow()?.customBarcodes||{}).length;
    setze('.ff-kc','67'); q('.ff-nur').click(); await sl(50); out.gemerkt=dbNow().customBarcodes['4006381333931'];
    await scan('4006381333931'); out.zweiter=q('.proddetail').textContent; out.abrufe=n;
    q('.prodfix').click(); await sl(20); out.vorher=q('.ff-kc').value; setze('.ff-kc','70'); q('.ff-nur').click(); await sl(50); await scan('4006381333931'); out.korrigiert=dbNow().customBarcodes['4006381333931'].kc100;
    setze('.prodq','testquark'); await sl(50); out.liste=q('.prodlist').textContent; return out;`);
  check('19 Bekannt ohne Kalorien: Angaben sind vorausgefüllt', /Kalorien fehlen/.test(r?.banner) && r.name==='Testquark' && r.pr==='12' && r.kc==='', r);
  check('19 kJ-Wert im kcal-Feld wird abgelehnt', r?.zuviel===0, r);
  check('19 Nächster Scan kommt ohne Internet aus', r?.gemerkt?.kc100===67 && /Testquark/.test(r.zweiter) && r.abrufe===1, r);
  check('19 Korrektur gilt beim Scan und in der Suche', r?.vorher==='67' && r.korrigiert===70 && /70 kcal/.test(r.liste) && !/67 kcal/.test(r.liste), r);

  // 20) Packungstext einlesen
  r = await step(`q('.freebtn').click(); qa('.ff-mode button')[1].click(); q('.ff-foto').click(); const t=q('.ff-text'), gib=v=>{ t.value=v; t.dispatchEvent(new Event('input',{bubbles:true})); };
    let netz=0; window.fetch=async()=>{ netz++; throw new Error(); };
    gib('Brennwert 1550 kJ / 368 kcal Fett 7,0 g Kohlenhydrate 58,7 g Eiweiß 13,5 g'); const eins=['kc','pr','ft','cb','salt'].map(k=>q('.ff-'+k).value), f1=q('.ff-fund').textContent;
    gib('100 kcal Fett 50 g Kohlenhydrate 1 g Eiweiß 1 g'); const f2=q('.ff-fund').textContent; gib('nichts'); return {eins, f1, f2, leer:q('.ff-kc').value, f3:q('.ff-fund').textContent, netz, sichtbar:!!t.offsetParent};`);
  check('20 Packungstext füllt die Felder und nennt Fehlendes', r?.eins?.join('|')==='368|13,5|7|58,7|' && /Nicht erkannt: Salz/.test(r.f1) && r.sichtbar && r.netz===0, r);
  check('20 Unstimmige Werte werden gemeldet, alte nicht stehen gelassen', /passen nicht zusammen/.test(r?.f2) && r.leer==='' && /Keine Nährwerte/.test(r.f3), r);

  // 21) Teller zusammenstellen
  r = await step(`q('.freeback').click(); const f=q('.prodq'); f.value=''; f.dispatchEvent(new Event('input',{bubbles:true})); const o={vorher:q('.tellertext').textContent};
    f.value='xyz'; f.dispatchEvent(new Event('input',{bubbles:true})); o.gesucht=q('.tellertext').textContent;
    q('.tellerbtn').click();
    const tipp=(r,i,m='')=>q('.teller .chip[data-r="'+r+'"][data-i="'+i+'"][data-m="'+m+'"]').click(), kc=()=>parseInt(q('.teller .ff-calc').textContent.replace('.',''),10);
    q('.freeform .direkt').click(); await sl(30); o.leer=!!q('.teller');
    tipp(0,3); o.pommes=kc(); tipp(2,6); tipp(2,7); o.beide=kc(); tipp(2,7,2); o.vielMayo=kc(); tipp(2,6); o.ohne=kc(); tipp(2,6);
    q('.freeform .direkt').click(); await sl(80); o.db=JSON.stringify(dbNow()); return o;`);
  check('21 Teller: Hinweis passt zur Suche', /Auswärts/.test(r?.vorher) && /Nicht gefunden/.test(r.gesucht), r);
  check('21 Teller: leer wird nichts eingetragen', r?.leer===true, r);
  check('21 Teller: mehrere Soßen mit eigener Menge', r?.pommes===540 && r.beide===800 && r.vielMayo===950 && r.ohne===910, r);
  check('21 Teller: wird wie ein freier Eintrag gespeichert', /Pommes, Mayo, Ketchup \(geschätzt\)/.test(r?.db) && /"kcal":950/.test(r.db), r);

  // 22) Teller scrollt im Fenster, nach unten ziehen schliesst
  r = await step(`q('#mealList [data-add]').click(); await sl(80); q('.tellerbtn').click(); await sl(30);
    const ov=q('#foodOv'), ff=q('#foodOv .freeform'), o={scrollt:ff.scrollHeight>ff.clientHeight, art:getComputedStyle(ff).overflowY};
    ff.scrollTop=200; q('.teller .chip[data-r="3"][data-i="0"][data-m=""]').click(); o.bleibt=ff.scrollTop;
    const wisch=(el,von,bis)=>{ const t=y=>[new Touch({identifier:1,target:el,clientX:100,clientY:y})], ev=(n,y,l)=>el.dispatchEvent(new TouchEvent(n,{touches:l?[]:t(y),changedTouches:t(y),bubbles:true,composed:true,cancelable:true}));
      ev('touchstart',von); ev('touchmove',bis); ev('touchend',bis,true); };
    wisch(q('.teller'),100,300); o.gescrollt=ov.style.display;
    ff.scrollTop=0; wisch(q('.teller'),100,150); await sl(500); o.kurz=ov.style.display; wisch(q('.teller'),100,300); o.gleich=ov.style.display; await sl(500); o.zu=ov.style.display; return o;`);
  check('22 Teller scrollt im Fenster und behält die Stelle beim Antippen', r?.scrollt && r.art==='auto' && r.bleibt===200, r);
  check('22 Nach unten ziehen schließt nur, wenn oben und weit genug', r?.gescrollt==='flex' && r.kurz==='flex' && r.gleich==='flex' && r.zu==='none', r);

  // 23) Trainingsvorlagen: waehlbar, 2 Saetze, je grosser Gruppe hoechstens 8 am Tag
  r = await step(`const o={namen:[], fehler:[]};
    for(let i=0;i<5;i++){ q('#addVorlage').click(); await sl(30); const b=qa('[data-choice]'); o.wahl=b.length; b[i].click(); await sl(80); }
    const neu=dbNow().splits.slice(-5);
    o.namen=neu.map(s=>s.days.length);
    const gross={Brust:/bankdrücken|brustpresse|butterfly/i, Ruecken:/latzug|rudern/i, Beine:/kniebeuge|bein|hip|waden|rumän/i};
    for(const s of neu) for(const d of s.days){ for(const e of d.ex) if(d.ziel?.[e]?.s!==2) o.fehler.push(e);
      for(const [g,re] of Object.entries(gross)) if(d.ex.filter(e=>re.test(e)).length*2>8) o.fehler.push(d.name+' '+g); }
    return o;`);
  check('23 Fünf Vorlagen wählbar mit 2, 3, 5, 5 und 1 Tag', r?.wahl===5 && r.namen.join()==='2,3,5,5,1', r);
  check('23 Jede Übung 2 Sätze, große Gruppen höchstens 8 pro Tag', r?.fehler.length===0, r);

  // 24) Notiz zur Uebung bleibt und ist beim naechsten Mal wieder da
  r = await step(`q('#addVorlage').click(); await sl(30); qa('[data-choice]')[0].click(); await sl(80);
    q('.js-start').click(); await sl(50); q('#startList [data-day]').click(); await sl(150);
    const f=q('.atmerk'), o={da:!!f}; f.value='Sitz auf 4'; f.dispatchEvent(new Event('input',{bubbles:true})); await sl(30);
    o.gespeichert=Object.values(dbNow().exNotes); q('.atclose').click(); q('#trainOv .atcancel').click(); await sl(50); q('#jaOk, .jaok')?.click(); await sl(100);
    q('.js-start').click(); await sl(50); q('#startList [data-day]').click(); await sl(150); o.wieder=q('.atmerk')?.value; return o;`);
  check('24 Notiz zur Übung wird gespeichert und wieder angezeigt', r?.da && r.gespeichert.includes('Sitz auf 4') && r.wieder==='Sitz auf 4', r);

  // 25) Uebungsanleitung: jede Kataloguebung, Bilder im Training und im Katalog
  r = await step(`q('#addVorlage').click(); await sl(30); qa('[data-choice]')[0].click(); await sl(80);
    q('.js-start').click(); await sl(50); q('#startList [data-day]').click(); await sl(150);
    const o={}; q('.atex [data-anl]').click(); await sl(900); o.auf=q('#anlOv').style.display; o.bilder=qa('#anlOv .anl-b svg path').filter(p=>p.getBBox().width>50).length; o.titel=q('#anlTitel').textContent; o.ex=q('.atex').textContent;
    q('#anlOv .anl-zu').click(); o.zu=q('#anlOv').style.display;
    q('#exSearch').value='a'; q('#exSearch').dispatchEvent(new Event('input')); o.ohne=qa('#exlist [data-exmenu]').filter(b=>!b.parentElement.querySelector('[data-anl]')).map(b=>b.dataset.exmenu).filter(n=>!'Laufen|Gehen|Radfahren|Rudergerät|Crosstrainer|Stairmaster|Schwimmen|Seilspringen|Hyrox'.split('|').includes(n)); o.zahl=qa('#exlist [data-anl]').length;
    return o;`);
  check('25 Anleitung im Training zeigt zwei Bilder und schließt wieder', r?.auf==='flex' && r.bilder===2 && r.titel===r.ex && r.zu==='none', r);
  check('25 Im Katalog hat jede mitgelieferte Übung eine Anleitung', r?.zahl>50 && r.ohne.length===0, r);

  // 26) Treffendstes oben, Platz fuer Treffer beim Tippen
  await load({ workouts:[], body:[] });
  r = await step(`window.fetch=async()=>new Response(JSON.stringify({hits:[
      {code:'1',product_name:'Knusprige Kekse mit Herz aus Nutella',lang:'de',brands:['xx:x'],nutriments:{'energy-kcal_100g':500}},
      {code:'2',product_name:'Nutella',lang:'fr',brands:['xx:ferrero'],nutriments:{'energy-kcal_100g':539}},
      {code:'3',product_name:'nutella',lang:'de',nutriments:{'energy-kcal_100g':539}}]}));
    q('#mealList [data-add]').click(); await sl(60); const f=q('.prodq'), tippe=async t=>{ f.value=t; f.dispatchEvent(new Event('input',{bubbles:true})); };
    await tippe('nutella'); await sl(900); const namen=qa('.prodlist .prod .li-t').map(e=>e.textContent), zu=s=>getComputedStyle(q(s)).display==='none';
    const o={namen, platz:zu('#foodOv .foodtitle') && zu('#foodOv .foodacts') && zu('#foodOv .tellerbox')};
    await tippe('nutell'); o.bleibt=qa('.prodlist .prod').length;
    q('.suchmehr [data-zu=freebtn]').click(); await sl(30); o.frei=!!q('.ff-kc') && !q('#foodOv').classList.contains('sucht'); q('.freeback').click(); await tippe(''); o.zurueck=!zu('#foodOv .foodacts'); return o;`);
  check('26 Genauer Name steht oben, Doppelte nur einmal', r?.namen?.[0]?.toLowerCase()==='nutella' && r.namen.length===2, r);
  check('26 Beim Suchen Platz für Treffer, andere Wege bleiben erreichbar', r?.platz && r.bleibt===2 && r.frei && r.zurueck, r);

  // 27) Im Training seitlich wischen wechselt die Uebung
  await load({ workouts:[], body:[] });
  r = await step(`q('#addVorlage').click(); await sl(30); qa('[data-choice]')[0].click(); await sl(80);
    q('.js-start').click(); await sl(50); q('#startList [data-day]').click(); await sl(150);
    const wisch=async (dx,dy=0)=>{ const el=q('#trainOv .atbody'), t=(x,y)=>[new Touch({identifier:1,target:el,clientX:x,clientY:y})], ev=(n,x,y,l)=>el.dispatchEvent(new TouchEvent(n,{touches:l?[]:t(x,y),changedTouches:t(x,y),bubbles:true,composed:true,cancelable:true}));
      ev('touchstart',200,300); ev('touchmove',200+Math.sign(dx)*10,300); ev('touchmove',200+dx,300+dy); await sl(150); ev('touchend',200+dx,300+dy,true); await sl(600); return q('.atcount').textContent.match(/\\d+/)[0]; };
    return [await wisch(-160), await wisch(160), await wisch(160), await wisch(-30), await wisch(-20,200), q('.atex').getAttribute('style')||''];`);
  check('27 Links nächste, rechts vorige Übung, am Ende und bei kurzem Wisch nichts', r?.slice(0,5).join()==='2,1,1,1,1' && !/translate/.test(r[5]), r);

  // 17) Eine Suche: eigene Treffer sofort, Datenbank nach einer Tipp-Pause
  await load({ workouts:[], body:[] });
  r = await step(`const urls=[]; let antwort=()=>new Response(JSON.stringify({products:[{code:'1',product_name:'Haferkeks Spezial',nutriments:{'energy-kcal_100g':450}}]}));
    window.fetch=async u=>{ urls.push(String(u)); return antwort(); };
    const f=q('.prodq'), tippe=async t=>{ f.value=t; f.dispatchEvent(new Event('input',{bubbles:true})); await sl(30); }; const liste=()=>q('.prodlist').textContent;
    q('#mealList [data-add]').click(); for(const t of ['ha','haf','hafer']) await tippe(t);
    const out={beimTippen:urls.length, lokal:/Haferflocken/.test(liste())};
    await sl(1000); out.nachPause=urls.length; out.treffer=/Haferkeks Spezial/.test(liste()) && /Haferflocken/.test(liste()); out.eine=!qa('.prodlist .pickgrp').length && !q('.onlinego');
    f.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true})); await sl(100); out.wiederholt=urls.length;
    antwort=()=>new Response('',{status:429}); await tippe('zimt'); await sl(1000); out.bremse=urls.length; out.text=liste();
    antwort=()=>{throw new TypeError('Failed to fetch');}; await tippe('kaese'); await sl(2500); out.ohneNetz=urls.length-out.bremse; out.text2=liste();
    return out;`);
  check('17 Beim schnellen Tippen keine Anfrage, eigene Treffer sofort', r?.beimTippen===0 && r.lokal, r);
  check('17 Nach der Pause eine Anfrage, alles in einer Liste', r?.nachPause===1 && r.treffer && r.eine && r.wiederholt===1, r);
  check('17 Bei "zu viele Anfragen" kein Nachhaken', r?.bremse===2 && /zu viele|kurz warten/i.test(r.text), r);
  check('17 Ohne Netz höchstens 3 Versuche', r?.ohneNetz===3 && /Keine Verbindung/.test(r.text2), r);
  }
  check('Keine JS-Fehler in den Regressionstests', errors.length === 0, errors);

  console.log(`\n${pass} ok, ${fail} fehlgeschlagen`);

  ws.close();
  chrome.kill();
  server.closeAllConnections(); server.close();
  try { fs.rmSync(userDir, { recursive:true, force:true }); } catch(e){}
  process.exit(fail ? 1 : 0);
}

run().catch(e => { console.error('Testfehler:', e); try{server.close();}catch(_){}; process.exit(2); });
