# Logbuch

Trainings- und Ernährungstagebuch als Web-App für den iPhone-Homescreen.
Mit dem Nutzer deutsch und ohne Fachbegriffe sprechen. Produktregeln: `PRODUCT.md`.

## Regeln

- Die App ist nur `logbuch.js`. `index.html` nie von Hand ändern.
- Gespeicherte Daten und alte Backups müssen weiter funktionieren.
- Kein Server, kein Konto.
- Veröffentlichen (Push auf `main`) nur nach ausdrücklichem Ja.

## Befehle

    python tools/rebuild.py     # index.html neu bauen
    node tools/test.mjs         # alle Tests (Chrome nötig)

## Arbeitsablauf

Auf `design` arbeiten. Veröffentlichen: `main` auf `origin/main` vorspulen,
`git merge --no-ff design`, `main` und `design` pushen. GitHub testet und
veröffentlicht danach selbst.

## Orientierung in `logbuch.js`

Sehr groß, nicht am Stück lesen. Die Abschnitte beginnen mit
`/* ---------------- Name ---------------- */`; danach suchen.

## Stolperstellen

- Dateien in `vendor/` behält das Handy, bis `CACHE` in `sw.js` hochgezählt wird.
- Die App liegt in einem Shadow DOM.
- Neue Funktionen bekommen einen Test in `tools/smoke.mjs`.
