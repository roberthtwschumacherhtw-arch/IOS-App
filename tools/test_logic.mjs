// Extrahiert die ECHTEN Funktionen aus logbuch.js und testet Kalorien-Logik, Datumserkennung
// und Datenpruefung. Prueft ausserdem, ob index.html zum Quellcode passt.
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const src = fs.readFileSync(path.join(__dirname, '..', 'logbuch.js'), 'utf8').replace(/\r\n/g, '\n');

// Balancierter Extraktor: ab Startmuster bis zur schließenden Klammer des ersten { oder [.
function grab(startRe){
  const i = src.search(startRe);
  if(i < 0) throw new Error('nicht gefunden: ' + startRe);
  let s = i;
  while(src[s] !== '{' && src[s] !== '[') s++;
  const open = src[s], close = open === '{' ? '}' : ']';
  let depth = 0, k = s;
  for(; k < src.length; k++){
    if(src[k] === open) depth++;
    else if(src[k] === close){ depth--; if(depth === 0){ k++; break; } }
  }
  return src.slice(i, k);
}

const line = re => { const m = src.match(re); if(!m) throw new Error('nicht gefunden: ' + re); return m[0]; };
const fns = ['mittag','tagesSumme','linSlope','empWindow','empiricalCoverage','estimateMaintenance','latestWeight','bmrMifflin','halbeTage',
  'estimateFormula','missingProfileFields','phaseDelta','kcalFloor','flooredTarget','calorieTarget','bodySorted',
  'leseNaehrwerte','pruefziffer','freshDb','ohneLeereSummen','normalizeDb','artVon','artVorschlag','muscleOf','muscleGuess','sessionStats','workSets','satzText'];
const pieces = [
  ...['DEFAULT_EX','DEFAULT_MEALS','DEFAULT_GOALS','CUT_LEVELS','BULK_LEVELS','DEFAULT_NUTRITION','GROUP_ORDER','MUSCLE_RULES','KATALOG','ARTEN','TYPEN'].map(n=>grab(new RegExp('const '+n+'\\s*='))),
  ...[/^const EMP_MIN_WEIGHTS.*$/m, /^const EMP_WINDOW_D.*$/m, /^const ALLTAG_FAKTOR.*$/m, /^const istZeit.*$/m, /^const satzDa.*$/m, /^const iso = .*$/m, /^const num = .*$/m, /^const uid = .*$/m, /^const NUM_SET[\s\S]*?^const NUM_GOAL.*$/m, /^const isDay = .*$/m, /^const excelDay = .*$/m].map(line),
  ...fns.map(n=>grab(new RegExp('function '+n+'\\s*\\('))),
].join(';\n');

const TODAY = '2026-06-21';
// Synthetische Körperdaten: die n Tage VOR heute, Gewicht -0,05 kg/Tag, 2400 kcal.
function makeBody(days){
  const out = [];
  for(let i = days; i >= 1; i--){
    const d = new Date(Date.UTC(2026, 5, 21 - i));
    out.push({ date: d.toISOString().slice(0,10), weight: 80 + i*0.05, kcal: 2400, protein: 160 });
  }
  return out;
}

const api = new Function(`
  let TODAY = '${TODAY}';
  ${pieces};
  let db = freshDb();
  const KAT_GRUPPE = Object.fromEntries(Object.entries(KATALOG).flatMap(([g,l])=>l.map(e=>[e,g])));
  const isWork = x => !x.warm, komma = v => String(v).replace('.',','), e1rm = (w,r) => w*(1+r/30);
  return { db, setBody:b=>db.body=b, setNut:n=>db.nutrition=n, estimateMaintenance, calorieTarget, leseNaehrwerte, pruefziffer, tagesSumme, normalizeDb, artVon, sessionStats, satzText };
`)();

let pass = 0, fail = 0;
function check(name, cond, got){
  if(cond){ pass++; console.log('  ok  ', name); }
  else { fail++; console.log('  FAIL', name, '→ bekam:', JSON.stringify(got)); }
}

// 1) Erhaltungsbedarf bei genug Daten
api.setBody(makeBody(20));
const maint = api.estimateMaintenance();
check('Erhaltungsbedarf ~2785 kcal', Math.abs(maint - 2785) < 5, maint);

