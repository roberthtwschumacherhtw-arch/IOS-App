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

  // Wartet, bis die neu geladene App fertig gestartet ist, statt fest zu schlafen.
  const ready = async () => {
    for(let i=0;i<100;i++){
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

  }
  if(TEIL2){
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

  // 7) Excel
  await load({ workouts:[], body:[] });
  r = await step(`window.XLSX={read:()=>({SheetNames:['a'],Sheets:{a:{}}}),utils:{sheet_to_json:()=>[['Datum','Gewicht','kcal'],[45992,80.5,2400],[45993.5,'80,7',2300]]}};
    await q('#csvFile').onchange({target:{files:[new File(['x'],'a.xlsx')]}}); await q('#csvGo').onclick(); return dbNow().body;`);
  check('7 Excel-Datum und Kommazahl', r?.length===2 && r[0].date==='2025-12-01' && r[0].weight===80.5 && r[1].date==='2025-12-02' && r[1].weight===80.7 && r[1].kcal===2300, r);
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

  // 10) Kalender macht dem Bearbeiten Platz
  const heute = new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
  const MIT = { workouts:[{id:'w1',sessionId:'s1',date:heute,exercise:'Latzug',sets:[{w:50,r:10}],note:null,day:null}], splits:PLAN.splits,
    body:[{date:heute,kcal:100,protein:1,meals:[{id:'m1',name:'Snack',pname:'Keks',text:'Keks — 100 g',kcal:100,protein:1,k100:100,p100:1,g:100}]}] };
  await load(MIT);
  r = await step(`q('#today').click(); await menue('#calDayBody',0); await sl(50); return {kal:q('.calov').style.display, tab:q('#v-log').classList.contains('on'), n:qa('#blocks .block').length};`);
  check('10 Kalender schließt beim Bearbeiten', r?.kal==='none' && r.tab && r.n===1, r);

  // 11) Kein iPhone-Zoom: alle Felder mindestens 16 px
  await load({ ...MIT, nutrition:{mode:'manual'} });
  r = await step(`await menue('#wlist',0); q('#measEdit').click(); q('#foodOv .freebtn').click(); await sl(80);
    return qa('input,select,textarea').filter(i=>i.type!=='file' && parseFloat(getComputedStyle(i).fontSize)<16).map(i=>(i.id||i.className)+' '+getComputedStyle(i).fontSize);`);
  check('11 Alle Eingabefelder haben mindestens 16 px', Array.isArray(r) && r.length===0, r);

  // 12) Eigene Dialoge statt Browser-Fenster
  await load(MIT);
  r = await step(`let alt=0; window.prompt=()=>{alt++; return null;}; const out={};
    const frag=async(btn,wert)=>{ btn.click(); await sl(30); const offen=q('.askinput').closest('.pickov').style.display==='flex'; if(offen){ q(btn.dataset.choice==='3'?'.askdate':'.askinput').value=wert; q('.askok').click(); await sl(80); } return offen; };
    out.menge=(qa('#mealList [data-collapse]').find(b=>b.dataset.collapse==='Snack').click(), await frag(q('[data-medit]'),'50')) && dbNow().body[0].kcal;
    out.split=await frag(q('#addSplit'),'Neu') && dbNow().splits.length;
    out.protein=await frag(q('#nutriEdit'),'2,0/kg') && dbNow().goals.proteinPerKg;
    await menue('#wlist',2); await sl(30); const w=qa('[data-choice]').find(b=>/Push/.test(b.textContent)); if(w){ w.click(); await sl(80); } out.tag=dbNow().workouts[0].day;
    q('#today').click(); q('#calDayBody [data-smenu]').click(); out.datum=await frag(q('[data-choice="3"]'),'2026-01-05') && dbNow().workouts[0].date; q('.calclose').click();
    q('#goalEdit').click(); for(const [f,v] of [['#gSess','4'],['#gSets','12']]){ q(f).value=v; q(f).dispatchEvent(new Event('change')); await sl(50); } q('#goalClose').click(); out.ziele=dbNow().goals.sessions+'/'+dbNow().goals.setsPerMuscle;
    q('#addSplit').click(); await sl(30); q('.askcancel').click(); await sl(50); out.abbruch=dbNow().splits.length;
    return {...out, alt};`);
  check('12 Eingaben laufen über den eigenen Dialog', r && r.menge===50 && r.split===2 && r.protein===2 && r.tag==='Push' && r.datum==='2026-01-05' && r.ziele==='4/12' && r.abbruch===2 && r.alt===0, r);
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
    customBarcodes:{[X]:{name:X,kc100:X}}, goals:{sessions:X,setsPerMuscle:X,kcalTarget:X,proteinTarget:X,proteinPerKg:X,restSec:X}, nutrition:{phase:X,mode:X,manualKcal:X,cutLevel:X,bulkLevel:X}, ui:{theme:X} };
  const RUNDGANG = `const bilder=()=>qa('img').length; let n=0; const schau=async()=>{ await sl(40); n+=bilder(); };
    for(const b of qa('nav button')){ b.click(); await schau(); }
    for(const b of qa('#anSub button')){ b.click(); await schau(); }
    qa('#mealList [data-collapse]').forEach(b=>b.click()); await schau();
    qa('#exlist [data-exg]').map(b=>b.dataset.exg).forEach(g=>qa('#exlist [data-exg]').find(b=>b.dataset.exg===g).click()); await schau();
    q('#today').click(); await schau(); q('.calclose').click(); q('#macroMore').click(); await schau();
    q('#copyDayBtn')?.click(); await schau(); q('#copyOv').style.display='none'; q('#measEdit').click(); await schau(); q('#measOv').style.display='none';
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
    await lade('vendor/xlsx.full.min.js'); const v=XLSX.version; const ws=XLSX.utils.aoa_to_sheet([['Datum','Gewicht'],[new Date(2025,11,1),80.5],['02.12.2025','80,7']]);
    const wb=XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb,ws,'a'); const buf=XLSX.write(wb,{type:'array',bookType:'xlsx'}); delete window.XLSX;
    await q('#csvFile').onchange({target:{files:[new File([buf],'echt.xlsx')]}}); await q('#csvGo').onclick();
    delete window.BarcodeDetector; Object.defineProperty(navigator,'mediaDevices',{configurable:true,value:{getUserMedia:async()=>{throw new Error('keine Kamera');}}});
    q('#foodOv .scanbtn').click(); await sl(700);
    return {v, body:dbNow().body, zx:typeof window.ZXing?.BrowserMultiFormatReader, stream:typeof window.ZXing?.BrowserMultiFormatReader?.prototype.decodeFromStream, fremd:[...document.scripts].map(s=>s.src).filter(s=>/^http/.test(s)&&!s.startsWith(location.origin))};`);
  check('14 Echte Excel-Datei mit aktueller Bibliothek', r?.v==='0.20.3' && r.body?.length===2 && r.body[0].date==='2025-12-01' && r.body[0].weight===80.5 && r.body[1].weight===80.7, r);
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

  // 17) Online-Suche nur auf Wunsch
  await load({ workouts:[], body:[] });
  r = await step(`const urls=[]; let antwort=()=>new Response(JSON.stringify({products:[{code:'1',product_name:'Haferkeks Spezial',nutriments:{'energy-kcal_100g':450}}]}));
    window.fetch=async u=>{ urls.push(String(u)); return antwort(); };
    const f=q('.prodq'), tippe=async t=>{ f.value=t; f.dispatchEvent(new Event('input',{bubbles:true})); await sl(30); }; const liste=()=>q('.prodlist').textContent;
    q('#mealList [data-add]').click(); for(const t of ['ha','haf','hafer']) await tippe(t); await sl(500);
    const out={beimTippen:urls.length, lokal:/Haferflocken/.test(liste())};
    q('.onlinego')?.click(); await sl(100); out.nachTipp=urls.length; out.treffer=/Haferkeks Spezial/.test(liste());
    f.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true})); await sl(100); out.wiederholt=urls.length;
    antwort=()=>new Response('',{status:429}); await tippe('zimt'); f.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true})); await sl(100); out.bremse=urls.length; out.text=liste();
    antwort=()=>{throw new TypeError('Failed to fetch');}; await tippe('kaese'); q('.onlinego').click(); await sl(1600); out.ohneNetz=urls.length-out.bremse; out.text2=liste();
    return out;`);
  check('17 Tippen fragt nichts im Internet an, zeigt aber lokale Treffer', r?.beimTippen===0 && r.lokal, r);
  check('17 Knopf sucht online, gleiche Suche nicht doppelt', r?.nachTipp===1 && r.treffer && r.wiederholt===1, r);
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
