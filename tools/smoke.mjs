// Boot-/Smoke-Test: rendert die App in echtem Chrome (headless) via DevTools-Protokoll.
//   node tools/smoke.mjs          → Quelle (logbuch.js ueber harness.html)
//   node tools/smoke.mjs bundle   → ausgelieferte index.html
// Zusatz teil1 / teil2 / teil3 startet nur diesen Teil. Die Teile sind unabhaengig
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
const nur = process.argv.find(a => /^teil[123]$/.test(a));
const TEIL1 = !nur || nur==='teil1', TEIL2 = !nur || nur==='teil2', TEIL3 = !nur || nur==='teil3';
console.log('Seite:', PAGE);
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
let PORT = 0, DBG = 0;   // vom System vergeben, damit mehrere Laeufe parallel gehen

const MIME = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.json':'application/json' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if(p === '/') p = PAGE;
  if(p === '/tools/sw.js') p = '/sw.js';   // die Harness-Seite liegt eine Ebene tiefer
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
  ]);

  // Auf DevTools-Endpoint warten
  let wsUrl = null;
  for(let i=0;i<50 && !wsUrl;i++){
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
    if(m.id && cdp._pending?.has(m.id)){ cdp._pending.get(m.id)(m.result); cdp._pending.delete(m.id); }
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
  check('Custom Element + Nav gerendert (5 Tabs)', navCount === 5, navCount);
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
  check('App startet mit altem Backup (Migration)', navCount2 === 5, navCount2);
  check('Keine JS-Fehler nach Migration', errors.length === 0, errors);

  // --- Test C: Regressionen Phase 1 ---
  const PRE = `
    const R=document.querySelector('logbuch-app').shadowRoot, q=s=>R.querySelector(s), qa=s=>[...R.querySelectorAll(s)];
    const sl=ms=>new Promise(r=>setTimeout(r,ms)); const dbNow=()=>JSON.parse(localStorage.getItem('logbuch.v1'));
    const tag=n=>{const d=new Date();d.setDate(d.getDate()+n);return new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);};
    window.confirm=()=>true; window.prompt=()=>null; HTMLAnchorElement.prototype.click=function(){};
    const imp=o=>q('#impJson').onchange({target:{files:[new File([typeof o==='string'?o:JSON.stringify(o)],'b.json')],value:''}});`;
  const step = async body => {
    const r = await cdp(ws, 'Runtime.evaluate', { expression: `(async()=>{${PRE}\n${body}})()`, returnByValue:true, awaitPromise:true });
    return r.exceptionDetails ? { fehler: r.exceptionDetails.exception?.description } : r.result.value;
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
  await step(`q('#wlist [data-edit]').click(); await sl(100);`);
  await reload();
  r = await step(`await sl(800); await q('#saveW').onclick(); return dbNow().workouts;`);
  check('1 Bearbeitung überlebt Neustart ohne Dublette', r?.length===1 && r[0].date==='2026-01-05' && r[0].day==='Pull', r);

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
  r = await step(`q('#foodOv .freebtn').click(); await sl(80); const banner=!!q('.missbanner'); q('.ff-name').value='Brot'; q('.ff-kc').value='400'; q('.ff-add').click(); await q('#foodOv .cartgo').onclick();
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
  r = await step(`const scan=async f=>{ window.fetch=f; q('.scancode').value='4000000000009'; q('.scango').click(); await sl(1700); return {t:q('.freeform').textContent, nochmal:!!q('.missretry'), detail:q('.proddetail').textContent}; };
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
  r = await step(`q('#today').click(); q('[data-cedit]').click(); await sl(50); return {kal:q('.calov').style.display, tab:q('#v-log').classList.contains('on'), n:qa('#blocks .block').length};`);
  check('10 Kalender schließt beim Bearbeiten', r?.kal==='none' && r.tab && r.n===1, r);

  // 11) Kein iPhone-Zoom: alle Felder mindestens 16 px
  await load({ ...MIT, nutrition:{mode:'manual'} });
  r = await step(`q('#wlist [data-edit]').click(); q('#measEdit').click(); q('#foodOv .freebtn').click(); await sl(80);
    return qa('input,select,textarea').filter(i=>i.type!=='file' && parseFloat(getComputedStyle(i).fontSize)<16).map(i=>(i.id||i.className)+' '+getComputedStyle(i).fontSize);`);
  check('11 Alle Eingabefelder haben mindestens 16 px', Array.isArray(r) && r.length===0, r);

  // 12) Eigene Dialoge statt Browser-Fenster
  await load(MIT);
  r = await step(`let alt=0; window.prompt=()=>{alt++; return null;}; const out={};
    const frag=async(btn,wert)=>{ btn.click(); await sl(30); const offen=q('.askinput').closest('.pickov').style.display==='flex'; if(offen){ q('.askinput').value=wert; q('.askok').click(); await sl(80); } return offen; };
    out.menge=(qa('#mealList [data-collapse]').find(b=>b.dataset.collapse==='Snack').click(), await frag(q('[data-medit]'),'50')) && dbNow().body[0].kcal;
    out.split=await frag(q('#addSplit'),'Neu') && dbNow().splits.length;
    out.protein=await frag(q('#nutriEdit'),'2,0/kg') && dbNow().goals.proteinPerKg;
    q('#wlist [data-assign]').click(); await sl(30); const w=qa('[data-choice]').find(b=>/Push/.test(b.textContent)); if(w){ w.click(); await sl(80); } out.tag=dbNow().workouts[0].day;
    q('#today').click(); out.datum=await frag(q('[data-cmove]'),'05.01.2026') && dbNow().workouts[0].date; q('.calclose').click();
    q('#goalEdit').click(); await sl(30); q('.askinput').value='4'; q('.askok').click(); await sl(80); q('.askinput').value='12'; q('.askok').click(); await sl(80); out.ziele=dbNow().goals.sessions+'/'+dbNow().goals.setsPerMuscle;
    q('#addSplit').click(); await sl(30); q('.askcancel').click(); await sl(50); out.abbruch=dbNow().splits.length;
    return {...out, alt};`);
  check('12 Eingaben laufen über den eigenen Dialog', r && r.menge===50 && r.split===2 && r.protein===2 && r.tag==='Push' && r.datum==='2026-01-05' && r.ziele==='4/12' && r.abbruch===2 && r.alt===0, r);
  }
  check('Keine JS-Fehler in den Regressionstests', errors.length === 0, errors);

  console.log(`\n${pass} ok, ${fail} fehlgeschlagen`);

  ws.close();
  chrome.kill();
  server.close();
  try { fs.rmSync(userDir, { recursive:true, force:true }); } catch(e){}
  process.exit(fail ? 1 : 0);
}

run().catch(e => { console.error('Testfehler:', e); try{server.close();}catch(_){}; process.exit(2); });
