# Mitgelieferte Dateien

## Bibliotheken

Unveraendert aus den offiziellen Paketen, beide unter Apache-2.0.

| Datei | Paket | Version | Quelle |
|---|---|---|---|
| `xlsx.full.min.js` | SheetJS Community Edition | 0.20.3 | https://cdn.sheetjs.com/ |
| `zxing.min.js` | @zxing/library | 0.21.3 | https://registry.npmjs.org/@zxing/library |

## Uebungsbilder

`uebungen.js` enthaelt die Zeichnungen der Uebungsanleitungen. Quelle, Lizenz
(CC BY-SA 4.0) und Aenderungen stehen in `uebungen.LICENSE.txt`. Welche Uebung
welches Bild bekommt, steht in `ANLEITUNG` in `logbuch.js`.

## Beim Austauschen

`zxing` nur mit Test auf einem echten iPhone aktualisieren: `stopScan()` in
`logbuch.js` greift auf Interna des Lesers zu.
Nach einem Austausch `CACHE` in `sw.js` hochzaehlen, sonst nutzen Handys weiter die
alte gespeicherte Kopie.
