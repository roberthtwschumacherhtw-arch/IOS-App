# Roadmap Logbuch

Geschrieben am 22.12.2026 zum Codestand `7906560`. Am 23.12.2026 nur die Punkte 1, 3,
4, 8, 9 und 12 nachgeführt, die übrigen sind seitdem nicht neu geprüft.

Seitdem außerdem dazugekommen: Teller zusammenstellen, Trainingsvorlagen, Notiz zur
Übung, Übungsanleitungen mit Bildern, Fenster nach unten wegziehen.

## Ziel

In einem Jahr ist Logbuch öffentlich und kostenlos, und auch Fremde kommen damit
gut zurecht. Heute nutzen es Robert und Bekannte, alle auf dem iPhone.

Fest bleibt: kein eigener Server, kein Konto. Einträge und Fotos bleiben auf dem
Gerät. Nur Suchbegriffe und Barcodes gehen an Open Food Facts.

## Worauf das beruht

- **Gespräch mit Robert:** Es nerven Training eintragen, Essen eintragen und die
  Auswertung. Als konkretes Beispiel kam nur „Produkt nicht gefunden“, wegen
  unbekannter Barcodes und leerer Textsuche. Gewünscht sind Nährwerte per Foto,
  Teilen, mehr fürs Training und automatische Schritte.
- **Geprüft:** Code, README, Commits und alle Tests (alle grün). Fehler mit
  „nachgestellt“ wurden in Chrome mit erfundenen Daten ausgelöst.
- **Nicht geprüft:** ein echtes iPhone. Die Bekannten wurden nicht befragt,
  Nutzerzahlen gibt es nicht.

Nutzen, Aufwand und Risiko sind Einschätzungen, keine Messwerte. Risiko meint,
was beim Umsetzen schiefgehen kann oder noch unklar ist.

Am 25.12.2026 gebaut und veröffentlicht: Punkte 5 und 6, Punkt 2 ohne den entfernten CSV-Import
(Prüfung auf echtem iPhone offen), Ausdauer aus Punkt 15, Kreatin, Schlaf und Tagesform.
Entfernt: CSV- und Excel-Import, Umfänge, Schritte (damit ist Punkt 12 hinfällig). Alte Werte bleiben gespeichert.

---

## Jetzt

### 1. Ein Training geht beim Speichern nie verloren

**Umgesetzt am 22.12.2026**, veröffentlicht am 23.12.2026.

Nutzen hoch · Aufwand klein · Risiko klein

Vorher (nachgestellt): War der Speicher voll, meldete die App zwar einen Fehler,
löschte aber trotzdem den Entwurf und zeigte den Abschluss. Nach dem Neustart war
das Training weg.

Grenze: Ist der Speicher so voll, dass nicht einmal der Entwurf hineinpasst, bleiben
die Sätze nur bei offener App erhalten. Die App warnt dann.

**Fertig, wenn**
- nach einem fehlgeschlagenen Speichern alle Sätze noch da sind, auch nach einem
  Neustart,
- kein Abschlussbild erscheint, solange nichts gespeichert ist,
- ein automatischer Test genau diesen Fall prüft.

### 2. Backup und Import sind ehrlich

Nutzen hoch · Aufwand klein · Risiko mittel (Dateien speichern verhält sich auf dem iPhone anders)

Nachgestellt: Ein Backup gilt als erledigt, auch wenn keine Datei entstanden ist.
Die Erinnerung verschwindet dann 30 Tage lang. Der CSV-Import überschreibt
vorhandenes Gewicht und Kalorien ohne Rückfrage.

**Fertig, wenn**
- das Backup erst nach Bestätigung durch den Nutzer als erledigt gilt,
- auf einem echten iPhone ein Backup gespeichert und wieder eingespielt wurde,
- der CSV-Import vorher zeigt, wie viele Tage neu sind und wie viele
  überschrieben würden, und man abbrechen kann,
- alte Backups weiter funktionieren und Tests beides abdecken.

### 3. Die Textsuche findet Produkte