// 2) Maintain-Phase = Erhaltungsbedarf
api.setNut({ phase:'maintain', cutLevel:'moderat', bulkLevel:'standard', mode:'auto', manualKcal:null });
const tMaint = api.calorieTarget();
check('Maintain ≈ Erhaltungsbedarf', Math.abs(tMaint.kcal - Math.round(maint)) < 2, tMaint);

// 3) Cut moderat = maint - 450
api.setNut({ phase:'cut', cutLevel:'moderat', bulkLevel:'standard', mode:'auto', manualKcal:null });
const tCut = api.calorieTarget();
check('Cut moderat = maint - 450', tCut.kcal === Math.round(maint) - 450, tCut);

// 4) Cut aggressiv = maint - 800
api.setNut({ phase:'cut', cutLevel:'aggressiv', bulkLevel:'standard', mode:'auto', manualKcal:null });
const tCutA = api.calorieTarget();
check('Cut aggressiv = maint - 800', tCutA.kcal === Math.round(maint) - 800, tCutA);

// 5) Bulk standard = maint + 300
api.setNut({ phase:'bulk', cutLevel:'moderat', bulkLevel:'standard', mode:'auto', manualKcal:null });
const tBulk = api.calorieTarget();
check('Bulk standard = maint + 300', tBulk.kcal === Math.round(maint) + 300, tBulk);

// 6) Ordering Cut < Maintain < Bulk
check('Cut < Maintain < Bulk', tCut.kcal < tMaint.kcal && tMaint.kcal < tBulk.kcal, {c:tCut.kcal,m:tMaint.kcal,b:tBulk.kcal});

// 7) Manueller Modus überschreibt
api.setNut({ phase:'cut', cutLevel:'moderat', bulkLevel:'standard', mode:'manual', manualKcal:2000 });
const tMan = api.calorieTarget();
check('Manuell = 2000 (ignoriert Phase)', tMan.kcal === 2000 && tMan.source === 'manual', tMan);

// 8) Zu wenig Daten → null statt Fantasiewert
api.setBody([{ date:'2026-06-01', weight:80, kcal:2400 }]);
api.setNut({ phase:'cut', cutLevel:'moderat', bulkLevel:'standard', mode:'auto', manualKcal:null });
const tNone = api.calorieTarget();
check('Zu wenig Daten → kcal null', tNone.kcal === null && tNone.reason, tNone);

// 9) Der unfertige heutige Tag darf das Ziel nicht druecken
api.setBody(makeBody(20));
const vorher = api.estimateMaintenance();
api.setBody([...makeBody(20), { date:TODAY, kcal:400 }]);
check('Frühstück heute ändert den Bedarf nicht', api.estimateMaintenance() === vorher, [vorher, api.estimateMaintenance()]);

// 10) Untergrenze
api.setBody(makeBody(20).map(x=>({ ...x, kcal:1600 })));
api.setNut({ phase:'cut', cutLevel:'aggressiv', bulkLevel:'standard', mode:'auto', manualKcal:null });
api.db.sex = 'w'; const fw = api.calorieTarget();
api.db.sex = 'm'; const fm = api.calorieTarget();
check('Untergrenze 1200 (w) / 1500 (m)', fw.kcal===1200 && fm.kcal===1500 && fw.floored && fm.floored, [fw, fm]);
check('Über der Grenze keine Markierung', tCut.floored === false, tCut);

// 13) Datenpruefung laesst gueltige Daten unveraendert
const gut = { ...JSON.parse(JSON.stringify(api.db)), workouts:[{id:'1',sessionId:'s',date:'2026-01-01',exercise:'A',sets:[{w:1,r:2,warm:true}],note:null,day:null,swapped:null}],
  body:[{date:'2026-01-01',weight:80,meals:[{id:'m',name:'Snack',kcal:1}],meas:{waist:80},water:500,note:'x'}], splits:[{id:'s',name:'P',days:[{id:'d',name:'T',ex:['A']}]}],
  customBarcodes:{'123':{name:'B',kc100:1}}, savedMeals:[{id:'x',name:'F',items:[{kc:1}]}], heat:{'2026-01-01':1}, exRest:{A:90}, foodFav:[{name:'C',kc100:1}], lastExport:'2026-01-01' };
