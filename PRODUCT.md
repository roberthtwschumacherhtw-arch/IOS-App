# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Das Logbuch ist für alle gedacht, nicht nur für den Entwickler. Zwei Gruppen
zählen gleich viel:

- **Einsteiger** brauchen einen einfachen Start ohne Vorwissen.
- **Erfahrene Kraftsportler** wollen Tempo und Fachwerte wie RIR und e1RM.

Fachwerte bleiben also vorhanden, sollen aber erklärt werden.

Typische Aufgaben: Sätze während des Trainings eintragen, Mahlzeiten und
Körperwerte über den Tag erfassen, später den Verlauf auswerten.

## Product Purpose

Trainings- und Ernährungstagebuch als Web-App für den iPhone-Homescreen. Es
hält Training, Essen und Körperwerte fest und zeigt, wie sie zusammenhängen.

Erfolg heißt: Das Eintragen geht so schnell, dass man dabei bleibt, und die
Auswertung stützt sich auf die eigenen Messwerte.

## Positioning

- **Alles in einem:** Training, Ernährung und Körperwerte liegen in einer App
  und lassen sich direkt vergleichen, z. B. Kraft gegen Körpergewicht.
- **Gemessenes Kalorienziel:** Der Bedarf wird aus dem echten Gewichtsverlauf
  und den gegessenen Kalorien berechnet. Eine Formel (Mifflin-St-Jeor mal
  Aktivitätsfaktor) springt nur ein, solange zu wenig gemessen wurde.
- **Schnelles Eintragen:** Sätze und Mahlzeiten mit möglichst wenigen
  Handgriffen, auch mitten im Training.

## Operating Context

- Gestartet vom Homescreen des iPhones, installiert über Safari.
- Offline nutzbar. Internet brauchen nur die Online-Produktsuche und das
  Nachschlagen neuer Barcodes (Open Food Facts).
- Die Lauf-Ansicht lädt Kartenbilder von OpenStreetMap; der Server erfährt die ungefähre Gegend. Die Strecke selbst bleibt auf dem Gerät (und steht im Backup).
- Alle Einträge liegen nur im Browser des Geräts. Wer die App oder die
  Safari-Daten löscht, verliert sie ohne Backup.
- Veröffentlicht über GitHub Pages. Ein Push auf `main` geht nach
  bestandenen Tests online.

## Capabilities and Constraints

Vorhandene Funktionen, nach Tabs:

- **Training:** Einheiten loggen (aktives Training oder klassisch),
  Pausentimer, Wochenziele, letzte Einheiten, Übungen ohne Gewicht, nach Zeit und Ausdauer,
  Einheitsarten Kraft, Ausdauer und Hyrox mit eigenem Wochenziel, „Lauf starten“, Hyrox-Uhr mit Stationszeiten
- **Plan:** Splits, Trainingstage, geführter Plan-Assistent (Kraft, Ausdauer, Hyrox), Übungskatalog
- **Körper:** Mahlzeiten, Makros, Lebensmittelsuche, Barcode-Scan,
  Ernährungsziel, Wasser und Kreatin, Gewicht, Schlaf und Tagesform
- **Analyse:** Körper, Kraft, Ernährung
- **Einstellungen:** Darstellung, Profil, Backup, CSV-Export

Fest gesetzt:

- Vorhandene Einträge und exportierte Backups müssen nach jeder Änderung
  weiter funktionieren.
- Kein eigener Server, kein Konto, keine Anmeldung.

Arbeitsregeln:

- Für Änderungen an der App nur `logbuch.js` bearbeiten.
- Danach `index.html` mit `python tools/rebuild.py` neu bauen, nie von Hand
  ändern.
- Testen mit `node tools/test.mjs`.

Offen, nicht fest gesetzt:

- Aufteilung in die fünf Tabs und die heutigen Abläufe dürfen sich ändern.

## Brand Commitments

Der Name „Logbuch“ und die deutsche Oberfläche bleiben vorerst. Beides kann
später geändert werden.

## Evidence on Hand

- Laufende App: `index.html`, erzeugt aus `logbuch.js`
- Automatische Tests: `tools/test_logic.mjs`, `tools/smoke.mjs`
- App-Icons: `ICON180` und `ICON512` in `logbuch.js`

Nutzerstimmen, Nutzerzahlen und Studien liegen nicht vor. Nichts davon
erfinden.

## Product Principles

1. **Eintragen geht vor.** Jeder zusätzliche Handgriff beim Loggen braucht
   einen guten Grund.
2. **Einfach anfangen, tief gehen können.** Einsteiger kommen ohne Vorwissen
   los, Erfahrene verlieren keine Fachwerte.
3. **Messen vor Schätzen.** Eigene Messwerte haben Vorrang, Schätzungen sind
   als solche erkennbar.
4. **Einträge sind unantastbar.** Keine Änderung darf alte Daten oder Backups
   unbrauchbar machen.
5. **Zusammenhänge zeigen.** Training, Ernährung und Körper werden gemeinsam
   ausgewertet.

## Accessibility & Inclusion

Grundlagen: gut lesbar und gut antippbar. Ein formaler Standard wie WCAG ist
nicht vorgegeben.