**Umgesetzt am 22.12.2026**, veröffentlicht am 23.12.2026. **Offen:** die Liste der 20
Produkte von Robert und Bekannten. Eine Probe mit 16 selbst gewählten Begriffen
brachte bei 15 passende Produkte ganz oben. Bei „kölln haferflocken“ kamen
Haferflocken anderer Marken. Fällt die neue Suche aus, versucht die App die alte.

Nutzen hoch · Aufwand mittel · Risiko mittel (fremder Dienst, anderes Datenformat)

Logbuch nutzt die alte Suche von Open Food Facts. Bei einer Stichprobe am
22.12.2026 kam bei 5 von 6 Anfragen Fehler 503, der sechste Versuch lieferte
zuerst unpassende Produkte. Die neuere Suche desselben Anbieters antwortete bei
allen 3 Anfragen und fand deutsche Produkte. Das ist nur eine kleine Stichprobe.

**Fertig, wenn**
- eine feste Liste von 20 Produkten, die Robert und Bekannte wirklich essen,
  geprüft ist und mindestens 16 davon unter den ersten 5 Treffern stehen,
- deutsche Produkte vor fremdsprachigen kommen,
- bei einem Ausfall eine klare Meldung und „Frei eintragen“ erscheinen,
- online nie bei jedem Buchstaben gesucht wird, sondern erst nach einer Tipp-Pause
  (seit 23.12.2026, vorher nur auf Knopfdruck).

### 4. Unbekannte Barcodes kosten nur einmal Mühe

**Umgesetzt am 22.12.2026**, veröffentlicht am 23.12.2026. **Offen:** die 10 Barcodes aus
dem Alltag, die bisher nicht gefunden wurden.

Nutzen hoch · Aufwand mittel · Risiko klein

Die App sagt auch dann „Kein Produkt gefunden“, wenn das Produkt bekannt ist und
nur die kcal-Angabe fehlt (aus dem Code, nicht nachgestellt). Name und übrige Werte
gehen dabei verloren. Wie oft das vorkommt, ist offen.

**Fertig, wenn**
- die App „unbekannt“ und „bekannt, aber Nährwerte fehlen“ unterscheidet,
- vorhandene Angaben schon ausgefüllt sind und kJ in kcal umgerechnet wird,
- ein selbst eingetragenes Produkt beim nächsten Scan sofort erscheint und sich
  später korrigieren lässt,
- 10 bisher nicht gefundene Barcodes aus dem Alltag geprüft und die Ursachen
  notiert sind.

### 5. Halb eingetragene Tage verfälschen das Kalorienziel nicht

Nutzen hoch · Aufwand mittel · Risiko mittel (ändert eine zentrale Berechnung)

Nachgestellt: Bei gleichbleibendem Gewicht und 2.500 kcal am Tag stimmt das Ziel.
Steht an jedem dritten Tag nur ein Frühstück mit 600 kcal, sinkt es auf
1.867 kcal. Jemand würde also zu wenig essen, nur weil Einträge fehlen.

**Fertig, wenn**
- unvollständige Tage erkannt oder markiert werden und nicht in den Bedarf zählen,
- das Ziel im Beispiel oben höchstens 100 kcal von 2.500 abweicht,
- die App zeigt, wie viele Tage sie verwendet und welche sie auslässt,
- Fastentage und bewusst niedrige Tage weiter zählen können,
- Tests alle Fälle abdecken.

---

## Als Nächstes

### 6. Übungen ohne Gewicht und nach Zeit

Nutzen hoch · Aufwand mittel · Risiko mittel (neue Felder, alte Daten müssen passen)

Nachgestellt: Klimmzüge brauchen eine kg-Eingabe, der Vorschlag lautet „1,25 kg“,
und die Analyse wertet nichts aus. Für Plank gibt es keine Zeit.

**Fertig, wenn** Klimmzüge ohne kg und Plank in Sekunden gehen, der Vorschlag mehr
Wiederholungen oder Zeit nennt, die Analyse den Fortschritt zeigt und alte Einheiten
unverändert bleiben.

### 7. Eigene Pausenzeit je Übung

Nutzen mittel · Aufwand klein · Risiko klein

Die Berechnung ist schon vorbereitet, es fehlt nur die Einstellung.