const nz = api.normalizeDb(gut);
const sortiert = o => JSON.stringify(o, (k,v)=> v && typeof v==='object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort()) : v);
check('Gültige Daten bleiben vollständig', nz.skipped===0 && sortiert(nz.db)===sortiert(gut), nz);
// 14) Falsch importiertes Excel-Jahr wird repariert und mit dem Tag zusammengefuehrt
const rp = api.normalizeDb({ body:[{date:'2025-12-01',kcal:2000},{date:'+045992-01',weight:80,kcal:1}], workouts:[] });
check('Jahr 45992 wird repariert', rp.db.body.length===1 && rp.db.body[0].weight===80 && rp.db.body[0].kcal===2000, rp.db.body);

// 14a) Geloeschte Mahlzeiten hinterliessen 0 kcal; importierte Summen und echte Eintraege bleiben
const ls = api.normalizeDb({ workouts:[], body:[{date:'2026-01-01',kcal:0,protein:0,meals:[]},{date:'2026-01-02',kcal:2000,protein:0,meals:[]},{date:'2026-01-03',kcal:0,meals:[{id:'m',name:'Snack',kcal:0}]},{date:'2026-01-04',kcal:0}] }).db.body;
check('Leerer Tag zählt nicht als 0 kcal', !('kcal' in ls[0]) && !('protein' in ls[0]) && ls[1].kcal===2000 && ls[2].kcal===0 && ls[3].kcal===0, ls);

// 14a2) Tagessumme: eintragen, Menge aendern, loeschen; importierte Kalorien bleiben
const ts = { kcal:2000 }, mahl = { kcal:100, protein:null, fat:5, carbs:null };
api.tagesSumme(ts, null, mahl); const ts1 = {...ts};
api.tagesSumme(ts, mahl, { kcal:250, protein:null, fat:12, carbs:null }); const ts2 = {...ts};
api.tagesSumme(ts, { kcal:250, protein:null, fat:12, carbs:null }, null); const ts3 = {...ts};
api.tagesSumme(ts, { kcal:9999 }, null);
check('Tagessumme stimmt nach Eintragen, Ändern und Löschen', JSON.stringify([ts1,ts2,ts3])==='[{"kcal":2100,"fat":5},{"kcal":2250,"fat":12},{"kcal":2000,"fat":0}]' && ts.kcal===0, [ts1,ts2,ts3,ts]);

// 14b) Naehrwerte aus erkanntem Packungstext. Erfundene Texte in ueblichen Aufteilungen.
const nw = (name, text, soll) => { const w=api.leseNaehrwerte(text), ist=['kc100','pr100','ft100','cb100','s100'].map(k=>w[k]); check('Packungstext: '+name, JSON.stringify(ist)===JSON.stringify(soll), w); };
nw('zeilenweise', 'Nährwerte je 100 g\nBrennwert 1550 kJ / 368 kcal\nFett 7,0 g\ndavon gesättigte Fettsäuren 1,3 g\nKohlenhydrate 58,7 g\ndavon Zucker 0,7 g\nBallaststoffe 10 g\nEiweiß 13,5 g\nSalz 0,02 g', [368,13.5,7,58.7,0.02]);
nw('mit Portion dahinter', 'Durchschnittliche Nährwerte pro 100 g pro Portion (30 g) %*\nEnergie 2252 kJ 539 kcal 676 kJ 162 kcal 8%\nFett 30,9 g 9,3 g 13%\ndavon gesättigte Fettsäuren 10,6 g 3,2 g 16%\nKohlenhydrate 57,5 g 17,3 g 7%\ndavon Zucker 56,3 g 16,9 g 19%\nEiweiß 6,3 g 1,9 g 4%\nSalz 0,107 g 0,032 g 1%', [539,6.3,30.9,57.5,0.107]);
nw('Portion zuerst', 'pro Portion 30 g pro 100 g\nBrennwert 150 kcal 500 kcal\nFett 6 g 20 g\nKohlenhydrate 18 g 60 g\nEiweiß 3 g 10 g\nSalz 0,3 g 1 g', [500,10,20,60,1]);
nw('spaltenweise', 'Brennwert\nFett\ndavon gesättigte Fettsäuren\nKohlenhydrate\ndavon Zucker\nEiweiß\nSalz\n250 kJ / 59 kcal\n0,2 g\n0,1 g\n4,0 g\n4,0 g\n10,3 g\n0,13 g', [59,10.3,0.2,4,0.13]);
nw('Spalten gehen nicht auf: nichts raten', 'Fett\ndavon gesättigte Fettsäuren\nKohlenhydrate\nEiweiß\nSalz\n59 kcal\n0,2 g\n4,0 g\n10 g', [59,null,null,null,null]);
nw('nur kJ, Leerzeichen und O statt 0', 'Brennwert 1.000 kJ\nFett O,5 g\nKohlenhydrate 12 , 5 g\nEiweiss 3,0g\nSalz <0,01 g', [239,3,0.5,12.5,0.01]);
nw('zweisprachig', 'Energie / Energy 1046 kJ / 250 kcal\nFett / Fat 10 g\ndavon gesättigte / of which saturates 2 g\nKohlenhydrate / Carbohydrate 30 g\ndavon Zucker / of which sugars 5 g\nEiweiß / Protein 8 g\nSalz / Salt 1,2 g', [250,8,10,30,1.2]);
nw('kein Nährwerttext', 'Mindestens haltbar bis 12.03.2027', [null,null,null,null,null]);
check('Prüfziffer erkennt Tippfehler', api.pruefziffer('4006381333931') && !api.pruefziffer('4006381333932') && api.pruefziffer('96385074'), '');

// 14c) Halb eingetragene Tage: jeder dritte Tag nur ein Fruehstueck
const gleich = makeBody(21).map(x=>({ ...x, weight:80, kcal:2500 }));
api.setBody(gleich.map((x,i)=>i%3 ? x : { ...x, kcal:600 }));
check('Halbe Tage drücken den Bedarf nicht', Math.abs(api.estimateMaintenance()-2500)<=100, api.estimateMaintenance());
api.setBody(gleich.map((x,i)=>i%3 ? x : { ...x, kcal:600, voll:true }));
check('Als vollständig markierte Tage zählen', api.estimateMaintenance() < 2000, api.estimateMaintenance());

// 14d) Uebungsarten
const arten = ['Bankdrücken','Klimmzüge','Latzug','Plank','Dips Maschine','Laufen','Rudergerät','Rudern Maschine','Crunches am Kabel'].map(api.artVon).join();
check('Übungsarten werden erkannt', arten==='kg,wdh,kg,zeit,kg,lauf,lauf,kg,kg', arten);
const st = (exercise, sets) => api.sessionStats({ exercise, sets });
const k = st('Klimmzüge', [{w:0,r:8},{w:0,r:11}]), p = st('Plank', [{w:0,r:60}]), l = st('Laufen', [{w:5,r:30},{w:0,r:10}]);
check('Ohne Gewicht zählen Wiederholungen, Plank Sekunden, Laufen Kilometer', k.best===11 && p.best===60 && p.vol===0 && l.best===5 && l.min===40 && l.vol===0, [k,p,l]);
check('Satztext ohne Gewicht', api.satzText('Klimmzüge',{w:0,r:8})==='8 Wdh.' && api.satzText('Plank',{w:0,r:60})==='60 Sek.' && api.satzText('Laufen',{w:5.5,r:30,p:140})==='5,5 km · 30 Min. · Puls 140', api.satzText('Laufen',{w:5.5,r:30,p:140}));

// 15) Ausgelieferte Datei passt zum Quellcode
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const man = JSON.parse(html.match(/<script type="__bundler\/manifest">([\s\S]*?)<\/script>/)[1]);
const js = Object.values(man).find(e=>e.mime==='application/javascript');
check('index.html enthält den aktuellen Code (sonst: python tools/rebuild.py)', zlib.gunzipSync(Buffer.from(js.data,'base64')).toString('utf8') === src, 'abweichend');

console.log(`\n${pass} ok, ${fail} fehlgeschlagen`);
process.exit(fail ? 1 : 0);
