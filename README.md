# Logbuch

Trainings- und Ernährungstagebuch als Web-App für den iPhone-Homescreen.

**App öffnen:** https://roberthtwschumacherhtw-arch.github.io/IOS-App/
In Safari auf „Teilen“ → „Zum Home-Bildschirm“ tippen.

## Deine Daten

Alles liegt nur im Browser deines Handys, nicht auf einem Server und nicht in
diesem Repository. Wer die App oder die Safari-Daten löscht, verliert auch die
Einträge. Deshalb regelmäßig unter **Einstellungen** ein Backup exportieren,
vor jedem Update sowieso.

Internet braucht nur die Online-Produktsuche und das Nachschlagen neuer
Barcodes (Open Food Facts). Übertragen werden dabei der Suchbegriff oder der
Barcode.

Unter **Einstellungen → Teilen** lassen sich eigene Produkte, Mahlzeiten und Pläne
als Datei weitergeben. Einträge und Körperwerte sind darin nicht enthalten. Beim
Öffnen kommt nur etwas dazu, nichts wird ersetzt.

## Etwas ändern

1. `logbuch.js` bearbeiten. Das ist die einzige Quelle der App.
2. `index.html` neu bauen: `python tools/rebuild.py`
3. Testen: `node tools/test.mjs`
4. Committen und auf `main` pushen.

`index.html` nie von Hand ändern, sie wird aus `logbuch.js` erzeugt.
Nötig sind Python 3, Node.js ab Version 22 und Google Chrome. Alle Befehle
laufen im Ordner dieses Repositorys.

## Was GitHub automatisch macht

Bei jedem Push baut GitHub die App und testet sie. Auf `main` geht sie danach
online, aber nur, wenn alle Tests grün sind. Den Stand zeigt der Reiter
**Actions**.

Einmalig einstellen: **Settings → Pages → Source → „GitHub Actions“**. Steht
dort „Deploy from a branch“, veröffentlicht GitHub zusätzlich ungetestet.

Neue Funktion gefahrlos ausprobieren: in einen anderen Branch pushen. Dort wird
nur getestet, nichts veröffentlicht.

## Aufbau

| Datei | Zweck |
|---|---|
| `logbuch.js` | Die ganze App: Aussehen, Oberfläche, Logik |
| `index.html` | Fertige App, erzeugt aus `logbuch.js` |
| `sw.js` | Offline-Betrieb |
| `vendor/` | Barcode-Scanner, Excel-Import, Übungsbilder, siehe `vendor/README.md` |
| `tools/rebuild.py` | Baut `index.html` |
| `tools/makeicon.py` | Zeichnet das App-Icon und baut es in `logbuch.js` ein |
| `tools/test.mjs` | Startet alle Tests |
| `tools/test_logic.mjs` | Tests für Berechnungen und Datenprüfung |
| `tools/smoke.mjs` | Tests der App in echtem Chrome |
| `tools/harness.html` | Leere Seite, in der die Tests `logbuch.js` laden |
| `PRODUCT.md` | Für wen die App ist und was fest gilt |
| `ROADMAP.md` | Was als Nächstes kommt |
| `CLAUDE.md` | Arbeitsregeln für Claude Code |

## Auf dem iPhone prüfen

Das können die automatischen Tests nicht:

- Barcode scannen
- Nährwerte mit „Text scannen“ von einer Packung einlesen
- Geteilte Datei verschicken und öffnen
- Bildschirm bleibt im Training an, Pausenton kommt
- Beim Tippen in ein Feld zoomt das Bild nicht
- Start im Flugmodus