**Fertig, wenn** sich die Pause je Übung im Training einstellen lässt, im Backup
steht und beim Umbenennen der Übung erhalten bleibt.

### 8. Produkte, Mahlzeiten und Pläne teilen

**Umgesetzt am 22.12.2026**, veröffentlicht am 23.12.2026. **Offen:** Verschicken und
Öffnen der Datei auf einem echten iPhone.

Nutzen hoch · Aufwand mittel · Risiko mittel (fremde Dateien)

Heute gibt es nur das ganze Backup, und das ersetzt alles. Geteilte Barcodes helfen
auch bei Punkt 4.

**Fertig, wenn** man einzelne Produkte, Mahlzeiten oder Pläne als Datei weitergibt,
der Empfänger vorher sieht, was dazukommt, nichts überschrieben wird, keine
persönlichen Werte in der Datei stehen und eine manipulierte Datei keinen Schaden
anrichtet.

### 9. Nährwerte per Foto, nur auf dem Gerät

**Versuchsfassung seit 22.12.2026**, veröffentlicht am 23.12.2026. Die Texterkennung
übernimmt das iPhone selbst („Text scannen“ im Textfeld oder Text aus einem Foto
kopieren), Logbuch ordnet die Werte zu. So muss die App keine eigene
Texterkennung laden. **Offen:** der Versuch mit 20 Packungen unten. Bisher sind nur
erfundene Packungstexte getestet, kein echtes Foto.

Nutzen hoch · Aufwand groß · Risiko hoch (Genauigkeit, Tempo und Größe unklar)

Zuerst ein kleiner Versuch, dann entscheiden.

**Versuch fertig, wenn** 20 echte Packungen auf einem iPhone getestet sind und
feststeht, wie oft kcal, Protein, Fett und Kohlenhydrate stimmen und wie lange es
dauert. Weiter geht es nur, wenn bei mindestens 16 von 20 alle vier Werte stimmen.

**Funktion fertig, wenn** kein Foto das Gerät verlässt, jeder Wert vor dem Speichern
geprüft werden kann und es offline geht.

### 10. Bereit für Fremde

Nutzen hoch (für das Ziel) · Aufwand mittel · Risiko mittel (rechtliche Fragen)

In der App fehlen Datenschutzhinweise und ein vollständiger Quellenhinweis für Open
Food Facts, im Projekt eine Lizenz.

**Fertig, wenn**
- Datenschutz, Quelle mit Link und Kontakt in der App stehen und geklärt ist,
  welche Angaben rechtlich nötig sind,
- entschieden ist, ob und unter welcher Lizenz der Code steht,
- drei Personen, die Logbuch nicht kennen, ohne Hilfe installieren, ein Training
  und eine Mahlzeit eintragen und ein Backup speichern,
- ihre Stolperstellen notiert und in diese Roadmap eingeordnet sind.

### 11. Tests für die neuen Kernfunktionen

Nutzen mittel · Aufwand mittel · Risiko klein

Ohne eigene Tests sind bisher unter anderem Gewichtsvorschlag, Rekorde, nächster
Trainingstag, Tag kopieren, CSV-Export und Übungen umbenennen.

**Fertig, wenn** jede dieser Funktionen mindestens einen Normalfall und einen
Grenzfall als Test hat und GitHub bei einem Fehler nichts veröffentlicht.

---

## Später

### 12. Schritte aus Apple Health

**Umgesetzt und veröffentlicht am 23.12.2026.** Ob es auf dem iPhone mit zwei
Fingertipps geht, ist nicht geprüft.

Nutzen mittel · Aufwand mittel · Risiko hoch. Web-Apps haben keinen direkten Zugriff
auf Apple Health. Denkbar ist ein Kurzbefehl, der die Zahl kopiert, und ein Knopf
„Einfügen“ in Logbuch.

**Fertig, wenn** ein iPhone-Nutzer die Schritte mit höchstens zwei Fingertipps
übernimmt und eine Anleitung dafür in der Hilfe steht. Gelingt das im Versuch nicht,
wandert der Punkt zu „Bewusst nicht“.

### 13. Mehr Platz für viele Jahre

