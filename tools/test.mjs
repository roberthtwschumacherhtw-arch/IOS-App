// Alle Tests mit einem Befehl:  node tools/test.mjs
// Prueft Logik, Quelle (logbuch.js) und fertige index.html. Die Teile sind
// unabhaengig und laufen zu fuenft gleichzeitig.
import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const TEILE = [1,2,3,4,5].map(n => 'teil' + n);
const offen = [
  ['Logik', 'test_logic.mjs'],
  ...TEILE.map(t => ['index.html ' + t, 'smoke.mjs', 'bundle', t]),
  ...TEILE.map(t => ['Quelle ' + t, 'smoke.mjs', t]),
];
let kaputt = 0;

function starte([name, datei, ...args]){
  return new Promise(fertig => {
    let out = '';
    const p = spawn(process.execPath, [path.join(DIR, datei), ...args]);
    p.stdout.on('data', d => out += d); p.stderr.on('data', d => out += d);
    p.on('close', code => {
      const zeile = out.match(/\d+ ok, \d+ fehlgeschlagen/)?.[0] || 'abgebrochen';
      console.log((code ? 'FEHLER  ' : 'ok      ') + name + ': ' + zeile);
      if(code){
        kaputt++;
        const grund = out.split('\n').filter(l => l.trim() && !/^  ok /.test(l)).join('\n');
        console.log(grund);
        // Auf GitHub den Grund direkt auf der Uebersichtsseite des Laufs zeigen
        if(process.env.GITHUB_ACTIONS) console.log('::error title=' + name + '::' + grund.slice(0, 3000).replace(/%/g, '%25').replace(/\r/g, '').replace(/\n/g, '%0A'));
      }
      fertig();
    });
  });
}
await Promise.all(Array.from({ length: 5 }, async () => { while(offen.length) await starte(offen.shift()); }));
console.log(kaputt ? '\n' + kaputt + ' Testteil(e) fehlgeschlagen' : '\nAlles in Ordnung');
process.exit(kaputt ? 1 : 0);
