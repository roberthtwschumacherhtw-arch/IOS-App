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
const fns = ['linSlope','empWindow','empiricalCoverage','estimateMaintenance','latestWeight','bmrMifflin','activityFactor',
  'estimateFormula','missingProfileFields','phaseDelta','kcalFloor','flooredTarget','calorieTarget','bodySorted',
  'freshDb','normalizeDb','parseDate','parseDateRaw','xlsxCell','parseCSV'];
const pieces = [
  ...['DEFAULT_EX','DEFAULT_MEALS','DEFAULT_GOALS','CUT_LEVELS','BULK_LEVELS','DEFAULT_NUTRITION','GROUP_ORDER'].map(n=>grab(new RegExp('const '+n+'\\s*='))),
  ...[/^const EMP_MIN_WEIGHTS.*$/m, /^const EMP_WINDOW_D.*$/m, /^const iso = .*$/m, /^const num = .*$/m, /^const uid = .*$/m, /^const NUM_SET[\s\S]*?^const NUM_GOAL.*$/m, /^const isDay = .*$/m, /^const excelDay = .*$/m].map(line),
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
  return { db, setBody:b=>db.body=b, setNut:n=>db.nutrition=n, estimateMaintenance, calorieTarget, normalizeDb, parseDate, xlsxCell, parseCSV };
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

// 11) Datumserkennung
for(const [ein, soll] of [['45992','2025-12-01'],['45992,75','2025-12-01'],['2026-02-03 08:00','2026-02-03'],['3.2.2026','2026-02-03'],['03.02.26','2026-02-03'],['12/31/2025',null],['2026-13-45',null],['quatsch',null]])
  check('Datum "'+ein+'" → '+soll, api.parseDate(ein) === soll, api.parseDate(ein));

// 12) Excel-Zellen bleiben in ihrer Spalte
const z = api.parseCSV('a,b\n' + ['80,5','sagt "hi"'].map(api.xlsxCell).join(','));
check('Zelle mit Komma/Anführungszeichen', z.body[0][0]==='80,5' && z.body[0][1]==='sagt "hi"', z.body);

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

// 15) Ausgelieferte Datei passt zum Quellcode
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const man = JSON.parse(html.match(/<script type="__bundler\/manifest">([\s\S]*?)<\/script>/)[1]);
const js = Object.values(man).find(e=>e.mime==='application/javascript');
check('index.html enthält den aktuellen Code (sonst: python tools/rebuild.py)', zlib.gunzipSync(Buffer.from(js.data,'base64')).toString('utf8') === src, 'abweichend');

console.log(`\n${pass} ok, ${fail} fehlgeschlagen`);
process.exit(fail ? 1 : 0);