Nutzen mittel · Aufwand groß · Risiko hoch (Umzug aller Daten). Drei Jahre mit sehr
vielen Einträgen ergaben im Test 3,3 MB. Üblich sind rund 5 MB Platz, die Grenze auf
dem iPhone ist nicht geprüft.

**Fertig, wenn** zehn Jahre Testdaten passen, der Umzug automatisch läuft, bei einem
Abbruch nichts verloren geht und alte Backups weiter funktionieren.
**Früher angehen**, sobald ein Nutzer 3 MB erreicht.

### 14. Zwei offene Fenster überschreiben sich nicht

Nutzen klein · Aufwand klein · Risiko klein. Nachgestellt: Das ältere Fenster löscht
Einträge des neueren.

**Fertig, wenn** ein Eintrag aus Fenster A nach dem Speichern in Fenster B noch da ist.

### 15. Supersätze und Ausdauer

Nutzen unklar · Aufwand groß · Risiko mittel.

**Fertig, wenn** sich zwei Übungen im Wechsel und Ausdauer mit Zeit und Strecke
eintragen und auswerten lassen. Erst beginnen, wenn mindestens zwei Nutzer es brauchen.

### 16. Code in kleinere Dateien aufteilen

Nutzen klein · Aufwand groß · Risiko mittel. `logbuch.js` hat rund 6.800 Zeilen.
Erst nach Punkt 11, sonst fehlt das Sicherheitsnetz.

**Fertig, wenn** Training, Essen, Analyse und Speicherung getrennte Dateien haben, die
App sich gleich verhält und alle Tests grün sind.

---

## Bewusst nicht

Hier gibt es nichts fertigzustellen. Stattdessen steht dabei, wann wir neu entscheiden.

| Was | Warum | Neu entscheiden, wenn |
|---|---|---|
| Server, Konto, automatische Cloud-Sicherung | feste Vorgabe, dazu Kosten und Pflichten | Robert die Vorgabe selbst ändert |
| Fotos an einen KI-Dienst schicken | Fotos bleiben auf dem Gerät | Robert die Vorgabe selbst ändert |
| Eigene Android-Anpassung | alle nutzen iPhones | jemand mit Android die App regelmäßig nutzen will |
| App Store, Abo oder Verkauf | Ziel ist kostenlos und einfach | ein wichtiger Wunsch als Web-App nachweislich nicht geht |
| Freunde, Ranglisten, Feed | braucht Server und Konten | der Server-Grundsatz fällt |
| Weiteres großes Redesign | gerade erst neu gestaltet | der Test aus Punkt 10 klare Hürden zeigt |

---

## Bewertung im Überblick

Reihenfolge: zuerst Datenverlust und falsche Werte, dann genannte Probleme, dann
Wünsche. Abweichungen sind möglich, wenn ein Punkt einen anderen voraussetzt.

| Nr. | Punkt | Nutzen | Aufwand | Risiko | Anlass |
|---|---|---|---|---|---|
| 1 | Training geht nie verloren | hoch | klein | klein | Fehler |
| 2 | Backup und Import | hoch | klein | mittel | Datensicherheit |
| 3 | Textsuche | hoch | mittel | mittel | genanntes Problem |
| 4 | Barcodes | hoch | mittel | klein | genanntes Problem |
| 5 | Kalorienziel | hoch | mittel | mittel | Fehler |
| 6 | Ohne Gewicht, nach Zeit | hoch | mittel | mittel | Fehler und Wunsch |
| 7 | Pause je Übung | mittel | klein | klein | Wunsch |
| 8 | Teilen | hoch | mittel | mittel | Wunsch |
| 9 | Nährwerte per Foto | hoch | groß | hoch | Wunsch |
| 10 | Bereit für Fremde | hoch | mittel | mittel | Ziel |
| 11 | Tests | mittel | mittel | klein | Technik |
| 12 | Schritte | mittel | mittel | hoch | Wunsch |
| 13 | Mehr Speicherplatz | mittel | groß | hoch | Datensicherheit |
| 14 | Zwei Fenster | klein | klein | klein | Fehler |
| 15 | Supersätze, Ausdauer | unklar | groß | mittel | Idee |
| 16 | Code aufteilen | klein | groß | mittel | Technik |
