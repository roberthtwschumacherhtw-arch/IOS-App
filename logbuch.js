(function(){
const PALETTE_CSS = `
/* ===================================================================
   DESIGN-TOKENS — einzige Quelle für Farben, Radien und Schriften.

   Um das Erscheinungsbild der GESAMTEN App zu ändern, muss nur dieser
   Block angefasst werden. Der restliche CSS-Code und alle zur Laufzeit
   erzeugten Charts referenzieren ausschließlich diese Variablen.
   Eine neue Palette (z. B. aus Claude Design) wird hier eingesetzt —
   sonst nirgends.

   Flächen      --bg      Seitenhintergrund
                --card    Kartenfläche
                --field   Eingabefelder
                --line    Rahmen und Trennlinien
                --grid    Chart-Gitter und Papierraster
   Text         --ink     Primärtext
                --ink-60  Sekundärtext
                --ink-30  Tertiärtext, inaktive Icons
   Akzent       --accent     Knöpfe und Auswahl
                --on-accent  Text auf Akzentflächen
                --blue       Gewicht und Wasser im Diagramm
                --sonne      Zitronengelb für das Wichtigste, Text: --auf-sonne
   Status       --teal    positiv    --ochre  Warnung
                --signal  kritisch, Rekorde, Löschen
   Makros       --mp Protein · --mf Fett · --mc Kohlenhydrate
                --fiber Ballaststoffe · --salt Salz · --vol Trainingsvolumen
   Form         --r  Kartenradius     --ri  Radius für Felder/Buttons
   Schrift      --sans Fließtext      --mono Zahlen (gleiche Schrift)

   Wichtig beim Austausch: Jeder Token, der unten im hellen :host-Block
   steht, muss dort einen Wert haben. Die beiden Dark-Blöcke überschreiben
   nur, was sich im Dunkelmodus tatsächlich ändert.
   =================================================================== */

/* ---------- Hell (Standard) ---------- */
:host{
  --bg:#E9DDF1;
  --card:#FFFFFF;
  --field:#EFE6F4;
  --line:#DCCDE5;
  --grid:#E4D8EB;

  --ink:#2B1236;
  --ink-60:#5F466C;
  --ink-30:#6B5277;

  --accent:#2B1236;
  --on-accent:#FFD12E;
  --blue:#4A5CC0;
  --sonne:#FFD12E;
  --auf-sonne:#2B1236;

  --teal:#1A7341;
  --ochre:#8F5300;
  --signal:#C4261D;
  --auf-signal:#FFFFFF;

  --mp:#1C7A45;
  --mf:#F08A00;
  --mc:#8A46B8;
  --vol:#A57FBC;
  --fiber:#4E8F2F;
  --salt:#B0457A;

  --r:28px;
  --ri:20px;
  --tap:44px;
  --sans:"Bricolage Grotesque",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
  --mono:var(--sans);
}

/* ---------- Dunkel: automatisch nach Systemeinstellung ---------- */
@media (prefers-color-scheme:dark){
  :host([theme="auto"]){
  --bg:#1C0D25;
  --card:#311B3D;
  --field:#432A50;
  --line:#543A62;
  --grid:#4B3158;

  --ink:#FAF3FD;
  --ink-60:#CDB8DA;
  --ink-30:#C3ADD0;

  --accent:#FFD12E;
  --on-accent:#2B1236;
  --blue:#A3B1FF;

  --teal:#5FD08B;
  --ochre:#FFB04A;
  --signal:#FF8A7D;
  --auf-signal:#2B1236;

  --mp:#4CC47C;
  --mf:#FFA62B;
  --mc:#CF9BF0;
  --vol:#9A72B2;
  --fiber:#A4D96C;
  --salt:#F08DB8;
  }
}

/* ---------- Dunkel: manuell erzwungen ----------
   Muss wertgleich zum Auto-Block darüber bleiben. */
:host([theme="dark"]){
  --bg:#1C0D25;
  --card:#311B3D;
  --field:#432A50;
  --line:#543A62;
  --grid:#4B3158;

  --ink:#FAF3FD;
  --ink-60:#CDB8DA;
  --ink-30:#C3ADD0;

  --accent:#FFD12E;
  --on-accent:#2B1236;
  --blue:#A3B1FF;

  --teal:#5FD08B;
  --ochre:#FFB04A;
  --signal:#FF8A7D;
  --auf-signal:#2B1236;

  --mp:#4CC47C;
  --mf:#FFA62B;
  --mc:#CF9BF0;
  --vol:#9A72B2;
  --fiber:#A4D96C;
  --salt:#F08DB8;
}
`;
// Liest einen Token-Wert direkt aus der Palette. Gebraucht fuer Stellen, die
// kein CSS sehen: theme-color-Meta, Web-Manifest, Anti-Flash-Hintergrund.
function tok(name, dark){
  const block = dark ? PALETTE_CSS.slice(PALETTE_CSS.lastIndexOf(":host([theme=\"dark\"])")) : PALETTE_CSS.slice(0, PALETTE_CSS.indexOf("@media"));
  const m = block.match(new RegExp("\\"+name+"\\s*:\\s*([^;]+);"));
  return m ? m[1].trim() : "#000";
}
const CSS = "\n:host{\n  display:block; min-height:100vh;\n  background:var(--bg); color:var(--ink);\n  font-family:var(--sans); font-size:15px; line-height:1.5;\n  padding-bottom:calc(86px + env(safe-area-inset-bottom));\n  -webkit-font-smoothing:antialiased;\n}\n:host([paper=\"true\"]){\n  background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);\n  background-size:22px 22px;\n}\n*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\n.wrap{max-width:580px;margin:0 auto;padding:0 16px}\n\nheader{\n  padding:calc(16px + env(safe-area-inset-top)) 16px 13px;\n  border-bottom:1px solid var(--line);\n  background:color-mix(in srgb,var(--bg) 86%,transparent);\n  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);\n  position:sticky;top:0;z-index:20;\n}\nheader .inner{max-width:580px;margin:0 auto;display:flex;align-items:baseline;justify-content:space-between}\nh1{font:650 17px/1 var(--sans);letter-spacing:-.01em;margin:0}\nh1::before{content:\"\";display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--accent);margin-right:8px;vertical-align:1px}\n#today{font-family:var(--mono);font-size:12px;color:var(--ink-60);letter-spacing:.02em}\n\n.card{\n  background:var(--card);\n  border:1px solid var(--line);\n  border-radius:var(--r);\n  padding:18px;\n  margin:14px 0;\n  box-shadow:0 1px 2px rgba(15,23,32,.04);\n}\n.card > h2{\n  font:600 11px/1 var(--sans);letter-spacing:.12em;text-transform:uppercase;\n  color:var(--ink-60);margin:0 0 14px;\n}\n.hint{font-size:12.5px;color:var(--ink-60);margin:8px 0 0}\n:host([compact=\"true\"]) .card{padding:13px;margin:10px 0}\n\nlabel.f{display:block;font:550 11px/1 var(--sans);letter-spacing:.08em;text-transform:uppercase;color:var(--ink-60);margin:0 0 6px}\ninput,select,textarea,button{font-family:inherit;font-size:16px;color:var(--ink)}\ninput,select,textarea{\n  width:100%;padding:10px 12px;border:1px solid var(--line);border-radius:var(--ri);\n  background:var(--field);appearance:none;\n}\ninput[type=number]{font-family:var(--mono);font-variant-numeric:tabular-nums}\ninput:focus,select:focus,textarea:focus{\n  outline:none;border-color:var(--accent);\n  box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 18%,transparent);\n}\nbutton:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n.row{display:flex;gap:10px}\n.row > *{flex:1;min-width:0}\n\nbutton{cursor:pointer;border:1px solid var(--accent);background:var(--accent);color:var(--on-accent);\n  padding:11px 16px;border-radius:var(--ri);font-weight:600;letter-spacing:.01em}\nbutton.ghost{background:transparent;color:var(--ink);border-color:var(--line)}\nbutton.tiny{padding:7px 10px;font-size:13px}\nbutton.link{background:none;border:0;padding:4px 0;font-size:13px;color:var(--ink-60);font-weight:500}\nbutton.link.warn{color:var(--signal)}\nbutton:active{transform:translateY(1px)}\n\n.block{\n  border:1px solid var(--line);border-radius:var(--r);background:var(--card);\n  padding:14px;margin-bottom:12px;box-shadow:0 1px 2px rgba(15,23,32,.04);\n}\n.block.swapped{box-shadow:inset 3px 0 0 var(--ochre),0 1px 2px rgba(15,23,32,.04)}\n.block-head{display:flex;gap:8px;align-items:center;margin-bottom:10px}\n.block-head select{flex:1;font-weight:600}\n.block-head .rm{flex:none;width:38px;padding:8px 0;text-align:center;border:0;\n  background:transparent;color:var(--ink-30);font-weight:400;border-radius:var(--ri)}\n.swap-tag{font:600 11px/1 var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--ochre);margin:-4px 0 8px}\n.ref{font-family:var(--mono);font-size:11.5px;color:var(--ink-60);margin:0 0 12px;word-break:break-word}\n\n.setrow{display:flex;gap:8px;align-items:center;margin-bottom:8px}\n.setno{font-family:var(--mono);font-size:12px;color:var(--ink-30);width:20px;flex:none;text-align:right}\n.setrow input{flex:1}\n.setrow .del{flex:none;width:38px;padding:9px 0;text-align:center;border:0;\n  background:transparent;color:var(--ink-30);font-weight:400;border-radius:var(--ri)}\n.block input.note{margin-top:4px;font-size:14px}\n\n\n.stats{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--line);border:1px solid var(--line);border-radius:10px;overflow:hidden}\n.stat{background:var(--card);padding:12px 13px}\n.stat .k{font:550 11px/1 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--ink-60)}\n.stat .v{font-family:var(--mono);font-size:19px;font-variant-numeric:tabular-nums;margin-top:6px}\n.stat .s{font-size:11.5px;color:var(--ink-30);font-family:var(--mono)}\n\n.legend{display:flex;gap:14px;flex-wrap:wrap;margin:10px 0 0;font-size:11.5px;color:var(--ink-60)}\n.legend i{display:inline-block;width:14px;height:2px;vertical-align:middle;margin-right:5px;border-radius:1px}\n\nul.list{list-style:none;margin:0;padding:0}\nul.list li{border-top:1px solid var(--grid);padding:11px 0;display:flex;justify-content:space-between;gap:10px;align-items:flex-start}\nul.list li:first-child{border-top:0}\n.li-main{min-width:0;flex:1}\n.li-t{font-weight:600;font-size:14px}\n.li-s{font-family:var(--mono);font-size:12px;color:var(--ink-60);margin-top:3px;word-break:break-word}\n.li-d{font-family:var(--mono);font-size:11px;color:var(--ink-30);flex:none;text-align:right}\n.pr{color:var(--signal);font-weight:700;font-size:11px;letter-spacing:.14em;text-transform:uppercase}\n\n.split{border:1px solid var(--line);border-radius:var(--r);background:var(--card);margin-bottom:12px;overflow:hidden}\n.split-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px;border-bottom:1px solid var(--line);background:var(--field)}\n.split-head .t{font-weight:650;font-size:14px}\n.day{border-top:1px solid var(--grid);padding:11px 14px}\n.day:first-of-type{border-top:0}\n.day-head{display:flex;align-items:center;justify-content:space-between;gap:8px}\n.day-head .t{font-weight:600;font-size:14px}\n.day-ex{font-family:var(--mono);font-size:12px;color:var(--ink-60);margin-top:3px}\n.day-edit{margin-top:10px;border-top:1px dashed var(--line);padding-top:10px}\n.day-edit .exline{display:flex;align-items:center;gap:8px;padding:5px 0}\n.day-edit .exline .n{flex:1;font-size:14px}\n.day-edit .exline button{flex:none}\n\n.cal-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}\n.cal-head .t{font:600 13px/1 var(--sans);letter-spacing:.06em;text-transform:uppercase}\n.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}\n.cal-dow{font:550 11px/1 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--ink-30);text-align:center;padding:4px 0 6px}\n.cal-day{\n  position:relative;aspect-ratio:1;border:1px solid transparent;border-radius:9px;\n  background:var(--field);padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;\n  font-family:var(--mono);font-size:13px;font-weight:400;color:var(--ink);letter-spacing:0;\n}\n.cal-day.today{border-color:var(--accent)}\n.cal-day.sel{background:var(--accent);color:var(--on-accent);border-color:var(--accent)}\n.cal-dots{display:flex;gap:3px;height:4px}\n.cal-dots i{width:4px;height:4px;border-radius:50%;display:block}\n.cal-sec{border-top:1px solid var(--grid);padding:10px 0}\n.cal-sec:first-child{border-top:0;padding-top:0}\n.cal-sec:last-child{padding-bottom:0}\n.cal-sec-t{font-weight:600;font-size:14px;margin-bottom:4px}\n.cal-sec .li-s{margin-top:3px}\n\nnav{\n  position:fixed;left:0;right:0;bottom:0;z-index:30;\n  background:color-mix(in srgb,var(--bg) 88%,transparent);\n  backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);\n  border-top:1px solid var(--line);\n  padding-bottom:env(safe-area-inset-bottom);\n}\nnav .inner{max-width:580px;margin:0 auto;display:flex}\nnav button{\n  flex:1;background:none;border:0;color:var(--ink-30);\n  padding:14px 0 15px;font:600 11px/1 var(--sans);letter-spacing:.1em;text-transform:uppercase;\n  border-radius:0;\n}\nnav button[aria-current=page]{color:var(--accent);font-weight:700}\nnav button:active{transform:none}\n\n.view{display:none}.view.on{display:block}\nsvg.chart{display:block;width:100%;height:auto;overflow:visible}\n.empty{color:var(--ink-30);font-size:13px;text-align:center;padding:24px 0;font-family:var(--mono)}\n.toast{\n  position:fixed;left:50%;transform:translateX(-50%);bottom:calc(92px + env(safe-area-inset-bottom));\n  background:var(--ink);color:var(--bg);padding:10px 16px;border-radius:10px;\n  font-size:13px;z-index:50;opacity:0;pointer-events:none;transition:opacity .2s;font-family:var(--mono);\n  max-width:86vw;text-align:center;box-shadow:0 6px 24px rgba(15,23,32,.25);\n}\n.toast.on{opacity:1}\n@media (prefers-reduced-motion:reduce){*{transition:none!important}}\n\n/* 1b Bottom-Nav mit Icons */\nnav{position:fixed;left:0;right:0;bottom:0;z-index:30;background:color-mix(in srgb,var(--bg) 82%,transparent);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-top:1px solid var(--line)}\nnav .inner{display:flex;max-width:580px;margin:0 auto;padding:8px 6px calc(8px + env(safe-area-inset-bottom))}\nnav button{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;background:none;border:0;cursor:pointer;padding:6px 2px;min-height:46px;color:var(--ink-30);font:600 11px/1 var(--sans);letter-spacing:.01em}\nnav button svg{width:22px;height:22px;display:block}\nnav button[aria-current=\"page\"]{color:var(--accent)}\nh1{cursor:pointer}\n.mac-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}\n.mac-t{font:650 15px var(--sans)}\n.pill{display:inline-flex;background:var(--field);border:1px solid var(--line);border-radius:99px;padding:4px 11px;font:600 11.5px var(--sans);color:var(--ink-60);cursor:pointer}\n.more{width:100%;background:none;border:0;color:var(--ink-60);font:600 12px var(--sans);padding:8px;cursor:pointer}\n.meals-head{display:flex;align-items:center;justify-content:space-between}\n.meals-head .t{font:650 15px var(--sans)}\n.meals-head .k{font-family:var(--mono);font-size:13px;color:var(--ink-60)}\n";
const MARKUP = "<header><div class=\"inner\">\n  <h1>Logbuch</h1>\n  <div class=\"head-right\"><button class=\"today\" id=\"today\" aria-label=\"Kalender\"></button><button class=\"kopfbtn\" id=\"openData\" aria-label=\"Einstellungen\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"5.4\" stroke-width=\"3.2\"/><path d=\"M20.0 12.0L21.6 12.0M17.7 17.7L18.8 18.8M12.0 20.0L12.0 21.6M6.3 17.7L5.2 18.8M4.0 12.0L2.4 12.0M6.3 6.3L5.2 5.2M12.0 4.0L12.0 2.4M17.7 6.3L18.8 5.2\" stroke-width=\"3.6\" stroke-linecap=\"round\"/></svg></button></div>\n</div></header>\n\n<main class=\"wrap\">\n\n<!-- ============ TRAINING ============ -->\n<section class=\"view\" id=\"v-log\">\n\n  <div class=\"seg\" id=\"logSub\" role=\"group\" aria-label=\"Bereich\"><button data-s=\"heute\" aria-pressed=\"true\">Heute</button><button data-s=\"plaene\" aria-pressed=\"false\">Pl\u00e4ne</button></div>\n\n  <div id=\"v-heute\">\n  <div class=\"card held heute\" id=\"heuteCard\" style=\"display:none\"></div>\n  <button class=\"startbtn js-start\" id=\"startTrain\"></button>\n\n  <!-- Die Eingabefelder der laufenden Einheit. Bedient werden sie nur aus dem Vollbild. -->\n  <div id=\"unitCard\" style=\"display:none\">\n    <select id=\"daySel\" aria-label=\"Trainingstag\"></select>\n    <input type=\"date\" id=\"wdate\" aria-label=\"Datum\">\n    <p id=\"dayHint\"></p>\n    <div id=\"blocks\"></div>\n    <button id=\"saveW\">Speichern</button>\n  </div>\n\n  <div class=\"card compact\">\n    <div class=\"cardhead\"><h2>Wochenziele</h2><button class=\"link\" id=\"goalEdit\">anpassen</button></div>\n    <div id=\"goals\"></div>\n  </div>\n\n  <div class=\"card\" id=\"histCard\">\n    <h2>Letzte Einheiten</h2>\n    <ul class=\"list\" id=\"wlist\"></ul>\n    <button class=\"ghost tiny\" id=\"wlistMore\" style=\"width:100%;margin-top:10px;display:none\">Mehr anzeigen</button>\n  </div>\n\n  </div>\n\n  <div id=\"v-plaene\" style=\"display:none\">\n    <div id=\"splits\"></div>\n    <div id=\"planUnten\">\n      <button class=\"ghost planneu\" id=\"addSplit\"><svg class=\"ic\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"/></svg>Plan anlegen</button>\n      <div class=\"card\">\n        <h2>\u00dcbungskatalog</h2>\n        <input class=\"picksearch\" id=\"exSearch\" type=\"text\" placeholder=\"\u00dcbung suchen\u2026\" aria-label=\"\u00dcbung im Katalog suchen\">\n        <ul class=\"list\" id=\"exlist\"></ul>\n        <button class=\"ghost tiny\" id=\"addExCat\" style=\"width:100%;margin-top:10px\"><svg class=\"ic\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"/></svg>\u00dcbung anlegen</button>\n      </div>\n    </div>\n  </div>\n</section>\n\n<!-- ============ ESSEN ============ -->\n<section class=\"view on\" id=\"v-body\">\n  <div id=\"introHost\"></div>\n  <div id=\"backupHost\"></div>\n\n  <input type=\"date\" id=\"bdate\" aria-label=\"Gew\u00e4hlter Tag\" style=\"display:none\">\n  <div class=\"daybar\"><button class=\"rund\" data-tag=\"-1\" aria-label=\"Einen Tag zur\u00fcck\"><svg class=\"ic\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15 6l-6 6 6 6\"/></svg></button><button class=\"tagwahl\"><b></b><span></span></button><button class=\"link tagheute\" data-tag=\"0\">Heute</button><button class=\"rund\" data-tag=\"1\" aria-label=\"Einen Tag vor\"><svg class=\"ic\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 6l6 6-6 6\"/></svg></button></div>\n\n  <div class=\"card held\" id=\"ringCard\"></div>\n\n  <div class=\"card\" id=\"macroCard\">\n    <div class=\"mac-head\"><span class=\"mac-t\">Makros</span><button class=\"pill\" id=\"phasePill\"></button></div>\n    <div id=\"macroBars\"></div>\n    <button class=\"more\" id=\"macroMore\"></button>\n    <div id=\"macroExtra\"></div>\n    <div class=\"tmeta\" id=\"targetMeta\"></div>\n  </div>\n\n  <div class=\"card meals\">\n    <div class=\"meals-head\"><span class=\"t\" id=\"mealTitle\">Mahlzeiten heute</span><span class=\"k\" id=\"mealTotal\"></span></div>\n    <ul class=\"list\" id=\"mealList\"></ul>\n    <div class=\"row\" style=\"margin-top:12px\"><button class=\"ghost tiny\" id=\"addMealType\"><svg class=\"ic\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"/></svg>Weitere Mahlzeit</button><button class=\"ghost tiny\" id=\"copyDayBtn\"><svg class=\"ic\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 9h11v11H9zM5 15H4V4h11v1\"/></svg>Tag kopieren</button></div>\n  </div>\n\n  <div class=\"card\" id=\"waterCard\"></div>\n</section>\n\n<!-- ============ K\u00d6RPER ============ -->\n<section class=\"view\" id=\"v-koerper\">\n  <div class=\"daybar\"><button class=\"rund\" data-tag=\"-1\" aria-label=\"Einen Tag zur\u00fcck\"><svg class=\"ic\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15 6l-6 6 6 6\"/></svg></button><button class=\"tagwahl\"><b></b><span></span></button><button class=\"link tagheute\" data-tag=\"0\">Heute</button><button class=\"rund\" data-tag=\"1\" aria-label=\"Einen Tag vor\"><svg class=\"ic\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 6l6 6-6 6\"/></svg></button></div>\n  <div class=\"card wcard gew\" id=\"weightCard\"></div>\n\n  <div class=\"card\" id=\"measCard\"></div>\n\n  <div class=\"card tagwerte\">\n    <h2>Schritte und Notiz</h2>\n    <div class=\"profrow\"><label class=\"proflab\" for=\"steps\">Schritte</label><input type=\"text\" id=\"steps\" class=\"profnum\" inputmode=\"numeric\" autocomplete=\"off\" placeholder=\"\u2014\"></div>\n    <label class=\"f\" for=\"dayNote\">Notiz zum Tag</label>\n    <input id=\"dayNote\" type=\"text\" autocomplete=\"off\" placeholder=\"z. B. schlecht geschlafen\">\n  </div>\n</section>\n\n<!-- ============ ANALYSE ============ -->\n<section class=\"view\" id=\"v-an\">\n  <div class=\"pickchips anperiod\" id=\"anPeriod\" role=\"group\" aria-label=\"Zeitraum\"></div>\n  <div class=\"seg ansub-seg\" id=\"anSub\"><button data-s=\"koerper\" aria-pressed=\"true\">K\u00f6rper</button><button data-s=\"kraft\" aria-pressed=\"false\">Kraft</button><button data-s=\"ernaehrung\" aria-pressed=\"false\">Ern\u00e4hrung</button></div>\n\n  <div class=\"ansub\" data-sub=\"koerper\">\n    <div class=\"card gew\">\n      <h2>Gewicht</h2>\n      <div class=\"aninsight\" id=\"i-weight\"></div>\n      <div class=\"wsel\" id=\"weightSel\"></div>\n      <div id=\"c-weight\"></div>\n      <p class=\"legende\" id=\"weightLegende\"></p>\n      <div class=\"stats\" id=\"bodyStats\"></div>\n    </div>\n    <div class=\"card\">\n      <h2>Umf\u00e4nge</h2>\n      <div id=\"c-meas\"></div>\n      <div class=\"legend\" id=\"measLegend\"></div>\n      <div class=\"stats\" id=\"measStats\"></div>\n    </div>\n    <div class=\"card\">\n      <h2>Schritte</h2>\n      <div class=\"aninsight\" id=\"i-steps\"></div>\n      <div id=\"c-steps\"></div>\n      <p class=\"legende\" id=\"stepsLegende\"></p>\n    </div>\n  </div>\n\n  <div class=\"ansub\" data-sub=\"kraft\" style=\"display:none\">\n    <div id=\"krListe\">\n      <div class=\"card\">\n        <div class=\"cardhead\"><h2>Deine \u00dcbungen</h2><button class=\"hilfe\" data-term=\"e1rm\" aria-label=\"Was bedeutet e1RM?\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M9.6 9.4a2.5 2.5 0 114 2c-.9.6-1.6 1.1-1.6 2.2M12 16.8v.1\"></path></svg></button></div>\n        <div class=\"aninsight\" id=\"i-kraft\"></div>\n        <ul class=\"list\" id=\"exUebersicht\"></ul>\n      </div>\n      <div class=\"card\">\n        <div class=\"cardhead\"><h2>Training pro Woche</h2><button class=\"hilfe\" data-term=\"volumen\" aria-label=\"Was bedeutet Volumen?\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M9.6 9.4a2.5 2.5 0 114 2c-.9.6-1.6 1.1-1.6 2.2M12 16.8v.1\"></path></svg></button></div>\n        <div class=\"aninsight\" id=\"i-woche\"></div>\n        <div id=\"c-vol\"></div>\n        <p class=\"legende\" id=\"volLegende\"></p>\n        <div class=\"stats\" id=\"consist\"></div>\n      </div>\n      <div class=\"card\">\n        <h2>Muskelgruppen</h2>\n        <p class=\"hint\" id=\"muscleHint\" style=\"margin:0 0 12px\"></p>\n        <div id=\"muscleBal\"></div>\n      </div>\n      <div class=\"card\">\n        <h2>Rekorde im Zeitraum</h2>\n        <ul class=\"list\" id=\"prlog\"></ul>\n      </div>\n    </div>\n    <div id=\"krDetail\" style=\"display:none\">\n      <button class=\"link zurueck\" id=\"krZurueck\">Alle \u00dcbungen</button>\n      <div class=\"card\">\n        <div class=\"cardhead\"><h2 id=\"exTitel\"></h2><button class=\"ghost tiny\" id=\"anExBtn\" aria-label=\"Andere \u00dcbung w\u00e4hlen\">Wechseln</button></div>\n        <div class=\"aninsight\" id=\"i-str\"></div>\n        <div id=\"c-str\"></div>\n        <p class=\"legende\" id=\"strLegende\">Gesch\u00e4tztes H\u00f6chstgewicht (e1RM) in kg. Ein gelber Punkt ist ein neuer Bestwert.</p>\n        <div class=\"stats\" id=\"exStats\"></div>\n      </div>\n      <div class=\"card\" id=\"exVolCard\">\n        <h2>Volumen</h2>\n        <div id=\"c-exvol\"></div>\n        <p class=\"legende\" id=\"exVolLegende\"></p>\n      </div>\n      <div class=\"card\" id=\"relCard\">\n        <div class=\"cardhead\"><h2>Kraft und Gewicht</h2><button class=\"hilfe\" data-term=\"relativ\" aria-label=\"Was bedeutet relative Kraft?\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M9.6 9.4a2.5 2.5 0 114 2c-.9.6-1.6 1.1-1.6 2.2M12 16.8v.1\"></path></svg></button></div>\n        <div class=\"aninsight\" id=\"i-rel\"></div>\n        <div id=\"c-rel\"></div>\n        <div class=\"legend\"><span><i style=\"background:var(--blue)\"></i>Kraft</span><span><i style=\"background:var(--ochre)\"></i>K\u00f6rpergewicht</span><span>Ver\u00e4nderung in %</span></div>\n      </div>\n    </div>\n  </div>\n\n  <div class=\"ansub\" data-sub=\"ernaehrung\" style=\"display:none\">\n    <div class=\"card\">\n      <h2>Kalorien</h2>\n      <div class=\"aninsight\" id=\"i-kcal\"></div>\n      <div id=\"c-kcaltarget\"></div>\n      <p class=\"legende\" id=\"kcalCoverage\"></p>\n      <div class=\"stats\" id=\"kcalStats\"></div>\n    </div>\n    <div class=\"card\">\n      <h2>Makros</h2>\n      <div id=\"macroSplit\"></div>\n    </div>\n    <div class=\"card\">\n      <h2>Wasser</h2>\n      <div class=\"aninsight\" id=\"waterStats\"></div>\n      <div id=\"c-water\"></div>\n      <p class=\"legende\" id=\"waterLegende\"></p>\n    </div>\n  </div>\n</section>\n\n<!-- ============ DATEN ============ -->\n<section class=\"view\" id=\"v-data\">\n  <button class=\"link zurueck\" id=\"dataZu\"><svg class=\"ic\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15 6l-6 6 6 6\"/></svg><span></span></button>\n  <h2 class=\"seitent\">Einstellungen</h2>\n  <div class=\"card\">\n    <h2>Sicherung</h2>\n    <p class=\"hint\" id=\"backupWarn\" style=\"margin:0 0 12px;display:none\"></p>\n    <p class=\"hint\" style=\"margin:0 0 12px\">Ein Backup enth\u00e4lt alle deine Daten in einer Datei, zum Beispiel f\u00fcr ein neues Handy.</p>\n    <div class=\"row\">\n      <button id=\"expJson\">Backup exportieren</button>\n      <button class=\"ghost\" id=\"impJsonBtn\">Backup einspielen</button>\n    </div>\n    <input type=\"file\" id=\"impJson\" accept=\".json\" style=\"display:none\">\n    <button class=\"ghost tiny\" id=\"expCsv\" style=\"width:100%;margin-top:10px\">Als CSV exportieren</button>\n  </div>\n\n  <div class=\"card\">\n    <h2>Teilen</h2>\n    <p class=\"hint\" style=\"margin:0 0 12px\">Gib Produkte, Mahlzeiten und Pläne als Datei weiter. Deine Einträge und Körperwerte sind nicht dabei.</p>\n    <div class=\"row\">\n      <button class=\"ghost\" id=\"teilAuswahl\">Auswählen</button>\n      <button class=\"ghost\" id=\"teilOeffnen\">Datei öffnen</button>\n    </div>\n    <input type=\"file\" id=\"teilDatei\" accept=\".json\" style=\"display:none\">\n  </div>\n\n  <div class=\"card profcard\" id=\"profileCard\">\n    <h2>Profil</h2>\n    <div class=\"profrow\">\n      <span class=\"proflab\">Geschlecht</span>\n      <div class=\"phaseseg\" id=\"sexSeg\" role=\"group\" aria-label=\"Geschlecht\"><button data-sex=\"m\" aria-pressed=\"true\">M\u00e4nnlich</button><button data-sex=\"w\">Weiblich</button></div>\n    </div>\n    <div class=\"profrow\">\n      <span class=\"proflab\">Alter</span>\n      <input type=\"number\" id=\"pAge\" aria-label=\"Alter in Jahren\" class=\"profnum\" inputmode=\"numeric\" min=\"10\" max=\"100\" step=\"1\" placeholder=\"\u2014\">\n      <span class=\"profunit\">Jahre</span>\n      <span class=\"proflab\" style=\"margin-left:14px\">Gr\u00f6\u00dfe</span>\n      <input type=\"number\" id=\"pHeight\" aria-label=\"Gr\u00f6\u00dfe in cm\" class=\"profnum\" inputmode=\"numeric\" min=\"120\" max=\"230\" step=\"1\" placeholder=\"\u2014\">\n      <span class=\"profunit\">cm</span>\n    </div>\n    <p class=\"hint\" id=\"profHint\" style=\"margin:8px 0 0\"></p>\n  </div>\n\n  <div class=\"card\">\n    <h2>Training</h2>\n    <div class=\"profrow\" style=\"margin-top:10px\">\n      <span class=\"proflab\" style=\"flex:1\">Pause zwischen S\u00e4tzen</span>\n      <input type=\"number\" id=\"restSec\" aria-label=\"Pause zwischen S\u00e4tzen in Sekunden\" class=\"profnum\" inputmode=\"numeric\" min=\"20\" max=\"600\" step=\"10\">\n      <span class=\"profunit\">Sek.</span>\n    </div>\n    <p class=\"hint\" style=\"margin:10px 0 0\">Gilt als Vorgabe. Im Training l\u00e4sst sich die laufende Pause jederzeit anpassen.</p>\n  </div>\n\n  <div class=\"card\">\n    <h2>Darstellung</h2>\n    <div class=\"profrow\" style=\"margin-top:10px\">\n      <span class=\"proflab\" style=\"flex:1\">Design</span>\n      <div class=\"phaseseg\" id=\"themeSeg\" role=\"group\" aria-label=\"Design\"><button data-t=\"auto\">Auto</button><button data-t=\"light\">Hell</button><button data-t=\"dark\">Dunkel</button></div>\n    </div>\n    <p class=\"hint\" id=\"themeHint\" style=\"margin:10px 0 0\"></p>\n  </div>\n\n  <div class=\"card\">\n    <h2>Hilfe</h2>\n    <p class=\"hint\" style=\"margin:0 0 12px\">Begriffe aus der App, kurz erkl\u00e4rt.</p>\n    <div class=\"pickchips\" id=\"termChips\" style=\"margin-bottom:14px\"></div>\n    <button class=\"ghost\" id=\"introAgain\" style=\"width:100%\">Erste Schritte anzeigen</button>\n  </div>\n\n  <div class=\"card\">\n    <h2>Import</h2>\n    <div class=\"improw\">\n      <span class=\"impic\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3v10M8 9l4 4 4-4M5 17v3h14v-3\"></path></svg></span>\n      <div class=\"impmain\"><div class=\"impt\">Gewicht / CSV</div><div class=\"imps\">Renpho- oder eigener CSV-Export</div></div>\n      <button class=\"ghost tiny\" data-pick=\"csvFile\">Datei</button>\n    </div>\n    <input type=\"file\" id=\"csvFile\" accept=\".csv,.xlsx,.xls,text/csv,text/plain\" style=\"display:none\">\n    <div id=\"csvMap\" style=\"display:none;margin-top:12px\">\n      <div class=\"row\" style=\"margin-bottom:8px\">\n        <div><label class=\"f\">Datum</label><select aria-label=\"Datum\" id=\"mapDate\"></select></div>\n        <div><label class=\"f\">Gewicht</label><select aria-label=\"Gewicht\" id=\"mapW\"></select></div>\n      </div>\n      <div class=\"row\">\n        <div><label class=\"f\">Kalorien</label><select aria-label=\"Kalorien\" id=\"mapK\"></select></div>\n        <div><label class=\"f\">Protein</label><select aria-label=\"Protein\" id=\"mapP\"></select></div>\n      </div>\n      <button id=\"csvGo\" style=\"width:100%;margin-top:12px\">Importieren</button>\n    </div>\n    <div id=\"csvInfo\" class=\"hint\"></div>\n  </div>\n\n  <div class=\"card\">\n    <h2>Als App installieren</h2>\n    <p class=\"hint\" style=\"margin:0\">Safari \u00f6ffnen \u2192 Teilen-Symbol \u2192 \u201eZum Home-Bildschirm\". Danach startet das Logbuch im Vollbild mit eigenem Icon und funktioniert offline.</p>\n  </div>\n\n  <div class=\"card\">\n    <h2>Zur\u00fccksetzen</h2>\n    <button class=\"ghost\" id=\"wipe\" style=\"width:100%;color:var(--signal);border-color:var(--signal)\">Alle Daten l\u00f6schen</button>\n  </div>\n</section>\n\n</main>\n\n<nav><div class=\"inner\"><button data-v=\"log\"><svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><rect x=\"1\" y=\"8.5\" width=\"4\" height=\"7\" rx=\"2\"/><rect x=\"4.5\" y=\"5\" width=\"4.5\" height=\"14\" rx=\"2.2\"/><rect x=\"15\" y=\"5\" width=\"4.5\" height=\"14\" rx=\"2.2\"/><rect x=\"19\" y=\"8.5\" width=\"4\" height=\"7\" rx=\"2\"/><rect x=\"8\" y=\"10.5\" width=\"8\" height=\"3\"/></svg><span>Training</span></button><button data-v=\"body\"><svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M12.5 6.2C12.5 3.5 14.5 2 17 2c0 2.4-1.5 4.2-3.8 4.5C18 5.5 21 8.5 21 12.8 21 17.8 17.8 22 14.8 22c-1.2 0-1.8-.6-2.8-.6s-1.6.6-2.8.6C6.2 22 3 17.8 3 12.8 3 8.3 6.4 5.3 12.5 6.2z\"/></svg><span>Essen</span></button><button data-v=\"koerper\"><svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"6\" r=\"4.5\"/><path d=\"M12 12c5 0 8.5 3.2 8.5 8 0 1.2-.8 2-2 2h-13c-1.2 0-2-.8-2-2 0-4.8 3.5-8 8.5-8z\"/></svg><span>K\u00f6rper</span></button><button data-v=\"an\"><svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><rect x=\"2.5\" y=\"12\" width=\"5\" height=\"9.5\" rx=\"2\"/><rect x=\"9.5\" y=\"3\" width=\"5\" height=\"18.5\" rx=\"2\"/><rect x=\"16.5\" y=\"8\" width=\"5\" height=\"13.5\" rx=\"2\"/></svg><span>Analyse</span></button></div></nav>\n\n\n<div class=\"pickov\" id=\"goalOv\" style=\"display:none\">\n  <div class=\"picksheet\">\n    <div class=\"foodtitle\">Ziele</div>\n    <div class=\"zielwert\" id=\"goalKcal\"></div>\n    <div class=\"goalmeta\" id=\"goalMeta\"></div>\n    <div class=\"phaserow\">\n      <span class=\"phaselab\">Phase</span><button class=\"hilfe\" data-term=\"phase\" aria-label=\"Was bedeutet Phase?\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M9.6 9.4a2.5 2.5 0 114 2c-.9.6-1.6 1.1-1.6 2.2M12 16.8v.1\"></path></svg></button>\n      <div class=\"phaseseg\" id=\"phaseSeg\" role=\"group\" aria-label=\"Phase\"><button data-phase=\"cut\">Abnehmen</button><button data-phase=\"maintain\" aria-pressed=\"true\">Halten</button><button data-phase=\"bulk\">Aufbauen</button></div>\n    </div>\n    <p class=\"hint\" id=\"phaseHint\" style=\"margin:0 0 14px\"></p>\n    <div id=\"nutriBars\"></div>\n    <div class=\"profrow zielprot\"><span class=\"proflab\">Protein</span><span class=\"zielprot-v\" id=\"goalProt\"></span><button class=\"ghost tiny\" id=\"nutriEdit\" aria-label=\"Protein-Ziel \u00e4ndern\">\u00c4ndern</button></div>\n    <div class=\"phaserow\">\n      <span class=\"phaselab\" id=\"heatLab\">Wetter</span>\n      <div class=\"phaseseg\" id=\"heatSeg\" role=\"group\" aria-labelledby=\"heatLab\"><button data-h=\"0\">Normal</button><button data-h=\"1\">Warm</button><button data-h=\"2\">Hei\u00df</button></div>\n    </div>\n    <p class=\"hint\" style=\"margin:0 0 14px\">W\u00e4rme erh\u00f6ht dein Ziel f\u00fcr Wasser und Salz, nur an diesem Tag.</p>\n    <div id=\"goalTrain\">\n      <div class=\"zielkopf\">Training</div>\n      <div class=\"profrow\"><label class=\"proflab\" for=\"gSess\">Einheiten pro Woche</label><input type=\"number\" id=\"gSess\" class=\"profnum\" inputmode=\"numeric\" min=\"1\" max=\"21\" step=\"1\"></div>\n      <div class=\"profrow\"><label class=\"proflab\" for=\"gSets\">S\u00e4tze pro Muskelgruppe</label><input type=\"number\" id=\"gSets\" class=\"profnum\" inputmode=\"numeric\" min=\"1\" max=\"99\" step=\"1\"></div>\n    </div>\n    <button class=\"ghost pickclose\" id=\"goalClose\">Schlie\u00dfen</button>\n  </div>\n</div>\n\n<div class=\"pickov\" id=\"measOv\" style=\"display:none\">\n  <div class=\"picksheet\">\n    <div class=\"foodtitle\" id=\"measTitle\">Umf\u00e4nge</div>\n    <p class=\"hint\" style=\"margin:0 0 12px\">In Zentimetern, leer lassen was du nicht misst. Immer zur gleichen Tageszeit und ohne anzuspannen messen.</p>\n    <div id=\"measForm\"></div>\n    <button id=\"measSave\" style=\"width:100%;margin-top:12px\">Speichern</button>\n    <button class=\"link measClose\" style=\"margin-top:6px;text-align:center;width:100%\">Abbrechen</button>\n  </div>\n</div>\n\n<div class=\"pickov\" id=\"copyOv\" style=\"display:none\">\n  <div class=\"picksheet\">\n    <div class=\"foodtitle\">Tag kopieren</div>\n    <p class=\"hint\" id=\"copyHint\" style=\"margin:0 0 10px\"></p>\n    <div class=\"picklist\" id=\"copyList\"></div>\n    <button class=\"link copyClose\" style=\"margin-top:6px;text-align:center;width:100%\">Schlie\u00dfen</button>\n  </div>\n</div>\n\n<div class=\"pickov\" id=\"startOv\" style=\"display:none\">\n  <div class=\"picksheet\">\n    <div class=\"foodtitle\">Training starten</div>\n    <p class=\"hint\" id=\"startHint\" style=\"margin:0 0 12px\">Trainingstag w\u00e4hlen \u2014 die \u00dcbungen werden vorausgef\u00fcllt.</p>\n    <div class=\"picklist\" id=\"startList\"></div>\n    <button class=\"link startClose\" style=\"margin-top:6px;text-align:center;width:100%\">Abbrechen</button>\n  </div>\n</div>\n\n<div class=\"resumebar\" id=\"resumeBar\" style=\"display:none\">\n  <span class=\"rb-dot\"></span>\n  <span class=\"rb-t\"></span>\n  <span class=\"rb-r\"></span>\n  <button class=\"rb-go\">Fortsetzen</button>\n</div>\n\n<div class=\"toast\" id=\"toast\" role=\"status\" aria-live=\"polite\"></div>\n\n";
// Zeichen: runde, kraeftige Striche. Einbinden mit ic('plus').
const ICONS = {'plus': 'M12 5v14M5 12h14', 'weg': 'M6 6l12 12M18 6L6 18', 'unten': 'M6 9l6 6 6-6', 'oben': 'M6 15l6-6 6 6', 'rechts': 'M9 6l6 6-6 6', 'links': 'M15 6l-6 6 6 6', 'ok': 'M5 12.5l4.5 4.5L19 7.5', 'kopie': 'M9 9h11v11H9zM5 15H4V4h11v1', 'neu': 'M9 5L4.5 9.5 9 14M5 9.5h9a5 5 0 010 10h-3', 'stift': 'M5 19l1-4L16.5 4.5l3 3L9 18z', 'code': 'M4 6v12M8 6v12M11.5 6v12M16 6v12M20 6v12', 'mehr': 'M5.5 12h.01M12 12h.01M18.5 12h.01'};
const ic = n => '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICONS[n]+'"/></svg>';
const EXTRA_CSS = `
/* Auf iOS schrumpft bei offener Tastatur nur der visuelle Viewport — position:fixed
   bleibt am Layout-Viewport haengen, das Sheet landet also hinter der Tastatur.
   --vvh/--vvt werden per visualViewport-API gesetzt (siehe syncViewport). */
.pickov{position:fixed;left:0;right:0;top:var(--vvt,0px);height:var(--vvh,100%);z-index:60;background:rgba(15,23,32,.45);display:flex;align-items:flex-end;justify-content:center}
.picksheet{background:var(--card);border:1px solid var(--line);border-radius:16px 16px 0 0;width:100%;max-width:580px;max-height:94%;display:flex;flex-direction:column;padding:14px 16px calc(14px + env(safe-area-inset-bottom))}
.picksearch{margin-bottom:10px}
.pickchips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}
.chip{padding:6px 11px;font-size:12px;border-radius:99px;background:var(--field);color:var(--ink);border:1px solid var(--line);font-weight:600}
.chip.on{background:var(--accent);color:var(--on-accent);border-color:var(--accent)}
.picklist{overflow-y:auto;flex:1 1 auto;min-height:64px}
/* Titel, Suchfeld und Aktionen bleiben ausserhalb des Scrollbereichs sichtbar */
#foodOv .picksheet{min-height:min(62%,420px)}
#foodOv .foodtitle,#foodOv .foodhead,#foodOv .foodacts{flex:0 0 auto}
.pickgrp{font:600 11px/1 var(--sans);letter-spacing:.12em;text-transform:uppercase;color:var(--ink-60);padding:10px 0 4px}
.pickitem{display:block;width:100%;text-align:left;background:none;border:0;border-top:1px solid var(--grid);color:var(--ink);padding:10px 2px;font-size:15px;font-weight:500;border-radius:0}
.picknew{width:100%;margin-top:10px}
.pickclose{width:100%;margin-top:6px;text-align:center}
.block-head .expick{flex:1;text-align:left;font-weight:600;background:var(--field);color:var(--ink);border-color:var(--line)}
.goal{margin-bottom:14px}
.goal:last-child{margin-bottom:0}
.goal-top{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px}
.goal-t{font-weight:600;font-size:14px}
.goal-v{font-family:var(--mono);font-size:12.5px;color:var(--ink-60)}
.goal-v b{color:var(--ink);font-weight:700}
.goal-bar{height:8px;border-radius:5px;background:var(--grid);overflow:hidden}
.goal-bar i{display:block;height:100%;border-radius:5px;background:var(--accent);transition:width .3s}
.goal-bar i.done{background:var(--teal)}
.foodhead{display:flex;gap:8px;margin-bottom:10px}
.foodhead .picksearch{margin-bottom:0;flex:1}
.prod{border-top:1px solid var(--grid)}
.prod .li-t{font-weight:600;font-size:15px}
.prod .li-s{margin-top:2px}
.scanwrap{position:relative;width:100%;aspect-ratio:4/3;background:#000;border-radius:12px;overflow:hidden}
.scanvid{width:100%;height:100%;object-fit:cover}
.prodcalc{font-family:var(--mono);font-size:15px}
.prodcalc b{font-size:20px}
.head-right{display:flex;align-items:center;gap:8px}
#today{background:none;border:1px solid var(--line);border-radius:99px;padding:7px 11px;min-height:34px;font-family:var(--mono);font-size:12px;color:var(--ink-60);letter-spacing:.02em;font-weight:600;cursor:pointer}
#today{display:inline-flex;align-items:center;gap:8px}
#today::before{content:"";width:15px;height:15px;flex:none;background:currentColor;
  --kal:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 5h16v15H4zM8 2.5v4M16 2.5v4M4 10h16'/%3E%3C/svg%3E");
  -webkit-mask:var(--kal) center/contain no-repeat;mask:var(--kal) center/contain no-repeat}
#today:active{transform:none}
.calov .picksheet{max-height:94%;overflow-y:auto}
.seg{display:flex;border:1px solid var(--line);border-radius:99px;overflow:hidden;margin-bottom:10px}
.seg button{flex:1;background:var(--field);border:0;border-radius:0;color:var(--ink-60);padding:9px 0;font:600 12px/1 var(--sans);min-height:40px;cursor:pointer}
.seg button[aria-pressed="true"]{background:var(--accent);color:var(--on-accent)}
.lvlrow{margin-bottom:10px}
.manualrow{display:flex;gap:8px;align-items:flex-end;margin-bottom:6px}
nav button{min-height:46px}
.block-head .rm,.setrow .del{min-width:44px}
.phaseseg{display:flex;background:var(--field);border:1px solid var(--line);border-radius:99px;padding:2px}
.phaseseg button{border:0;background:none;border-radius:99px;padding:5px 9px;font:600 11.5px/1 var(--sans);color:var(--ink-60);cursor:pointer;min-height:0}
.phaseseg button[aria-pressed="true"]{background:var(--accent);color:var(--on-accent)}
h1{white-space:nowrap}
#today{white-space:nowrap}
.phaserow{display:flex;align-items:center;gap:10px;margin:0 0 14px}
.phaselab{font:600 11px/1 var(--sans);letter-spacing:.12em;text-transform:uppercase;color:var(--ink-30);flex:none}
.phaserow .phaseseg{flex:1}
.phaserow .phaseseg button{flex:1;padding:8px 6px;font-size:12.5px}
.tmeta{font-family:var(--mono);font-size:11px;color:var(--ink-30);text-align:left;margin:10px 0 2px}
.sf{flex:1;min-width:0}
.card.input{background:var(--field);box-shadow:none}
.card.input > h2{color:var(--ink-30)}
.mealgrp{border-top:1px solid var(--line);padding-top:12px;margin-top:12px}
.mealgrp:first-child{border-top:0;margin-top:2px;padding-top:0}
.mealgrp-head{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
.mealgrp-k{font-family:var(--mono);font-size:13px;color:var(--ink);font-weight:500;flex:none}
.mealgrp-sub{font-family:var(--mono);font-size:11.5px;color:var(--ink-60);margin-top:3px}
.mi{display:flex;justify-content:space-between;gap:12px;border-top:1px solid var(--grid);padding:9px 0}
.mi-main{min-width:0;flex:1}
.mi-t{font-weight:600;font-size:14px}
.mi-amt{color:var(--teal);font-family:var(--mono);font-size:12px;margin-top:2px}
.mi-macros{font-family:var(--mono);font-size:11.5px;color:var(--ink-30);margin-top:3px}
.mi-side{flex:none;text-align:right}
.mi-k{font-family:var(--mono);font-size:14px;font-weight:500}
.mi-side .link{display:block;margin-top:2px;padding:2px 0}
.mealgrp-head{display:flex;justify-content:space-between;align-items:center;gap:10px}
.mealgrp-toggle{background:none;border:0;padding:0;font:650 15px/1.2 var(--sans);color:var(--ink);display:flex;align-items:center;gap:7px;cursor:pointer;min-height:0}
.mealgrp-toggle .chev{color:var(--ink-30);font-size:11px;width:10px;display:inline-block;text-align:center}
.mealgrp-right{display:flex;align-items:center;gap:12px;flex:none}
.mealgrp-add{background:var(--accent);color:var(--on-accent);border:0;border-radius:50%;width:28px;height:28px;font-size:17px;line-height:1;padding:0;cursor:pointer}
.mi-empty{font-size:12.5px;color:var(--ink-30);padding:9px 0}
.foodtitle{font-weight:650;font-size:15px;margin-bottom:10px}
.askinput{font-size:16px}
.exmenu{background:none;border:1px solid var(--line);border-radius:9px;color:var(--ink-60);font-size:18px;line-height:1;padding:0;width:44px;height:38px;cursor:pointer}
.exmenu:active{background:var(--field)}
.exed-groups{margin-top:2px}
.exed-info{margin-top:10px}
.scanreticle{position:absolute;top:14%;bottom:14%;left:10%;right:10%;border:2px solid rgba(255,255,255,.5);border-radius:12px;pointer-events:none}
.scanline{position:absolute;left:-2px;right:-2px;top:50%;height:2px;background:var(--sonne);box-shadow:0 1px 8px rgba(0,0,0,.5)}
/* Hinweis, wenn zu lange kein Backup gezogen wurde */
.warnbox{color:var(--signal)!important;border-left:3px solid var(--signal);padding-left:10px}
.tbasis{color:var(--ink-30);font-size:11px}
/* Hinweis, dass eine begonnene Einheit noch nicht gespeichert ist */
.dirty{font:600 11px/1 var(--sans);color:var(--signal);letter-spacing:0;margin-left:6px;text-transform:none}
/* Einheitliche Leerzustaende: sagen was fehlt UND was zu tun ist */
.emptybox{text-align:center;padding:22px 14px;border:1px dashed var(--line);border-radius:12px;background:var(--field)}
.eb-t{font:650 13.5px/1.3 var(--sans);color:var(--ink-60)}
.eb-s{font-size:12px;line-height:1.45;color:var(--ink-60);margin-top:6px;max-width:34ch;margin-left:auto;margin-right:auto}
.card.compact .emptybox{padding:14px 12px}

.missbox{background:var(--field);border:1px solid var(--line);border-radius:12px;padding:16px;text-align:center}
.miss-t{font-weight:650;font-size:15px;margin-bottom:4px}
.miss-s{font-size:12.5px;color:var(--ink-60);line-height:1.5}
.miss-code{font-family:var(--mono);font-size:14px;color:var(--ink);margin-top:8px;letter-spacing:.04em}
.missbanner{background:color-mix(in srgb,var(--accent) 12%,var(--field));border:1px solid color-mix(in srgb,var(--accent) 35%,var(--line));border-radius:9px;padding:8px 10px;font-size:12px;color:var(--ink-60);margin:8px 0}
.wsel{display:flex;align-items:baseline;gap:10px;margin-bottom:8px;min-height:24px}
.wsel-w{font-family:var(--mono);font-size:23px;font-weight:600;color:var(--blue)}
.wsel-d{font-family:var(--mono);font-size:12px;color:var(--ink-60)}
.wsel-hint{font-size:12px;color:var(--ink-30)}
.wchart .wgrab{cursor:ew-resize}
.foodacts{display:flex;gap:8px;margin:0 0 10px}
.foodacts button{flex:1}
.foodcart{border-top:1px solid var(--line);margin-top:10px;padding-top:10px}
.cart-h{font:600 11px/1 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--ink-60);margin-bottom:8px}
.cart-i{display:flex;align-items:center;gap:10px;padding:5px 0}
.cart-t{flex:1;min-width:0;font-size:14px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cart-k{font-family:var(--mono);font-size:12px;color:var(--ink-60);flex:none}
.cart-x{flex:none;padding:2px 4px}
.cart-sum{font-family:var(--mono);font-size:12.5px;color:var(--ink);font-weight:500;margin-top:8px;text-align:right}
.card.compact{padding:13px}
.card.compact > h2{margin-bottom:10px}
.card.compact .goal{margin-bottom:9px}
.card.compact .goal:last-child{margin-bottom:0}
.card.compact .goal-bar{height:6px}
.card.compact .pickgrp{padding:9px 0 5px}
.card.compact .empty{padding:10px 0}
.pnote{margin-top:8px;font-size:13.5px;padding:9px 12px;border-radius:9px}
.block input.pnote{background:color-mix(in srgb,var(--ochre) 10%,var(--card));border:1px solid color-mix(in srgb,var(--ochre) 28%,var(--line));border-left:3px solid var(--ochre)}
.block input.pnote::placeholder{color:color-mix(in srgb,var(--ochre) 62%,var(--ink-30))}
.block input.pnote:focus{border-left-color:var(--ochre);box-shadow:0 0 0 3px color-mix(in srgb,var(--ochre) 15%,transparent)}
.ff-hint{font-size:11.5px;color:var(--ink-60);margin-top:14px}
.ff-calc{font-family:var(--mono);font-size:14px;margin-top:10px;color:var(--ink-60)}
.ff-calc b{color:var(--ink);font-weight:500}
.ff-sizes{margin-top:6px}
.ff-unit{margin-bottom:4px}
.ff-gml>label.f,.ff-piece>label.f{margin-top:8px}
ul.list li.exgrp-head{display:block;border-top:1px solid var(--grid);padding:0}
ul.list li.exgrp-head:first-child{border-top:0}
.exgrp-toggle{background:none;border:0;padding:0;width:100%;text-align:left;font:650 14px/1.2 var(--sans);color:var(--ink);display:flex;align-items:center;gap:8px;cursor:pointer;min-height:0}
.exgrp-toggle .chev{color:var(--ink-30);font-size:11px;width:10px;text-align:center;display:inline-block}
.exgrp-n{color:var(--ink-30);font-family:var(--mono);font-size:12px;margin-left:auto}
.exsub .li-t{padding-left:18px}
.exsub .li-s{padding-left:18px}
.ansub-seg{margin:16px 0 16px}
.wchart{touch-action:pan-y;-webkit-user-select:none;user-select:none;cursor:ew-resize}
.wsel{flex-wrap:wrap}
.wsel .wsel-hint{margin-left:auto}
.profcard{padding:14px}
.profcard > h2{margin:0 0 11px}
.profcard.flash{border-color:var(--accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 22%,transparent);transition:box-shadow .3s,border-color .3s}
.tmeta .tofix{padding:0;font-size:inherit;text-align:left;color:var(--accent);font-weight:600;text-decoration:underline;text-underline-offset:2px}
.profrow{display:flex;align-items:center;gap:8px;margin-bottom:9px;flex-wrap:wrap}
.profrow:last-of-type{margin-bottom:0}
.proflab{font:550 11px/1 var(--sans);letter-spacing:.12em;text-transform:uppercase;color:var(--ink-30);flex:none}
.profrow .phaseseg{margin-left:auto}
.profnum{width:62px;min-height:32px;padding:5px 8px;text-align:center;font-family:var(--mono);font-size:14px}
.profunit{font-family:var(--mono);font-size:11.5px;color:var(--ink-30);flex:none}
#profHint{font-size:11.5px;color:var(--ink-30)}
.aninsight{font-size:12.5px;line-height:1.5;color:var(--ink-60);background:var(--field);border:1px solid var(--line);border-radius:9px;padding:9px 11px;margin-top:12px}
.aninsight b{color:var(--ink);font-weight:600}
.mbar{margin-bottom:11px}.mbar:last-child{margin-bottom:0}
.mbar-top{display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:4px}
.mbar-top span:first-child{font-weight:600}
.mbar-v{font-family:var(--mono);color:var(--ink-60)}
.mbar-track{height:8px;border-radius:5px;background:var(--grid);overflow:hidden}
.mbar-track i{display:block;height:100%;border-radius:5px;background:var(--accent)}
.macrolegend .ml{display:flex;align-items:center;gap:8px;margin-bottom:9px;font-size:13px}
.macrolegend .ml:last-child{margin-bottom:0}
.macrolegend .ml i{width:11px;height:11px;border-radius:3px;flex:none}
.macrolegend .ml b{font-family:var(--mono);font-weight:500}
.macrolegend .ml span{color:var(--ink-30);font-family:var(--mono);font-size:12px;margin-left:auto}

/* ---- Körper-Dashboard (Prototyp-Layout) ---- */
.wcard .lab{font:600 11px/1 var(--sans);letter-spacing:.12em;text-transform:uppercase;color:var(--ink-30);margin-bottom:10px}
.w-big{font-family:var(--mono);font-size:26px;font-weight:600;line-height:1}
.w-big span{font-size:12px;color:var(--ink-30)}
.w-delta{font-family:var(--mono);font-size:12px;font-weight:600;margin-top:5px;color:var(--ink-60)}
.w-delta.gut{color:var(--teal)}
.w-delta.weg{color:var(--ochre)}
.w-sub{font-family:var(--mono);font-size:11px;color:var(--ink-30);margin-top:4px}
.w-spark{margin-top:10px;display:block}
.mac-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
.mac-t{font:650 14px var(--sans)}
.pill{display:inline-flex;align-items:center;background:var(--field);border:1px solid var(--line);border-radius:99px;padding:4px 11px;font:600 11px var(--sans);color:var(--ink-60);min-height:0;cursor:pointer}
.pill:active{transform:none}
.bar{margin-bottom:11px}
.bar:last-child{margin-bottom:0}
.bar-top{display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px}
.bar-top .k{font-weight:600}
.bar-top .v{font-family:var(--mono);color:var(--ink-60)}
.bar-top .v b{color:var(--ink);font-weight:600}
.track{height:7px;border-radius:5px;background:var(--grid);overflow:hidden}
.track i{display:block;height:100%;border-radius:inherit}
.track.sm{height:6px}
.more{width:100%;margin-top:8px;background:none;border:0;color:var(--ink-60);font:600 12px var(--sans);padding:6px;min-height:0;cursor:pointer}
.more:active{transform:none}
.extra{padding-top:8px;border-top:1px solid var(--grid);margin-top:2px}
.extra .bar{margin:11px 0}
.tmeta{font-family:var(--mono);font-size:11px;color:var(--ink-30);margin-top:10px;text-align:right}
.card.meals{padding:6px 16px 14px}
.meals-head{display:flex;align-items:center;justify-content:space-between;padding:12px 0 2px}
.meals-head .t{font:650 15px var(--sans)}
.meals-head .k{font-family:var(--mono);font-size:13px;color:var(--ink-60)}
.card.meals .list{margin:0;padding:0;list-style:none}
.mealgrp-add{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;min-height:26px;border:0;border-radius:99px;background:var(--accent);color:var(--on-accent);font-size:15px;line-height:1;padding:0;flex:none}


/* ==== Redesign 07/26 ==== */
/* Bottom-Nav: safe-area nur einmal zaehlen */
:host{padding-bottom:calc(72px + env(safe-area-inset-bottom))}
nav{padding-bottom:0}
nav .inner{padding:6px 6px calc(6px + env(safe-area-inset-bottom))}
nav button{min-height:44px;padding:5px 2px;gap:3px}
.toast{bottom:calc(82px + env(safe-area-inset-bottom));z-index:95}

/* Karten-Ueberschriften */
.card > h2{font:650 15px/1.25 var(--sans);letter-spacing:-.01em;text-transform:none;color:var(--ink);margin:0 0 12px}
.card.input > h2{color:var(--ink)}
.card.compact > h2{margin-bottom:10px}
.cardhead{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 12px}
.cardhead > h2{margin:0}
.cardmeta{font-family:var(--mono);font-size:11.5px;color:var(--ink-30);flex:none}

/* Daten: Uebersicht + Import */
.tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--line);border:1px solid var(--line);border-radius:12px;overflow:hidden}
.tiles > div{background:var(--card);padding:12px 3px;text-align:center}
.tiles b{display:block;font-family:var(--mono);font-size:20px;font-weight:600;font-variant-numeric:tabular-nums}
.tiles span{display:block;font:600 11px/1.2 var(--sans);letter-spacing:.09em;text-transform:uppercase;color:var(--ink-30);margin-top:6px}
.improw{display:flex;align-items:center;gap:12px;padding:11px 0;border-top:1px solid var(--grid)}
.improw:first-of-type{border-top:0;padding-top:2px}
.impic{flex:none;width:36px;height:36px;border-radius:10px;background:var(--field);border:1px solid var(--line);display:flex;align-items:center;justify-content:center;color:var(--ink-60)}
.impic svg{width:18px;height:18px}
.impmain{flex:1;min-width:0}
.impt{font-weight:600;font-size:14px}
.imps{font-size:12px;color:var(--ink-30);margin-top:2px}
.improw button{flex:none}

/* Koerper: kompakte Eingabezeile */

/* Ziel-Sheet */
#goalOv .picksheet{max-height:94%;overflow-y:auto}
#goalOv .phaserow{margin:2px 0 14px}
.goalmeta{font-family:var(--mono);font-size:11.5px;color:var(--ink-30);margin-top:10px}

/* Plan: Tages-Badges */
.split-head .splitmeta{font-family:var(--mono);font-size:11.5px;color:var(--ink-30);flex:none}
.dayline{display:flex;align-items:center;gap:9px;min-width:0}
.daybadge{display:inline-flex;align-items:center;background:color-mix(in srgb,var(--accent) 16%,transparent);border:1px solid color-mix(in srgb,var(--accent) 34%,transparent);color:var(--accent);border-radius:99px;padding:3px 10px;font:650 11.5px/1 var(--sans);flex:none}
.daycount{font-family:var(--mono);font-size:12px;color:var(--ink-60)}
.day .day-ex{margin-top:7px}

/* Training: Einheit-Karte */
#unitCard .block{background:var(--field);box-shadow:none}
`;

const TAP_CSS = `
/* ===================================================================
   TOUCH-TARGETS
   Alles Anklickbare auf mindestens --tap (44 px, Apples Mindestmass
   fuer Trefferflaechen) und optisch etwas grosszuegiger. Bewusst als
   eigener Block ganz am Ende, damit sich die Groessen an einer Stelle
   nachjustieren oder komplett wieder entfernen lassen.
   Reihenfolge beachten: die Ausnahmen stehen absichtlich hinter der
   allgemeinen button-Regel und ueberschreiben sie.
   =================================================================== */

/* --- Buttons allgemein --- */
button{padding:13px 18px;min-height:var(--tap)}
button.tiny{padding:11px 14px;font-size:13.5px;min-height:var(--tap)}
button.link{padding:10px 4px;font-size:13.5px;min-height:40px}

/* --- Kopfzeile --- */
#today{padding:9px 13px;font-size:12.5px;min-height:40px}

/* --- Bottom-Nav: das am haeufigsten getroffene Element der App --- */
nav button{min-height:54px;padding:8px 2px;gap:5px;font-size:11px}
nav button svg{width:25px;height:25px}

/* --- Pills, Chips, Segmente --- */
.pill{padding:8px 14px;font-size:12.5px;min-height:36px;align-items:center}
.chip{display:inline-flex;align-items:center;padding:10px 15px;font-size:13px;min-height:40px}
.pickchips{gap:8px}
.seg button{min-height:46px;padding:12px 0;font-size:12.5px}
.phaseseg{padding:3px}
.phaseseg button{padding:8px 14px;font-size:12px;min-height:34px}
.more{padding:13px 8px;font-size:12.5px;min-height:var(--tap)}

/* --- Listen und Auswahl --- */
.pickitem{padding:13px 4px;min-height:52px}
ul.list li{padding:13px 0}
.improw{padding:13px 0}

/* --- Mahlzeiten --- */
.mealgrp-toggle{min-height:var(--tap);padding:2px 0}
.mealgrp-toggle .chev{font-size:13px;width:13px}
.mealgrp-add{width:38px;height:38px;min-height:38px;font-size:21px}
.mi-side .link{display:block;margin-top:0;padding:9px 0;min-height:38px}

/* --- Trainingslog: Saetze loeschen, Bloecke entfernen --- */
.block-head .rm,.setrow .del{min-width:var(--tap);min-height:var(--tap);padding:10px 0;font-size:17px}

/* --- Eingabefelder: zaehlen als Trefferflaeche, oft einhaendig bedient --- */
input,select,textarea{padding:12px 13px;min-height:var(--tap)}

/* --- Warenkorb der Produktsuche --- */
button.link.cart-x{padding:10px 12px;min-height:var(--tap);font-size:15px}
`;

const GYM_CSS = `
/* ===================================================================
   TRAINING: Satzzeile mit RIR und Aufwärmen, Startknopf, aktiver Modus
   =================================================================== */

/* --- Satzzeile: vier Felder plus zwei Knöpfe, deshalb enger geführt --- */
.setrow{gap:6px}
.setrow .setno{width:18px}
.block .pnote{margin-bottom:8px}
.setrow input{padding-left:4px;padding-right:4px;text-align:center}
.setrow input.rir{flex:0 0 48px}
/* Weniger Rand um die Saetze, damit Gewicht und Wdh. ganz lesbar bleiben */
#unitCard{padding-left:12px;padding-right:12px}
#unitCard .block{padding-left:10px;padding-right:10px}
/* Sehr schmale Geraete: W und Loeschen rutschen in eine zweite Zeile */
@media (max-width:359px){
  .setrow{flex-wrap:wrap}
  .setrow input:not(.rir){flex-basis:64px}
  .setrow .warmtog{margin-left:auto}
  .block .setrow[data-done="1"]::after{top:22px}
  .block-head{gap:4px}
  .block-head .expick{min-width:0;padding-left:10px;padding-right:10px;overflow-wrap:anywhere}
}
.setrow .warmtog{
  flex:none;width:38px;min-width:38px;padding:9px 0;text-align:center;border:1px solid var(--line);
  background:transparent;color:var(--ink-30);font:700 12px/1 var(--sans);border-radius:var(--ri)
}
.setrow .warmtog[aria-pressed="true"]{background:var(--ochre);border-color:var(--ochre);color:var(--on-accent)}
.setrow[data-warm="1"] input{opacity:.72}
.setrow[data-done="1"]{position:relative}
.setrow[data-done="1"]::after{
  content:"✓";position:absolute;left:-2px;top:50%;transform:translateY(-50%);
  color:var(--teal);font-weight:700;font-size:13px;pointer-events:none
}
.setrow[data-done="1"] input{border-color:color-mix(in srgb,var(--teal) 45%,var(--line))}

/* --- Startknopf: der wichtigste Knopf der App --- */
.startbtn{
  width:100%;display:flex;align-items:center;justify-content:center;gap:9px;
  padding:16px 18px;font-size:16px;font-weight:700;letter-spacing:.01em;
  border-radius:14px;min-height:56px;
  box-shadow:0 2px 10px color-mix(in srgb,var(--accent) 28%,transparent)
}
.startbtn .sb-s{font:500 12px/1 var(--sans);opacity:.85;display:block;margin-top:3px}
.startbtn{flex-direction:column;gap:0}
/* Laeuft noch eine Einheit, wechselt der Knopf auf die Signalfarbe */
.startbtn.resume{background:var(--ochre);border-color:var(--ochre);color:var(--on-accent);box-shadow:0 2px 10px color-mix(in srgb,var(--ochre) 30%,transparent)}

/* --- Aktiver Trainingsmodus: eigener Vollbildmodus --- */
.atov{
  position:fixed;left:0;right:0;top:var(--vvt,0px);height:var(--vvh,100%);
  z-index:70;background:var(--bg);display:flex;flex-direction:column
}
.atwrap{
  width:100%;max-width:580px;margin:0 auto;flex:1;min-height:0;
  display:flex;flex-direction:column;
  padding:calc(12px + env(safe-area-inset-top)) 16px calc(12px + env(safe-area-inset-bottom))
}
.athead{display:flex;align-items:center;justify-content:space-between;gap:10px;flex:none}
.atcount{font:600 11px/1 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--ink-60)}
.atdur{font-family:var(--mono);font-size:12px;color:var(--ink-30);font-variant-numeric:tabular-nums;margin-left:auto;margin-right:12px}
.atbar{height:6px;border-radius:99px;background:var(--grid);overflow:hidden;margin:10px 0 6px;flex:none}
.atbar i{display:block;height:100%;background:var(--accent);border-radius:99px;transition:width .25s}
.atprog{font-family:var(--mono);font-size:11.5px;color:var(--ink-30);flex:none}
.atbody{flex:1;min-height:0;overflow-y:auto;padding:12px 0 4px}

.atex{font:700 24px/1.15 var(--sans);letter-spacing:-.01em;margin-bottom:6px}
.atref{font-family:var(--mono);font-size:11.5px;color:var(--ink-60);line-height:1.5}
.atsug{
  margin-top:10px;padding:10px 12px;border-radius:11px;background:var(--field);
  border:1px solid var(--line);font-family:var(--mono);font-size:12px;color:var(--ink);
  display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap
}
.atsug .link{color:var(--accent);font-weight:600;white-space:nowrap}

.atsets{margin:14px 0 0}
.atset{
  display:flex;align-items:center;gap:10px;padding:11px 12px;border-radius:11px;
  background:var(--field);border:1px solid var(--line);margin-bottom:7px;min-height:var(--tap);cursor:pointer
}
.atset.done{background:color-mix(in srgb,var(--teal) 12%,var(--card));border-color:color-mix(in srgb,var(--teal) 35%,var(--line))}
.atset.warm{border-style:dashed}
.ats-n{font-family:var(--mono);font-size:12px;color:var(--ink-30);width:22px;flex:none}
.ats-v{font-family:var(--mono);font-size:14px;flex:1}
.ats-c{color:var(--teal);font-weight:700;flex:none}

.atnow{margin-top:16px;padding:14px;border-radius:14px;background:var(--card);border:1px solid var(--line)}
.atnow-l{font:600 11px/1 var(--sans);letter-spacing:.12em;text-transform:uppercase;color:var(--ink-60);margin-bottom:10px}
.atnow-in{display:flex;gap:9px}
.atnow-in label{flex:1;display:block}
.atnow-in span{display:block;font:550 11px/1 var(--sans);letter-spacing:.08em;text-transform:uppercase;color:var(--ink-30);margin-bottom:5px}
.atnow-in input{font-family:var(--mono);font-size:22px;text-align:center;padding:12px 6px;min-height:56px}
.atnow-a{display:flex;gap:9px;margin-top:12px}
.atnow-a .at-warm{flex:0 0 auto;font-size:13px}
.atnow-a .at-ok{flex:1;font-size:16px;min-height:54px}

.atrest{flex:none;margin-top:10px;padding:12px 14px;border-radius:13px;background:var(--field);border:1px solid var(--line);text-align:center}
.atrest.over{background:color-mix(in srgb,var(--signal) 16%,var(--card));border-color:var(--signal)}
.atrest-l{font:600 11px/1 var(--sans);letter-spacing:.12em;text-transform:uppercase;color:var(--ink-60)}
.atrest-v{font-family:var(--mono);font-size:32px;font-variant-numeric:tabular-nums;margin:5px 0 9px}
.atrest.over .atrest-v{color:var(--signal)}
.atrest-a{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}

.atnav{display:flex;gap:9px;margin-top:10px;flex:none}
.atnav button{flex:1}
.atsave{width:100%;margin-top:9px;flex:none;min-height:52px;font-size:15px}

/* --- iOS zoomt beim Antippen in jedes Feld unter 16 px hinein und bleibt dort.
       !important, weil viele Einzelregeln kleinere Werte setzen. --- */
input,select,textarea{font-size:16px!important}
.atnow-in input{font-size:22px!important}
.profnum{width:70px}

/* --- Fortsetzen-Leiste ueber der Navigation --- */
.resumebar{
  position:fixed;left:10px;right:10px;bottom:calc(76px + env(safe-area-inset-bottom));z-index:45;
  display:flex;align-items:center;gap:10px;
  background:var(--ochre);color:var(--on-accent);
  border-radius:14px;padding:11px 12px 11px 14px;
  box-shadow:0 8px 24px color-mix(in srgb,var(--ochre) 40%,transparent);
  max-width:560px;margin:0 auto
}
.resumebar.over{background:var(--signal);box-shadow:0 8px 24px color-mix(in srgb,var(--signal) 40%,transparent)}
.rb-dot{width:8px;height:8px;border-radius:50%;background:var(--on-accent);flex:none;opacity:.9}
.rb-t{flex:1;font:600 13px/1.2 var(--sans);min-width:0}
.rb-r{font-family:var(--mono);font-size:15px;font-variant-numeric:tabular-nums;flex:none}
.rb-go{flex:none;background:var(--on-accent);color:var(--ochre);border:0;padding:9px 14px;font-size:13px;font-weight:700;min-height:38px;border-radius:10px}
.resumebar.over .rb-go{color:var(--signal)}

/* --- Uebungsbloecke: zugeklappt als Uebersicht, aufgeklappt zum Korrigieren --- */
.block .blockbody{display:none}
.block[data-open="1"] .blockbody{display:block}
.block[data-open="1"] .blocksum{display:none}
.blocksum{
  display:flex;align-items:baseline;justify-content:space-between;gap:10px;width:100%;
  background:none;border:0;padding:2px 0 2px;text-align:left;min-height:34px;color:var(--ink)
}
.bs-v{font-family:var(--mono);font-size:12.5px;color:var(--ink-60);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bs-v.bs-leer{color:var(--ink-30)}
.bs-n{font-family:var(--mono);font-size:11px;color:var(--ink-30);flex:none}
.blocktog{
  flex:none;width:38px;min-width:38px;padding:9px 0;text-align:center;border:0;
  background:transparent;color:var(--ink-30);font-size:13px;border-radius:var(--ri)
}
.block-fertig{box-shadow:inset 3px 0 0 var(--teal),0 1px 2px rgba(15,23,32,.04)}
.block-fertig .bs-n{color:var(--teal)}

/* --- Tagebuch: Wasser, Umfaenge und Notiz kompakt in einer Karte --- */
.drow-h{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:7px}
.dh-t{font:650 13.5px var(--sans)}
.dh-v{font-family:var(--mono);font-size:12.5px;color:var(--ink-60)}
.dh-s{font-family:var(--mono);font-size:11.5px;color:var(--ink-30);line-height:1.45}
.dchips{display:flex;gap:6px;flex-wrap:wrap}
/* Timerzeile im klassischen Loggen */
/* Historie zugeklappt */
.histtog{width:100%;background:none;border:0;padding:0;display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:var(--tap);color:var(--ink)}
.histtog h2{margin:0}
.histchev{color:var(--ink-30);font-size:13px}
.dchip{
  flex:1 1 auto;min-width:52px;padding:9px 6px;font:600 12.5px var(--sans);
  background:var(--field);color:var(--ink);border:1px solid var(--line);border-radius:9px;min-height:40px
}

/* Waehrend getippt wird, ist Speichern gesperrt — sichtbar, damit der
   ausgegraute Knopf nicht wie ein Fehler wirkt. */
:host([typing="1"]) #saveW,
:host([typing="1"]) .atsave{opacity:.4;filter:grayscale(.5)}
.refsug{color:var(--accent);font-weight:600;margin-top:4px}
`;
const INTRO_CSS = `
/* ===================================================================
   EINSTIEG: Erste Schritte, Begriffe, Startwerte
   =================================================================== */
/* Kleines Zeichen, volle Trefferflaeche ueber ::after */
.hilfe{position:relative;flex:none;display:inline-flex;align-items:center;justify-content:center;
  width:20px;height:20px;min-height:0;padding:0;border:0;background:none;color:var(--ink-60);border-radius:50%}
.hilfe svg{width:18px;height:18px;display:block}
.hilfe::after{content:"";position:absolute;inset:-12px}
.stat:has(.hilfe){position:relative}
.stat .hilfe{position:absolute;right:12px;top:32px}
.cardhead:has(> .hilfe) > h2{font:650 15px/1.25 var(--sans);letter-spacing:-.01em}
#splits .emptybox{margin-bottom:10px}

.intro-h{font:650 18px/1.25 var(--sans);letter-spacing:-.01em;margin:0 0 4px;color:var(--ink)}
.intro-p{font-size:13.5px;line-height:1.5;color:var(--ink-60);margin:0;text-wrap:pretty}
.intro-note{font-size:13px;line-height:1.5;color:var(--ink);background:var(--field);border:1px solid var(--line);
  border-radius:var(--ri);padding:10px 12px;margin:12px 0 0}
.intro-list{list-style:none;margin:12px 0 0;padding:0}
.intro-list li{border-top:1px solid var(--grid)}
.intro-list li:first-child{border-top:0}
.istep{display:flex;align-items:center;gap:12px;width:100%;min-height:60px;padding:10px 0;
  background:none;border:0;border-radius:var(--ri);color:var(--ink);text-align:left;font-weight:400;letter-spacing:0}
.istep-m{flex:none;width:24px;height:24px;border-radius:50%;border:1.5px solid var(--ink-30);
  display:flex;align-items:center;justify-content:center;color:transparent}
.istep-m svg{width:15px;height:15px}
.istep.fertig .istep-m{background:var(--teal);border-color:var(--teal);color:var(--card)}
.istep-t{flex:1;min-width:0}
.istep-t b{display:block;font-weight:600;font-size:15px;line-height:1.3}
.istep-t span{display:block;font-size:12.5px;line-height:1.4;color:var(--ink-60);margin-top:2px}
.istep.fertig b{color:var(--ink-60);font-weight:500}
.istep-p{flex:none;color:var(--ink-60)}
.istep-p svg{width:18px;height:18px;display:block}
.intro-foot{display:flex;justify-content:space-between;gap:12px;border-top:1px solid var(--grid);padding-top:4px;margin-top:4px}
.intro-foot button.link{min-height:var(--tap)}

/* Begriffe liegen auch ueber dem Vollbild-Training (z-index 70) */
#termOv{z-index:90}
.pickov.ueber,#notizOv{z-index:80}
#termOv .picksheet,#startwertOv .picksheet{overflow-y:auto}
#termOv .picksheet > *,#startwertOv .picksheet > *{flex-shrink:0}
.term-h{font:650 19px/1.25 var(--sans);letter-spacing:-.01em;margin:0 0 8px}
.term-p{font-size:15px;line-height:1.55;margin:0 0 10px;color:var(--ink);text-wrap:pretty}
.term-b{font-size:13.5px;line-height:1.5;color:var(--ink-60);background:var(--field);border:1px solid var(--line);
  border-radius:var(--ri);padding:10px 12px;margin:0 0 14px}

.sw-f{margin-top:14px}
.sw-l{display:block;font:600 13px/1.3 var(--sans);color:var(--ink);margin:0 0 6px}
.sw-f .seg{margin-bottom:0;border-radius:var(--ri)}
.sw-f .seg button{font-size:13px}
.sw-f .seg button:focus-visible{outline-offset:-3px}
.sw-row{display:flex;gap:10px}
.sw-row > div{flex:1;min-width:0}
.sw-row input{font-family:var(--mono);text-align:center}
.sw-erg{min-height:62px;margin:16px 0 12px;font-size:13.5px;line-height:1.5;color:var(--ink-60)}
.sw-erg b{display:block;font:600 22px/1.25 var(--mono);color:var(--ink);font-variant-numeric:tabular-nums;letter-spacing:-.02em}
.sw-erg .warn{color:var(--signal)}

.eb-a{margin-top:12px}
.atnow-in .atf{flex:1}
.atnow-in .atf-l{display:flex;align-items:center;justify-content:space-between;margin-bottom:5px;height:10px}
.atnow-in .atf-l span{margin:0}
.atnow-in .atf-l .hilfe::after{inset:-16px -12px -6px}
.anfang{font:400 13px/1.5 var(--sans);color:var(--ink-60);margin-top:6px}
.termzeile{display:flex;flex-wrap:wrap;justify-content:center;gap:0 20px}

/* ===================================================================
   LESBARKEIT UND BEDIENUNG (12/26)
   =================================================================== */
::placeholder{color:var(--ink-30);opacity:1}
.cardhead > h2{font:650 15px/1.25 var(--sans);letter-spacing:-.01em}
.stat .k{font:550 12px/1.2 var(--sans);letter-spacing:0;text-transform:none}
.stat .s{margin-top:2px}
/* Fuenf Werte: drei oben, zwei unten, kein leeres Feld */
.tiles{grid-template-columns:repeat(6,1fr)}
.tiles > div{grid-column:span 2}
.tiles > div:nth-child(n+4){grid-column:span 3}
.tiles span{letter-spacing:.04em}
/* Trefferflaechen */
button.link,.chip,.pill,#today,.dchip{min-height:var(--tap)}
.phaseseg button{min-height:38px}
.profnum{min-height:var(--tap)}
.mealgrp-add,.wadd{width:var(--tap);height:var(--tap);min-height:var(--tap)}
.exgrp-toggle{min-height:48px}
.rb-go{min-height:var(--tap)}
/* Gewichtskarte: ganz antippbar, das Plus zeigt es */
.wcard{position:relative;cursor:pointer}
.wcard .lab{padding-right:36px;letter-spacing:0;text-transform:none;font-size:12px;line-height:1.3}
.wadd{position:absolute;top:4px;right:4px;padding:0;border:0;background:none;color:var(--accent);
  display:flex;align-items:center;justify-content:center}
.wadd svg{width:22px;height:22px}
.mealgrp-offen{display:block;color:var(--ochre)!important;font-weight:600!important;text-align:left}
.li-mehr{padding:0!important}
.li-mehr .more{margin:0}
.cal-day.sel .cal-dots i{background:var(--on-accent)!important}
/* Aktives Training */
.atsug{flex-wrap:nowrap;padding:4px 12px}
div.atset{cursor:default}
button.atset{width:100%;color:var(--ink);text-align:left;font-weight:400;letter-spacing:0}
.atrest{padding:8px 12px;text-align:left}
.atrest-z{display:flex;align-items:center;justify-content:space-between;gap:6px 10px;flex-wrap:wrap}
.atrest-v{font-size:24px;line-height:1;margin:4px 0 0}
.atrest-a{gap:6px;flex-wrap:nowrap}
.atrest-a button.tiny{padding:10px;white-space:nowrap}
.picksheet:focus,.atwrap:focus{outline:none}
/* Kein leeres Feld bei ungerader Anzahl */
.stats > .stat:last-child:nth-child(odd){grid-column:1/-1}
/* Schmale Geraete */
.proflab{letter-spacing:.05em}
.profrow .profnum{width:62px;padding-left:4px;padding-right:4px}
.cal-grid{grid-template-columns:repeat(7,minmax(0,1fr))}
.cal-day{width:100%;min-width:0;aspect-ratio:auto;height:46px}
.macrolegend b,.macrolegend span{white-space:nowrap}
.toast{width:max-content}
.toast.oben{bottom:auto;top:calc(12px + env(safe-area-inset-top))}
@media (max-width:359px){
  .dchip{min-width:44px;padding-left:2px;padding-right:2px}
  .macrolegend .ml{gap:5px;font-size:12px}
  .macrolegend .ml span{font-size:11px}
}
`;

const MARKT_CSS = `
/* ===================================================================
   MARKT (12/26): das Aussehen der App
   Große runde Farbflächen, eine kräftige Schrift, Pillenknöpfe.
   Steht am Ende und legt Form und Schriftgrößen aller Bausteine fest.
   =================================================================== */
:host{font-size:16px;line-height:1.35;font-variant-numeric:tabular-nums;
  padding-bottom:calc(112px + env(safe-area-inset-bottom))}
.wrap{padding:0 12px}
.ic{width:20px;height:20px;flex:none;display:inline-block;vertical-align:-4px}
/* Browser-eigene Zeichen (Datumsfeld, Rollbalken) folgen dem Modus */
:host{color-scheme:light;--hinweis:30%}
:host([theme="dark"]){color-scheme:dark;--hinweis:14%}
@media (prefers-color-scheme:dark){:host([theme="auto"]){color-scheme:dark;--hinweis:14%}}
::selection{background:var(--sonne);color:var(--auf-sonne)}

/* --- Flächen mit eigener Farbwelt: Token lokal umgesetzt --- */
.held{--card:#FFD12E;--ink:#2B1236;--platz:#DDAE0C;--blatt:#2B1236;--neutral:#7A4B8E}
.gew{--bg:#2B1236;--card:#2B1236;--field:#43274F;--line:#573A65;--grid:#4A2D57;--ink:#FFFFFF;--ink-60:#DCCAE6;--ink-30:#CDB8DA;
  --blue:#FFD12E;--accent:#FFD12E;--on-accent:#2B1236;--teal:#8BE3AC;--ochre:#FFB04A}
@media (prefers-color-scheme:dark){
  :host([theme="auto"]) .held{--card:#4A2A5B;--ink:#FFE27A;--platz:#6B4480;--blatt:#FFE27A;--neutral:#C9A6DC}
  :host([theme="auto"]) .gew{--bg:#C6F08A;--card:#C6F08A;--field:#B1DE72;--line:#94C254;--grid:#A9D66A;--ink:#1D3108;--ink-60:#2B460F;--ink-30:#33500F;
    --blue:#23410A;--accent:#23410A;--on-accent:#C6F08A;--teal:#23410A;--ochre:#6B3300}
}
:host([theme="dark"]) .held{--card:#4A2A5B;--ink:#FFE27A;--platz:#6B4480;--blatt:#FFE27A;--neutral:#C9A6DC}
:host([theme="dark"]) .gew{--bg:#C6F08A;--card:#C6F08A;--field:#B1DE72;--line:#94C254;--grid:#A9D66A;--ink:#1D3108;--ink-60:#2B460F;--ink-30:#33500F;
  --blue:#23410A;--accent:#23410A;--on-accent:#C6F08A;--teal:#23410A;--ochre:#6B3300}

/* --- Kopfzeile --- */
header{background:var(--bg);border:0;backdrop-filter:none;-webkit-backdrop-filter:none;padding:calc(16px + env(safe-area-inset-top)) 22px 12px}
header .inner{align-items:center}
h1{font:800 30px/1 var(--sans);letter-spacing:-.03em}
h1::before{content:none}
#today{background:var(--card);border:0;color:var(--ink);font:600 15px/1 var(--sans);letter-spacing:0;padding:0 16px}

/* --- Karten und Überschriften --- */
.card,.card.compact,.card.meals,.profcard,:host([compact="true"]) .card{background:var(--card);color:var(--ink);border:0;border-radius:var(--r);box-shadow:none;padding:22px 20px;margin:10px 0}
.view > .card:first-child,.ansub > .card:first-child{margin-top:0}
.card > h2,.cardhead > h2,.cardhead:has(> .hilfe) > h2,.mac-t,.meals-head .t{font:800 22px/1.15 var(--sans);letter-spacing:-.02em;color:var(--ink)}
.card > h2,.card.compact > h2,.profcard > h2{margin:0 0 14px}
.cardhead,.mac-head{margin:0 0 14px;min-height:32px}
.meals-head{padding:0 0 4px}
.meals-head .k,.cardmeta{font-size:15px;color:var(--ink-60)}
.histtog{margin:-6px 0;min-height:44px}
#ringCard{margin-top:0}
.histchev,.chev{color:var(--ink-60);display:inline-flex}
.hint{font-size:14px;line-height:1.45}
#profHint,.imps{font-size:14px;color:var(--ink-60)}
.pickgrp,.cart-h,.atnow-l,.atrest-l,.atcount,label.f,.phaselab,.proflab,.cal-dow,.swap-tag,
.atnow-in span,.tiles span,.pr{font-family:var(--sans);font-weight:600;font-size:14px;line-height:1.2;letter-spacing:0;text-transform:none;color:var(--ink-60)}
.pickgrp{color:var(--ink);font-weight:800;font-size:16px}
.proflab,.phaselab{color:var(--ink);font-size:16px}
.pr{display:inline-block;background:var(--sonne);color:var(--auf-sonne);border-radius:99px;padding:2px 9px;font-weight:800}
.swap-tag{color:var(--ochre)}

/* --- Knöpfe --- */
button{border-radius:99px;font-weight:800;letter-spacing:0;min-height:48px;padding:12px 20px;line-height:1.2}
button.ghost{background:var(--field);border-color:transparent;color:var(--ink);font-weight:600}
button.tiny{font-size:15px;padding:11px 14px;min-height:48px}
button.link{font-size:15px;font-weight:600;color:var(--ink-60);min-height:var(--tap)}
button.link.warn{color:var(--signal)}
button:not(.link):has(> .ic:first-child),button.link:has(> .ic){display:inline-flex;align-items:center;justify-content:center;gap:7px}
button:active{transform:scale(.98)}
nav button:active,.pill:active,.more:active,#today:active,.cal-day:active{transform:none}
button:focus-visible{outline:3px solid var(--blue);outline-offset:2px}
.pill,.chip,.dchip{background:var(--field);border:0;color:var(--ink);font:600 15px/1.1 var(--sans);border-radius:99px;min-height:46px;padding:0 16px}
.chip.on{background:var(--accent);color:var(--on-accent)}
.dchip{padding:0 6px;display:inline-flex;align-items:center;justify-content:center}
.dchips{gap:8px;flex-wrap:nowrap}
.dchip{flex:1 1 0;min-width:0}
.more{font:600 15px/1.2 var(--sans);color:var(--ink-60);margin-top:6px}
.exmenu{border:0;background:var(--field);border-radius:99px;width:46px;height:44px;color:var(--ink);display:inline-flex;align-items:center;justify-content:center}
#wipe{border-color:transparent!important}

/* --- Felder --- */
input,select,textarea{background:var(--field);border:2px solid transparent;border-radius:24px;min-height:48px;padding:11px 16px}
input:focus,select:focus,textarea:focus{border-color:var(--blue);box-shadow:none}
.profnum{width:76px;min-height:48px;padding:8px;font-size:16px;font-weight:600}
.profrow .profnum{width:62px}
#pAge ~ .proflab{margin-left:4px!important}
.profunit{font-size:15px;color:var(--ink-60)}

/* --- Umschalter --- */
.seg,.sw-f .seg{background:var(--card);border:0;border-radius:99px;padding:5px;gap:2px;overflow:visible}
.card .seg,.picksheet .seg,.phaseseg,.sw-f .seg{background:var(--field);border:0;padding:4px}
.seg button,.sw-f .seg button,.phaseseg button{background:none;border-radius:99px;color:var(--ink-60);font:600 15px/1.1 var(--sans);min-height:44px;padding:0 12px}
.phaserow .phaseseg button{font-size:15px;padding:0 6px}
.seg button[aria-pressed="true"],.phaseseg button[aria-pressed="true"]{background:var(--accent);color:var(--on-accent);font-weight:800}
.profrow{margin-bottom:12px;gap:8px}

/* --- Startseite: Obstkiste --- */
.held-z{display:flex;align-items:flex-end;justify-content:space-between;gap:12px}
.held-g{font-weight:800;font-size:min(88px,25vw);line-height:.85;letter-spacing:-.04em}
.held-g.lang{font-size:min(64px,17vw)}
.held-g.sehrlang{font-size:min(44px,11.5vw)}
.ja-x{margin:0;font-size:16px;line-height:1.45;color:var(--ink-60);white-space:pre-line}
.asklive{margin:10px 4px 0;font-size:16px;font-weight:600;color:var(--ink)}
button.gefahr{background:var(--signal);border-color:var(--signal);color:var(--card)}
.ue-g.wenig{font-weight:600;font-size:14px;color:var(--ink-60)}
#exUebersicht li:not(.li-mehr){padding:0}
.zielprot + .phaserow{margin-top:18px!important}
#v-an .card > .aninsight{margin:0 0 14px}
#v-an .legende{margin:8px 0 0;font-size:14px;line-height:1.4;color:var(--ink-60)}
#v-an .legende:empty,#v-an .stats:empty,#v-an .legend:empty{display:none}
#v-an .stats{margin-top:14px}
.mini{flex:none;width:64px;height:28px}
.ue-g{flex:none;min-width:58px;text-align:right;font-weight:800;font-size:15px}
#exUebersicht .zeile{gap:10px}
.held-w{white-space:nowrap;font-weight:600;line-height:1.25;text-align:right}
.kiste{display:grid;grid-template-columns:repeat(9,1fr);gap:5px;margin:20px 0 12px}
.kiste svg{display:block;width:100%}
.held-s{font-weight:600;font-size:14px}
/* --- Startseite: Makro-Säulen --- */
.mak{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.saeule{height:104px;border-radius:20px;background:var(--field);display:flex;align-items:flex-end;overflow:hidden;margin-bottom:10px}
.saeule i{display:block;width:100%;border-radius:20px;transition:height .45s cubic-bezier(.16,1,.3,1)}
.mak b{font-size:24px;font-weight:800;letter-spacing:-.02em;line-height:1.1}
.mak-s{font-size:14px;line-height:1.3;color:var(--ink-60);margin-top:2px;hyphens:manual}
.mak-m{color:var(--ink);font-weight:800}
.tmeta,.tbasis{font-size:13px;color:var(--ink-60);text-align:left}
.extra{border:0;margin:0;padding-top:6px}
.bar-top,.mbar-top{font-size:15px;align-items:center;margin-bottom:6px}
.track,.track.sm,.goal-bar,.card.compact .goal-bar,.mbar-track,.atbar{height:18px;border-radius:99px;background:var(--field)}
.track i,.goal-bar i,.mbar-track i,.atbar i{border-radius:99px}
/* --- Startseite: Gewicht --- */
.wcard .wadd{position:static;width:auto;height:auto;min-height:44px;padding:0 18px;background:var(--accent);color:var(--on-accent);font:800 15px/1 var(--sans)}
.w-zeile{display:flex;align-items:flex-end;justify-content:space-between;gap:12px}
.w-big{font-size:46px;font-weight:800;letter-spacing:-.03em;line-height:1}
.wcard .lab{font:600 14px/1.2 var(--sans);color:var(--ink-60);padding:0;margin:6px 0 0}
.w-delta{font-size:15px;line-height:1.25;font-weight:600;text-align:right;margin:0;color:var(--ink-60)}
.w-spark{width:100%;height:auto;margin:14px 0 6px}
.w-sub{display:flex;justify-content:space-between;gap:12px;font-size:14px;color:var(--ink-60);margin:0}
/* --- Mahlzeiten --- */
.mealgrp{border:0;margin:0;padding:7px 0}
.mealgrp:first-child{margin:0;padding:7px 0}
.mealgrp-toggle{font:600 18px/1.2 var(--sans);gap:8px;border-radius:12px}
.mealgrp-toggle .chev{width:auto}
.mealgrp-toggle .ic{width:16px;height:16px}
.mealgrp-k{font-size:16px}
.mealgrp-add{width:48px;height:48px;min-height:48px}
.mealgrp-add .ic{width:22px;height:22px}
.mealgrp-sub,.mi-macros,.mi-amt{font-size:14px;color:var(--ink-60)}
.mi-t{font-size:16px}
.mi-k{font-size:16px;font-weight:600}
.mi{padding:12px 0}
.drow-h{margin-bottom:8px;align-items:center}
.dh-t{font:600 17px/1.2 var(--sans)}
.dh-v{font-size:16px;color:var(--ink)}
.dh-s{font-size:14px;color:var(--ink-60)}

/* --- Navigation: schwebende Pille --- */
nav{background:none;border:0;backdrop-filter:none;-webkit-backdrop-filter:none;pointer-events:none;padding:0 12px max(12px,env(safe-area-inset-bottom))}
nav .inner{pointer-events:auto;background:var(--card);border-radius:99px;padding:6px;box-shadow:0 0 0 4px var(--bg),0 8px 28px 4px rgba(43,18,54,.25)}
nav button{text-transform:none;flex:1 1 auto;min-width:0;min-height:60px;padding:6px 5px;gap:3px;border-radius:99px;color:var(--ink-60);font:600 12px/1.1 var(--sans);letter-spacing:-.01em}
nav button svg{width:24px;height:24px}
nav button[aria-current="page"]{background:var(--accent);color:var(--on-accent);font-weight:600}
.toast{background:var(--ink);color:var(--bg);font:600 15px/1.35 var(--sans);border-radius:24px;padding:13px 20px;bottom:calc(98px + env(safe-area-inset-bottom));box-shadow:0 8px 28px rgba(43,18,54,.28)}
.toast.oben{bottom:auto}
.resumebar{left:12px;right:12px;bottom:calc(94px + env(safe-area-inset-bottom));background:var(--sonne);color:var(--auf-sonne);border-radius:99px;padding:8px 8px 8px 20px;box-shadow:0 8px 28px rgba(43,18,54,.25)}
.resumebar.over{background:var(--signal);color:var(--auf-signal);box-shadow:0 8px 28px rgba(43,18,54,.25)}
.rb-dot{background:currentColor}
.rb-t{font:600 15px/1.2 var(--sans)}
.rb-r{font-size:18px;font-weight:800}
.rb-go,.resumebar.over .rb-go{background:#2B1236;color:#FFD12E;border-radius:99px;font-size:15px;padding:0 18px}

/* --- Training --- */
.startbtn,.startbtn.resume{background:var(--sonne);border-color:var(--sonne);color:var(--auf-sonne);box-shadow:none;border-radius:var(--r);min-height:84px;font:800 24px/1.1 var(--sans);letter-spacing:-.02em}
.startbtn .sb-s{font:600 15px/1.2 var(--sans);opacity:1;margin-top:5px}
.goal{margin-bottom:16px}
.card.compact .goal{margin-bottom:14px}
.goal-top{margin-bottom:7px}
.goal-t{font-size:16px}
.goal-v{font-size:16px;color:var(--ink-60)}
.goal-v .ic{width:18px;height:18px;color:var(--teal)}
.tiles,.stats{background:none;border:0;border-radius:0;gap:8px;overflow:visible}
.tiles > div,.stat{background:var(--field);border-radius:20px;padding:14px}
.tiles > div{padding:14px 4px}
.tiles b{font-size:26px;font-weight:800;letter-spacing:-.02em;line-height:1.1}
.tiles span{margin-top:3px;font-size:13px}
.stat .k{font:600 14px/1.2 var(--sans)}
.stat .v{font-size:26px;font-weight:800;letter-spacing:-.02em;line-height:1.1;margin-top:6px}
.stat .s{font-size:14px;line-height:1.3;color:var(--ink-60);margin-top:3px}
.stat .hilfe{top:12px;right:12px}
#unitCard{padding-left:14px;padding-right:14px}
.block,#unitCard .block{background:var(--field);border:0;border-radius:24px;box-shadow:none;padding:12px 10px}
.block input,.block .ghost,.block .expick{background:var(--card)}
#unitCard .block.block-fertig{background:color-mix(in srgb,var(--teal) 16%,var(--card))}
.block.swapped{box-shadow:none}
.block .expick{border:0}
.setno,.ref,.bs-v,.bs-n{font-size:14px;color:var(--ink-60)}
.setrow input{padding-left:4px;padding-right:4px;font-weight:600}
.setrow .warmtog{border:0;background:var(--card);color:var(--ink-60);font-size:14px;border-radius:99px;width:42px;min-width:42px;padding:0}
.setrow .warmtog[aria-pressed="true"]{background:var(--sonne);border-color:var(--sonne);color:var(--auf-sonne)}
.atnow-a .at-warm[aria-pressed="true"]{background:var(--field);border-color:var(--ink);color:var(--ink);font-weight:800}
.setrow .del,.block-head .rm,.blocktog{color:var(--ink-60);display:inline-flex;align-items:center;justify-content:center;padding:0}
.block input.pnote{background:color-mix(in srgb,var(--sonne) var(--hinweis),var(--card));border:2px solid transparent;border-radius:24px;padding:11px 16px;font-size:16px}
.block input.pnote::placeholder{color:var(--ink-60)}
.block input.pnote:focus{border-color:var(--blue);box-shadow:none}
/* Aktives Training */
.atwrap{padding-left:12px;padding-right:12px}
.athead{padding:0 6px;gap:6px}
.athead .link{padding-left:6px;padding-right:6px}
.atcount,.atdur,.daycount{white-space:nowrap}
.atcount{color:var(--ink)}
.atdur,.atprog{font-size:14px;color:var(--ink-60)}
.atbar{background:var(--card);height:16px}
.atzeile{display:flex;justify-content:space-between;gap:10px;padding:0 6px}
.atex{font:800 32px/1.05 var(--sans);letter-spacing:-.03em;padding:0 6px}
.atref{font-size:14px;padding:0 6px}
.anfang{font-size:15px;padding:0 6px}
.atsug{background:var(--card);border:0;border-radius:24px;font-size:15px;padding:6px 8px 6px 16px}
.atsug .link{padding:0 10px;font-weight:800;color:var(--ink)}
.atset{background:var(--card);border:0;border-radius:20px;padding:12px 16px;min-height:48px}
.atset.done{background:color-mix(in srgb,var(--teal) 18%,var(--card))}
button.atset:has(> .ic),button.atset{display:flex;justify-content:flex-start}
.atset.warm{border:2px dashed var(--line)}
.ats-n{font-size:15px;color:var(--ink-60)}
.ats-v{font-size:17px;font-weight:600}
.atnow{background:var(--card);border:0;border-radius:var(--r);padding:18px 16px}
.atnow-l{font-size:18px;font-weight:800;color:var(--ink);letter-spacing:-.01em}
.atnow-in input{font-weight:800;border-radius:22px;min-height:66px;padding:8px 4px;font-size:28px!important}
.atnow-in label > span{margin-bottom:6px}
.atnow-in .atf-l{height:17px;margin-bottom:6px}
.atnow-a .at-ok{font-size:18px;min-height:58px;padding:0 14px}
.atnow-a .at-warm{font-size:15px;padding:0 16px}
.at-add{background:var(--card)!important}
.atrest{background:var(--sonne);color:var(--auf-sonne);border:0;border-radius:24px;padding:10px 10px 10px 18px}
.atrest .atrest-l{color:inherit}
.atrest-v{font-size:30px;font-weight:800;letter-spacing:-.02em}
.atrest.over{background:var(--signal);color:var(--auf-signal)}
.atrest.over .atrest-v{color:inherit}
.atrest-a button.tiny{background:#FFF0B8;color:#2B1236;padding:0 12px;min-height:46px}
.atnav button{background:var(--card)}
.atsave{font-size:17px}
.atsave.ghost{background:var(--card)}

/* --- Listen, Plan, Katalog --- */
ul.list li{border-color:var(--grid)}
.li-t,.goal-t,.impt{font-size:16px}
.li-s{font-size:14px}
.li-d{font-size:14px;color:var(--ink-60)}
.pickitem{font-size:17px;font-weight:600;border-color:var(--grid)}
.split{background:var(--field);border:0;border-radius:24px}
.split-head{background:none;border:0;padding:16px 16px 6px}
.split-head .t{font-weight:800;font-size:19px;letter-spacing:-.01em}
.split-head .splitmeta,.daycount,.exgrp-n{font-size:14px;color:var(--ink-60)}
.day{padding:10px 16px;border-color:var(--line)}
.day-ex{font-size:14px;line-height:1.4}
.split .ghost{background:var(--card)}
.daybadge{background:var(--accent);color:var(--on-accent);border:0;font:600 15px/1 var(--sans);padding:7px 14px}
.exgrp-toggle{font:600 17px/1.2 var(--sans);border-radius:12px;min-height:52px}
.exgrp-toggle .chev{width:auto}
.exgrp-toggle .ic{width:16px;height:16px}
.exsub .li-t,.exsub .li-s{padding-left:24px}
.impic{background:var(--field);border:0;border-radius:50%;width:46px;height:46px;color:var(--ink)}
.impic svg{width:22px;height:22px;stroke-width:2.4}
.warnbox{border:0;background:color-mix(in srgb,var(--signal) 12%,var(--card));border-radius:20px;padding:12px 16px;font-weight:600}

/* --- Analyse --- */
.ansub-seg{margin:0 0 10px}
.wsel-w{font-size:40px;font-weight:800;letter-spacing:-.03em;line-height:1;color:var(--ink)}
.wsel-d,.wsel-hint{font-size:15px;color:var(--ink-60)}
.legend{font-size:14px;gap:6px 16px}
.legend i{width:14px;height:14px;border-radius:50%;margin-right:7px;vertical-align:-2px}
.aninsight,.intro-note,.term-b,.missbanner,.missbox,.emptybox{background:var(--field);border:0;border-radius:20px;font-size:15px;line-height:1.45;color:var(--ink);padding:14px 16px}
.aninsight b{font-weight:800}
.mbar{margin-bottom:14px}
.macrolegend .ml{font-size:15px}
.macrolegend .ml i{width:16px;height:16px;border-radius:50%}
.macrolegend .ml b{font-weight:800}
.macrolegend .ml span{font-size:14px;color:var(--ink-60);padding-left:6px}
.eb-t{font:800 17px/1.25 var(--sans);color:var(--ink)}
.eb-s{font-size:14px;color:var(--ink-60)}
.empty{font-size:15px;color:var(--ink-60)}

.stats{grid-template-columns:repeat(2,minmax(0,1fr))}
.stat .hilfe{top:38px;right:10px}

/* --- Fenster von unten --- */
.pickov{background:rgba(28,13,37,.6)}
.picksheet{border:0;border-radius:30px 30px 0 0;padding:22px 18px calc(16px + env(safe-area-inset-bottom))}
.foodtitle,.grptitle,.term-h,.intro-h{font:800 24px/1.15 var(--sans);letter-spacing:-.02em;color:var(--ink);margin-bottom:12px}
.cart-t{font-size:16px}
.cart-k,.cart-sum{font-size:15px}
.term-p{font-size:17px}
.intro-p,.istep-t span{font-size:15px}
.istep-t b{font-size:17px}
.istep-m{width:30px;height:30px}
.sw-l{font-size:15px}
.sw-erg{font-size:15px}
.sw-erg b{font:800 30px/1.2 var(--sans)}
.scanwrap{border-radius:24px}
/* Quer gehalten: Kamera links, Eingabe rechts, damit beides ohne Scrollen passt */
@media (orientation:landscape) and (max-height:520px){
  #scanOv:not(.ohne-kamera) .picksheet{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);grid-template-rows:auto auto auto auto 1fr;column-gap:18px;align-items:start;
    max-width:none;overflow-y:auto;padding:14px calc(18px + env(safe-area-inset-right)) calc(12px + env(safe-area-inset-bottom)) calc(18px + env(safe-area-inset-left))}
  #scanOv:not(.ohne-kamera) .picksheet > *{grid-column:2}
  #scanOv .picksheet > .scanwrap{grid-column:1;grid-row:1 / -1;aspect-ratio:auto;height:calc(var(--vvh,100vh)*.94 - 30px - env(safe-area-inset-bottom));min-height:150px}
  #scanOv .scanclose{align-self:end}
}
.cal-head .t{font:800 20px/1.1 var(--sans);letter-spacing:-.02em;text-transform:none}
.cal-day{border:2px solid transparent;border-radius:16px;font-size:16px;font-weight:600;height:48px}
.pickov .legend i{vertical-align:2px}
.cal-dots{height:5px}
.cal-dots i{width:5px;height:5px}
.cal-sec-t{font-size:16px}

@media (max-width:359px){
  nav .inner{padding:6px 4px}
  nav button{font-size:11px;padding:6px 1px;min-width:44px}
  .stat{padding:12px}
  .stat .v{font-size:23px}
  .card,.card.compact,.card.meals,.profcard{padding:20px 16px}
  .dchips{gap:5px}
  .dchip{font-size:14px;padding:0 2px}
  .phaseseg button{padding:0 9px;font-size:14px}
  .tiles span{font-size:12px}
  .mealgrp-toggle{font-size:17px}
  header{padding-left:18px;padding-right:12px}
  h1{font-size:26px}
  .held-g{font-size:22vw}
  .day,.split-head{padding-left:12px;padding-right:12px}
  .split button.link{padding-left:6px;padding-right:6px}
  #pAge + .profunit{flex:1 1 45%}
  #pAge ~ .proflab{margin-left:0!important}
  .macrolegend .ml{font-size:14px}
  .macrolegend .ml span{padding-left:0}
  #macroSplit svg{width:92px;height:92px}
  #macroSplit > div{gap:12px!important}
  .atrest{padding-left:14px}
  .atrest-v{font-size:26px}
  .atrest-z{flex-wrap:nowrap;gap:6px}
  .atrest-a{gap:4px}
  .atrest-a button.tiny{padding:0 6px;min-width:46px;font-size:13px}
  .atnow-a .at-warm{font-size:14px;padding:0 12px}
  .atnow-a .at-ok .ic{display:none}
}

/* Seitliches Wischen gehoert der App (Reiterwechsel), nicht dem Browser */
:host{overflow-x:clip}
main{position:relative}
:host,.pickov,.picksheet,.picklist,.atov,.atbody{touch-action:pan-y pinch-zoom}
/* ---- Zusammengelegtes: Tag, Menue, Ziele ---- */
#today{width:46px;min-width:46px;height:46px;min-height:46px;padding:0;gap:0;font-size:0;justify-content:center}
#today::before{width:20px;height:20px}
.kopfbtn{display:inline-flex;align-items:center;justify-content:center;flex:none;width:46px;height:46px;min-height:46px;padding:0;border:0;border-radius:99px;background:var(--card);color:var(--ink)}
.kopfbtn svg{width:22px;height:22px}
.kopfbtn[aria-current]{background:var(--accent);color:var(--on-accent)}
.seitent{font:800 26px/1.15 var(--sans);letter-spacing:-.02em;margin:2px 4px 14px}
.daybar{display:flex;align-items:center;gap:6px;margin:0 0 12px;padding:5px;border-radius:99px;background:var(--card)}
.daybar .rund{background:none}
.tagwahl{flex:1;min-width:0;min-height:44px;display:flex;align-items:baseline;justify-content:center;flex-wrap:wrap;gap:0 8px;align-content:center;padding:0;border:0;background:none;color:var(--ink);font:400 15px/1.2 var(--sans)}
.tagwahl b{font-weight:800;font-size:18px;letter-spacing:-.01em}
.tagwahl span{color:var(--ink-60)}
.daybar .tagheute{flex:none;padding:0 6px;color:var(--ink);text-decoration:underline;text-underline-offset:3px}
#v-body.anfang > :not(#introHost,#backupHost,.meals){display:none!important}
#waterCard .drow-h h2,#measCard h2{margin:0}
#waterCard .goal-bar{height:22px;margin-bottom:12px}
.tagwerte .profrow{margin-bottom:12px}
.tagwerte .proflab{flex:1}
.profrow #steps{width:112px}
.cal-auf{margin-top:14px}
.kopie{border-top:1px solid var(--grid);padding-bottom:4px}
.kopie .pickitem{border-top:0}
.kopie .pickchips{margin:0 0 10px}
#anPeriod{display:flex;flex-wrap:nowrap;gap:5px;margin:0 0 10px}
#anPeriod .chip{flex:1 1 auto;justify-content:center;text-align:center;padding:0 4px;font-size:14px;white-space:nowrap}
#anPeriod .chip:not(.on){background:var(--card)}
button:disabled{opacity:.4;cursor:default}
.mehrbtn{display:inline-flex;align-items:center;justify-content:center;width:46px;min-width:46px;height:46px;min-height:46px;padding:0;border:0;border-radius:99px;background:var(--field);color:var(--ink)}
#wlist .li-d{display:flex;flex-direction:column;align-items:flex-end;gap:6px}
.cal-kopf{display:flex;align-items:center;justify-content:space-between;gap:10px}
.pickitem.warn{color:var(--signal)}
.mealset-z{display:flex;align-items:center;gap:10px;border-top:1px solid var(--grid)}
.mealset-z .pickitem{flex:1;min-width:0;border-top:0}
.te-z{display:flex;align-items:center;gap:12px}
.te-z .li-t,.te-z .li-s{display:block}
.te-m{flex:none;width:26px;height:26px;border-radius:50%;border:2px solid var(--ink-60);display:grid;place-items:center}
.te-m .ic{width:16px;height:16px;visibility:hidden}
.te-z[aria-checked="true"] .te-m{background:var(--ink);border-color:var(--ink);color:var(--bg)}
.te-z[aria-checked="true"] .te-m .ic{visibility:visible}
.te-n{padding:10px 4px;border-top:1px solid var(--grid)}
.athead{position:relative}
.athead .atdur{margin:0 0 0 auto}
.atmehr{background:var(--card)}
.atmenu{position:absolute;top:calc(100% + 4px);right:6px;z-index:2;background:var(--card);border:2px solid var(--line);border-radius:20px;padding:4px 14px;box-shadow:0 10px 30px rgba(20,8,28,.28)}
.atwrap > .atex{flex:none;margin:10px 0 6px;font-size:28px;overflow-wrap:anywhere}
.atwrap > .atbody{padding-top:6px}
.stats > .emptybox{grid-column:1/-1}
.backupkarte{background:color-mix(in srgb,var(--signal) 12%,var(--card))}
.backupkarte .ghost{background:var(--card)}
.backupkarte p{margin:0 0 12px;font-weight:600}
.zielwert{font:600 17px/1.2 var(--sans);color:var(--ink)}
.zielwert b{font-size:44px;font-weight:800;letter-spacing:-.03em;line-height:1;font-variant-numeric:tabular-nums}
#goalOv .goalmeta{margin:4px 0 16px;font:400 14px/1.4 var(--sans);color:var(--ink-60)}
.zielprot{margin:16px 0 0;flex-wrap:nowrap}
.zielprot-v{flex:1;min-width:0;text-align:right;font-size:15px;line-height:1.3;color:var(--ink-60)}
.askeinheit{margin:0 0 12px}
#goalOv .phaserow{flex-wrap:wrap;gap:6px 10px}
#goalOv .phaserow .phaseseg{flex:1 1 100%}
#goalOv .phaserow .phaseseg button{flex:1 1 0}
.at-ok{white-space:nowrap}
@media (max-width:360px){.atnow-a .at-warm{font-size:14px;padding:0 10px;gap:4px}.atnow-a .at-ok{font-size:16px;padding:0 8px}.atwrap > .atex{font-size:24px}}
/* Training: Heute und Plaene */
#logSub{margin-bottom:12px}
.heute h2{margin:0 0 8px;font-size:26px;line-height:1.12;letter-spacing:-.02em;overflow-wrap:anywhere}
.heute p{margin:0;font-weight:600;font-size:15px;line-height:1.4}
.heute .heute-z{margin:6px 0 16px;font-weight:400}
.heute-los{width:100%;min-height:58px;font-size:18px;overflow-wrap:anywhere}
.startbtn.neben{background:var(--card);border-color:var(--card);color:var(--ink);min-height:54px;font:600 16px/1.2 var(--sans);letter-spacing:0;margin-top:-2px}
#goals .goal:last-child{margin-bottom:0}
#goalMehr{margin:10px 0 0;padding:6px 0;display:flex;align-items:center;justify-content:center;gap:6px}
#goalMehr[aria-expanded="true"]{margin-bottom:10px}
.zeile{display:flex;align-items:center;gap:12px;width:100%;background:none;border:0;border-radius:12px;padding:12px 0;min-height:60px;text-align:left;color:var(--ink);font-weight:400}
.zeile > .ic{flex:none;width:20px;height:20px;color:var(--ink-60)}
.zeile-m{flex:1;min-width:0;display:block}
.zeile-m > span{display:block}
.zeile .li-s{margin-top:3px;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#splits ul.list li{padding:0}
.marke{display:inline-block;margin-left:8px;padding:3px 10px;border-radius:99px;background:var(--sonne);color:var(--auf-sonne);font:700 13px/1.3 var(--sans);vertical-align:1px;white-space:nowrap}
.planstand{margin:-6px 0 8px}
.planneu{width:100%;margin:0 0 12px;background:var(--card)}
.zurueck{display:inline-flex;align-items:center;gap:6px;padding:0 4px;margin:0 0 6px;color:var(--ink);max-width:100%;overflow-wrap:anywhere;text-align:left}
#splits ul.list li.uebz{display:flex;align-items:center;gap:6px;padding:8px 0}
.uebz-m{flex:1;min-width:0}
.uebz-m .li-t{overflow-wrap:anywhere;line-height:1.25}
.uebz-m .link{padding:0;min-height:36px;text-decoration:underline;text-underline-offset:3px}
.einheit{position:relative}
#wlist li.einheit{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:0 8px;padding:4px 0}
.einheit-d{font-weight:400;font-size:14px;color:var(--ink-60);margin-left:4px;white-space:nowrap}
.einheit .zeile .pr{display:inline-block;margin-top:6px}
.einheit-m{grid-column:1/-1;padding:2px 0 12px}
.uebung{padding:7px 0;font-size:15px;line-height:1.4}
.uebung-s{display:block;color:var(--ink-60);font-size:14px;font-variant-numeric:tabular-nums}
.atmenu{min-width:230px;padding:6px 16px}
.atmenu .link{display:block;width:100%;text-align:left;padding:0;color:var(--ink);font-size:16px}
.atmenu .link.warn{color:var(--signal)}
.atdatum{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:10px 6px 12px;font-weight:600;flex:none}
.atdatum input{width:auto;min-width:0;min-height:44px;padding:0 14px;border:0;border-radius:99px;background:var(--card)}
.atnotiz{margin-top:6px;padding:0 6px;font-size:14px;line-height:1.4;overflow-wrap:anywhere}
.atfertig{padding:12px 6px 4px;margin:0}
.atnow-l{display:flex;align-items:center;justify-content:space-between;margin-top:-6px}
.ab-t{margin:-4px 0 14px;font-weight:600;color:var(--ink-60)}
.ab-v{margin:14px 0 0;font-weight:600}
.ab-l{list-style:none;margin:10px 0 0;padding:0}
.ab-l li{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;padding:8px 0;border-top:1px solid var(--grid)}
.ab-l li > span:first-child{flex:1 1 140px;min-width:0;font-weight:600}
.ab-l .ab-alt{font-size:14px;color:var(--ink-60)}
.ab-n{margin:12px 0 0;color:var(--ink-60)}
.ab-ok{margin-top:18px}
.ab-v:empty,.ab-n:empty,.ab-l:empty{display:none}
.rund{flex:none;display:inline-flex;align-items:center;justify-content:center;width:44px;min-width:44px;height:44px;min-height:44px;padding:0;border:0;border-radius:99px;background:var(--field);color:var(--ink)}
.zielkopf{font:800 18px/1.2 var(--sans);margin:20px 0 10px}
#goalTrain{margin-bottom:16px}
#goalTrain .proflab{flex:1}
`;

// Bricolage Grotesque (Google Fonts, SIL Open Font License 1.1), lateinischer Teil.
// Liegt in der Datei, damit die App ohne Internet gleich aussieht. Schriften
// gelten nur, wenn sie am Dokument haengen, nicht im Shadow DOM.
const SCHRIFT = 'd09GMgABAAAAATAMABQAAAACUJQAAS+UAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGvElG4SjWByNUj9IVkFSiHo/TVZBUlIGYD9TVEFUggIAhSYvgQwRCAqBkFTzZwuEGgAwgrkOATYCJAOIMAQgBYg8B4kSDAdbqj6SBTFj6B1fIrahovttdoqUJHut7k6Bn9ka2RQLj/rZJbt4bJZRWlclbJtG9KA7FNDxxSbn//////+XHQ2RreRm7tq13bZNABRUBUV91Cc5eQgRlHKfUWobUhaP7hI7poh5mdTnjDXuhyGjrNpoGHJGCCPcrSKzyAjZGt3wHn4vSom2sYP25sFoJBYeHFWdsrUGh/FI4ewkGo1tLEJbc5Aq+R5xHGmGECisklUxQD4MgcGDpBNSdBOe3HA4OWSPz2alMBILRzg7vczF7CuOzo5Xh2daEHgjWQ0yF/UkCBKJWtFp2+YQZRLUk3h7qtimqvMAF1RrNicIya36ME/pPC/8eIlh2CNQ1cf7B5/TJl/fkWZ9fsXuDZ4pvuBPMg7UcI9ed7PdeNB5RYiev4MCmQ/xdn4xAsmNf8btwfzg24gSVBP3FY59bCqHUEQ54GFEXGKyKupo/nBlsVj068N9OiDE7pwEN5zUGgnCsRlfuHFhsVgkViNfHSF2wY0g1SoWajVfeSzkrE56pRC5XC6SEaRSxEIp5h/3LOzgnbxRmxwhdsFRKZO3EAvtZXCh4IMri8Vi4dHDGOQyZSRSa4L4dDQ1Hehzh6RAHigJIdqMfcL8h+d1l3I/DqXlXko5rytE7fK+FGvGaFz8f6DOl//9il503ThCFNESt+SxdQ78bqxxxWrsKyoeL0hhaoGLF7eak7OzWBgPxjLtZZVv/PCf02j8XUqH8a6qVYZTPQYH3zCSd/iRITShp0kXCFdr7H7p/tk105t5Opzu4uH5IImuTxE1U7rueyN6l+GUFpJ3vyVzHRCPLUeeko4WY+18l1NO+P+e1uzc97t7xpnAIBrRyhIRWSXuxJUYybqRrKhlVYwo9PAwt/7Bxoo1iypWxbIYNQYtCBgcYhIGgmA0GHke6kVadVlWXLUXpf++9g/8Nd+/juEuUMve4uoCl3UZgxojpqAtrVoXNSJoQtvMigOojifJaAEeiaeFklD20Dvn311ysTZWUWqodqzFuvlTEQ6e/ok5e6I6FeYMSoG2kDbJEQ/spzVFVHtAxrCQoFX+GlFADhZzvUDr1COqH/7q2QcSif+FcbgksficXcrCYQRSo0/eyVMsheweYRgnnOGEA5PzpbHf395uiB4iFknWaFYLtRHzN8MmKVD7fZ/N+orMIlGraZHQNEul3QOPwLp3FhBYn6Fn5k+TqDiBImP4b9PvD2kbqckV1RXx33329bl5rIm0nnrSQAIJOgYMNoz5OSOOxe9/7nMm+amYu+mqAqFyPedBaBF1gWITu8QgTPtDztW/NNLUFSgjVhhmTbL7/axyOiaUEXFYWk/NUkXUR8Q7i5iUQxA/teKL5ESClSASxAYrwdogXhARK75IsL4VSWUJsk1lEV/EblMrViSIiPjB+kEkWEmtBJHU9634Ym1qRcRa8VLxU3+biuSt+OIHK8FaZ75c1peSlCIIBSpCwKkEcqZdLm7gmQXiw3lqq97uDU9zXKABgv7AWNCFttN00fb8dviFhYWFhYWFhYWFxQkLCwsLCwsLC4sTFhYWFhYWFhYWFhYWFhYWFhYWFoc37PBu9v8NJgkEAiEylrn6RaT7f7XVrtl9TbetqF/1mZiifuDA8y/37FIYBi3CgFtcCf3tPoXmEQQtiFqBRNkZXGtb3fFdXCDhTU8wyaREaSp3iL77xHqOXjc7O8fmuC3GAYzYP0D/i9YqVMGCVgtW4NOH5n7pC2JPcEkLPSGREAlt5nfjLalsiuKmaQTvkliZ/AZZwUQwJxEE9/vpndr/nDNEkgyBNiks3937APHz9zruY4YlLKZN7BgkDfCQvzupCUKSkljffmxC/Jt1tkuaYmZMUCQU8M/J+9s+GV+UknORFBTHZivNJczLYpyptPX/cXv0nRxixIgxESPGxMTERIyJGDFixEjaMlGjRo2JGhMTEzVq1KgxUaPGRI2JiRo1por+6/tTeT/DMr9hzrQZji5ISAHEg5RWfinV9ry67HtXNNfU1FQf2qu4Bew+IWRzi1ngJDvZwCBkgD3jMcssWTJKOnh4x1gfMiQxyyTRxKOKNtdt6FnIF/Il05B2UqpYaB++r9vfO/s3UayJJfQm27USCwIrAwBgoer30rI+FwnCRSkv/kDI7800dTuLtzgFEtXf004YjdQo32TBYWgQzWtuYaT88W9qzdxTnclVPiUlEuanrkLWAbFw/7Y6SId7SGH8za3xJfhc9tZ+QSPNbv4hMRPiMneZXQYMHIdr2/e+v1kscjerAdMEwTTTBNOEk+R/HwZfoYe6ZwEVpBkH3s3vgiALbubteYZBUWvJQqUiLFn1KAnmkp4+IdTyPPxcb6eZMtpKVSUqFK1bNcAvReLkO3VVf68Bwgtpq0h24zzfCkC3Fhtj/RIQx/ylUTIl8Wg3kdl8w0qKsq6nYrYMQ27ZkAyW4BvYjyDxF5PaL0S1u3k8yikpgwWArPlX1aoFyOUbEJo3K0jrFXYzx6tnenTBGl9oZ3wxVDkVDf//gMAPkKYASrZAUCORlEcCNVoRhCSKpO0TrRk/aVP2XKPNWXuRIOWhKMmjATmJsjdwUvalqA2xussbqrtc9FdV1927rkmhaK4rXFdbXVHe35eqdX0PMswmHQrgmFNNTQI3PsgbPiedN+R02tq6/+4GRw1QtBsgPQJBaacJ2bMNOjWbsqcJypZtbpAnhKgNIb9uyrW/IXv8QXlqmprEsTfFU0rptJfrnm8h39LheNq6p9verss/38/3S7qgoZtt2PA89oYzZVDyV5hgQ9cgV5BqOLoVJGhoaL9vmlL9/W7jPidXuE6VDuWFk93rEymtbnqVkg5YKEvHNgqgBYbny0VV0dF3pCeUCrJmB+gBgK7yyEhN2gttXO73ZjfZvwVOUVWVx3c8jQdUspPd//IpLStAcA/aQwUs1LGyJ9Q5db2AI5W4kkI9bY71y16FDZ4wnd+8GcskGxNEFEeAMMIRQt94+6m0479umWrOXEq861yppnTTGhoOCRZwLcBSpAcRFTEqkjKT91EwC3VHyjt+CQyqjKlzpOV8kmV7XtIlHjCTlcGIWCOLMbIpEztsF9nI0gvxOv91Hq1aB34awEChUMjdAsXhELa/i2/l//XewcHBQTA4ODgIguBDEAwGg2AQDIL8X7/8yrnnt2f2O9ulZisKEbE3CfIQyXuvW0IIIqGQQkQkSHpZP+drICLmcmZXRL+uOQkaLN8I3/93FMKRCwCwEXAJFBkFtFdApRCE4wRCWCwJwoVKIFzsMoQ61yBcoQLCVaogXKsWwg0aIXzjHYQffIBQTz2OAxzE0SCAQxhQApBE+NRzkAYaCSEkEPT6Azjw9wHuIsDeAOwUwKYCNhigVZCAIeyC2Req1boptyW3tXZb7f7wC/GXvcdiJyInXadCZxyvqd40v+V+W/OO8wPxB9YPHB+Vfsz/WP6x5lP5WeUF6oXAquia8Dr/M8kXgi+FXwkfp2czgxnN/cIvaCFKVkY1qmmDGtxardPCtujMzulgh3vUp/1kGAzaAAY4mqM/BlN/8iYwselwlmd39mZ/BjMKUhAGYRi0YAU7OMGLndiNdnSiG71I4mQRy85ysBy/1703f+/Gex/7OP7j8VNGPWRWYdUO5aE2vBrha7E2a78O6+MxfWWu3KZuphu7OZpiW7OdTy+/qZ3a6Z3dZ8P2dM/2cq/2pu8t62Wvet+HgQzpIAY9mCGMZGQjHfkoRjnq0Y5hfNqQhIklkWzyKaTbXiPkJIsss8q3I4k2hogxRii80MIKL6KEcppIhFilVQCBFF7sQiQIEJGiRoMem15NCyUMUsVGllhhwJBxZphn0/6ofzEguOLNQJVzMYgqmGjl4bCQXFq1V1lXjVqZK1NNMNFSR5332ROlBh8vm77o4kz3RdcV05qD9un3FxtABwBAAmxCyoV8sO06dj6QagAAkKDVWihjnQ8YayFG9qjBa8CEhlEeiqAxuP6bOJxMmf9ryPT/ABBuwj4AKPwhtdNAeDhOf0jhbE7He5Ko2ztpwHAvvEHhDC+AAeyFu+YXTRfhDQEjrwA7HDFhQcRJL6MjLbRSSh3rWWbAkO855Vzck3uRhepaSnWltiqroqpCxZVTUx3pjd5qoaXW2pj3tZ3pDTeH1tVXdmezRdc7dJ0vPIR9GEIKNabm7yw3dL7a+e5EJ08Z6bE0kr5ll6M76M4qP1BYlXt97elgNJye/18sXqr3798ffamNRAIAIgCgP0i9MppgW7a7MMZMejmsnXXR5ZCKXvb3vEo0sYyZ5lB20UQXfaTCCyumFoJKIUEFAAQBsy7AzIWz5ijQYsBJt9tVusMeoJlWCpRRQSVVtO43dr1uT+nd6f0SjLAmU8YYZ5oZZpmzeyKwef9u/2dF73nmhVeOnHLGvUJxzR1veJcr/PMwQ3rPcmFFEI2QRU8MxR1ZyFEWiZJKLo20spNdqchbyld7lXh/l6kSyqhWqepMfUX9FL/GRO900mL6L3Gqmeba6qgneqjH+pZJzWCyqQYNNcxwI4w3wXRGMV+xid3ZYqsFSy2zwhob3JXbueLAoePOOOvXfuN3fvTVgxdeeeufDmHYhiHUAAEDCzzIoIIPTbgK4n5XAHbfVm1XGAt3RF+EIisKotjx3CcdvMN2hM79zrck13shQYmVvic7/mM5kqEsyKL8S6eDbt4tumiXVnJFUO4q31J1+CN4rjYq2zPQiWbhZ1qlkRrfN8gjcjEQRv6oGlGn4AyMlaviqr4L7vn3s9/KTjwLwAHCTn85+FtvBf/0U0/PXPm47c7n/vY7nsP33Ee3tp44GTl5NHDqpBBnSqFTp9QfBwahxtduOd94MfrmnfXbhx2Bq519+8j6bnRv+TZK886tzbsvB969YDtxxPvJZsWnUNmlq+YrKMGVzwwfP2YvPiuq928/E/rmXcHvi/eN/c+0ZZ868GHLTk8nzsjn98UeotPZ/5txztnRulx0fDGB3Zw+hqemvOPVcwem798/7b91+llmffXUjHYk/18H39tazr/8RF5+Mg8P5sWiPB/LP8tt/v+lQvto4erRAry/gO4tOMcK3XzT5w4PkHndWeGxyegDePvfXUXu/iJ/X1F4rag8W9TvKdr3FuGLi+auul8pevl2OGJQXjwbvDjuvjjVX3S1F7r1ApJpi2dfyo8W9GgJj1bkyPMmg4+COouNo+eDTP3oSKV+VgyPzsySmxHCbef489XxCpfIsS44l8eec5xeUuX4KMtzGRSmzIvh8bl+fGH8CX1md5zaJ3+yOFlhpDw58JOj4NATD574Z/GgCEAROkW0g2e9k+e6nNKDRX7W4OSkZ3Afnpzezs+PzknzsWqR8g8Pdv+1t3srlO4mo/NiN2e7HdqZ66/eOAXW7pm52/UHWYAv5iXQdmfnu4vnkS/1nVyXtLxTL3ecsaNoL+BlG4I/np/+3/r0wep0E5xuu1n+Ez21yam7d093WKfvrdVjDEIBkv7pCxX7HoDsVhzTC0DpBAAYTuX0vHd60dE3OIanl06d89OuA7ABxgIC0gO0eqobTQ7a2QrY2G5+YP9UOjj9fIZ/707/+yV78DV7eGUvPmfvxvb+0jZD2wvp1rfjoHMzsEMx+3w4srmKNPMk8hfV/DRdelWvtvBk8WaLTi2epM2sTi0luam55fEqy7/1+n1IWc7XGpinhFIT0/luq4tUEunME9iESHV0hlMskTh7EknYJL2kc1q2Z/d/q4+i/pP2/PbUP3xJX/GPFy6NL7/ln77m+77rA7dkd9jIU3FPdn/eMl8uvPb4jIdOa4fy1NO57eaULXJ/lAfOvHMH2XyVV5OcE6nMxKI3OMzmUa40A1C/dEb85ZfMotrm2wZzS/ULP/UHHf5Xuvz31+PhF+PjrZicxvIq1j00I5eu+nZstdmPXS/2SmocKAptfTuOUpiw7NWwsXQbhCOnhIsjEsODdcM/dtprIjjtLMKTTiO6YzpfE/GybKbmi6OyLcouK/tZnUXBzS28qtdHOTVz1nmAzFnnUVmEl5ZskaJpKZaHGC6VyU1MO4umkukCFWDktAV5oYjGCiskv/kQQYusZaFKe3nxeWv+cpEP7OeTX91bs7wP87LMK5q3vgXOTZk7P/ewGebBy9rNz8b5wrO160Un2U+ddp7jzPLL61Ic1V1naYqmdTC8U2d/vCF9VuH718iJN/+/dyW+KSOvdU/UX0GuAkxWESod/qdW5is37/Yqf9N+5rSIfNvVV64++KMC/fmSng7h3wi9/nLuP57B/yU04zRntBy3lR+ljX9JaMdpH9DBo6MB94M2J9snB5PXweJwE+RPO6HAC6KmOYVeazqPKHoVuXJiLSWC7CaloillidJ1SnnNwHCj2wRUHVVOZzKvUQ1QKDYN1MxATAU4Au0ldXpg1zuEYFhNtzpkVuMgsYMO083jDmvAtqbreYevEABaAzl5Vi+Q0Gn4fnu+veTrvby1dnGOlVRbRZXVDLX6IXZjmPVW8olufLqvbc/Rlt5u653TO0MWpo7yUZnaOlv51NX5Q1ad+/Vys5Ovi3z7M/oGmIK3nHceP8B7J58PWpCPAJ4564ANB0JibCr8e8DWzTa2e87umjj8xuy5cCn7wcxBhxyMNMsLool5NzmUHC+INRwJms3jlWBqOUGa4YQaThlOUBncIZ3FfYEYw5uYOu5juCgqxHCS1TXlcq1ihEarc+i4T2NQVBSv5SopMcw7CaVYoRcYIkFlsSZFBQmECrBudNGN3iApAGI4QVI049jH9QldTHeji+/sJVlBySZdIikqkUaxARieRgUxtOv1rS7PMHJsWLdzmc5ho5O36/4O+8YjERug/7Ic+Tb6H7onP31wiIfn/iRXg+fdFPrvcRU+8HuE69sUwJcpZgQLiiXDKsCaJizFxkdj2A7gSbB3cbTj0LVcGH4BzA4/CKs3XdgQDgDDcLtcXj68HjeOYGLqoJsIHS/M64hmiJ2g1Zl1hCRTLC/qHHaMtJI0ozXrWWRZUWlG7BryghJUnvaZ5It0EGxTgLVKdoIKMFLTbdQUo+g8LRWgGJOjFeIU9rIaUEwhpTujDHGCFet6+E5Ro5QPspqgomBM13tUpqahatJj0nadEdTt/pzVE6MHQU/bFy8e4b+6eLgF0zGWpyb297E84/J8Ii9vb7uy7Vx9QnJNZBrLgviRynJOZEVl42EJ2Tm9PDf9M5CDwe66os/dUDB5+WKCkFh6nthIWCTOgJIvngsIjHtlnsQaCYSJeR8v4Z5IsnWokdjxQpFtfK2kju9IMk6ImqaSU07QNZFC6ZpKmRUVoEI3BdCpWIosZxXgTLcEFkimWe2rDLJa00d7g6RgOK3pmT5WAIZ3o49v7Q2SrKIYQdGirlmfsM37ZNB2s09hlCmZZ7rCSZnZMHvZ9T6fKszXD57025RFxRoZn2j4fIcfH9fygV/4w5O+/vWTvt2F/+p9+J9exP/6Cv63J/B/dvFfT+L/fgS/8TB+6yH8zoNt6/TePHv/OP7giI5jEqwrSEkxNFDcvFjeF1psm58XFtfmRoonB4ovNE1K4HixWQldTYmsWFNileMbIZp3XFLZQckMy9eWHEiqyHtG5vkAKNvtAlKVp0xkeR4VooMCRxmiGFPglSY5ZBVkOI4KRBnTZgPsymCUE5ztlCrne71RBRhBcaL5PBmQGy6TnOSqv49c32wFf7U/3wv3vxqTaH1ucpm98B7540vl6RP/1iSeJvpyrG+gvp3ru0qv93UidFbrHNdEF3BiXVJd4cl1m+veKNWDHdCjHVNdY4BzoYYmHlkxdYwfrrq8gHpGt/REC3UaDJDiBbFjDZHkCmLdNNGYk7yuA00SEDWdakophhPmoeZC9CUqBkQxgkqLcQAoTtC1WmUUwwWTZlpXgLN1CiukvjhRqwAUI+iCwL1BwnBS0DaRsUHGiToZ30rqvCkTXoi1rZ29QQY4Oa2QvVBbIi/0MDuZrcIiv35W5qkIQcRL0fQifwTLkkJODPKgS/1km/y9I9zlXyF83rOZ+rNEs2KzxrM9911PmvzAHJa854z50zbl+ZBWPW5Hl8mZdDxDXvQcP29MIORKshzf8xNZrunEFaBZueklKiu3SLFak44m64m6yWtW9pLuYEpKNB9QUJzOyQQQ09ROXVSUFjsdOAIMp0WTDqcBiGJxCUNS4igpICppL6soRmo6kvggga5J4kJvVKaRIkjZA0w07XlJn1OaWsn0xJOVVku398AuxV8d/bv1Y7bhb9L4n2vzBv5vg6fWpa3+qcHzMV7FeF3gDUh+r/B2/Y7ifYmJwNTBbDzmAIsT08cyxmoHwsJ7hvW3TVe9a6v31Ez1vjYZDhTHM+YE0BEMY9rqgaEenrLzYBvsAniDLHWhuBnVpVUrnVdr2xHiimI4xQhzgmSOlKbUDpJqz0iKrUVRVJwg2TqUSaYLagSU09SiAkzUdIJ6ROmuAWaIcXwNGsCJooK9UQVsXmGSAWZi5qjnFLY3KHHFBqOkwqzigNYqcmswsjklh//OVPO/s/fXcUgyxKdVeqdM2f6d9cpdeq2ahpZu0nJW045WvXH/XHlxpX8qzv+7xscFn4R82fJNzreiI+L75+Njyk/MkvM64w3lNObMX+duCzARly5X3qi4dbn/ebD0XT1T31OBc0tD1g8grb07Oi4sraRr5tHr0TP1RWzOILFFveI5va4YwWT1FYvrje8zmQJJMbXMeoNRJUixjnnBO2VRMJJiu8VS0E0IEs02YQUQp3uRNZJm5g46JbyygyiW1LWSGQ1rW1lRsaTGnQpxgtb1URorACOontH4ICkAYgTJuuXpntfESPPzQJNWywu9+TzQ9EwzGzsVoiQ/b2rWaHtlN7V2qL3tRLcl++R1V/Xc2weDPuz18V6fOOaFR+pnrc1v3NBv2/XPIv1rkf4MY8HVo0pPaj1tal/PR7PVa6E3UPJU6G2md9+rD6VuAk1CTb/Pj1trbrIKtfCAAq0hFNdmx5tQ20A7E11EOjg6dsw9uaAMg7mdK0s3j6AcIHeIkSufaTtVYIUmCo1QNGtZNFeYNxvLd00pYBSdMTuaNvtBUdHJTQ9m2EI0bUaK4TSbM6kyfa5qgLxQJwjmDvqwGujYIIATOYPbmKFJzhmmsobvDArgzOehIaVRo6L+0RpmZsr7vDdWGZfdwfhbKEtpIpruwkze1aY3r85Oub/X+F8h/hOF/3fPjzM/o36ROS/9UvgV8cePOVl4yj17zKEX3BBeel5/2wBvLfuBywv4eM4TxGxaObb8L9S2Yc+nb7ewp2bYC5W2l5YT58yhsWvAcCptr+Rh7cZjt/ceYTjVsYsKmRqXgNFcE4NeAVGbAOM7cg2QrjWskCD5oq2pDAAyZ/GxvVFCqZylG0lWAUxZ1ssVy8eiFWsVQDRp5VqGBJ216tJaxptYls255TbWr22MIGnDw3obN2nbXH2ZcerKHrylueOG+/wT409L8t9J/qfK/6/yJM1r2/1Xr5nl/a18jEpzXcxNJiIzuo4zf5a3LvM2zM5qOtnb7gNz4hwN96BDznIPFRoyRGwnzs3V6Bnuic6Ixe/T7jKznJs9k1BO5dbCXXGKd9RxEto8KSVpVqhJZnXmHSQfZNOeT9HjfMENScHJtBsBMh2nck76lNQ7FaJU1pVLlBO1zdKspMDBvtHhSoEJR3PoWFJUkw4d8Z4n9gRJd8uRO5B28lwFKaceEUmnNwlnLlyVnB0anVvfr1y4xc2iuG7rDgR/su8Dln/mmL+7ci/cN38m1H8V9HXWN23fln036nvYD6hj3WunyZXO4y5Vh9+15w3u7kHf3/tBHYJJeqyrGxPXaGsq8VrqtPyjgT/v0aN1tUz/5IjKZA9YX/vL22pL1jYayLS/2jFNmkiG5TV9bNOMUzSrbdIsKb3YHNCmLQAjm7XcSypO5PxYQN4nJIs+c7rgy5VeBSiGJ3xFTtexRyqMelzrhU49tlb5Wo/v7NWE55DyQtA5Lx/ZEj3n6YculVrPbgw1nqv4+cjz0sfsmzNx2pKuT0zr+cvwi+r9O/M+jPbZx8zT/fdgP43b7jW8ojvLdnG+bzq7wbtd+67jL9j2vn8+WAV7MLZxOjqrszWeI/PAXlrT5E5vLX9tLTucW+F1+9TprGeHi1FR2WK4FDSXD6sCyFRY6443LoKu6SZ3U2E7EiTD5sIuTwj7/fZbPBOGihGcw44WIN6XbzUASPA1W2eAksVQECfSoY4qwGsCMspBwI2d0iRgTyRZrQ140yQQl7YKoLluBHIvZ4PkxaDOjWHQ9xVQF9hNEMKqHGKaPjRjaK+2eep0e7oJs+KYtXvn+vCJdbQO1961rl+G03F62gu/o3tPPzrWvfjP1Xslx/+avGveun6T5ZsVb/74vUGKv53Jms47mPGeRs95JpjsWeQ5bulz5R9KfJIdLyXN5OKKUpm4tk1f/IHKcB29ZKtH8WTcDtG466eO+/r63gCbvnILUIIuxrFX8eav2mNEOmbAirGs7eUw1l4FYk1ENopajPjIqGQi7eVoZCu9EXPYhyJxT2/MRrE1UkwfFam+65G+LysAbRLZQaKy0V7aqBOiW0d/ae2qIQZTiPFRl7HplUUjyFqYSeF43wfGePLYPj23b3TC5x86P/kexPec3gt+b6p7O2xe9prtTZub5ZfLm9vNm7Nb4dvy26GeyB16zd2LlR6c6Z3ln62Z8Fy5eTKkZTcXNdlcqpoLy5xdJJttX2j2e67mih5NNkOBKJZsxppsEkCM1XV49YrMNqXMehUaKDS1GwRqED2VBnOcL5IiajVc5ylRjRoyVyhTGqoINAhA7LxsmIMjZ4aNQVNXOdEmcDVsVvY1jfae8++e4/dEsBM3b9vPtvNDu6pIj8T9x+LtjzpfxvbdL9UPf7F+dli/drt+XavfE9of0O0PMUiUi+7WHw36Qr1PxbQPsMj2YaFecO0jtT6W65NWhLr1KazVPqN0t/+ennPti1Z7hKndHkMYVr8f1BMfADXoybQ7ePqf6TasZ5FEDYtozxF0v0i4oPGp9VKWtJ06tu0CVbBFltD2bZ4AQkh0B4FcoYxq5RgIaYcl9E8jV8FaFbYewl894ORafewaCQj5ctc1PXdZ8YS39s5dne953+9sHXd2v9vZe9LZVzqvuv+84X2b8CbDO4H33OsRPjB8wliaWDVYy9iOsKPYu80xDgWO5tmHGcFSYT93p+PAcD08F36i/jAI+pAX5vWxF1sk17zUIcPwBPL1DCgkyrG5BwBPoxJe6FO9Gjv2YI/xph14DRSAUFitxhLqInDanUpYJI8HbrIiQWRVkLNEiTqqQkHrbAh6qhKz93Yx1JQlDkUrVE4GQg7HjpEkFzJJSbO9C2tbFw9bL9n5P61swHeuOD/Qe8NP365TTvc4UxWWL6+5lrnRub1kQ3h0qCs0fbpvvD3sNfejIceETsZUsBhkqtYvU4xgpzHrJb8SVC/59aCAiYSazV5GmxDJVSC5cxn1hGitOjLmAMgpy3hPJhNEJKkAnkC6QNSRGUOoPUWZdfw9r5DGWglMni2cYjXribfx7UxMVoMJ1u/+hE0OJ/nG//hQsgWfGv0LWS+pXs/0get6qCnSDGpRaOVrr+owLFeGsXmYuuzALOSm8mstCCq5UIp2enYCkm0kxc+gtAHZBTuPQY4qsvoUVW51erOfobxqXhTs60DzZkJIpA4RaktUag0UhooW5siAqXZxG6zCUJFukYYeFPaFF22DHQ50yYmvZDISdHB8/4ZXTska3DngxQj+xr7RPI08Kz3vIxtuLy8uci9jrz1vvusK+fAVt471doOJ2+rSNg87t9MXsQtnZK/noNQGYS06WuGzC5Lk40Fhxbqg7HG+YMByrihBzzaoky+2RTcpZaT6BzmY/9cAiJiMsUOw2nBUISZdVZgpV47Wqq/Q8RpalRUWNceYX+W4ALYKe6Ki6IkPVul/XF+C2THqfX4PP4PhBwtOQ7iAZgh3Djx++VJAXYeGDM0JtL4D7/+4zqA7lDeCPob6bQuGKExwmCImC/M7KohlyipYBYAKm6jWQHt+VUUBxFzUPFVxCAkbkQDJXXs4NNgcaASkd3ThRCBTQxaoakO+/I7BdgQlX1U+rS4h2kBygJRRT3fot0bonyP0ryn6v330lKIPCvoYoy1Gxy4yhshWe9FHrok8F/kICgAKv9SLShSnpfUyJBzlKCwOAThRVKs9WOJro0Zp4Efw2gjND4gwv4+c/tUdvHBEHp4MNMwRPXZmBVCT0nrsAdqgx+0KEX9Y50iIkLhHLtFT3seaQW8Y984Ol0eUmqjQUbPAX/DxFNcIz/Szhec9vDbwdp2MApvn2PIUYrsjWCTYsbHrYM9obWIfx1GDCwDnWagpayWKASAuLrQK4lrRYBwUN7ta02Bkc3lS1WQwLmkEmDUmLTwMnirMZJidD26LrUQZFowK3DGFl7ymploP0zSgDfc41NsIf53Pcbxevdrh3MHthrwbksd75LlNXjPykYwFJfMzsgjIeleYbC7XnOxTYmnEyYj7rf7sEG9IfJ6E5vgmsZ8Ui1E/RUjW7Rew1H4JiSl9QE+WVCip8xpCA/VkCKL10XIBCKb28V6fqINMlJAkoZxQQsMaIhIJhA1T+y0YSgRjxqSD95Udr6o/XHYk4sP7B5LOSD0nM5ts9/QLLp0bdDWkG4fuPXroUHPuriyNBgK580HEv9KicUgTZZD2BjlOC4SWZZAFR0Gb1oDCqqkMGimEO9jt7ZpgKDmnw5zSBWV1qq8tatpaUauk4jq77aGze0tHMVC9XUxpeaTtim537H/eZ79WsOcOe1uxT+fs+oJNdIwcNu2lsXl3W6flkNk+822cp+4w2LOnF49YYGml7jBzYJNkJcoAJJDmxbBCGSwBaqMhkgBnlGFthrOM9KBwxpSCjNflNUy23x0MhS1z94xswt8n4X/p7Dd2OPPCuR9ud6Ft9iIPXRh6buhjYVyHiThK8TCvm1RYwrAqI0LoTjJEsBDNf8uHOB7SRchWhtxyWye+CttEKKzZLPahw406zcjzoeKREm7eGOkhX4TpKmxuwvEH/of67zwx+UfCb051xufKWuXrY76l3Bbc0Voz7tM8bPN4zo+KtouXco4X4mmJcnDntGq4VfHmGWhyBLOfpFO8e0pc7+RBOtduzOaSGzVvr+eWO2vuTopP5TnrsDna13eXfP89f7ktPtyIGRXzoRSxHEJxsQLY00gcLoT+sRtPzIGwvyYeyPRpCE8TsVMlUiJSZOhkBGBFtYGGi5pueAa758FZU50htuhe7Ljp3jkjf1KFYA/by9R3wlwJs7YlbM7aQc6kqaCGKGei9W37LvrGLtqfnIeRhyOfi/K9KIbnZROZZtT5e43K51grIvKInEVKO7Me4tlEUhBxK0e6MDLi18cmss+T40buLPKAV+6da835Qir+4nE8teIDik2rCWPraWzbRxI76z3/1kWQxLV0AZG46cdRO+5nMbmJh0VMs2rHrJ4XG5uc2JycW3Hbj4Vt7FrLxxgUF+qTmL2J565fJpP/5iR/MUr0y2QmSEqm5EtQzTqp6ATJDphgVoSXWJvE3yZgxcat5IWr7F2CN0m0Tqp/S8az5GUi/RmF++cy95mR3vwo/Uo3nR+nGzfdg6EZpoaWesM0HIwBltZViqhjjO+71XhMealDjrtw/LVX2W/l2fUPs/eiLKIyJMtQJxv4GSVf0ctMpTM2yTpmVj7I/9tP5sUr+YPD/IWSvwrz6S4/nOS2nmnl3uM4yQMsL9AcvLHSPEfhrbMneewVN7tS6HYRlUWcF2lQ4HFBRoW8LqBTfpyUk065F+XxxTCPStOTp9ralRFaxnmZueUFX2ImKUa3SqYuWQtDl22/FMEd6Sb5UyyYlvBjSdZ2c1cmr8rmWfWJbrU8rza9Koiq+F11XFQquHvrWI3+oXq5Vv8A19bTKKuzpM6tkF1fHOve+ubpi/eIspb8e91V87lhs/tec7/TpHRTeo0JGwW///k3zerx6IsXo+VulAUj4I46K8rdyL4ZRS/bY689r1tmFsw1+PGnR+Pvn45Ddiysxng21qVElapf3lX3rvKjL26afHh0peV++uGs9GL0G+W/eGn8VOvwnZc833/J/8WX//Q/ujL96OpX2r670PYj/uXs6OWpDOlluPfNfv6y/E+v7Ao/Zrgfc+qPyX6+YWXy8VXGq/snH2f/71X1v16t+Oqr0a+99hHW+bnRa6PBJ0rD1+zZJ3yffH0HfL24+7rjtcwHrze8y77vDfzfb4j/8Ib++A3fg2348zdH3U/vNt80b3Sn/Rkj+4zzD75ccnp+kXvbSD571vOpsfBzpdguJJ/fZL5z85n0Tnun/Bfvmhm8S/jfd28+1fvwRK/HD5s/+uk0WMz7+rHfPvSP8KEZ+rDw84fVbZTbPxz4g9+89LMfg7nvpuYnc1uZxKfVb3U2fEbI/zRQvrRy42/v+F///9TxCyOKV/6j8C8ACvcUX28enLU3tzW9GxGQJYDCYwRZVj6o4ceMmID08dz1K5EGWbZg7UoMPv3Rx+xkmb6cWEEDYjATQEBGAfOTpIUQYkRx9K6hxZKAoupms86wdQcUdUFDGBJN2dAhcp4Q55Wel8n8r7ew6QWUoSmg9zdRAcfgVWDPgIC9BIIEvr1gi/bE3tk+CAEfAfnk5CMi5+yjH/Ej/AZ++35q9QRgDwP2DGCvAfYBYF+B2DZQpBDtASqFSIsIZCpYEn8lSlBcdlmCa65JVKFCkipVktWqlaJBo1RvvJPugw+yZFejjVlGwCK8COWOjG3Yt7N5e2RvbNeB1Ttwziw0tIwHHMigRx5WyEAVXDhSth04/AgjjhRaWMYNsAuGHAz3DB/wEb8HzSpsYASjGs9ImLqe6GjQABYHU87xzO3OEvM4+SnPy8zO+rya7fk6/4jH7bSTCLJA4iA7QB1NvCJGN32MMcT0B2bZ4z47cADGHeATfJf0UyjOyfmkEI8ko9yKyKEb6QUvAXUwXEAR3SutnEqqa1qrxnJbwX04DWYCr5lhka3WSLbPWhuN2GaXvb5zUKYqHrocG6HNAY7h/M7feNffA3hawRNOZNHHmVAuYo414cRjB3HwO8hO5SnF1NLKcp7ldz4AH4dYtKiIgSKFV7Xm9awmTSevZa/XuZ6p0wrY+/lN7OPmt7wvO7vr5SCqg/zuJ8HhiPUCxaeW7H5QRf+KulsUB6zsthebjXZlwrOKm+PIH2z6RRPS+pw3tyCgvn/W25h8n7NeRTjqO24j6tgvZAs5GN/MbeA2cgiE1Rh2pH5j2bt654Fl7cRcLrrA8Msu+m99IJniYUXcKmykWWcRc1ZigSa+jsMCnrdD4WnLVDRYNI79n+HAaq3O6LNeZtOm8Ajjix6Q3ZNs0wu7Z+Qq6epHDo41LNEKN70NKC8BaI9l1GEpj2HprMrpfADJ4xtbY1ekaMjiZo79vxVtRjR3KpBCeZuFAtQ5cUF6ai6NOH6BZHcosOXYBXmrZiBCIk6t6SjhWwOc9L3CDxfHf6M7Lm0eCqlum4xS7/TRToEF7Z4e2T/RGFvlsOv7RU+/1WU9IQu+bqup+zTmnESKDaTYh0NYwiG8hQCzSLO+WNUblfpshjqWG2ryHohnmymQtVJ9cwN2jSpMb/YjFTX6CEsMoYcF1pfTjz4m4U+68CejkSKGFH3RSFu5AWRVyhyhE9zUw02bYqg3SKOLdriPSSs93dcvnQwT/PpQMbt2+uTlUNEPbi8Tup7LGRbcyE7M1R0RTqTW3YpiuJu4bDszQp5U27a4khUTfUo8L8kSC87d1nuDmGdR9OSYGB5N9vWLxm/2eKH47yyGw34ED6xP+xzCVbBeOVxGGu8JGvBNJLeKLaS28WfkRWLTfT0CKOXk0h0Wl0/vBlb/tMdREF8/JnEKgukbX72ZXn/BEaTN60MncBWFet6Clm+ctUxLLdvQUNF3jGqndSTrHHfs8XyLk5dUAAxnUVewBRRIYf829TU18f5geC2Rp2OsJpdOstzotX0crIZ7gxxRu6KPsSAZ3dfPvO48ns/LjXB6WhienWSa2VKst5Vc2SMdjTmvYKlulBVL3VmB51dW6hgRFmBUl4oBCjPwZ7WfPkEcl9OOUsq9fYpe4pEqXouB1R4OBFaOhw+038Dr417b08dopY3u6yfK+jM8W/nYAL3g1TwReOmBhzVHDx5wZEHcVIczNC7EpfZDVE81Aoc40YP9/CEkt2+hVi0O8dSiD4c984VwOAlUOQPuwcbRPKgxpA9+eHhQAUUDw45qdJaDZwrmGd3ePnaTbIYk3cPBhynuu4TMQewjHUKxRGyAZOxchzr96o+5jz3A7privoirE5NIRfUHZRoS7VFSLv0+UVnp0lUdGwVw5W2FobFvda8hOLV4YAXo4hcbcH5dCDBDvAngOciWioPp8JnG8Ojp9h8HjQd49rxsj95c3I5TLNTXmsTZbl6HNgTk65yxm9a9llbNaH8QPeteKeW6U+V1tkilWAplUp6lXcbFOJw+DhMvlnOa6300UJpxsfzWiajI0orHup3VVYWVlPB14tLbVx7jxwOsr7Ni+9rWWsWUS1kcoqI6q6VOVdkoeRxK6mLOrZ0wXB9ClIpOYjMOeSF/yJ/Owb9U+GAezWULQSkoxwL4HWsTxlq7RyQu7/hO7XwdEcihR0TnCn0ZHJEfZiuEHT/PsdfBPh0nH+C583ntG1/EoPdtQ7xNo7VbQscfGdzdT+M8cy/Bh63bXB1Jsz5oOmtj3Zo6OYRfBzvEEMoNc/6b93tFoMLz626cVldMhvtWkqoakh8BwoMzl9lZpR8H0xfW1s4yru38vzSUVZSP65YeAil8bOwOzXL3wJVGxG2FblY6GD4M7q/DcVoXjuZ4qQTXeC7DuZgr18iK96IYjKzBPhhfAdp40D0MisNpg8A4ioT6GlWofzUc2z7nMGban6vT6W8MB77IaJY8sCeEHCyQ/0EJQgOHgs/3QZAr2j9wPLAbGwrWZxn8aU6yPETw22t0NjkZOAhGI2JD1osCf9kL3YasCxEUDSTS/Ql7kb20s/UmrC+O8/gR9BCUC5EulVDm4yJxHHcdUR+4Do6EcXfJmg77SF+fVFomcBdiSNLbjeHMSytBH7EeRA6iBQ1C7FH46HnQJL/8Z8GgzyDmlg4uhZ+v7TB1XEf+QdQ0+vjpYHdHGST/jMITauO2Wb8Hoh+q+PPxbxTe+KTYY+KD+JfjRbhIlvNFFWQTDEEmyCs8NPxKTDlyP1EReiUpFmbPNrghBxODiex6oBZb3bRFSj+8nGqts9/Hgj8zbKE9Uc858h8dZhA5zY1qJBa+n6kvCLZXUsoRhx9VmeNJs1x9aP9+cnaXai+cfOAxoMKq/aLubbBrXvkPwswIBH16Jk6wiBRLz40EDxpiQbcKgy0LOXID74WlKWNhSQgqhYjWyEJCM6RaOLPiyaVXsF/2v3C4b8OxrNCmh15INwzSbT8yDeOQ18ONIQ9subNlGwawIixsh3vNwyaQ57AG8E3m7f7sk7FITZ+h9V5FFho5dJ+XSBAFok2OIoSh1VFimB5GmW5UpM1VB7v6On40hPSjuUNEUl8F+mjIcfyLOJ3GTNf4iGfZXkoMCGKI7DQ3ZmWxGfQoP8Y1lMyttxV3h2NRGCtOYl1rTGJHPfZb+hCKRMSToM9sxztXxu4nxi0pKgvZSaQLwihI7aC8AC2UoZNQXB4wJWbtyVzQfcuQzfdnCLIQ0wKpm171tjjkloHSDuurjqNQOzaEsRWF3hLGI3CYXcLiha0OhrdC3PQNXLQMPDUXvjmCpqhGglaE+L+IoCLGKBI8jhQPIsMwcjD/VmcUSlHGG1kVlSTqDJpmtCm/GESXQV9+djVoxGgnJhOSSKSeiWKXnsshZobskFv0eiLxHdO7eyZxq6x6IWlXkrdIlaE2pET6jmQqyBLAErIGFdkydFDIbUt/JySPJ9f5AzAMCnTpLK0eIlEs5IA2DhCuHNqFUhVlVI9ymb2Cr+jAblTjUqNFbWfozCI4qBAcCTwOxLQJWE0LKq38kh7uAvDw7FATZF1Q2WDks1nadmoAjsrgFY0JOkMEQoJA1h2KTlCbQSfRdPrs12AEsyEQCGjPmtUARoVTbGchp8Ct4FVFIFiJUN8R7Y54n0gGSB3pXpBtIB9AhWKwA5XeUaeh6S5OBdD3DS4MwIgQY6KIWYiOZcgEa93+LfYKKQsa4SDWs0H2Cpo10N1wCO+tOPJrcC11sxaBF39b6DCN66xgBYQSojGktqG2Qa6hNKC2oHWA3gajiWAVZZhr9qzOsDN2OsIFJIaXAr6eGofu2rEXoYMYCglmtV6wFGlRPQPjHCkKSW1shjIeuZQIFR91fXqD1/K2oHW9v+ro3onQl/UQHniVL1MQ/67OcpnUNVN6yvR424RZ54rMTmeVuWlkSebLsjBYnsWCLM1EnkmjSahOMtHi2uwl660cpr0CswXJVjuLs02WHY3sxrMnE3/Qg4IcofFYW07AOSXMmQDZ5Fwmhcw3RbJc51rVX924HTRzW5x7KZLOeYDnkXUeY3ma2h6yygteXjHzpmBAiWJMzpRaMSNTVrCUOSDz8j8r3j8VCGuRgCUtlnVkhc1Qo6yLGDtsSK0hYO5umBFxOWA02rmCsagVO9sOHGi2l8GBdg6lU0c7cRznZGG+itP1BbJUKQoHHFmhdok5b6ccW/c11OdErpC4TkCSihGfaxqjTFPv4/YoVWqIx8027mTaZ/GQoQYjiPIFIfDEOyV6r1VuTxmtzuePDOW6BAD9l/bln1HQunp4t6W4nEnrRZMk1JIMqqQyozHJIJM1r5nd5EKuJ2+Uwt75OCif+la2KE1JlrKsFc7gq5Ei1MfWuEodEeqpBZ3UMzPEdSo+TdW0CttFOiMu7iRzKD/RB0NZs5mB7wwBjDPY5HxZXVcRWJMyLCNkoFffK5iJl76wySRQF4iGmVZuyAzMcnYvzLPMrCLr7EYxW152E+h5WikHRo5qORUr1VT8XlVImVNyhmIGC313Z3ILW6lwPYHM+VgoUry+tCzykLio9Iu2hMa04q1mRY8UE79YSrcqF9shOupcNjVNq7gFC3uY7YdKECiRwTHoiUZJgcz84sqFLEshpS8u5cxrlaqLE+sXC9PVIv32H0Bm+wub/1egUDQMukEvWhu6xfcu+CD6QEiM79qaIgrn8Tu7tCFmx6UHR/8/WtMjhZ4yfOYnreQCHeqAjrakliF1+fRKfM43++V71i/lp9zOm7Xt0cVydKVTO/SBe3fuM7o7ey7AhL40aecinugsnp4RPe8N+fAMtvf7IfRnDh1M7HBYIQMlErAZf71Q8uIqz6X/+WTIr/4HgQ/m/B8rwspfG8J1aUPoAj7IfVpnQ1r8gz8LyGuoDKFtRM/W3MOmAYsKrHa272RkK4YXZJkjHI4wCbSDPLyhQ0jY7OB/8siDK/xmKZRu0LtnIpgFSYHIfUujmENszNZGmm7efgXVfiq4nmWUIsv9jAwHORCFEB7FOcdSRFmMWlotigaAtil6CAYsjIobhYzG1QWmRcafs7Ff76V0sICxysHMF27qBDaE5P9mEem8RGYkag7TxeUW4TpplpYYGbO4idNIPOUkyP1pCE6idEPCJIlLZOg1VhfTb5TTZiAv17D4xYUmBSvpIKk/w2s1Lxmw/Z2TzBkjNCRUkjBITsy3snEkeTumAHDIiejaf3YZx3VTkpnS/IRukrdMRdNUIaV68SxvrjNu4r0bGHcy7pdpWCdCmibENMPTsmNaZ7zVr0wIc5I1qZCENHe6AK4y6X4QmDB8soU5NY+nUeiVZ5lI5fkW8PXHsUA50FrhZMEJqGT7akmtpp7ugQ0amZiharPynDWlbUbHnC7gJarDKqAH2jFI+hcRKA+ZP4IHuhBwSZ7/MATN62N0yQjb4usVyBjZTxaaCejPNWeKh8zQZ47PAt3X0st4Ny544fQBTIoAUVmCrCDWIRabTFpVdtbsM/0W5/CsR8O1Iw04IUkgk97KFBnTQwgzm6ns+yf/T6WfIGJ2bvUz5VaGmmfEn4w48z0kzNGoxmICS+vXW02WZ6pisbZmvQKbssMSS8zW+xQ2GTsAdpPYU4TdfIwZ+9OLg5IN6W282OcH17kDJDFNjlA8hjjAMQyVuGj6+w2LE+iP1YxTwX4GflxKb5emVXEu04Lk1HWoXETFB2URtZZpw06H22zuEXjghEcgj6lPcV7Yxit93mgJoPkiCpn8YaFmHMXCqE6v3hFfWNTNjVdzWL4m6hAOIjz08gr+ww+BCFy1RESQSMqnFVWREStieXVDdAwxmN8k3AC7EatNTkOaS0m544rZwQwzN8+e8aNXxVMrwgRRzHxBfpGDpPaZF4KGxna1BOOJs0goOHTfa1ek+RL44p1KKCfvvG6KhdefLrit2U5WEgUkzpEhZCeStIJkVSQvkyIulaTXTaW5cUf+Plb+fwbKMEQ/qXRvEyHwZ6XAbMKVGf6fFZdlu6xD4IZKZCvQ0Z0ITREhokiDyVfsTt8RJRJNEpM565Y4gviQUAJPorEkomTY/ISi0g44PlJM4Yb1SgVVc8PSbq38wpJng2XrmRulzBatdATyf4hBMr97bRuY2zm3lFSOuVzQ0Dg7RrHGNnEuCPi0ZlzC+RFfVDvyXQweUGZmqLB4BHk5heyCktysUMeqAbzJw1WPSJVgqrR4FCr7kzTloBexulc0hOk8t8RflLI46YJ50V2tkiqYBj8iCL5wm0+/yIsUaHuQqOb+eEGqeURbZEFmpC5AVi88WGCUjEFNRa7LytStUOD2fAEGXkDHF86xrG2jdi2RDMhwwcmLlK86iLbXS/SOjariYLkuJC8u4LapwfpOk7bPOEjuxeFdHmnfEIbKhHrp5RumbFi5kPJpKszu/+pDpPC6nGOXn/Tb7hwtVOKvk9zipIi/I6q1+dfPU6H3x5ZQ+wuo55RKwypPtI2qKJbKVdtSfXVRU5p5KayWFKtUbbhQbP7KpOetK7jPI0uhpqOIP4WoAmwrXWeIfeyKhItDWt5lcJQhe3lY7GueMQpTKIW286CENtPwLQxO6jYiRbcZATkY/ExKeArh9g7/2gdurlI8wTr1pwRD3ONwqB97AwAlUlZM1Imuq+kjRjtJb/HwKS5aWFU0TlZXw5qAl3XRhVzMynXdMiWj0RxBszwm3sf+ndlaDlyfqGqNq41S22lrQOlVOhDoKLdPw/tj6xjRqVAX+fJgXVdS3Vy1MAMP18gEoyLGYBqL4D3eF2njcM2ke/c1q4wnMEFqUWpJbbIgmGzoYgq6qc2W6YhmIMf1XZs5vS5oSNNQPcNy7PWZMucmNS4yL9sC2G9rH6lbaMycdeVOg0OL27ZNXbCt9SyLfvA7Z7srWtHMKqZWT900to619dvck6uHbtuF1P21qQnXbn/CZbv2eO9nrUdqP9mdarYm2hbSigm/N2nLlH8fqd643HQOMCJYA3ndXPLz5r5iYOE6PdFfLUksd7emslpYU31swS3rrsgTNgxWJjh/R19kGSz2rS2ibbXD5eU3qPNOf/ctOOBL9q8avOIQ9xwBEjlG5gRnTpE7w8+cQ7swdNly5VPXgQMNyS3kjjE/i+C+j8a+iJF4SMmx2noNUIJOjgjo4MOGWp7oSEUlFa8N/EpxNfx5yxsyZK821aHCwy0xQcB0iswv3PvK6FS2uHJzio5ZSSo/B4Wccy/Fq5RW5eyq+gwW1hbW3xubONVCrdbiaMv2s54r1cbJeA46cgjt1kh1Dx+fPP6qBsWIYLI5GOtSE8yaUlnNZCn3rXVYCw2ejBwsd6o1dm3Ivt4DSFjbOdg7AgMK0Q0NMY/nTwFljk2CwlS5ehjgY48X/DdaVke7vTPlR8V59+MFB8cs9zNEn+9nPGmd/ofwHhbUaF2A8lZHIbHZ41kyhKNzAP9s5lvQgKqRSerVqLklUg4xvrONU8Q/If7QjQXuJAdvPADtF8Brp4F5u4Ebw21vzHBoniQn32St9DGrYqHRFCe5OyyaOod0le6iF0cPJhBXZ80wh5sbDeE39LvhWzLM/l8ygBVbozlztCNqOKV5+QkJlMihgCipSQvNgqhMyq/Ti4jTh5JMNi353UFtH8m8vaKsVXIxALc60JrE1nn+ftFtGI3XZDqa/Pj1lwYsa5NAzAyHlmk+cfo0sNpasnmxthX0Pbjvh/BOE/WDQgODflhyP9orHufwibCf8noHjFI/TzeQh5XozT4YdxaDwhcxYPSctPQoi0K9wScsHPfLEoevqn7N7nZAwMR7VXJdWvJNWwEYUb+hdB8Dx6h8+JYw32RY8qEQovgneTNbDt81Cvp91R9I/dGmP+Xws2irY73E69WAX9zTyuEuz4WDW1SmovxJrU7q757h1En7m/A7iJOU/iEJpyzT59z+yetf0DXpO4GTrE6dkiP0/M11PhNyNuxcUGXnb1J4tFjkUtFzJuTEcLld/5x4rwu6Vt/1Fm5iu6WT6tytwjZLOkjuZs6KfPfDW7y7B4XsQfKIxGOlJ4iesvQM6LnGI7NTLzC8jAcl4jULb5C8beQ996tt2Zu3ygc5Mgq561er+7SbL3JkpfTN/yx9k6PAzkHOUWqOMpiDpTU4Ibce7xz48EULq8ngcYeAMUQqLSF9YPc2ZDmqwEA4qC7KR3X822FgDjM6EM2B1gNDhrMxcLtfvz+EDy/0t002AtItKRwhyhs+WKARTWIc4n0byXMe7aYcTScR18dF5Ked2SeMYpb1K9wnOXzUi9HEt3TPvQujD4yh8pXoaCy4noUHEUKTsF1tzIRjKRnrcs3ZErDaBLbJHKOkTYPNGDWr1xyy+aIFSqLfjLSUb2HkLad50hvGqJUcU0VqHPc1dLL7IB+AbVZ4MkKv1YyM2s7Lwk47Y8dctBvUaKrVWtAhqNEidT1C1PF1+HcJSp3KtuNP0vCJTawoSSjrPBoGVV3Y/3f+ZrXSAsfK4lYCOQkG/YvF6IhisZPh8yBvmuCz33ehk3XHHxdiB4QDCiCsHI8ipkwgguOk+ENNCj3pfBpknvvZWoe1YnIPHucPnyibwtqkiRT4upNOKTLlsqnK2/cc1+acgPnooB8e9iR5Ls9v4dNEgOh0WjCv41Zg2h7WKunbe2mHwnQTpwfdH5oJkO2XzqBgRiYU85XUmYBnCpkZ10g1c8qzQJnlHK9Bs8GabfPZkz4wmKOExx6Yyjr9jXgvyLc8/iHlg74QzhWJjXwCSCKHByNYVGwxKIvFWJwQc/EsliDXm06XKDda3CUpl0x7KQRfg0tN5Wuyl462DPRllp/DJJ+1Ha1f1OIbECYx1nIW1cBCDz7hpLzvBE7svv/XmqDK8jZWAFsh/t+F6InmRDyZJK007UHg2lDRWXnBKgKrUpTvzYuoD55oBpbprw7ylcho9aUPuYsoPIE+s1jLPbY2X804qzqBCLkPTw1hQGWOBisVGARYCXDM5QUglCAO8jctBpkOHFbmVN6UxPjfDlagGYB+KwsFRuZMJ2AFEwQ7xbBn28A5MOdqIiPE90/NfgSiAnXz1UTgKUxlm1tPElcFX5+h8EgTQijNIwBEUARiFBI6pE+B7AsafMYBeeaKMFlmrgreBOoczVrmGu8WtAB0FtC7D3dzYfTGJF6YgoEWWNgFpwk+764NhLADou+AFPXhhCEPA588agnNr1fKYWEGo00wmbCgNYX9SYZTwFWHR4cvRNBACBURZoid4whq4qiDlMD0MNKOTMp41Q711Ry9EP7KHHyyIXrXf2U+J4cFdBRYifkSISoK1Dgc4yw1mgy0MNHxRzXflz6AYOzQ5FMRZjD8pgNnb2pVW5QnKh7/BDS1AB4ZkFEflQ0MMbAA4GSB1wJBGEpBpAI0fpaC1lGQ1HnrAz5WWZA1QFGCWgg66pldMDDBDNWC52M+INVZBAA0PhFDwen/u8wO4AV44eMhR0sWAiIICdHO6rKAEG1AHIakdGdMIc0E5oCR8kcv/cCNsaBoDJWcOzCo06A5R60EY+i0vgQC0BxqnF6U9VD/RgYCgcNE257ZwJIBaxxYKV5Nh0QWyYPXa/IjPZAiIX3PkyJjhax2NnrI4cirvJBFsUYpSOOQhfLgRVAEFRBV8c/LKaMWCF1ZNHCUffoKTWu0YNiGWWr6OC6SzvpuSs90QA9Bv8TAraRi2MSI89jw1cHnL4hZTcM4iwmOKfLy4uRnPMylWKh0FWIpsZpsgI3VBTbRje14V2Lv7+4YBxMcM048rRADJ+NXxIImzkXimSRkSYRIcpZkC1IopAaArhWkJ2sjUCb9ZApbXt3GyHGO3Cx5HcknDooMRyLaqX/9lHgmP35BT0rQMwSUe9EC9MjrUkmvVF6Wapqk5aj1HB7opkB5/8WR3dOigXYai5wunEn3rw1D6LeC/pGd04OdLxvVc+QhHuV8tRJn6yNXOW2oEaV8uBwS1rXzreHlXX+h8RbhdxYG+T3VP+lATfR4N5T6wiZRaDL+0Q/AsiKwZxLfPgAHvgDRmvqe1MHNcC8XN7NaQ3Qbqn+q8YZxmpPQcIPmdT2Q5VAMRFkc/ryoY6tRi+NXn0FfS4ItnWNllrOdWj4jEsxyWSsijz1oP785I2gV66v9a1ZdrTXFrzqV2TrV5wvMtz7tpZxt9lDYCFmb8E3e6MzbLPfhy0Zbm7Ztnhm4R0eaByPtH5FsfiaaLo5WxJ9q/uctQBI8zMoR7R0jeJJi18BTAZ5Z4XkglYRmjIjImTYa6XgZIEEA8ZXmKo/hOo35BfwGyeQbGV3Ub0To40lvcQyXeNcdlUgXfKDiI8wAvZWNTxA+Y1hSfpWJL7msqiLjGVt07EJ6BavsTC/GNxzfL/0jK/Mq/9k7fvFw14VIXnOIohorBUTHiVkRW4hhi7R79PpQqb/IHOLDJCWqbyTh4TOHeF0bkreRKp888ZGObTUhbUV6GZlEZBGSNas2nBxccn9hGyfDzQgmj5T8EAWLy61G6usEmCSd1H2iIDXSo4xD2hWlQklljGqW1KBTu6r3bNH5IS/QwKdxwFOTFsF7TisRbeQO5CFnjSoxZt3WtLO8O4ffeUGEENj81GFdZN4lzvSPZE3Rpat9QueofwfF5oQRLIc2O5YSocbky/cLOxXAVWFGD/B7iD8a7F7PJ3GLHmU6SgOoOQCz41lLpvtIuaeXdbZjz4t6EeiVp9fr3kwn7Vj2vqAPOT0HyognyJgVfVlMa7J1h/Xpv/kMBP+MMhH7iaQxUTLRS2c6EKtr50Iy4oNeEkakZSiJQpJwkpFUmKSqRtRMdZG2hH6AcPqGjMysW1SyG+Tk0utOLkJe1v2gxo+9PDsQUZj1SERMs6U4lHS+wANTKqGsoEJMZdY7B7aYQ0+S5R06XUi1TzRq1KLZvR4NHY1Z0tSCp2djMgN/yiz8AXO8m58AXu8QMO9rFkxZ5LEUIJeOM55hoSdZHIyz2pU1P7Ge0rcUbHiE9epucpvtbDjYNZPXO/tFZiMIidugxOFdjxBz3N0TspGiy1lzc4Rc0M4lPuEKZa4JGXKDt7hFwh087unt7CcQHuLeI6Y80YXn34u/8qp9l8TfeGPTSDm9TCZiGlP9k59fQUkus+T41e7yG2dEJL9Wd/i9jvjDTljm0qemh3TEOpQNKggpX2OJkWyi1DEFdkb/pGywtzsHfCI7AxzicVSz4j7nTVVv97Ps6iBv9vRvSoPTBWdDfuLd5bnY/k+XzYp9PtKnfHw2O71wH3jIfELzmuQ8X+tHP+CbI5eyuYRH5SzfP2a39+s7/CTwo/4mS/Yk+zmZSoXmV4+XwrIcaO7TfMhB8/vaVI7ckDc35ERbTltyZls+5o2ZKLOlKeJCLi17v3EmhGZFXE5+MmWXBOWaKPYwx8IDWOgmoKJhmZ/pC7l1KmF9UTdnsUKuyIZ8eQgZyWOVmiHPX4ZMqb7J3HyZIb2/GU/lxVBa10iXKDyodFEudiRX+kiuRzVZ5ucfqB252xV5UCA7fzy5X/8bqXhYtG8UwTd6Y8K/zL6FPc2H72Q6gUQEu1BEd0SyJbKaKDJRfSJaqKy7LUZIXcznobxY1609FrvenkEqDl1cWDxL8aVfa0MECUgSIpIIssRULIckgSsp2c5U10ZAcmykoCUlRKl0bIMfTrYb3JQWU+mgSQ8oA2YyYiTTXjjPFLogkjGy0oLNRGoTgB1yGlQhGAp4KR+chXmGBcwXYbenPkiCnRiyQJmAARShZ6sBfA2GoSy+pST8qG+BXAR6K3204S1gCvhXCAIuhpeNZWGGELATBYH4AK42kASeVwESfoYMp6NnR6hg91AxN/hDA61DbtbI3GkCzSEYjQcZkXySp4dTQaCvS6ImLkSVy6qq8SkOAsSIM2EG7Cw786ZcbCO9JGOrd69cr/Iy5HAqq4T7np93Y0yYM3mvFDNFYppy+975ksR404xZKut6SBk0UudXhXRRCfMSHvqFEHfs8qFiD2b8XCXovQfYYEG8lozF9pcZiyWYZYyVwH9kSHgIHqvSk85+zoXu9lxUMNfPc9Bca+asZVcv2GCzicChD0yyLoWwLsFjJx0zduVZGHYUO7Ui9oTf5pqyL+UA5hDjKAfL45hQoY8T0vMwIuvWHlMoLxbnFC7UmJpxlV+lht+/qj34f8gGWMSXpl8eKnL3Cw6JZHmIcGucvAc97tISMe6zOwh55LCki5Y2QmLhski5mQJaFMBE0db1jXv/pi6L35c0Mka4g96zepKYn1RlroapbqEGVhbx/3s5h4MENfGyRG0zdXyubvFH3/PY6rfj4EXKy0vG9cIjevyhmmoQUtYQJY2Q05igZKqaIFy8iaZ/tDhYpfkmMs1I8z0Cnsvu4zofrnkm0gJ1LbtzXataQ9YGgrZkr8Nd7SHq8GgdwUiTn65ta+FtnR/xbzg06BtZ6W15XyKRYYaBxpy6kGxe1J4ETvcAJMfDY9TbRdHjHpKSoaVwHytJtaRjKCL/jOIg5WUxWzAqxOjjlaJCpYUBP7b5PXNihUvKG9gPQK5WhkpNlppQ659rTWpTWK6tgYajvyvbvG8Bx97K+0WNVOC86qRRHavWZ93vXLif9w+JcLMN6nLwR01gWjNgf2mn7hfX1uQqNt0LoHV/xSRK4+hBsHqUgyN7nDPP5IPTTSoDGsrIxR3wmfafJ5xxscKBUaiXRnqF1nhgB9RF15sc+KR6y9aw+HDMnnHwgOhjI8F9Rs9cLVlo1VpfVLSlr11DfbXUblZy9N3xv4mSfrj+hi4KCKWKanav2f3UHTFG2ZskoO0aRjEzeg6Z4e/4xi7EsBD3uqhnfIIJIcnPGnmT9uN1aWhy2FT27StE0yNmCjHNEiIfDjXMGiCO2UpzyMyNmacng3SLIBow/8EnrKXF+g4TlKEtNRL4aWe34TDDjXE3nqusgFtZxWo8a+SwHaJZj2WD1z8qggifMqYpjvJphwuurV5DI2QEMcD0YzGaOSKbDWqPM5qDBadKBod1+5kjnmwIpvdsETwk4iFTroI71Gm96Q1knpjHw2w9EFDZQImxS3fSBx7W96Z46zAC+AjlKBqsliNejiR/pJFxXY9s0VTsDI98xVOpjj2YjnywrI/l42mMosSjOjVjVALMCG3gdG/Uw+QCS+ewRgcefbFAZrA3OCLkMansWf6Pw2wsU2Ct1n+PvkoFcy/Enfv4SVOeB7X3zcNC68wjg3mcBoU+TxgaHc5TkASQiTPD8Xlop/Jg/yTr0tB5wavxCkxveOFMB44blWlkz0vhvGrMa/q0E6ZLNm+g/z335lV84LwVEmWGVyGW5byXvimJ8+GUHq1IqF/V5XyWXrKZVSv/0pwt2eyi83Xa9o75zpgf8vF85X5S5xdl7grCQZPji04aBxsvkQJrrHyTVExumaKN1c6mNUyvzSjN5Ms2zGq9eQuzjT3anN8zY+Y2zUPMd9cCgYX40zdgjZMI4WGJ6xYTiAz9E3J1d9sQt+SaySyltkzQLGlYgfrff52sjMMVnYy7XbcG1BSse/4T7hTq/9Ds2oAzNg6rDYjNWNhvBibbRuCQOnWyvlONcoaFs9qcgzhP44KGi2Yib81l+IvpVnCFjatJrhO5od3Nuo5wPwjgNQzAa6PlmLw7b4xT93b1QB8Wqj2aU8bsVvJk0xecCpkWeR5+j8a82PIK6HXb14dD15seuEFX4t6Bve+2X8jeFidOuPI0scvnviYm4dPZ9d4gX7b5Wtm39V+2pHmFaArp3/JsE2woETqAnwv+THRhbcmbc8Yjf1/EugiqIsIilTpNkXVE0RLVWrSOogvFEB6hJabZZjUVKxc7tYmdr7ejK674sXBX8RzJqnQJcFGN1AvyyVAkdkd2DgYl7SxZKXktBU1kKY2sFtTNpKX5A2FG2g7SUaV3Ru7mylhnGZkEv+f6K77H0117P+htl+PF8xivpmDnnAtn6ga/FULH8cGOIeWHvNvhzIX4HBZad37oD5yb/gVOPMjcGDPDig70gnGG/DcFyoZt12GOnLspIYNeNPxQUCzAAaZ8TPL5Ap1I0D6vCBpObv8HJJwJRG6DKMC3H5BEmRe14TQtGuxoZ12+Zx0D0xiVJsY2iRRTQiykxxHMYpUP7encoEzBrKvlgrydKKmBTx7LH56MTHpQcpNlJBWrJ0eaPCQF7k5RvoSZsiIVvp2nOhOljp8G4TcmWcyFOfBMe5OJcU+PjN8kCt2wEnCOO80Tny9FI6U/vU/vXiAXoVxEoYxLM9nKtDCzRpn/EqhoXiqPzMgmLTug8tNqWNovcuQVuSBYOZHlDE3KpVGuU9xJc2tyuscFT8mmUh2UDkmV2TqbS0784tuggljFxlIlZWNVZj2oMFGnzIbqgBrQytSU1VK+TVanTV1Qz+of4wGuIbRuNDJojGiyifTZLrMiCVALix4NnedeTMY6n7Bm1xuv5bKstWJrHRY+iUKbS02OlEq3sHbm9wy59g60OHzyRnSUqMBARQpnBqRg8jfTchaUcyTnyS7kShS4hLvMdYXpKsW1XOmb6x4dOwbCoreDMQNuB93B3JXkgXnYfeFHNGZXAR7wPSQk9K0hj7NO7XtCrtJ52HCVI/BCaBh5R/aKwinP4UTeFnnHZW/wOOHYe3I1IPURc59g+4zQfwvP3j/s7ZiliAs87EUuF9V4MTjOqhZndjXKS4Av0WBJqi6zWQpoqeuls1iGbW0WLERyMPIWeoxinMVV24YWXi1vrgMhN9bK7q81TYxbq94mK81fRtf5rqvY5Sv4qjNW09Y6FYyvrrMD8TDoRLiyJ+Bq6F/ML3+q/H+Cy6wzIjekst+IM1rHmMANaydUMU5ivLv2/tLEdaTUMNmRfQnVVdy0xrpII2gm2VZhtpyNU3LXPt6BBTILy9x4+VxeYn7gQ8zGoizGohqXWoLxCwycLpz1RI5bca9ewlYVVres6WJtqtCh1kM2FH+d3YyNaWPRHqSQi8EqBicI3jAE9RCxkNq2C7mVmaEQQi1Cbiv0kFfDCKFhNsMU4oYtDCe3bm49PPw6PIXDiKNeOQaOhKA3Erlt3GaYRY7tKMhtSacoo3SNo2gI3LblgYirM247sOjNjDwsY8BnMS6T1tP+nXQ/ZhSOFimGYdX40y1+bdQIHkWS7ZKaIoNBFoucbuRhEZwC+yerpkSNsphUAFSrcUtHNBBohokwF1UiZkLnQAwWoUiyuQu03IW8P2JUmfEqTOYu7T/M2mWe16vYCysN1kGyCXl24Hk20v0B+7Dnw93Xu9UBCWj9+nCcqPQMVrnskOvAXRubGehVlZ1UdyqEOw2dITvb9XOu7QvbnAdc6Oiiz/xjoUXXZrkscUX85z2ExwpnlKPzn9yrqGvmrjPfn8GKG0I3lyFnoVvabrPd0XAX3HvouY8rD8B9CD63tfAIhx7D8gRbniL3DJnn4L7Aj/xEzHuFc6/R9AZzfqVmXI8l7yFup9cHEx9NfaK0fDn4QKrqlHrT2YdPv90vhjZ76dw88CEK+Q86IOX1gS1/BpFrq9VqawlbT90mZVvkt7XbthHSk5VvtnZ2L7w0a/tJup6yI5DuGPCQALlTGvSitTPAQy6W9KNT3QvQ3GU42bVAA8IP7XrNbA8g3iNGXxZ7OkOhY6lOHcREvt63n1OzvULuDXZ+Uy2WQ5DckMmdX9czH19hVjGK56x6j3L36qVgcXKJoOKdXrQE+ay1XCK8JCnLBKUISQs5gC1WP7ffrK+Z3TIQy4y1ZYWyuVN/CZa1P1Hap7XYczL7ggqAeO4q+7Uy7FYU/lDrAzeaQSWJ+WeRVhperx2Bch4oF6F6XoJGVSCrOlBuQr06QY2qb3gokpAmQUU1I16W9RqsLQuKewMqxOM3HOSgxklrSjDwLI2Q2EpZcEXwqQh3tRzierIEhQwAn1wlhIUqDg0NPY1XkD/OCOhhhiRMzZgCKyzDDrHDLQ0P92HCgxH+++wArQhBi92AciXW0QneiT2RRNYb7pQj92DxUiqXqerm7gy3lDiRnW7qQSDESbkV5+p8bRkNhozirsSPDpYnOHpsBa+JyvGK565CQuqFWjKwZHM7s0yuJhT3GiefqiBLkZwSLWWVVKBU0zo4z6YF1fpThZ9ugGmkaqo5lkna5unUadNNL1UfzyAfgp0MscjoFc4NbI4y4f12xjJBkSlSzZtjyIJGFvZ51SebZU3wJRu6ZwucHX1lDysHkByfLz4Bbg+hkXMik/ztZEo59Bsutv0iwLWgi8imop6pK0YHsVLjdLyDvYpXSNCHRGJJstCSHZWlFKmpoWp60qVmkFpkJrPyERWhVGHeqiynqnBreW39QHHEMoXIiqYWH5PV6krqKJ1aVkV5/O0p8lRJrQ6vqAlb6kBSfYBUNYTXRMCiJgDUZmBqGaitA7WGn9FkG0mUSaZOjeiWpNXZZPSxs9bJ9Z48JQVais+HS+yUNVIpEU71PNRPrdjpp9RrOHIaYJohalrtaWPppO7CS3rI9+E1AwwyDJqbEainGfvBBGK4O+7TcFpjT6/KDHnm/KBbyrKAABedMYisLusazWwA+rJ9RCfXe5FDcgw5mRWsJ0KJBttc9DB5JcLEIHRaXmLCkgiZBv1bRFyqQS6gGl36mREsw2pN/h00EKQMLUsaGOTLRS7tMVjoXzhQKJSqE9crKj04XTHKiz2xOJVJPP73pZFRHI298qt9soqhv1Z5j+yuSkXC42mn2N9oTjzQ7VrYSxwDAVBR9xk5x23/nOm3G3AWyyQ+K/TZPC82PDZzk1uKux19phYu2EGUWFtJ5pV5TAv6rumWrTXhcZlhCaBkvcetIFnNt84tG7AzgEYcGMWMAXbyjKP2+sADm1qa6vr9QXKOh7kLanGoIOExt9BPzPuuixJX7oO/d31Jqjeh4k5K9kF5OI8vgWNPyCV7Vu9qKfU6wEwpwFDaOEVcXc0ibdSzrUDRxsUUxVp5Di9esQS0RHXIPTvkkrleXxKVGjYG4C4L3LJCOxhT4jLAIodKyhJhP/tzpxzRfDnPhnJRKi9h/3IGUa1C61dmi7GFJTy+olilEM9dZV4ZTirHXB0NbmeMKoF5qmBqClVDlTLLRNViUp0yVuPqhQcjx9zpxgOYzATfD8YTcJndsDDOBh1AfjHHXwmng2vQNzsdfIDNMvSGGADA/H8A8iGF8ZBDPFQAAICibBCbNcd0ovLDCpcdAPlPsDSiT+ye7guBVF4F8op4dY6sqz7o5X1t3IaMjJx3RWDv/zWMu+Co3bhR2W2AfCZgcw/x0n2t+P/BDJ5T4LPhBQKrhXUDz41yAyNNTjY1bIZas8JYc/DmVS3Ii+jtl0gkwIVeZssApZMTeW6ZckzJzEvSiryoBXMobYNxbYZtxht5q0aNisSSTk7jX0BAnW/lxR22/BLH7KS00+LOjvym0kSe2cUhgaWOK1sYseCUmmc66g50b5LtosFJLy4nof1/Xgx8rs+17IkfjHtWxf4lFO47ZNLeQg3ehFpvNZu0aMq0abyZxuy+gqubf6ZbAJgQ6S2xqHosaxlsRdRqqEktr/oiMKpIDpq60mxD3GZeLf22w9aTcdkuePWg+wg7SKcOsdcRDjtG2gnqnWbBWcD5pRc46hLZFfa7xkk3c9NaLHYH4LXHXg/oHr/7PksiLc6b2i5GvViz4vIRk+I1oOJ/UaGEnay+4soDXdITeJOHolKuzLhUp6XVWaxdet4MZpm1YlkGZfPLyaQJ2uEdlWH5xhVsocD9KLi5h/Z6MoNKIFW6+oeHz46xuaJdruI0GlViUlW6sIZTTTwH1a4TeETsbdE5raJrPC7x3FUu1YRyzfi2fst1plWDuSmub8Ce4aaRJjU+DHw4reHZWZE5rKMnibk6gpgvSlNCGlkQ56Qtc4tpo2hi1FOEWRmdc2MwSD//wCDgoIVGCjddw8kVHauJ4w05nYDqhPgsE5Wr4Ey+fwAniZq0eLK0yQc769tJs3JBa/cEitLMZDqQmr5ZCMYeAdGfkTQToDmD69Nv3wneHnrB/7I4ZzO9kysMsd8T5w61EwmYZJBh12w9O0lgv7rAG/EvtM1IwYqOzB0FHjUFtZekLhmXGo255qhSis3xionE46jcf6yE8QA8IeMD3DqKI5hgU7Nnj4uNPLHCphTQq5doTfrcvjv7pzuT43gKDFzOaqg+9foo3ZwWy9MBX/ULqocI7nOEg9qM/j6Pixusmmoz7GZFzRltH6hK8yotEFsMg6WEZSMVXcVbI9aXx0DbtLY027ZqJ+9uxh51n9pB6yHudHROxFh38rF0ikJnyHdO3ouV9KlodBlJ1+S9gdgW1zb+LuPdgXWvlOkebqqxHtPeU6x7pkuvEP0PejjibAeETA8VFUbIIKywQhzY8VN4EGmugBJRSCOStshYUeBRNxMd9t4CGQM35pCdSKYYFAg2kUfNODddDfGKE5hkSJTozIqOE5PE61c/TTKI6b3LEfXk0TIpolJppb5+o8aZuqcPL2ZIGFMIaGYSzFJmAFZeepZ1AHvnaHi/vQRyyaI2udTsMqrFBP0t9jySw5YvV7gdg0RubeWWLEIpgX9XDRSc+26O3qDibZkssqt7rYVXug6yXmM9XGyXsQFoPULffr76xsi3bKJN8dbuD1p5vbO1LVDeEilgALO48oN461W5VIkHlAiDvy3ksrfVU95B0kj6fgFjQhcMDaW9M9yO1fCVGRl2zyN2Gn5IPRkZH6XoUfcCYyP/hNLRJWOkbToeq/gte8cSZ+dmkPm49+eWjPJAyfo+ZQLFCWmfINVE3Eu8NQnFvYYnQYqvyNDOQCZvstBL0KlGrwGnAW7xGjp401uDd8MM9DEDNYbxNYXGtQDaK+NrI13AR0S05G4vNbcM0rLCfnVOOrxXQ2AFoWKwonQk+MqKH8yOwnrV6ehyozNrqIIT1xycpIPIFmUudnuOzuBxvy4eyE/ySjbwo2BqQ4dibzTraAY9zYc3mdJNW5r/Yjz+9unZC4Do1QCgRwFQnDkAYsMHiLwUAKUivFOA1Cvr8k3132zPiO59z1fGNs94f9B0Wa/V6mR2YKH2p3rfo4luHicG6aBjSKO+g/odfbJXoSOiY3U4Fgzlkw7m677N+x24Nmi/hr7/sdRegEpg3iPJ9rsN1SJJu0AuygIqenJzDPDkO88DVJQA6CduG0ClpfYVCAsqjoXqMomqtfgcqiG3JSV23M20YPu7zQn7nFDNjGYuqavcsmzRVu0D/VJ7JCLquwHLcDzMLuJknQvNmYHnIbeaWcv73Ka5yegToqkoxNC0/yRvV0DVz80jGsN2d0Q3ZHLDz5nyF0fN7aA/3Hx/fEXo2aYFGPCbs1jfr0sSqq0F0aTWA5q05BColEzMQpmhaVpQc72IAFjLyghN6QCYEQA7gHTR9Io3U9dmK01UajpoUoWd1QRGmjX0xjZraxmQaikjL8bDzVrQjYEVuwoupE/VdoY0nAkBHSOrxdPhyXzWRo5vNkCNdjaCri7UrMsjJgO1lpD01kNXjfhEeLB1U1RSKlalPoUuEmx9MdtQ77nADk635dEFuAlzc1b5A8gk0Hz04G5VLd45YyfZrO3msanWj0O3OG4HUDwwSYOdf6MtiEvG0LwbudL45IWZ3cJECYBKnAhyuBkmI4aZU276qeAwBYKOO7b6pKFmFlN6scLIyWpeNO7XmFzKEOTCujRGi1F6ZMpsMwr9wc4vNBhHCvt9UIRSOBHbYkdqnx+5AyVVeGCefaLJVk41j+0XWrQ1uxVurlQ0p2ShsATi4ZgOMxOYCTXjwaqNYOcr2QdbDpYR3YwrSyS+Q1Wov11KDBszKP0dkIhhN3pnVllxDlhJDkvKZh42n2RGYKv0E4AcfvFGcqQZgJpwM3KV8UKFPejg23xlg46wi+cG3Jx2wzb1iTriL7V+xls11Ox3NdGCujK/pN0BFpBcc8nSBuLCyXd2D06hwfgWN4ybVdtMzIt71vVrAFexm1Uly6gX0eJqycWrKw+t1yH5JNebfV69wxUJShYC6wCYEN3iCufV5e7fmfXBkZEoQeWuwEQ/SJhhSueK4nfho2Q42PQ/OHlJ2nV9m2x+UHZZ0IjKFZXLutWIw7VOsXQu6JfBRU6ZlbheiMvF1lFXtQpzzaiccBVoL606Uem1+rpM7S3ydGFAtSyolBhKG1At4G4LNZVPhWbd6lWusBnduiN0tehqWcwPuJAmClvST8upevUXC66WVl5NJhUwrVchK0ZFBe+eClP1yMg054dWrnNtpn4aNvYLNbiq9SLatIPTOIdmwoArTpSOWZn036Jj15bjZuFRAK7qqQInu9RNZx4N4ORYiPx+I9Ts7kMtVIEpqongIYPq4YSBOt3bMu2ZVO50ppiDZroFdF2lzExrQfxqSMsgPsjp5xJTdsk4riF8MCu3EKXxIF6zp47kYJhpR27HDC5N1865QOW6sgG6ge887T4tLccDIwEsAO0h7YXPIB79sMPTXdBd0d3QghzJugCTq3AvSTVjbBqeWO3/lDh93dIEN7McHT2oyvpNqRm0yjBijWQSoHPdq4c4Rve6VSDZzzqZLlnsm1Au0Rt5Fvqs63iLgDP0yYACHD/SGqR5bTEmREccCTUQ09EWVSZmAtdpiq3gCCRrq5IiVKuUqV65pSaHVa9tNRQttljW7CFaH+rC2owM8iw78lw29stf6j5TqYV8vWdsNYzuhR5qdAB5aU0AUjcJQ0Vkc1HyUBFTZrrwGjUT5jI55wF5bBEa+lWypaEaLcnAUb8UINXKRuXKLEm+cUji60Lvjylddo8muy8weQCoLcEKL2vQtncgO3Q6VGHlkUqux2qq+ESZyNNW4tmjgjTYfKYSHXRqUrEDQIeuDLJq8SIjmFgygMPPsvDZJXfphnHkieTpRxRYZylCh1JVoOMnCbN+2TSpO36uJInWliLDTLosgUy5kGx5gFxh1vLr0dPpjJFhl0zEXTONudvM6a0bdSsEKDsFGcru6Zden0wZud8mTLP1e9jtmfVFB+Z82dGQp+et+rTjfk/p1AvlnvVSmbUBsDaZLPxgolkA6zPaQtVv16wP+mrOR30rR3ra3um7+ypmdvvhW3gOs+ynuumX1YpYbYW2duvqpG1q9WM7J7eeSagdb19H6Dg0oNtURRRP1M0za0H8z88ift8Cgqstk1DplANccaHXudb0g20YdqVt07a+bljRb8+6STcOHHWAHjYHpyl2AGh28Ngj6+gLA2T5+yjZ/ftSijutyjDsiyxuW3K5p4U8SrvWbU4rR6S7dnpmb9RQMbEY5QYAO1NuXJmsyTZ0Krmb1tJm610/b53x70IPolwblDoxTuwEwWEd+LNfa1Y3RWiiBxnO6NcqaFAb3IjhUPtO9BgDwARQMn7RScuQVj1zMJh9oTAj+nOiBpXYi5GdPonBWJoeC2C/kI30uHwSi0Ui2uUZYjXL0iosp7rEe/XWE6CqVmRWUIl5TV+lV4b+NFN7z7zkfMmIsZM5bX0uawvHshxWSfLwUlRbl24LcHKmKY5vxSCW+2Lx5gE95wLgNUAf1SlDsz6GMOcTJh1pIWKdD5jJKac5lmHZGt0cXbuR2aKnh0cZ1ZKa2e9QNZ7FtYVe5zMGwkgFxmHaFBVZfCoeRbaMWZVTn+dcosQqX9hiF696ylsY9o62+dAW87zJpzrk8ylFVlhnkx30dcUwMAI1mAQ2Y33OMsvFiRXQzyl3vqA291fpNdyDHAN6Qjss65EUBm2yEetDxtXDQVWP4BOf6WAJUs1TDcteUIlWYF10w2vR2oio2MtxcfnvJ6VZJy1HjSyqGXmzLlI0Z5uK+d1vntuz279mgE6dBDY1Ur12bzQhQ88ROWRkQkG0EeURWaQZ1OBLFg15CG39qTcYni0ZYBgfB8sGznx+7vRUG8pN7vzdS33C2gLgQ5hwZz0AilHQQC0VVNBJM9m9SZdhkB2EeaUMkG7/Q6BaWWDaqDgNhw64kSBcoaoQsAX0CgMlxLNSKxGpttVvy/VQUKHqou0W6mmCJf8ca2aLgzkISwjRfbHH8WCIoixOBQJhAOZNzu2+eRVK1UapyTtoNPuWCy2Ve86oKwiL5nW5suCUaytZh7Q1dVwYsFFDwFkLES9dJCgGyB7AMAo5cw3USkF0yskYxo08zMYgkFe+NtSUDZg9ArgjN2KhoNmlPWyP9ByQI/w7idycNvzAqfa+p++PfjD6qeino5+Jfi76jeg3Sw/6cAGkexu17EtgFD8zW7jHcJwwCF6edEKcfkR4rNkAFO6xb2gNaq7VFmrMdMT4Z6OBcGOJGs1YIzaIkZEe1Owqg0FBJpXhZlWnZhikYVSrtVFN6JkNas43J+2XWii/yGJsVcjU2q40sRrK/iyWwP2paTIPKBCP0rV5UqrBs3L+XlLB4U0li5Jqp1TVTBt7UcumZdaQrjkjXpGiJztCeFSMjvfumvW7o0eSWjQjbYUaWVrhRp6xqkV2lewKh9hGnRv1NVEjjY6p8KNvNYYxtKYzSZE5+KPxFg6WPp2KR5CfmIhk/6Ugxb8pygpqtpQbrLlRXlCz/QiokOtiN4X1H6diHaFm01+oIe1DtMcJtWTfX8dhhks2mxv9ED6DcY9b41aErZC4s27MvYfu8WBLn0e7Ip7sKfJsn0nJgT2qSBV4AYrOWzAk73FiE4MTlrycQIGJlyp5s1BLjQRoOCXEhEOUBZc45xhGkpfAvkYpsN1BjUiK8WUwYYtmWNpD1fwmHqxYdfkibtMJI2FjKI7qY9zGww2PaUf4zVTyg+ZdIWJBq625SgxjBOc5R1ytpsSVwB8KJMhomHP2XbCXYOSQ8LhETntccYp5XEulY9cVabj0M7kxmObwmXaOWzN2CNvT5w5jvGIk1HWQYRWgkAaill5U08kQYZAFYZatNSBydEGVWoMpYzK50nUoBzzW8mGpamRP2SWKKaStivE27EnJhh1y6jxUtLho2Uxr17MLNUycExgWlPDDKkO8rAYohW3N6H+/0RHbcBiIZrhnH/cKGIbHfoYfc2jNHKHTtzxgU+EYV1s8Wen9JvkQoeuQU/rucMaSyDkrOZTsmWh4u88FX7cxiiZ9iMnicCnXjCt5Vlzr18Zu3S1cmOOOb1D5Iwwe6zC/l7C1euyiGwzkhAaLc8yDw9WT3PTWDw0Wf0N4UPZ8XQkMgZ5Ehgg1viExlfCQmYtnKKwmPtTWdv/2Yi5Z2+9SNPwhG/VcqZo/lWn6S7mCdyqUINmtCMUeTehq5GGqVYWtSR+uZnP4WvQQGrREbIuL1B6A3AGMCktoLSZgNHsC76Jn6Cx6ic3iEcEV+ncoCfNHjB7Ba0bK3rKkPjpZKbEnC7GvMuVB02LFgSxwr8slcSiP/4jrJ3JkXYNjLBmH/h1FIABGC1GtbDnwEKlpDblSnubGoOREQbCaESx8rq5Ypw1jZKdtRXI6gGnSlOKaSvPmWPBh456OkYZY0kUEP3XNsG7fNJ7ax5zgW7YBMD76aRg5kemdQNz3rGH4wbiRH83EMp1EmLKf7dZc8tDEVbs2frFn1y37o9p10Mp5xRJB87eTPGS7/iI5LNOmTLedGKiy/Z2zyjXjqOBBr9dFOy2C3Jl+2IEYSXzIGVVpJnyLXCK6b53koYcOjNuimnCgbS+WEH4Pkz2PmolNYDYbw9QNEvZw96/s5xDrNCjTnrm6hebrdc1C/YjFBhOeRoyTLLUCOGadYbmH8g+XtrCbsEe2w4GBVVjTs75Xsf4O3U/YMH3KOf2MF9/nsUdbSVtzMV/IsGOj4ssLz/19x9i+Yvq+ZtzLmOvYrsvKLtC+qcU+K4x7rTWnvsUW0vdLyUlBytIiHdMpndMzvdI7TgWz1cKly8hXvzuAhOLc53zf+SGT37mzA84LNq/tQgBcEAAXBsBFAXBxAFwS+FuDqwFQF+qldYyle7M+0YO5UXyMTEVP8wGtZ7dKzFpV38AvMI5ajK2uotxFUaN0NmTARpKZCUUIM7pQFlRhvKaNO4XyhGsNNi/WFcy7XI9UAcOAQqj1alFTXMXNwkqaG7W0eXMulF+0Vt4SoqzlHblarogtxKykcLDmNZOcQrD5c7Rkva/QhqRnIpGJ6c6OlfTWKjzcS5bY0BOLNBN/Ez97yCYTu7WxweZ/AP2F/T95QeGLtVLl0UaR34ClgqigIthDtOgAGqtDBAd1hM4jHWPj6ARXDJNTEuxhYU7QGYdY/mfVLbhZnjha52sMm8FEJkozHjgvnTJ6OOjhtpDGhq4ubKpolJzhsUfU5bmz0BWO0DxzLGrznJJN+v+CMH2uKKZ+4NDXmBtWK6iOg3HuFpnh+guPkZ9QayNNGHzVxBKNiKPVsXg9Yvhc0CsswTBwCggB9OBShJaI/iDaiiQ4I5E2LvIsVXBQStNKSbpuViCUGjZTnOpZ1unKBo4FOQp5hbGWE7t23lxn5l2pXj6UUTJXOeqfqoDWlqrt5UutSXbGGNs1qv2JZFY8rYUpNplXGRPTmhTnwkYrIc4aiboXDZYmsWqfJHHqSwuKOHFpCklKd5O0DJvJygKSl+PrFOXSU9kjWWe0NHM76aiipp+SYxmqrYhEKnFn0nYvs98kWVol3whr5Mlnl3A8tsfKGhdNyrFqpsSmRSsOrdGcubWFOvNoD87udAQrWVdw9kQPJxF9biZmODh7agRLyqjaoRonY8oyObNeScGciOVxmE5t3TQsIulZwtO2bOSKeWDVhxldFfzkx3hgj6OdGQeTIEquXLtx574H2xIx2Y83aKsKPA+zIkUNVoZNjMykqZJTNtgLvU1O+ruuL0y202pXdgQLiz3uwmq/ezXXDtCFzZegYBr8dHneOAJO/4wD887CfHZYS7TZGOuxC3hwNjPilmV2D3jzoDOECLWYT+HGkxBB9kcsz1QctS8kBV5HTSwrLYY2WoPr/o7IzQZ7VQdiU32I3wyfSDbLWVz0MndzXMF/v6kT3AIV4ELgczMOMJgF6R4slD5hStdiF8YKw8fe2G1U3uuLEzkSE+YUhrnja+ReAN6DVjWP2lx7B3T615Trdd6TwYQX3LBz35ERTxxVGKfK8l6kOVNlA7kmoFeAbmvpGX+gvKgQtjdDsdtY0JNkCs6i0q6Kx+kWAbcekTIbJDzTajJRaxQssdSsJF3nOMSw2HQ/07r0mPks1oLwdRPK322YKC7n8InBxSTRu+BTBJambiEmFG1sIq6fLGldQ9q+liyBJAP9zWrcjrMASe+qRHmg6XRzAzadTNmxergsFp9VIGRNiO8lCamh4PjJ8UtyuQwqeWJarc7Ta/NHJl0Qix4DVn09vNSAJoexwGxnKB4wqn6z9ZSgOamB5xMTs5CdsEqQsmblMoRSYKYl1K4egvbWeBFtCQcxe4Q7p7i8FmWfLpCLTOmuHhPmUFAD0VhtOmDbdXWYHmo6XS0CtqLwXOQfaQxqjjXB0QJR5jiICHpOdKN8r4lTc4OZM/N2a7+i49wBbUo9PJorObeLZJWRUBpwF9PlEoR1doqCc2UoqqkcVb+rQM16ZRp+WW3qvacAuHNrsODUZk2vxyZC5zDnyHfAC7yYwHB3JBzbWKxrnVSqUq2p1FbSEG1kUwD4GSBvPmahOuUGBjbaYT0qnuFYbeD5VIHA2cSInIPrZeoKfGW8tRVEQw+pPnzB9pZq6A1TD6F3NELtPeOgTm3WQfWBrVjbBXvqcYhgHzmKOFj9UV1BK/LMjXAA0eOV6CYQzhAiNDbews1fHWzQ6w4k9UW83dyW5DC2qzn6vuqI0Ddd8fZdT4L9GGzoztno+2mIo1/mVrSdeToXzKuxDMkViqIh6U50Xe0kasBkGkWDppd/htli48Dc1nVTSJWllsZNJ52XQUZK5vPiDmn1Qh8lG4fMZlibnzMW7vpitlcppoCqJIYuSbqoUnzSpkqCsXTamHgceddW2QtTbG1Lz/INAADCB4J2A8D1u3scv3difTv8hsSCdO+hR3Q3ErJylF67Oq50jKDKJLATm7SbFJdKGl8YnlDKNPF4xIhJGXTlDH9VNfFUy0cnvUCTTIKCbXK4h+cPkwp0Vk3cj1ozIZteKId+bG6DcdVjXCO/6QgNmom+EStaTTZMuQRDlzpbb5Sxq1/OnpsV7KtUdqBULXaCop0CDPAIMKIk8EmRIkYOGShyEaHJosBQhAGPhavkuSLhPcORRHfOpFOMK+X7TzDVtBNKN/0kM8oimY5lmVLW2aWSfc5p5JpHennllVHe+WRcwH8Rp0dkXjTNsy62+GxKLq/jnasuz5pqKbbW2qLUUW+J9TcIM9zoL+6xJsttuqWKWulh53vRyy630VZX2+mg0r74oipI7eoDQPoPPkDi5QAQbOEDYKXngNRLASC2uQ8AyYN8ADiTcJRsX3chI34TJM/ie3GVvPFkM1iy3z0Vs+pl6uZifzG+uRWVKpfB+bP2uWMaLmLOTzx+MxxRPrrWcNOPZd3fg8Ui+SSZ18Q6PHaOey+DRWBc2YQg98h08ReL+27r8bi0GVSPSje75ruQ0p/ISykjVue+9DFAv5h+kjfWpZn/X4KnGBsbHaJ+mQNuu63hWPPVvjocoS9BL8a9DTyRPVNfpue+Dhy5uToj/0VhkI9iFh4pqm3POf69BBPVqmjMbQxJm3K5+WPGPJvn7Av8g5unVreBnaS4HQy6pwN5yxhbCphGO4YW6eKbe0g/u2WHmA1urHVg6zoctgVbn41/4WJMuX1/jr8PQcJ5zvTPK/fXgRtH2zHSK6Kb7XEHYevqr8xNrZU795sPgfx2MGzXswhMmnoZZJBPi7EZMqPxUWzrOPe+inMvq7TylYtal6mZKYIEVYsa5GU8SA6a2oame0KYWMPWrKwXSMuzgmIJK5MzwKbtXXmHJT5evw5fpGjOZPnSi+paM1FXKibJeUC/NAe6FRSrcxDLp6qegCvPpVp767ZaViNSR2lcjCo6FYO50WwPtjfPV6iTUk8J3I5NM/XiEzAo57J+OIjqVi6+DST/XxU8cFz2Lju3jh85W8xerKy78gLewVaRx9vLY5bQRbiFlguOofcpc1wYdyz9lH5oWG5/hmMPO4v7T2QUiffwpQ2pWuyswvRiZ3O/c9WiISuQWr38cWPkK04oWbfmNdzV/peBWhY+duMzFNm9xvtJMq4e+rDZDnjxdSlXvfNYeh2aGeV/+v9y63tO9HQN16XhsEFsvGPOoI1StqS67+BIFwSriCxV9HbfxiA9BGt5l9rYer1RZZLj7Lp05vuet1B152xNFZ1tc2/6vU3QyW4Dc3Ox14pbtueBBemrwtzokYOc6/1Z42GEiie9LmQN/9dhUWpvVD/w5qDmUHiRrBj9G+vVmcfJje+WDaSjq5rHkUHPivp10CIMxgfjIJTpE5cf1uq8JNvX7dLZwdthzFZrsMBQ+hCc2lgysodW9RJlkUo7R/6VwEtwlqcLGeBMXfsvVF9+4thwWRExBh6H9MGyCa5Oc9vguSYGG9PXubRsnN0OEVoOnJ6D9iW4qTU2sjY40q4RBH6anep6HM7beRS3Ahv9QFjauRFedGzx59jzJEQ/W+RR4BwsHwajF9u91mStjBv2D1p5DL0KtFm5i/cvXLjDfSvgOJjx08deBSYcD0R74lNfAxqrtw5jq1fBID4O947m/qt9iP4XI1fg2eAF5bcWOqmGfOsxJcwSPslX326H3ezjFV7FAAexgoPiz6/1IpBuOx8y7OBBDrsxGGAfDqZ5BQECCHwJP3gkQID6ngjwgYKoX7nvFz39nwJFoJAzyQjF4MnuUtAE2kOaYYOAoOdFxwIBaNHYoQcYOqCzrw6FEANmiAIB9AA8EAbBYCBx4kkcwcBDwoUrsUMUWCAKvOBL1+OyME4Owwn8ieRRMNxoI/WB3lAKVbrBMN8/LU81EpMvZ4xRPDXwirpCFzhBd+gJ4JV25LNpr6ojTufFoAIqALy8Y4HnAPCcAIAnQ+ufmGbQT+0PLfvvCZ4FIJ9wachH4qF0bwp9YQjwrCSIJ/rH1vqk2zKo+/CEbOud7MWWpqkF+DmasrZ20LJKdsEnm9f1ErsmthwrzmNQHbm5X20HejXV0pOVM1Kl51WtjWCNbvRXMYgos7DZQYblS3AFB+UOw0cBKfqx/Dr04acZcWG2wWZQZ0eWRIy3myAFflDMtAcj63Oa/dEz/9NO5IBez3q6GbCIAL8kpokkLViqlhQcgCQ7vrn1oNgzxv/PoPlDI2HwbfeR88brOYS2gkh7RFZ9OLY23m4Etyaii+YXzdR7omCc+SjwbIIc9BP+XAwR+zkJH/CvhyAvBniFunA+FDTl00Nwe7S/iM8Ynv91BMFi5QF/sw8ibE2ac4BhtsFel7stXITUFuPVv+9sPPQhtwGJ1OI7XJPyOzJzWL8M3MhFof9XfGC8MwqAogKDdy76lyC2uCZCpOrmpRac5pRhLMwd9+Xnz9PcGkmfZGSXm+9jOD/Iy0Pgw6C7QWO3kDyVQpu44SSOj8PPD9bp1+ESRv1G18ijho9VLDkQBT8yNlVMzx7UtczxB0yYRWsXKscmD8Nx6hbAt7GcajmwHDGJs5NfBhuMoseAcJ6Vr5vRlpkz3z8MCnmrc2x2+nHxhZHxojIDaeyzghH7MggzhYLOfMnpOGubWThmfa5ZpNu1cjNifV/LLOOzcl7IglcSqZkk/iFgfB2euNU2BB4Cwih5Qb8YmsbncghuOKHtk4YTG7SSWOFnlmNsOSy85dh/CYLLh8wpDRoyhB/wk2Db2V6NQnKdWRAacrlZFtFXsVIa86ALMwS2g6DgaE7T7zhWxT9HDt6M1LM0+K6SwiSJl4BGRvWrgLLDkFsP6tfyZhG23A4GY/R1SODweUCpSVjaEAv4iqU1hU+uRsgU6iledTwOi0bKLPW4BrEav+HvsNp0q8fh08mVSNN76r7z8I411zi5MHmFmTB34XbQxXk2L9tc4+w48yE4srHuyxr9uierJBd+2q4127p7pCwypGbmGH8dvklkV6OOFzIp3ok9o7FnoBuKIzB37mZwlTpz1GxH2FYbGTobE8VoyKJiJ+xOmAhwvrXP2+DfCvxdZoy1EcUuNvGhdnMb9+GYidf/JYjCofU4nCy2b5fn+dVhkXZ4W7ywKDPbc8z/oRkj/EhXPVLPmu5icL8O/xH3xs+jwoLufdYSvAI/5l6HTR1JG3i1Sdc/BPgNRjXeHYefI/hxoKZ7ssiDlDjVgSzDW7BXgq3xB8y3KbXGtxakXfXDb5BqMSFf4xd/fQPwTvD8WFw7tXSVzJBJP+P1h8F+E1Dgo9mI0Tqb/nGIzmWV3kzGN4Hm0uWuSi8KxR3NDfh2YUZYD0WJO9xESWJz+JVpQe1QYFR2rciAzcCp6hXTGRVoycS/b4fQJmeJBvyHOKpesPNTrr7wlEBVJJsww89oD+25ZD3cxBHr0HU85STSdnHTUOKTdI29oKZCWJ60k8gV/VOn0f7ZzJvBeS3p7PC5Zj3EUF35a9uQ7MYDY1HwiGYtjW+qTUPaPWb7m6q9mrTch/Z/Hf5guVrG7zylp0bGxwcrtrSG/4fB6sHGh25a3ccR7kXaWuD1BeDxkmQ74p1SJYspEoSVfu545kUL8WKnK1cEsVt0JbnsXJshvku2BHaFP2uVDupG8uhq0Uah062mEoqd7m9mshTqH2aTbaK1eLxMxk3sofnR/AxfQy3ZtMXGzzqOqlsaWWLm8TkitkPkjZ4Z+bkMHgL2nz3TBfiWSU+2ww68B3qB66g3+id75T0ihqVQ+cQHX3/WG9VydeL3/9ACKm18tPUds+u4Lv7y7dXf7s/I4uWj2mQZJrUtF0NxE/zXl0UrE2Wydr+yl+2YRZ1ci6VMjycizJzpv1ZZ5EmvZ3WkW220DFrKBXnN3ojYJw0ec8K05yh+0abR446NGbNm5AlHXNX63CwfiObHgPghsNoOaOlvFCkTGegMzRbfBPMWek3B5FzvmPzR/M6hs3hXHzhFUl2j7xd6HnLGsHdSnXRevuROeWVYneHfLAV7sfdgM8E432Xnv5ObIKDtDIbJVsAYx+UT+r75XjjMk059gG/eDj9QlpXX5urltpZpfy3xspYkE4qnysaWXLENZJFx5OrFOq6+BMs6Vh+IXDCL7Uola9csGmjQHldlrGPxRm4oRTJmXG/+KOnUXFfjIC/Yz8YvFpRINY9jm0FpUtpD8DNWWL8zyoss5qblszI2XNH8Rzr5FZYl5m9GWwzFppRfLBhNLGCscuYl3yNGxqfKbIcWNYRuiEOCNp+slRZKT5k9hMl8w0fkBWmnRjka0a5UipkzOsNlE5iw77r12gxZb0JdnFpZY/slcEIy2BMxalmTfuOasSx+sX89vb3kW3yGPNXrcsJJsJH8IYj/dVjjJNwQR1Uz6jbSUj7C3ugh6zJOHyc9yVv4DjYV6laFSmJ8KN+9blVad7rLZPS/BJONBceFFp+Idp/nWVnvdpCx9RLk4lghF6YGfhxufQSQX2RPGFc3g+lSSiobH1Ch9qJzosl2UrUSGj9+oVfZeSMJeItYntZLKTuGXTfdulMF33G4usbDX4cRKZL07JVX7ztD5ncvIwzVB+lxVJBwh4m0LTOJHmeYWv8heP0SqCNvDR302ele8j6N7JK4ix3NF/wCfGezUTjuMnplaFLZm6OjPQRwryYRRG/F7fNRky6p3HHuEw/B5e8SPktkR3UKVpnVfsNSYD1n9Wt8ChfJuMncovbw7cuPJoRJUsFeFwtKM4httdIgVavwWRXWRnr3F7fQGVSnjAHrLHweWzK5aBbfm9GxFYRw1LVZK2JkW6cqshKTn+RN6+jsrx8Bmo1tSVr67OAcYyUeRy/CkU0gaiQbzTdGoVIZ6h/gRTeBGzspTvEsMbwk/kzriHwdEhFrHGEF4eIWKr7X6eUd1Uur2n9G/wcHSrZX3s6oSBSdmAovxdcwEc9cvX7/TlPfgly8M+aG3CY4za+u4ReP5vhARpg50eqKxojZoB/066KyEdcOUOpKixQeHMQy9rp2wiTO3Y1IyNqag3PDGeEbSMly4aQt3wwb+cda6DjX7xWYNW5tB6PZzx+HsjoRr57+Uq2ju3HK2NITb/zBbfsI4F50nITqSjGjPlc06qbTugkJsJWaE+sI2yqZCKtXc5hvAZh+5EPw5SX4xqobuxvxB97EadcJf8sF8OG0Tt3hr8zgzq91l2qurt13mgNVHjbrG8MzoriKY6c/fwnBjItz3DjEtOSPWTBpfjtAy6VwuMRZ1tj9C5Ewby98ytHnkNoM5je3TP94/QeCuH8I2aprhEPVjpmHwGuUfzC726Gy3f733nQhPJuYVvxB/d4KzOJEz58czi9uOpJl37261I16S5EUTUrgFSY+cUOCLpqPgenMmEQLfJyObOWR7ysTVyyGzvAP5F0XQb8v9BNmLHLXtFQRVrVOuoRconz8HRN0uOC/9TdXkDFgVjtrjY0YGHdm7r0M1sgf5kLHulW11HKFTilmXCHvTP3xS9DNYdQK8joe5NOMx5xTpvBeekylOoOdsvVFzggmfHpOImuMfRPcQB5M/Bl0Ezmd+mBEx910k3LCSFiRJzpeTyjf6dUvg94rUyaxMJe6zXGqmAwhDWrR/5Zbgah0NeJHzcnr0fDjtt63GE//8gH+/5fhgWaR1srslrP4prnxazv8u2eLknP8o1AiZeKvbEYt2NL4LjB0gLXTqy3hHE8fSNP4uwlEsMkijdzHe2t0ftP0d6zIKeSIJuhDR2hJZD5wcg+Cl5u0V5iK4MmwGZj1VOtPi2vvaOY9sqvqvYOxvREJutmsY4gekKMur/VSfbdFHFa6s6wocWu9zglbzMKzFHgh87d5Af5Hp9vVbRTkoVEs+012g7lPvVeSP9qb4JZo5JxM3SE0TsG9cfutbmV3hHKTw/SR3qyJTfDeotqc9kXHwA2G7CnlxUdpm49dNcltXlx2NxyNB8kwfglxIrna8XS4s7GOMsz6HeNkFeR+hwUiZq/ZP9WA/cu1V3Orqd8bMNWVr+eIbepI3zU9ZsoNVBxrPRhiD9r3x5zitXtyRKhZ7eboOv5x7MvXfInxczPh9jxXUBUnPVxy3KxTet6pMV/3zdMDLJtvSvp2fM5bMS7ljACRnvimzUCSOaROX5qhsgk4r719d3zfDgOIB0f/6/hgxDZBNVLDre2SqbqvADarsk+u1rVx9ONA+0L0UC0Rms7/OLRm5a/NgkqscT4Xkemt7U3QhhSLJ77EjR1fSyMhJwUF9EC5RRMnFix+snyT6XYd6aPMfOtS8vquNMfDPz4KnXSOmZdByEspffl39EA8N3fwjrRYK+AI8tuGYf06LLStXmTuaJMOWbEs6zynrW6Gnj6ixsZJ9nqu0o8A+sNg8KAqQ5zj84u+zsj39MTofgVQHPwfHL/NQNAaaoQqCFyNJd2HB3k7/dQmGO0tWJBKobpYNzpCrPW7F1d9T4l3dkhZJMHYM8LgydMbX4cPzxorOkmGeTGdNWmtRL1netjlLPB2Ish9Zjt3+HZ4OOnrLzIK47NoPwszz74Es3XX5aEB9MLyEH90/OZFOf5uuOsacrUc58vDIpHcSNnCHxppBAt/CX/Kh9RSR5ZWdqUM0oeg5EUekzgSiZVs8TWesswWxSNR+IzAlktG6dyiLwMb480brDetZC87vVTDA/diftASz3csrD5jLe3XK96tlyk1Z9QTGj9H0iaocx3+5gvYQeZbzkKU4C94pchQ/nyBMoojVgO8xnTsr8NllxS7yqRiPO+TauyrPgoP04sa7Ijp9A90K7cIcuvtHP+L5QKFdFhd1ENJ8O9lOuawLZmPsn3lxhkb8BLIyNjYDqLiqSl8o9ag9Qf0fhbNhtIJT/NUW0lgKG1CBKZn6JPfJx9EpdDEVYpL6zIU2lWFpFJ+6cnn1Y2RsAmiRKjxcNqxx+HmTxmpz1bFb9d8at4H6+8mONl+TbI5E/XLMHuHVs4yXZrdTYPv6rsenBoMjtehRv9p+g+Q1/+QuNXt1XVMszIolduaMPweSHC86C2rrwcuN1oOi3GjI1Z+DH0i5R2W+M5FkZoa/hDQHg9E8dp6LSlMiDBcJNB6V29jyn7Av9zoaSNrOzxv0gyXRH4xUvtnJhLhaDPiavyRJVvZKDv4jhZ3DOs/zlTaDHgI13OXq9PyOeT3eIxrGzTO2enf7uxArf4oreaR8M9ijnYtz8hN+CdCmaPkVSBxOL3gHDeibP7EoWBCTzaE1/g603ETNN3OSmjP6UCVpNJCzZ36Omy/UIQ1qWU/nL83njV2hEPvunp92rzQw2+LBnHNZVqXOQqXU1J+X4nOWM9pvhV4mTwXsP/Sec1wYxk13D8Orz4gg1dBUA67DtyHgOUXNO2Moy8BEYNuQ0WEMskxj8CvUycuhfMvvQ24zkSi5a/l6WTPDTwvO4qK71mgJcigv7L1rd68E8e129xmL8QcuW9a9GpD/G1JZxuJIR9NS/L1sdXW6T6ctXw2PK2skmzUiwTMd33JgVxsL7FImgsNL5G/V97qnMB5LDcDo8nAAvTJ3qNS9tk0yqiSbLWyzQjDA35PFetDISO85E5nKUIHH2+9UAl9U91MOS2msv2+cwMjYTscOuxyzXxlXG7eDg/DB4sSlKNnD/Qaa0ORo0NUyQu6a3bK80TlyqLsp4A6sAvWzSlHNiG8sJv6+3E4iDvH2RytnpISy3yl2Dj/cXi7HeJTr8NHxMbMXOwy1n9Bi7UxsgkCTSvb7fSrCr+gfpgd6/J/F4zFXz4nU/K1NUOycbvMcNsEz9vKcHCIwo1ZtATHxxd7SIs7PGvUDcaPI/jB+pIys9LAi2OSa41L8Z1s9hAUDYsHKT6uvATODaScZ165mVRauYzu21S6f1dfGgrbADX7/4slwsPbfM2n7XvQchNeCz5yMvN2ULBciIm42PgBNw7mn0Wx0XDwzelS57NqHtMvp6o8OEGJwI9vR9Uo/RDkN0PuXdcOo/AlSHJHzoPx6vyy8eJBuo/9TQi7VCfMqv9HkiOoGWsrwHf+LM7v+vdwW12sxFTKJuHkhPeex1HmIGyCnlsJK+fs1Z4KHJkvIbBMGvTpue59CN59HB5sAibrrqJtaWUdZHL2i9chxC3Zn/avTUxe5+OsMNBhcUaU2LdaPjB3xM5K61G2Hc7PebhxMbq8ZwtG6gYnWDXSyvnb1x+J7ZItKN+k4Pd6xmRWAnr277gNGmYMXW8mvvaTPibFJVDBwVFfcmhlXls7R0XiKbZHUDjkefa3A13Pu3ZYcxNlER0zjVnH4qy6lZlXy2+P/ZfgADHts4C6eBgt6SoSeNxeV6bFPWoL9ymRkbEd5OfYfQnGdVhv+HtqwEotZV2v1vp0FCS004Wj60HwBWenuEHKQ/20mq2H039sgk8tWZbvshAoXh3Qqe7+KIcW30GTF/Q41SSNffoCo3cT3LXilN7f+QySr/l33ytsBN3iDh03/+AnrTNGuHwqv4tdK4GX3q47Jn2WmPoOUcudyb0v9gqH+Idg9zg+2AUvzhfkl274O35AjLti8IiFJ9VLD9kEb2bNboc4/AZwXixGgm0PxbnKLNw5t9e/CBoz12eeo8VKTJg87PxTXCFxkamWG3VWt+135PkaT76vdpItRuk948tHAL9x2ODp8NSVLd/l2/f97PU15+Zi3gSlf30ZKyYzrfVmLGwBzJ1b0PRpXrNavLL/6IeK0qJQofYjww7Z1bVovrciktX4UcYPt6CX6LlFuLL4jQx6SjvUHyxDNp1JYmfXq0SL9s63aSXc4W07kRVNsXY9avNY6a5hGR/ryrKM8Wgr8DG7az0zvNIZj/A4R7D3R6umH9q76gTDONebkxmHxdHwWWtp9D2YFVHpQZafdqpxO05d642TQf/rcFMh5wCZDK1hOuI3QXNvMr7nIYrmiZslx9YvatuWbhYhVprLA9WW55c2kOPKy8CL5M1g+K8BLfgnI2Mqw3YY7bpq+Twl5hfrfYtBLeOt1OR00CO35H3jsbFGLkzK2w4VHRscm9thj9ylYsLAxDDlo1hcOcxfgsZA3hPnuw5rfHxQXePeNsATRmrkBE6v/zhs/eFbVjlt7824sQmU1cXlx7/defa9CPZcDZda8h23dQpjvPb/88MOH8fh4yCS706Oq7rOozROOfki3zCvTdF7JpO0zQjfDGJ2hfNOfp4r5IV8lHH5l2DoD8vXQYhnDpk9fKT1ASrCA9cm+cgxy94Z+K7f69WRDNTzyGL5q3cYrLhu1Zvt1mdbi8bcMXWP4e0wzXv+0h8s78pM43e9Ykp/zyEM84ZlLQ7JFo2YSdwMJgtPyxGW7Uje2ZdSy5X077/lCWR080pwpG0FAieqvWbEErjoVrzxD3hxFQQ/wi3n/LUdHFtp5Hueh8d2CMCrTW/l3EYC184f9C/6D/NsedG3fw617RAmLi1JisLqs9+akvdX5aF20PbVA00dM71zbzGWFFSzrDAHJA1vrgr5jqXHmxHtZY+ImLxtV5APTvmN85AkF9Ury4IQNjXs+JpF1MrJ6KX/rBWd/rlPb4ajws0ccSptx7XFw7xufjZvd0yEVg+n1ZqjkUZqH/B+aJnaRTrAkbL/mTzmQ9ve5VJ+dtQ6GyWUNOeDWaq11fRZYmrYJPO5pbSaL8tiuXUUQ/uX4eo4c46KMCTJ80hsgm7796zdzSCo3pEly0FdNzItD3jUBG0CAG+Ym2nn9hynPgA2TIxkq47mfinjPDNuwgNFmQjiYWb50j8/gZVaP8KXzPy5BTbB8Cr9wyZj8ZfgUggXetCJLQ50X2VEltCW5niwHY4Yb/+trK3A0dGv8TNLnFrZze+KZNOuhSjlUBz5eW0CqfKx9jDIjkcvwfWSQeig7WAzNhtinNoMLuI/fMnE920Ha3hNeBn4wgMgFaQKfzOHwB+8r3AEbgcmpEwMaCF8EXwUvNg03Af4648Dz8tw3A4/64vH378OQRyGj4NZfdX5KxTL+Yis2ije79gbBUy/yDgU+P6Fd/t+5KGOfl+0HtXj9BtXLq90st4gzEqLFn5Hl9hOH/tA/ThvMeg+Bgyb4EkPf2/g//jt5PDSvZtj6Ti2FbCdIRifXwJWK53v9VruLu/9TjL5pPjRQFMta3/QvArcetifKUZLEnN5GvUPPaAxuRXQs84/YKUT3VjBqZKkGVeV1PSCl0EUo+xDMPUAvxrM1FcfhNn1NhsBkzi3Aj2T0QVtTt5g3QaYKfdeBlobzRsq0HVBYtLDFadOx9FfhW6udzzXUDo5+f/vDY9kU4eFm3kDrpnnHuC7Q0I3mxIR0qz2l4GOA/ML3+pkrUMOQ/5VYMD3PR2VMpDXSQMzpUb87FP8uemidP/UGFkFFAGUUqBRyZJUxZktV6HshYvhL06cUBRJwqRKFSVTtmi58sRp1Y6iU6ckPXol69Mn1bBRacZMyjTroTwb9px34MBVCDF+hKIShhRZJIU/7OyADEEyPUpAUyx3sQfd6AiQWQBLORh27wRHZ6hvWqjA4yiC30VAA8nuhw5JkkjYHSBJEzO0RoDEpX3GUVQJTgkiwFHgu66QB5BYXPo5YJ4BnBT/4JqT+N5rGA0WdB/acKbo6AaogwgMg8FbkAmPGUFrR/5Tu5AIS/mBG5UCZAX2UtbOzQPoCli0+86idiZu+4jTN6k2/Ldm+scP6vUnOBnj2g966TVAui3NziI2j7eVt13yA96ztLfpYTW9JvyEWTij/25xSGSzdHfuHzlF4idOL9w+SfpR4jTsxmjZwpduE2QLvmz571xu80Deu2cK1rJ4BM8Db2QemN/oEX5JGUw5vQkO17bNrnUMPYan3PF+2pG+CXiaOi2L3Zw8khJDp8AJ+Dv3YQwbvy7NK/kp7clt+ONJni+BsXyHaORt1R4GqMOSTl0XW7VyyQd9brHidzjVie9XEg//jTpKnxmsRA3NwjPpSkue1XQqjJ8sVBgbtpLTOqlv2EZrJ8YbXt093TcHQ+NBhideRziqOtr6ijnZIHdTaVx+2cL5VrLy4ytSsR+SUtxrkFJBQ006JOM8U82uu30eFB5OvPE6MBxHdor2JnhmTxkM63zNkuvj0jibTpnN5Nyweq+NQyF36jJd127cpIVcv/uzTUNHPMTDv20HJ4rdkRlzPn0dYTBaH+AL0mSevp3como9nWd5EzxQ8fPEbuyXHcyWBesntiAPTqupZDPD95LZqYkvgxqPHr+Lm0KlQV5iEieO9DLfEEkx3aAvDAt8QM9Mlt4OcnJKfNRGLBHNuClTJbcCFyWIB4wbF+IbxGZS1HYgUm7EYojCy6PzjY+1iqjXy1INbQWfduVuM2zocT8Wx5Zt/VVHojrj30NQGAZtpjjFfe55B3Kgw1wZ7kusHW/nhCm78D1nVseNB2RbH4MSV6wBR2HtsgScErnOHrEBA0Muwoc6GLQC/8g51POp7JuB3w50fpu+kozOmoO4ALeZtfRA5PIVse/c5VOcdhU1XvA6FE2/iSnKdCt1h31a7Ad8fhMwX5zJ8e51OFdr0IpnjZgc08d5CFNiSc46i+ywl2KKeMuXQCWEC8XwJ70xWtfiZ36VQkYHE+c6Zsq61VVfWWFXX9e0jSE1WQahl2fWNYvdOuhUiZzlf8fLh0Bs6D5wkaibaevWVkNlh0V9W1s5Urj9mLXP4Pse9Tpy8pCsOc+8hIDikovEkqi6H+01lyu/ssfZB9s68lSU9ixWz1edtVbkkXeLLUl9eaSOl0A5fg+rgr/RPKReBk0Z+g+8Nj/hM45C9XReDEfEElD0tE/SitpLb0+M6BEwB8Gvbkk6GkuTnFIrvyYt1k19b2ndropYWeR1dKOGlm3XFlFEehVrnT53MCaaAPBQeECwCZDS6ykjWPSKeYrLR8wQtNtwmfXHet+qKPUqaGbceFevJlPN8Us1yiovbayt6CYjDPyUq6sO1d+zXBlkKJ8EvDeX5dnww6KvmW+glEwtJLQ1X4b2drjQlix52l6H5ExyeQik4zPPwAZ/dxysf8YfUSP3ue09J3wc/eM3sCIFn4/knK3juXZD5whzcuWzzAsf/s8x1k/0Zi8nnN1A4RJq1nNJMkBE6LY4LbbVqhw2LuDwbhsZwr8ONY27m4EPTRNxeBHxknC5ofZjHNx4K5zjh1voXLfkyLLywl3da1J5QZthp/fphKzz89snI6cp+K7Bh4vYFB5u5S2u6TGxHTLWEowCCbV2XA+72HTQvd2xzNas2k2g9C9jEySaycYjOkPO0Dfm5e42N6/tH+wLUsOdnNO+ZzzXLcrc/OTY2ogMI5n6zbKhnIdXho9xLui36ABzuZzOU9W79nJy1zkVfutxbyevRsr329qM2qxOtfFeGq/RVcXhsbnEh0MtlGmrGCMFb8o41KRtrK/Z+/Cs8AzyC14O3hyeE+1YPaKRRZn99rCFIWBtWR2cyw2xXzjz1ru5Pv4yDNa0W9fgMaaeUY6+9LqOUffAC8NA5yyS4UkmBBP8LWm4Q8uknh2jOkrl3EJOUH2Lv3OCY2YT2CgheoGN43l621CX/xbe4cfjZ+ArBaBFZHHSVNhUjk0gNI32xW1kNVVBJHTQ2kcigz7QVr1uVil3Ob7KtQ6+nzleWuPsZqC3bLW3VDfobm0DM7ZGRXV+9zy6t4O0Um3HWLV+e/U55Kh9HJxON34CZ6qqubun1eq49TJwYPD8IhYvedn9NzcP71hxVHZIM05u0IJDw7B8sON75YobCtvhMXo0B9ODuRaWxuPcU8OMX1kyxJ/RkVg+QIdEoHmTauMPPB+XTKrYBAvXkkVFhRZ+aJVwHNkKeqNfSdPOZRlCm8Fj6en09dDSSqiVOJBU3GqnWZ+YOpdm1TrwrsFd2yP418FNm50H3i1Z+xnE6xAz7igXIz9TzUFM9bklNgONcRf+DN4A3hD+C/4PPun/H2J+w29O+78JWpvMrdzPZeS/NTj12mZgJe32Q5p5ktiNfJO8qkrRwRPmstsMKBtt/Was3Jy4cF20zhT4Mf4CKdFKnARfeuktFMV/eDiaH3BGCDTgNuN09bZvPYrJPdF/crVOhXdFaerh7VCcHWu06O2rud+4HJe3gyzZvVVHHsG/GhxGk7gFX66x0kwULKY75VaMKRJNSs6SNP9ijPpn2Mw1vR3mL49X4W0S5eDcDIjVao5J87X+R12ekJ7GtN1KrzuG9s11zHPPUJOucgvlKqzzyTnfQ5Xj3IP0zUsZ4STb2UzE0uxWYlkW+SxKPcpb+JNp6M2gLSfJU+fmLKPXYU6/KWysboKj2EZkIlnjGLwLjbq31sG9GZR71LM+lXDWmOalK+Pvanrwb4iFaKdtl2f4qJNAXN3ayDo9bmx4DEnvfIhh+uCQcqlFR0u3jGLcUbWfqFEcvM89iKgucTytQzngPOadysr1cl6aK1YYmcZW1tCa8tFc+21t54J1nC/25cahBGosKTbY6dbezOfwI+kyAuLscPg/HXF6rUJkAuyQaUc3y7k8ZMJkZMvjep0rrwC8OgW4x1V5AWEoLkcYnL/NzsLQ5TQPci7n/O1Hq6tXrCZpe+WqFcRuI4Y87I5XVS/nGM0yOd2wYi165y6CxjW6KgGImDPqDJwuENormkOcJGkyiEgoaBhYOHgERCTa2Qh2Du2mW32yb+CjvXpvn7fojXo3vHIrsCRz8RZNqQfWUX3FZbyDReiNakA7yjO8lZQzNYo3ewgIRq9uAUIwJjrkbQQhO68fdKxMWwWLbvUpchPeBMD/2FsrxDjXNcB16tCqMf1rbw9ae3ffkiEQoKXhrXKHSGgppLPBvpq/5tegVX9IzcG+mr6mqyEoA8kY7Kv81TaC5weEQxvsq/RVR4HjCUhvgn0VT7YDRh2kgWBfhRMePuvhA/r7yDfZN6AZR6SEYF95+jPQ0BWpOthXE/P1oMiy+h+oHAyxRy1QBnasLgukliCu65UnWEH4c6pZVAeUC38rMSCDnLdUryKFy14a4gnBP3xmUpda52WJ5ovMgg6VAl+FBO3CzkOBWgHuLiROonnwHAMvnoEfZuAnMQiiDIJkBpE4piPJDKLxjKKJDGJJDGKPZRBPZhB/PFOJZPa4rBf8PqnF2CpvcgMooc75532hxpaCcK379mRnARuURSqjwlpHMbAV+FoBWA9KpNJH4mGovBEVEhvwG6ZBvgSvogzDi2Pk7FrccHdjPm92VKRCgRZwMQFyyVo9iZR59FvWZcfsDcJkGyyBZOXMb7cG+BzI4m9ZYdBMYrHjyZHAaleiLKmfP0WcNM7dHUUwCBuLzvPE3mEzF/5O8BUqnJts7G4kSTqfbyIg7B1GOknbNZ2ewBeXVCGeGVNGlnH3eroWi7+0+ualukWJpkEuSlGv19UGhbL2zyRLyUisYciVNgm/IEROYEff+8NMUkKJQUSMDkk+ijwjG2aVKIsJqkLlBytHSgG+EnTi70JC+kDkSWSgSSgmoy8zW+CU4+Dh01DDKK6UUpRhBaEoAiWJUO14SIzkTjgEqIjBMgGZtC6BJDTS8T4U03KpQhDgeWFB37NSEIqgMATWgkLgDEAGReGLFL8Dw1EjM0LYt3EAE0GIFwcPpWWgiGdBh3hpeI9y8qmYPXaG4YX/xDxwSeLxzgXSnj+l9vBzyl7+x9y7BzBW4VDel3/E+hUP0vxSgzy/nQNFbv+VF0w/cGv5/zfN2/8X3RfF24rxJ8sDFH6blP0zs/wv4+Vf3af9QZX28fhk3fhkw3H3z75x/7Hk+bXPPO874XGi4GPT13xl8332hO9zK/7PHPV/aSXwh7fvWXs49NHToY+5b3z3Q/gzffiPvTdu3xuy6pr/kQff+Bhl33l4RBP7xOH47z5+pLzv1m/JE184lPjm/B2fiqv+9+aqL1mPbzxY/d91de8u1X3/SL31dy++e+fFka0tv/Pgpb8XWh/vffS7krbfWHl5j/fRieDj4PP+E13nlyafGI0/MX6y639Juj6y0PWd2Sf3R5/+RDXvNzXz3t3X/evvun9c6X4YfPZn77N55x1bwDtGiXfsxN+xP/zC+hd7/4+sdye8559jfV/1vzR99DN/T9J/IX9gi/rBvdKHHp9ddG1qURp9a23lR7Zm33KCb1/+/6Ol5DvfkZc9ir87Ah+/D/79qHdzTe+s+dX9B737D77bWk6v2uZH2z9qv9tbf7e1AW+//m8b+6/xH7WOhn+vOg3Pxt+cXP6z7jZ8/MlmZPl1+8R065vtGo11yL+MQuD/j/8eoonyMmr+mXRmhpMQxSj7i/kfDaDNixetJy+VxEwSg1FCf9i3+7QrV3ZjT/+4OEVgZ5gLQJXw0iyU4vK2ROB7nr1JD3DwO23I6ohxDBOcy3WTjQPgnabzAAKwjE0ANINBL6r8csrCAZUKV61eVyOATdvrFwuFNi1avF4IxiuGdGhU6qwcCUJ5sWFEjQJHAQaKuWaAtCNq+zoiNoUJ9B/pIiZ/ZnO1HZ4qGcdLjJCWRxv5/IAyNHfkcFxHms4dKVp1JCnqSJBm4iQnwKANGgQJBmoX/GIdygAGoxObRerc8l+96qIKG7cn9swhznMx17KZ+SsPySvmkXgMHocn4El4Bp6dF+C9yBfwN/DHBUTKLHwMNKNjt0eDOzau7C5wzkV35jUralb2zXdt1qe/Cv/VEypHgMYhvy/FCR6jAxo+55/4er6OvwMAvvriz/C3+Ov8Cf5sjvPjrtgBQBgKmOWDXb8BVIfXofP4Aeg0neY/prfqsqrfW1/40JoxVH02tBnWakC7Dnt27OqxDiFOghQ5ZJFRULGwcXDxCCioqGlo6ZiYWVjZfWDQlE88Gwz9+JkwY8GaDVt2nLly486Dl0DBQoQKFyFWnHgUSca9MuHATd3eeO+D1x4HzSeSLfrIp6Hlc/uatQTLP3zkbui4SYolDeo16oXF8IjiEyFGkjx4BERMNHQMWJqTEBKREbv5Ppn3r56BjdJ0+pxcvPR4GDFl5ahjLDmx54DMnCdfJ3jz52Obn5in9FsuQZBEUtp9J+TnLZg2a84MBMgoxMiCk7ybToMemBNFEHdVE5PANQPwhNIdkIZcn7zUzFJVkq/Oo0D9h5E8DzM+CrUPY57b+IlC6Ny9gH+1IoCGAdkboHQe4P4Cew4APCzkhoRbHGdxwji8bM5kDpiHvw4xqwOLeVzobZdV0SLxXyCk89M2raNBEIxLJbFJrozsSGJoWazSYh5P7st61etC/gbCNERnwrvpJl7waooj4EJuJSlDMgOOjGPb9wqWYSnvAvAELJS8GPgu7aEKYl18IwMRJVRCt9+X+zwMVLUi/f7mZjhv3Pc8YYJj+K7v9vvLUT/oqw7rj5xQ3fT7CPUVx9KMsdt5/Z/MPVAqm/j9punHe67J+z5si/4MO7Z5/X5obsEdiwhcXWWE7P8qj4yJbTmep2a5X9WeAzzXb13P1/pZ4de1c6EkrkbCzQvL9rcxr7L6utbX9xg/wgB9/rq+P532QUNrXR84zuyAWuq90qZK5liBfsh0DaVbsnbT71eH/dBUu6Ru3GgqigH1ldh19t0+xkbGk53RpH2INOX+LX76/8ib4RwXZgRkgEcDJehl+n2jI67X9wwz4jLJAYLDslGUoURKJTHsk3dMo4FGExSr69Ar8lCIFCt5eH6+IyWgjefpEAAIoy/dKF9BlqgZ7Yos9CUIrnMLATGrkjbzPF4zAEsDZtQV5PsQmNv1Yua0MN+egLMEm5/p9lCIfSoKL4cRPMI+1ZKVhRIE+GWg7DLwwI4xIqbifNRbalFt9gKbQVSWIYRVq8GrRx5EtVmlBvqZSVDtNL9ETDhHL5ueDzib2LMmDKFSy9TInqzRETNw2EJdIKoh4mR2JZBIHIlwIYQbDI3Q9YyI+arx0LjGq6xDeAU0kfXWUhipAnrORB2sntZqF2RltsQ+teZ+S19MUVrVmt6zY90/Oumu3z6g8rPgdmHQjoyOHl46bNtQfn7JEk/TJ/0tEVP/KJ7HcdjFY8LcoHoP46+dX2csVXnYrn6gt/4MORlQgo2/lkRDq92St9gdvIjNFuZ1WRsSeNPkxg1ySl71FnkvYoMFuElifXaY6wKN6wR4tLyi2heBt4W+MnvgMZ+FUpSgDEmES4winOAPDEc3ylkEoRhR4MjfWkAc13ER+1RNKtJZWIb0Bix1qRvIoV0uXDLV42E3Tk5A01Oi+xCWctvXCb1oS/hXHgu4EySfG2i9DtAkrZs9D71Z2iUc4cggf/AjX8Jgr9NYvSy+nKvUYLV5S1Lmo0gYWIrpAhriy6khtUpfu1sl64q9N9VbrX530ttsJRL2QH/LSI9FhmvS0SLyH4A6K+RBqKJ7rwE6RfIOCpchckqrVtHHYqF32wbCc3S7hY26fXksLUo8nZ88VgJEwFMXHgQ8I9r/QteI2LB0oMxbHaG8hWrjmf2iFFiinKj6yAV05rnvjs/uSGCOcIU1X/QVuoY9ip/WV3CAjEkuEqdRx7DE2VJ7V5xypU/byBCZpW4xZOtgzAkkEqSLDlqlCoUQEJOdbfYYC1CDnbyVQTrygAJHThe3G1RXgwmMuKlWxkJkm6oz+sCYkFD+myu7764qbzr0kWkmJ1/a0VNtXgGXQSeObgj/u29SukZflSfByVWcewRXLNAlOCSaFx6Ii1dlH3Gbfij3jtOpRiMYPKuyAQx0+0s6UDUhwYZiRYqjNYJqc0xURPchK4FR7ABwyLTuSgXkXBoCRQF1oHHUw/xPVi4fHecveP59YYuIcuZbJCaGFiL6y1jAIKc2Z2CzFbWScU29p4KJwaR5S9HWCkJDSnT9fpfMWncvFn4CQKyBgRzQvZLvESRaMxlqjMnlCGq5IVKOHyBNcdXYfLrxMPYCO1J1J9Q9RahFI5dMommMhP66mzHmkB6Nz5wM3aNBxpcxFOy2xL8rt5lHV4SoVwFApZDw2sbOVkDHI76FhaoNwFMjuyHCyYYWa6OAOIozTyKQffvOZDpFkLSRTGmwU32WF6QoVY35152RgYRutDn9AECt8/XCNzcKlmBTV9h8vSPOz4Ujakqi/tFVVuQfabBBPrOhALaTUC4RNLPRfNSEB88Y4rQCJzWZSBc4004ZZkv5RaRKIorY3lBj954ynxrzC+LJ0kXfDOmzYcn+XayJPRohiz6n7IldNaQweoOhI3bSR8SsTiVL0ucjoBLFCB4YAAEphZKmARnOJEVB2igL3rsltOa0Jbaaakciwu1DYkj2hznXfD6NywS8zMUGy4rmQ8MXVOHZfp5p+kSs4vcYpFiMyTDqVpEV2gv+7UZApk00auBrL7qQOeH9wKhgcpCBg/4UuGrSb4Te/JVGjkh1iBIM9fTrs57Wxx7skUVMrs3wc8NHm+VpU+CoYr3f/6n6qx9KZHkpRsZaA15yjHrIwo9mX4Hzjm0nk5qTPE7/6SFBlNi84NxslUiIWG1CGWHY6g3nF/pYCT4kIj5etLqTjrjSx2/OpPKtcISYhbyvJywhVO+MnshOAfVyDj1FVbLb9ib274l+x4c3IAYlJlJwJ+hk6v6KtHJxPPZn7rHbcOoblj5cUVwfQ+RE+rKmOJChHp9DSm6AHxMPDW+gDSc3rlE4ph9mw9/nmE0kFG169kC6hDGi8VlrLd4tgOeawkVO1OveQUoWwINVJ8NVfRNq+wyB2lzmOUIpy4E52piURnDhTwiw1yWadsP07JQeMaWXOoFw6fCBz8PoMuywijtt1HHp+rjKcd+l6y2/JV+2u3Jnlh5XJicHh3eM5bcUDQOFj15FWBnxy5BUcjE1RzJKVT/wtUK+N6Ls0zemmCjRNIewV9gfka7rl5Z4g6Lxcur++bxP1Umo31AqHQO3KmUM4WpfJBjH6WeTnHxJiph36NGIeFqmT8U0/v0YqwCo2JT6rds8bstXBuOtWYo3pnnl8kjIusmTtrUC9a3FLX0OV4RBpaFPyyrsUalpCWHQFDOd/Dmv7OOtiozi0MK0FcM7Q98kv+bjlUZC4+KMDUPIPz9lsTtHdyIESqrQQ3NggnJ3BGodUTbbiQzs2bEPsmnZ1Jo1XJtpkw9KvfGoKeqrlgN1FiLdPadqG5/+nGMh4SH+825HZxsAdh5a8lDNx5eLDBsTimfU6U913hKDjutTFws0Jmr8Td2SrmB85LZ+jmuwwojGHmWxP2NpuLxhHUvMvDaHa2JSEE+1bJ/StsuGUEl0dMzTTXGqwPQ7pFc5SQ59YFWXDCwd6AIq4hM0Es4CibDJFf5rDY7pZ2L0kdzv8UeaGK14vGMXThjEF8tpC0dYiaGds56ot0ZdlUOMJPc8RtCswJLslIaUMgOV2O/w9BsPRzjkqrqy+7b0Heur8vD06/ALJxFhp5qy8+DeTDcLnI5bqnXLilpSSkVz8wpAbHRU49g2Q4ddSll7/UO7y0ukFZSezR7YTAG4EOPbxpJ0v6AVhANU7QP7Zq0uHF4SpJs6HdTamsL2TdYkaJFpAMGTHH5eSuXHzKriSq6gk8rDBB3SUXwusho2cm4dOR2VFTz41/6ajudimEenmKoYFMewF9M8OH8LBUYX6Canr+mN7Ekx0XwHKNBf0HiKtHhBbfl0/d3tb/+PJtTXbYR9rYQSy9Qcx3kTD3SYXpCENXc9DSIEmF2xFBVR1y0zS5ps+ucR+GRcwDlfWPBaOZeYHxjoMrEoUz9jYhm6uCIJY+hvm7yLlL212TzV55caB6jvmeV9p9npfVmotciY+MlKlQN0l4PX7FNZD4RMuybD2DMQ13IAW69H9eP2Qe2rC3yM1rEl7+Zdd8Ac04ObWxgpcDcFS1htfVg16zbs9ot+bpV70bceDasn/IUzc4Xp4ellPyOhm4D5vz3pGrob2JwNKaWgk/GfWw6gz8Yvfl7yyjgeNoHXzund37u2KiPWtPCIYyFA841/NzWHcmX2fy30OHoyc8bMY89MbJ+Q4frgfbAH96qOAdkEytVI9im0ShkuItmHbIPmK4J2R7xXUrVkqN8wRyD5oayju8Z2VCzMmpsBGVM53xRvEvQHw8KFsca5popIh8wdotaVTxAYa/hSvlxISBh83GavUa+JkqOuregQrc2TnqEGvWMvSDxcaTZlJcdX75VsHxufO54Mrm9PCWa5kkl1TYny3kTtBMCW4Rfh+9kHYNm7lXysaawR11fap3twnG99WH6oQtDWsynz60hmJM0f6x0DKkx1f5Vna1tMtCjZON9YEWoTl/npOd9mAmurUqR8KKgLGkoy816USPJnuZ29dwYvP9GBTOqqKpXg8MTkhDqUkcGXdywHsom9E2Q2W1j3+sW2d5mw8VBLIUf8tWTP5FOV2ieaLBEcoQT3CONxxG6I86tXHTuhavNX1HpGEO+kObmf7DbuPSLeOIw2yGx3Sro8unJo5WGIW6OrhcOXf7q0+Z/Cib/XXvy78J+rHd/4dajw9T0Tn/z/o3YWhDGhJ5TJKtniinmJrSvjdaFuxeRPC0uqqhVDmaoehXtE/SIrH4xymt7QqF5jN4RM+LTIdugCJ8LgV2PrX4cX/Hn4OPQs71Bd4AciYBMC82LhHfPnBDb1RvzmSo2xCRZDcYq8hR4WYdvEOiGR6GAj4WFTQ4X6GmGsY8w/g7aH0Iv2K5DCc8OkCZryc16L3c5ruQGf7LP2WR6MBY6BPaeWDrgO2Mxt1mVL19paGBGbrMadDnUtM7b8eEpUdrinZelcbIH8GI0vQB6/+RRidGiduZkZcyjqvKlgx92xn1v+C4dZO/3YJlgUHsSWY5+Ap6HLDiaBC6y6OEyog6XIg9BGtTvDme5NSAbj+d7SRPOydGDrjGbT4oZ0vyyIgD2bRyVCxSnxkHCfqD6b4jS/quIfFddXVAqbrgLZBFGVwnrYD3dLckMfh3iLEP8uVQp8o4JVh2lLy1dckmS/b/aybFNqGyytQBoT6uQGHbzKkk08tuyUmPPV80Sa+8f+m5WsoFIRNHo8tb2aWKrP6G2HRcepmC/PtXG46+JE8v0jJ1+oZkU1qqjNF6hZoAQHJyYnAsiVv6wEVoytlu7RKnykitL1k8sNX8j5AvnnxuWT65euWrfHwvufVj+zeq7kwBgGMoI5cFCDjcvGX8nchTTefd3nLiR19+mL/x/IdxUHkKq/QPFwaDgx3PW9cOp/7z4ZeyMy3n5YOO0BmPtivfeNDrHCqeLXrhz/AlBXWgYh1pW3VqkNQJwrwcsYWZj5lam0/nacGLI5tFj2S0LK6yeK1iE58mxEU12iTLfbdd3pRr7fx18tislhTn0sq0LPJcxQV0ppk4Pp679kFFEYsdMtQC4x/n951Y4Rxlh6j0UT3RMiFkm675Ax7/zBzd7bh1uLLkx66tqlNtHaV8/3YuZvzPdT1RmeM8juKcoshteqoD75lDs9bOpzZywWdoLKIT2ODQvWIBrosf3VLLO9QeCKPgufcfaqITNzHo6Jnm1GVt4MXP0yTaDSo8Abo/ZLVann4HvXnCqc3MFMIrzlSIRXXR4WaxzVDu38uhbjwrxr1hLOZrJHKi3xb+NhPxzRvcaBi4sO6wAPE25XlMXZLRYru82daVOHK6e6ZVNWrEKVaKqZNO/I+1I9JfyjSFxxzD4BqyvJWr2NYvAVxpZ3GRc212kX1DgcmpBYXY7wIr1Ib5K5Y7Lw1Jq98OdUKZ8UtaREd7hIDOe8ppv4EMvdVuKTSsnezYCGdTfxfWX8ekdKPy1nsUgCHHMcH4CbqHF1KOKero8SRM01uBFzU9hTIanF1an8/A5/YIrQt4SA3fmIC2Pee1GByJ5l5vI7Nqw69N2+7T/sBxxMvE3hijGaTDZWhzPTrAkEmjW2CvzMVxYV5QqhvoY/e0TERwkBbbkpaqXdN/dAx+E8YtBRL6b8/gsboz3w9zfZH52zB4V473NzDrXOVy20qEPU99Djk0QGp4uFu9vKaRuc4wdfd7l2MA/wVEGjD1lk2MhlJ53w+rKow2iMtyui8MEjFEQWtU8s/rBBMEJ5+5asQRTN+Ra1h/zDL9dNTnd8sah1jf9OGQr7eJrhY/da0dgXIaVinlQotPO4MSH1n28RUfdPjpChAUQSEZIiEVllZ1xnripf0K+cFFkvCTgPWC2pw0CEn8QDM34Sv85xBN8XpfZiJi+gl7fck/40+ZeZFvvqCBCd2T2bgCGFpp16RhZzeFKGvxE3UsTra9opg6+gasqu9cpoLwHRmckzQCT+bcU1BKxCNiWg0unPs9uADQKWVU4Jq0vlr64qybtUkxzJW1tJjNcYDZHTuwWSc8+Q6M8mL3XaRpU/3q1FSWlbtNRWXT1rlmNSYi4ScW7QG9KnAR2TmOv09je0BPrn2eOpOU5PfyMybKF53I1kv9ZIDb3L4/SfgrqEsaJggXDx+gd+Unpz7dvTrZ4+3d+/aIayGU7fQHOTt2+GzSfLUAKWUtjDfWO5lJ6czlSJ7144s6jua+aElP0k2aPPlaVVhI9DtbD1CLM44dNkSHJDjucKjBaNuIM5vmgetWTucZH09AISlQypOiGSnspBgXD8lzNr98KfV6YCklJ3tVvVn2/RD9TYreqAWJVahUwsSrCWtqB4Y0SPSEbyjHJKdIeKJDDO6bLxE0C44afO2hcJnets8BeUqaBEN8mbaU1ZjRR3J1XkJS3wnT3i/LjPlgle5sDEJV+rwfzxpazEWidytToZEKstNXb9QEve/VdU1W53aUCiTD0P27vu9E0oCntiPHWGA5MUHdKVcEZJHpmI6JkPRLn/rF5GFFUImiN8YpcCfrh+ZwnvMCWovwBQDKY8yacWJCSri/HbL/G579Axf48Uq8rp45elFnuiQxZwdYmdVfDQCrQqN8ERREpwbdhOSpR8e0BTaop2SMFOtL1WrI5UDpUUXh8gYm3nqxnYG2/5YPJ+k6/4QYgtbOYKNgzs4aL3TK42kqtUvoC6geqsmq12ZO0Sjj8od8A80Cq5ImTQytJ1WvBfcUO+se1z+1TINYOvyF/Y1Ne3tO8DSZqJvfbemV9uSz2Y6uz8QcWkzI7hUkKvYaPGTyYFf648Cy9KyJujas2c7F5ife1u3Iv5FdDGFYc2WDZ4FnaOFfnHDntH+fQ3/VP9uEumKUWWKQDdgNgLO5N4vij2/KndsD2I1yPPQDPPgG92cMLIMPkb0WRpjiks9Un4MXM9siAoywXlGlvMJp5dc/WpF6uESSnpBzvSo9z71BwzuVGZ8FnybEBafu+x1FDninsA+zcEM/S0CzdEuDU1f4z8iPgIhVhFRuO6LhNmQBX/U2+nK7dqsV65gayQkzuwRAhkYjmkGrnVyab9HV1w9RkOFucCH+qrumoavPpMjcSS66ir9xz/w1pkqCdtuMTk/HyEQhp/h8m+9haIMd4pGn8NfzDV497RV56rmZdxbu9OCxYGcu1a1xJmrheVNMZIrW+KhedITVFTcWpiGgg/llslX71p7QTgPH3raetH5YdKqOUtTN5YKCHegkUkLd3z7dXJGRpbbZmGES32GGoWZaC2gjFAwvim0P16XqJkCwX6zucvBXmF+9lyfg+uDtn0+jCUOfrF4rVNRVXQJ/TmvM3pzg2WAmzClv/5WrT1okYBYtNTLChU22rJIaCbxgCaoXqmRl9X4NmCkbM0xrtG1sn6h2Tc8ab/l+3jLj4zaiR8An0uGQqVVVoV7YGMq2uBATgxa8df3jsnvH1JqkpTQf1XkJFtxklOPEFkvfouNqKg19ihVE5QsotuyasstT4pLW31NknjS8jo5W+S2Lm5TNaWfg7p3FQe0BLirXItyw2MQkOjn4+GYrNdq0TbUkABU7lIGsp61CJ/UvEOvIvWRYPvS8okfq0nlF0ozQ6T5vNTNNY3KWFB6g0WNSUYI+KZu3qYFMwBOI686wCb1bOL1tglRJr9ggcqj7d8tjSRni0ry7rdwWgWhQQ0jK6OGtKLy3ObcWzSZRqO/6AIF1LgxBYBTMwKWP7imurU1lqfhJa0eVtkkeaRrH/7jNmRLSOx2vmc4wNsRvt+Nlm1/DyJ1bUMcDCuJo33JvDGXTvmlldkZz2wL9eitS2h0rIJJa1DPIqiqjhjcdwcBfj82JJVutPECvcDvmr09igwnoY83ZB66rsS6tCbPMG1zTOC27CopK17sb0+O1vjqi3TsmP1gdL29eXQfMEYIGBcLVS/np8gb6ZAj5w+x+Vc3MSWF8zA1SKbjg9D8aMXFs9vKrpYx/0eO6JwOnP9pQCZsCVlqVDnZB0kH2zTHhb0v4YppTXHoItuVg+vfqIXJlVaE3LvDAwZD/uz3hi1ED8pmtrn5WrLqqxKV3BPmjAr1jLB7QOprCpD/Y4nsClpaxmesfBpTFjB9st0dhDWQDXWqExJ1LTJWy+NLiH+npPXljVIl95WMSxtoCgkWOVf1jxwFTp19NFoY3a2f7V0WxIIYbID0kAvCv1xxT54B61jciQuE8tZrF+aGSZ2FLghb3D4fOwBwV04H4+nz2ymD9dvYEkz11eaG6iNHabEK/xNLCufJY0le2Tucac3LmAYVFVUv14Em4TbE5MY9kvvYE0CSUKczgz8fx2vrlptTqIkzd56WbBuMFsmYmjLwlhmPrMmTk1BJvGLzjYNWxCsa+01Sl1dKGasr1XZbOl/A+vz0bixLq8wTEOsMCvtP9Dhqx0aOXM3iEhv2AfYcu/S9WBs+Ej+KmohktBTgp22D78cAyLT4pX6NPM3HfX4htWnywWwM/R+cF9bUW+jL2Kr34qQGHOw+K0+xGfRBAXsUEF3ZN5iIyyDitvMroYAwCbfVYTovopb60/ZYW9LPK0I0nQwoTVlmG+JxkjctThcOQW3l16Mkm4bIf7qjzkH88KviiSSpmMig8pbzgU/lU7v6J4SN9c1KpyiXc8/WzvMhPeWUK9f50ZhYSgZmsUUndRLyI/7QwznDIz5JSTKwiL3YIv/nAoTWkFjuCkNOwvpiU/XKjzickpODq6UOmqot2Tyvy9G2qhTqfDCPgldBqmm2luxC86jMdj2YnTHI3Tx+U76XVjZbiTySRqm2PJyMXItDZ1u48B/uiEgePIPD4MsM8XqZ3/5Ew68VSp99bn94WFe8LQER9zxv0FCsZgBlf1bwDGl7C7qt9ONmaZYk1XT6k3Ya5qFujv4N/CoM2Y0IvAbBjcLnF42vnPZOOhDG5QardJgdGjzgJBFxGYL0+qNXnwTM/gbCF3gvXmQ96buK92imfOJq7+UjXs68xqn0aDSaJSg4nyW0Y9eExkkM2wsiouSgm15cspzXFEIt1/gM2p2bj3X4sm3fjnRgq6r6LwBiiF1wbq3jGdoVIZTE761NJHwBkOBJFJJbyioAZpo/bmZzZCNWPW6wUgRZ92Wzi06yLMz3oCBTm/uy9lHIYC0Z3zNk+Pj+wf0A9z9aeLyVf36fsCSwV7Cbg0d0JM5Gd0KsKNrmWtHe67CzV07sBa3FkhOL5B00nsw01UO6gbNujsviHjlGwkrzWbCGvkmoQfg+l8QuZMTa+qunMuK/wJCva7uOVRLclEuf2sB3L+jPT+xbU5Kxfh8PqFa1N9Gi3ssDflqL8zbEW2wpBOI2X2S+QTeghFKpdPG/hlYH+n+fzW2cmQBDz/f3DcbkUjLaLTDqM4ne+KIOf2iagJ//jilQsL/6YB0gXR8nzTwx8Du6b4/+uDfgglI23vePRcBA6cJ2IpFNX2ERsat/eTJgNcUv8HBYGrnRXGd0iGqvbBzA6v2/n3eurP6i31ATm0cw/eLmbUbdl4oXEf5EuouguP7awKB4wTIRgIEXJwfsq90VqtjY0uzYzz6+/RdnVlp9hRn0OIcn91iGh2D01dZA/Pq64LzVtmnTV9p8ye3PvxrxEpr1dOYD8YhTMrMbt3zgxNEwjrVdN7lHikpJ//lXtPdbgxibS2JGJtfsqxI+cemOEFhT3PvkbIGO16pYBUMYxwYWOciHx+wsOaO0saKVJd9Fne6qlSRzRvC/iqVIiCWaaN1dh8haPmZT0rQCU3LsVRKRFJZWmEK1FIJl9GEExf0M+7PeY6ObMC3+rySr29wLtTFhYqAXs3zsmKmIxc5VB42x8Wan55ErFrxHnBtTEGalxlDXWm3LBextjBsu6Sh8jfLraT90uIr5YflgFBhzpO8akFCuqqYu+oHIf8oHXP3kxZHljn3ipRm8mr9WKgf5VUayGZvoItnd08Tu6rg4RVoTedetjBKwu+Q5KRRyg91chSxRx1AQbf7BAf4OmOwQ5JuIESfZxKv9/wg8k8LCc957oCeWOhTupnNlg3NLZb13S14XZ0wT7TY1rc02zZ0N5PROTht1OyZU1fvmT1qmSa+e059Hd+My8xztNG8TdFst8tb865oIK1jJ2rnwlnDPPwu+jKaoLCYytlpVg9AAwTvxQgvSG5uX+uOL2xsFBl77VPXu5Mq1V1PbEqiWazJeDwILeL4Ex1VLS3f/1Il83U/qxjmCcjGZzq+qz5r9jEItRNUVPYBruRPYhEfNIUjfZErl+OUZpMvRzoCu/y7no3MOlJ+uDFz8BB4do4yKJB7daoPv03nUYQ4cq/JpPNG2LwW0hUm+2dKyY9s+k2AOYeEjKsgQLpBslKy0TCtNK2ACFYKwHcJxu5hXPesAdzW7uluqH+NSPy7IdyCcfyCod8/oPe7W9n04FS238bNEDZymZRtYvaX24hU1ztdZRWMgELu07vLqnpUkeQ8vacFFlpPQX989j6bsziGJ98bL95eyYqolCGzx18xTw7QbvjaWeotGAOanzG8b16v/tfqYUxFLuqWy3bx5GHpOnjxkSSWeIFCvkwhLX1Vqnhw/qvDkc2dmakImasZR5np4CYS/i87RziXx5jJEVO8ChE5yq6Q7NCVHwfJn4w6v2j9kmdb99V2zEGTL9xmCLxesRvdHiHoaOEvj/1tK8i8XlAONJ/JX8+v97m9mm/Kn8m7mNcv3jnTzi1s45668PJ1cHDe/qX7i8cXbV4EJO+tvbQWDA3V1jqctfnc0Hbk6rranrvw4WHBe2LJ+wLhcYn4mGC24H3RBZ7o/QbmW+NvmrNkmZ3oBig6v3N893FwJjPKJzmF/HeLBtBO8S71Frcs2rxoE3tk8wgY+psSKI5iT2OIOV7jBkSiXkr2osLY5zGEGn5jIyR1DsggYxNjq7Z8t/o7UMi8e/AsZz7Z+B80/x+wju/bzSFI9m6iEmAbcOX205Nv+MhblGW2neFS+b3bELQNfrDksuVkpZVemyD+Qogotp9p6St9MUdVvUA1t+QLDYvNf0yWHsbPGZYeS/7+ygsFwcfpb6iftxNCuA33oJib6zE3ofERL5G472CG+PPjMPv9DOsFgPmZCOLW39dckBh+nWu4MPYqE3VKX5JIXpbKXx7Nl9DSV83XpLLX7sKroNeogYklMI0WLhbBwWz7S67tOvt6wkdAiXDWTuNePv+tZQCUE/X6KJks99XtQnlYMpmX9SuYXyr5Qqk6JZN8pFJ97kLdl9HY4uI/0Bg0oJmJH5yJFOMzsjC/a6+A+Ozz1mJ8Wh7+S2kCJckuURfQs0WKDzSgkO2F9KchoT1+1P3HhFn9f6SFQMnLlMrr6mAMXzSw4NYQIdyWE7nOMuWrc9gGNLjtZCyUiBcx2N1iyczTzLTEZC1iFgIWQW+fYYGhd7g1rpG/oMSjVikAIhzke/ljAw9zX8ch9sj7vJ5V+Y4jvKOoroFzdHEXiQcB4sxB7mawLc4nHPZF6t5B8mGiXDhfsvA7I/LqGriKBP4HyDS4lwSwmiEUzyWdfw8CPI10OMtb1fi8d2DlQQg9Czi0VLpWPzjKjiNcB20aZscHOoSnUmTpDgjlknpuKqJ75cvT6v1q4mBmgNyPX7M3MBRy0AmsL2tY4Bunx4dSjfPLgAFDApQ1zPEzi/Cu1Mz5amDoPn6uEm8uzM1C14sRzgWaEOk8Op8uoAvpIrqYLqFLdV0zEtb/v71eAiKcn34gqLsw14o2ViSopATTNWFPIfoCfAYSrxSeCHdB6bjJ+AEw2bEOxlegbTMARuA/2hTgAGbrvgMbx6IYjLsdlEHC4t0GwbaDJHrrK1VT6CNW9SJ49A4qGHglva+xon7lRgr4ws/2n2lItHjQF/2Yh3iEDa5RtX/hSTDg86tXl19ZPeo5x4Y/6XIB2Pm37sij+ikAzvwH4IGd6/RE0aZoWQxRGcLdeptutUgCxsoMiqMKVU0VFwAM/t0Q/goo6Y4n8XOcITz9r93SmKFFm6KlBMXgiBkUbSQ9FNjYAgmHoT1Kiq8UXyx+Lz4Oe+uNYByLurRSI8VXJDwbwHu1gCigbIOEAPjjocIxUMSePyr8VV/yQjtvedbtfy1hM6L4UfF92QCBURNrKL4i6bF2m/4UNQK/KiPSHhuHpEqu1gDM0tRSkFgfypCp/gx1NhYXW/9KWaDdQBxVbZ2F+jbmmERACodDFweoj0ScEElK80FVwhxot7UwLgbalb222fs+3+Vj+D3MZD2fyPYt20EzVr95k+qw4mfTqQy/JSSenmj2IrklxtKLOIRTUHpEFBvwRrnL80unR6MQ9bDM1II/T452Cdb2sNK/kPlyOZBMOQS1R6ZEStl0kp7P6zVMZVEb/7bDWilp2HFYWy8FCAQYDqyj0ADWF8A5hizZ8FuaEjohiqbNwubshHgFLezBd/iAX0Nij5s/52/jJnppoI0+/h3ncpBdOY302WH2+sf++5zklfzrntz/uja/ITkGb09vs7fZ25/fdm/f3ZndXd+l70b3tErkPvhAVWMPpofI4wu6iP6Hrr1rRvKOlcGSDAlCWkt6inSc9Al5CvkS5VtqmFpPnUtdTt1FPUB9l/oHrZDmpT1Pe52epx+kv88wMEKMesYsxk1mK3M+q5ONYJ/k1HJe4FbwmLxB3nXeb3zAJ/MX8vfzvxewBS8K3hJcFaKEZ0U20RHRF+Iq8VkJRbJdmpNula2QJ+WfyB8p5iv+pyxTvqdapHpN/bJmluaK5qG2S3tZR9NNlLpLB/Q5A8JAM8gMVkPEkDN0GhYYlhu2Gp41vGa4YvjdCDWSjCKj0RgwVu6x7T9v64yvG68a/zQVmVymXtMj83rzPvNli8TSbBmwbLa8aHnDcs3yp7XIyrJ2WA/akrabdrLda6+0z7S/br/uQDhYDp2j07HJcdLxqeM3l9ptda8qe9Kzwhv2rvHe9hF9Ep/X1+J76H8/EBBcG/wmRBNihQKhfaH3Qx/D9HAwvC/8fvhTpDUKieaiL8YKYtKYL9YQG4ydiqPiU+N98Y/ijxMyieHEZOJw4mziSWI78TuJSjKSii9g8LIsgQA8qAEINAJgIkCBmsMNocwQcolMoZBLxYyIzxdJJRKZhHe07ii4AqGAV3UiOcn+Wt01lHKutUWSo9QOhRDlm75VmFZgI2M6Lu0u7xtivXvRGzCek+SYMovHax53KuoWeUZ6b0Sv3wosD/yyqaxpkweq9wa/I+/8Q5K65evdPdGeTK7vSWVePErxNuVglBIb7LqjlveMJI2QkF4rrU0eCyWA5IPmY6iwjZFIerG/NufqKJzuAhM+eCOZkGoUqC6GAlNzIPaDWneQgSFkcLLxz4/bBJmdJzuSzKSJwJzwAHIpEa79NGvdMPjVI3Q9DYk5PcIGHDUBn8/Q1NXOnoBT6okDxnJdM0Afo62AMOQANgwCIDy/6VQQ/21ElwrOx6mB0kDcXJRuSmFjlwwOhnSTvQWNtdZJTkIOrJSFBgBW4AJ8S/NI68hLI/8KAisgeJZConehOyLdrhNF4edz/FaccVfRjS4R+sVgR4pCP2C4w9rNutL1zFJ3pig8GX2rJd2Bm5BBggIvv6Uwor8FqUBcY3uUJKG02zpSAX8z+Ie30dzHNMjsXlf/U9ls8g/V/7hnKcacQDmuWJsTjphY5bN+54P1h6rxh9tnfxTav15jIUfYgL8+OEK3Pw6ykVFv7r/SGBvpz3dB1jx/XZh0/yn3/vuNWBmKzc4wVGAA95jAIyG9ntRFxWK5OTj0y9dv3LjyET5YL4Ll1evQ7TQI6s1Vzb1JIFUbFkIoPnDOkqc7ri1mAKYhlyNQcbnV5X2d6xM1Um/U69u7FB8K/7xztJmeY//0vvE26Stv/RNmOfKYhFaqnGZcMI0MF/pvidmnLD0H9819x3tvi8NCXg4XWxMSd1eGwKuOenWiyeOI26x+6JOzyLonjZlyWMJwWkaimdGeACx0xGSlV5CYQMo4s/K45eU4ASrDtasmjfDREKNRZMsmz/MUB6LMmSe7ELX1dLk+GJdJklfvlyyEIfJbezIL+swgn06mCGhUqLKqjiIoqG9kBabr+uLyLHBEA2F9c69R7wkf7MmVocYuN0sObi3OP/Ry+Ae+11VAWNZCGAYZp1ZUEabzWBSrV5I0UOruuMJlVXFx7KX0bLmtAL04l+zUoPnRgXMR9i6hVRueD8i9GDY8Z7sGPTyxrbZTm2TPICZuhmygXFCqhsGA0OE8tOPMSpx2ANwKCOzhLnkki9yNqyRfxmTSVqIB56N1dTQWrW6Hfb5dtp2n8mJ7Q1V2bX9vJQTnUrVBURlaOGIh49zXAfKN1jEzV/tqUvyECz3FH3fXPEmiBpNw5voZHzx95I5AZxcAfW36L42PsFD4Bqug9lvZ8EXOnJg/jDudpIA06wupFJl+6GLofoBpUBuPrTDF5aGvfsMqowMz6EmqDL4Wpi+Xr1blq2hnY/7UeTmWPSjiFzYTj4RKF/O51EUzpykj5edscgh+b44/4a/UpZ+PizvZmZRRAH9xpc/Mzfi30lApnU3DJ2skNjib/nH8hDcYbHuVfmsnk/SHZFYaBjd35Sl4tM/wmSMsEdgZAzBY8cVoXIprukoSjNTW8pT+ZcZPMP5C4xKuDDLkClEBgrDqfsbz+B+P2o8RrhIjsNqBbBwuSP2vK6tX/ie+CDDhKSnJxObH/71/F6cyevqBKXidSN4TrgGEFlywStYADWmpserL90r/dFSTrExVI8gWnS0nS0Jvmbxuys2Tv7dEYtTqgQ0J4wC3+5Rj+PqT6Y824KqQaasPXiWdNs38vqDP7eMKB6xaEELhlAo4jWFI4VD5xCkP/wLrLzUMgUrZsUF0PzPuPjl3JTv2TpC9oFLJ15Y2dC/XbIJOhXV4BjSGSEss516oSVIWnFebq4f70yJnvgvnAcSicjJNkuvkuelalkkqZRE832Gu+ZlBujZeAoMzKK3BWhfKnnteL9CZUeO6xc2pjXridC+f297piu9L58PN1fp1cscGVbhYuToIgm+J8r1NbcEC6U5ZDWEzglSsIhzdKEUxu52iLnw82rqW1BrKNTSPnMME0xydw9JuBX6BGnaDztWwkTRdd8axCPiWDf3VIEnudNptiuA03wf4/0tUhW6YjY8Nd6iOC2wMypWSXCqP9Xdt2x6HyQmoDq8AYwUAN+O493mGPSd/+O8PIzsl3Gd/zra/0p0Y65+n76tLwu0zOCfwGpEoInILfCqiSHKR/bhSqecOhJdCEHlz0W2+cO3rXZb+o3JBf7QZmBBI/4Xjv4/Vo02Kj2hw8xxXYVv4iFECZEPQKSQivcst7U2W5h1or6YhKPcqYfRXo5C7dMyYhoCBVTk9DiSM2mK6p0IFNoB8kbjN1hE7oZxKZMDsFNJHSAoSQmxayBQjU7khFutPGtbAh/kWr3oeXkdaf/yyi5TYZFiiA65bgd3DG6ulGQ+CtSEJYxPDqjxZAuViX3IoWmDGkGIZDmBZI6YDlKLZ3PQGg47V5iW/YTQ7nHo+v8c6mp+9lDCEGSQUWwgdrWUdJ9jqVOKciQzgThUftDuzd/Xs/U4x5b12/fovbKrUdnnH/Dn65jmb0P091JsIUkhW4lw/YjRi2HEr/y/9eH1Jba3g7+715WdDvtIfyZKk6nZgh37cKX6uFDFVw8pwMKWUtdOoDNqGH3X+9GhDHVgzhCiUADXPGSSV7JRHs+Ud+Fiyrp9R77ePEKjwSrBuAV0cikKsBX6MaFER3g5OqyE7ZnU4X+MAIXniNBqRkqsgpTIo1h2Xd/PxQmUl9dyLLZ8s/av5sQfxpeBn8+i83rg4RP5Ca0TnpertwTCQ4cxt4SXJPbQRzNcGQtlm6MZ1lo5sKM4EDD+HEi4PBwIVTAITtD4woNAYDDaCIRLX0co8dEjyQgu8czX3ZGcOe8GZ5ghmaH9940WueknAIsGPiwYW+5z+zuXBfEICWg8WvdMlLvkCDGISR4XEfC6TQixK5/EFUpWOqmRCnkild9UvW2yy7DoLKgf4kpQD6C/6tFZCK9nokbKPK86RYkqwVU2puI5JHQ6bxjSoN7LtwUs18dAvL3+nJX+oUwJpSWoEJ+uIVOuolc2sJB980O/y+fZtFGbQ8f/rP2MOW4JcOigd9nqoDYqCAcftkVj+HnScZuUCFEonmqQIdYpQCTCiNS2Erv+iQRgT49qFMF+6XVAxnztG2qfq8XODOTa9PTY9fifQzQQaeuC7MHVn9Nz/CrSRBF/dVQCYBFAg5/bJaNgwCseLtA4SPc5yrnclnefPcf6tKXbk2eMq5/5nAv69S0LVwFuOb+rDYfKScm7EiUIhUSYRsOlFeVKZXGOwUINWIVUabMSokolqLAxhlIpCChiUO7fAkUIscjLjIe0/hbGJmU2qiup3qkJhgsP5wF8izuCUu3q14y9zVvLmEHwLHGY7elcEkfbAg6ax7/aqSDU7UAeRJ7LlWa5+KjBiwLrU7BwUKL4FdVP4jHhHTkcUzsK7YISQTCDwvWMdFxMWpZMWg1F2O56mWSrSdLmklIk4FSGOQoJcu2v5cLNseqtVh/STRh4lqobYt67BkjmmC6qKrrO06JjhN2Rfve84xhaALas5YWMlaG7mDCPsWVL6tTA2UIfGilZ+oK5q/7cWdXdzbALNy6erl5ptBtpw8cbkILFLnaFJrz3P07i4yD1OB1fV8vb6qG1DjZKRDwr/3Ox1wb54ZC61vo1WVNl7p7xRu51//Jgh8MeSMUNcwCkGm61ma9BBlAzDztYkXpGcyZUsitNua4VOBN11ihHOehrTk6T8ZhGEHNiFQHgcdTdyxTuPhVDrNC63bGT7BI6jfYiwjFASG9GamNlBYLLY53I/z1i9NpTgQ+VXyUAQKyShMFttD2P6dsZYu9zub+YXI58qCBFLQtMCSvUZ3wrWee/cr4Re9ywt9+AZrx+CVbZLNlzqSRIezBK0flNz/obkO/IzgSZmkoyn00Ayj5ClaPsz8wD6w7h0sFN/yi2GN2WjbLSVhmCFUPXW7Cf04AIoY0g8zEbtfLU9sLddLybthbfcP8pYWo7rMvcCQnbCNOOBCW0sMIbYxLDG+Cvxu9A0E5+33TTQwhOOvgiWuSFNyfc57qTr/3thmdH7AZgqzgTZbLQ5vAq+N0hiFqZB8B+rJTMGq8J/gTtI4yNY700nDnfQYQYML49hRkQqrUwImoSgqxU1lnAu3oL9mr2pRZ0wYHDOpG0CCD0rtJ7VPuZpOVnxy3FVpkk138/3rl+BbNrUGVqVmUpBBKcEArwjatvSkiEAsTCuGJsAFjp7Hq5kvOHoPOaYBL+X4Cwuv9vvY8JJFmJuPcFLLUqdzaLQ1pX7vWopplN8aEo00TPiVy/OQ8qg9OV4PU9iHozLdOfeZjlpqubLnMBxkmk7gbbhvhkJTW/MaVB9rOimZWpyoSAuKbPV2+STXnp/p5D/btSKPMiWUuQ5lmLcNq7lqFbE9G7c8zAwVva1Ie6lGwliRraYAIWvkdkyPe74Q9cgZ19u3YHxtQ3ABMOqmHJiRlaFBCFQHZo0Y8OjLqbyZU9LxJYN4YzURkUxP7xx41qor169GQg499b7h4fb9XQ85ZTGy6vp6zGX4oaltneBAFuNdKhLtRii14CN6ROhmOUWl/fpTpuo7aCuE81y+WaCK298npwXxvpPKc0f6Mgnv/ovGOWQ0uCcj04OSslgbldlo8ZSHEO6Zgavan+HGa7lZd/dKqqBWlFcqgdRYnVDkEcsXKa013U+f5yQ2XJYiqQxWkhjlYsH5eqOLDklGgbRTROLqbGOT+A12Js+P1HVKXKGKl5Lp/1u4YPNso1xEKaHyxlzcO3qdjkeZchlhZV1PTFkAw6XUhzRzUFJcIXEOYbExhB8QBqyVn6miS1vlRCCUZxqIyBnTIs7X83krHfhN7zcgrnUcqPoyNWMdUFJd6oekJ1X57XoUl0Wz0K7RN1Q+KFSceGeLyAkJey92vU4qg4xO6mqy0wQ32aZECYzVi+uvxo9O1s4PKepFj2UYBw5LL+a1SRnwdHYuTedoV/lpB6ERdlpV7d23O01A4YCpx4qmVal33Z1B0SXjdrjPHMg2B6DEoJHjGGSlFXA7q4/KuMghAiKN+qioQJkjiZEHOqAe2mMEoxIb3Y/+9YQZEmP/obP/xHc3v8fOR6KmKvl/0hzZkgU9ZhE49GB1HKURZyarLevlkNGHQYrEIwSCBck5VBQMVrLDoI7+tKBFgAP+BkSHhu/a2kMvulIwHegOK+GUZVCvnvw72414IsSFRUtcVFSOoB01u4eo4PZDuDiK8pQxjBb0dgFGeeXm+y5MRg1P8c+P2Ls2SfvpHvu2Iv/dmzy5J2Qu4mDYcWFX/n5wn9w0YF96HxsKvh0EkEjn/AK5Fliaz425go7mad7P45VGnKORfnYmCvuZA7BlFUecDd1o5GAOhJ2JLaamURtk0oG0ohA+FpBg/J9N5W3fvorDJ4bK8KnYBqb5X7wgHs550E+JpA/jO5SdDwslzdez2SC4dIRlnL1xSxaDUPnkYrwnqKv/x13tCdWPDA/uO4PX4zDf8PCLePpy1KpcYbXaY2T+vn4RqlVbnLDW4o6uYFFH7yjMp79VL++7iuk0hc08dGrf1hr/vtd+uklzDMI2AJh6AIIV1PG7Z1c/vJz9FOvHfJtW9P5BnhzxvoeoEZVlhl5fNr7ffVaYeN65Jb+CLgo8M4o+9nXTuZ+ohh0HR+Guuxmfss/NqXgAjw2JmDW07VD9urrZ7rPvOV0QuwaKsaKMFRi+3QPDtIc+PXyFE1vAxmDpjzldJ6INlvfv8Zl6A/urac/MBeZ4YFH8DyE+387Mbzkef0tpKi/fQ9bHnjvHdYl0N2+/Sxl2VDTx0Mw7ZuJ0JT/cgwy/+P870QeMdAPuAOz8AMDPTq4I3M3Ker45bWS0AFJCIEzZI4EApTR3BnytMxjDBWY0tZzbIWzQEOIR6PlyTzCaCUnkNic1QQcpDmoaJd8iJxxgpNTV8cX/rWxEY2YJLTkKy8XSwVEyjhNywGKygBVVHaEU9XJfrJzNUzqVn13vhmKkyORTKVIeUaga1B//cXUHVJGg+7xI2tuVGH4mQ0Qink39OPYfGFe86AwjTDTsotmt/Y/tWhzOPxtf7hsW64hf/Enbd/PQYgR9NXkvU/F/I+NbxHQcrU7WP5exYsUzNn+PMipVwOuzSKvqUYdjByIuk4r7+6seMdMBzxbntuRmEUAkHFgY0qVVNZF+ugvEynfvr73hxVXeBz97XvRW+h1/zUWzYGx9dtLeExyhAVDi02XI3COPVb/Tac+dk+BkpJT4PYk1BENgUFUJH+DVq/dUwByWuJZAjo/hng5gBh5L3k/cd8Lj2RE4Q1w292hpjl8qcLvdIevUdpdqkm8QYTRX+W9D4svVfidbnEY8mUGGm+sM+yo2xUQB/+yjA+tibZjD/c6gLV/00lL3usBF5NLioQmIB7qEzTQCn18S3R9SEjiFxAIkE62RaAsNyy8leLV7YCD69Ru+ZQnCfVBmhPAmzYPq4SwenMzGotGTb//16MVcad0OarJ086We9uDG6/ylJaTdrV/sF1OMoZg9V4fM97FEuDZ3sfGbXlSuQylXOUiRGsVqwhma1i6bk5kVBzrfrPZ0bOE6xsrMGP/hLFHQobaceKY4FVrPbSGhWkUITiHUMnpDM9t4BwT2jmJQzVIlRYC1PmOVqGaa3fFceRmThV0TkyeE4U+08VrdbxeuJ7MjnHzjFL3bOUya65EPx/POx/8ftUnifwoJ+lecDif2f8sTRNoehov3Yz4mTi0oyAgKeH6LhzETl9quWb1XomxvOmFLV0qYazlcZ2Y3oiOspNAewBhx/6uvc10rEy9xRgHAs6um16/vs0s+PNC213MvjfPO2AOm24hr1auBeJnDFvvYJW7VVBDJldmcsb81WFvyD11M6Am0Y1SiHGX1E5qMWj6hLIH1Y5ND1Ff9k1oRQjWJXhx5eUTnqvP58yWanoCFxTC5LIaPBVQM6YPCkpV3dPCIMb587d9plAe+yedtpHevkr1YnqTVmaUlfW1Er7F/nTRl3nzUqXSRzMuxObWzsEKDU5L43LoYjteAO0M6WiuYpEAlwk0CcMgb5qymu5fl8q2Ga8PgtV0UvDX9ZAcCHIphqC2t7asO5QEJIibQqjWiEL1knMCoTIZLEe3GhWn47zVYdnwdTYSYP05qWb9LJ7H08shCHPZfDnIOvcMn7YPRC68p696PYEcqUlAwCGIMAV3th72nZgDs5cE0WQQqbbteJb9bqpdmL7pRofMO+9LsUg3T19zNBizo0OPAl1bON8GuoLRuf4W4odou/20KJii8wy+MgmBdOtSQ9QDRa2q3kbg1SgntxJfRlKFn1qwkKOqr83I6w1mzNjl9zkY3sY0HoPloTo/xa4WmS2hoDseP82gZYN39vJswxSRqJrk1LKtxCcMUVaGpOFneu90Y9nLhYkVog8x0t3QdBgrXdflQGx9bqVVDv0aMXi5GV94h/YNlzk6NI9OurZfpHYrQyDYDGGUCllVDXS8mKNovEdXlbV7YWtT1dkSRU6P2ZLeknP2BBR0pxPbDraRT5A6TNZldGhn484wxy/pBiilACFe888dK1r5iuowNzVS0mFrT87dvZ+kYTRzvgBkCRH6cZUkLgpI34K9CdyWE9h2usUkypKk3KyX81z8YFvXZZpO9x4shPliVkUcey0U+ZZhJWZjN0Y9MJkcOEPi8bw5FDAy7Z+zbauP0yINcc6tE4RKy4vHOXQDSvOAodv0stL/vFi+p65IOfrq9I21ueioEdL3eXOQiR8ALWoIfd/VNjKnQDabArJNUXwf0XuAhvC7qelsstWX8t7VAOw+O+W3rjka8m5YEBdZy36vDvgZaYakigOaF+1YXLRZSwSFG+nJ6PIu7OH8Up5vJzvqm5MoT+dqPZp14I8ZbCUV5rCQHxgq+4uLE6SMWd/t5ijccAbegLOn0kFg2uG07fyoSleraZ4oqc0i93OR13pVGdOkCpYGVUx9Yx6MMm0LJnUSxlRq76U0kcsxpSgK17oKo5XA3IdfQ1aKK8YaB75kBMXYMv0A2MZ2qBkTa0VushqMFpfHZVTe+/Pz1fkZmbbw6N0ug9blpnYl8uYXA/t1jlyKS6JU4LMhSyUdYbae6xaQXxmMGfhxm2lvBsvTokhEhHX8vfSoyzPtlp/4VwhHxNKP03XtQux9w99AFWNwOK+Ka3Vb4gU14O7QU4rqaql2Eti1lk0NDWVg4q51xstPxD4LJiXBERVC8TM16+fQ12gOsWDFGcekpPjCcf1agoU/ThGYwApHcO5MPqzCk6CGJ43hPIGaMR2L6I0eq6d2/GrpNoahAIpSxySMs1W4oCo60rUajpjrJZOan5k4w8foTKoU82VIXhWj7V+keW/dmF+ZQxutxqK7S6LZFxuNd/Ss0+Huevss255Jli8d3iz7FktU+8CwDcIwSqpuTAc3PU0U+fn81aHRxkqh7K/vKMfMqQuNFbHljpLtzJawImmPwRzUZeFvz0NxMDaNDrhyO4aRdcvOckEKrVzLTs3R6LCqMKO+dZV8QY/RCkFN5FfN1b2BnhbRgJljPrXq1NaNH/44iUvJwA727Mdrgwkn2f9kxSaSvQcx0SAZGl90Xmt6eCWI5Ac24lnY9PhprZUXfQacH6mZt3J1zet//NTVz9eYR5If2AWGXXXkmK6Pn7p6ejGbcCbX1Vs9fm2/NbIqyikbwhpJuDzN9PYkyoulCIdFnJcEU0YkTfw8t9FaQVtYxs0cWip4LZ1XYQSlY5uKpm3G7mQMK+pNbjoXyW4u+bDf+uefVw/ef78dtkV732OPKhb32KP//3r+qlHdnM9//d+j/xn/kqAyGvzeDVXyjDQ2o/fka+5eDcMpnUOzm8gWTSFUhjdp1pRoK8fvLIBSRCO0xbeC4qpzJUZqKmEGhzA8I94Y1DlrbjmMWAFBGJFMLEZWVtogcJ1KwHlgis1eYuVicePGZCTElFfbOEmFvG5GTTuZ9ybFum1jbLlerw7AurZSNGE1M6vyTPharjCXHITaJUsacmW71wx91+GcEhqYRDS69znHEh7IubF1kGWodF3TFZmm+xL0lDbEz5j1rTigQzHrYSKXndOiyvC6hUwFnPuwzLnZjmrUZ/BAURBkyyv4O6QgZGk1QihiIS0+5g3BPTKHZPp9rMJ47o0HmbQj8s+R3AYYl5kA70BKsGmcbjaHOU+0Hbyp+Ctt4xEPLBhiX2NqZtAhlRQtmGlmfi3MjSsecgbfHcvU9lp4nNKSySmcPHR3qDyVn1ChgtZmtsJXQ9aIpuJvsKORkQic9t3zKGdOmx/Rr0jCsF0RJa7XFhrlCsWcXi9XUGJ4UC5NVvh0SB0hO1CcoExoYYB43AgqSLnoRUJgVte9z9y0GOcUAddhdQpwrLx1TaJQp8CffYOZjS0ACkmrV2utwlRW4QBmYGCBRHuzW4UiFpPlvK7mh1hlFAJAc0jHokU9ADyNlx/zZiJB/5MrZ0jxdpW/Ch5kur5x/Z5Vc6yfA1/g90ayXCeFTZXhY/KSWwN60fL31sUea9qDUqmtIqhlr/InHlwqCp4wX7WK2nouxMYbGgX77gZQ1kbpTADNJBPqtXegGe5FdkSQcYaoz9zhD7AXvqSjZ9t7CDlRIZnGut+sQACJd7/sRSegWwTfutUu7UeRrKOa/5uCRwpfRNpMpMJFCALqmPzdzyydQyB0jOA9vbFkgHszM3BcJvPGo9KxhrHnJ5SpRywZ8JxYgj6kuGIdp9R88HgOT8UjndaOv/3IK+lHr4ITmsgiIGGTBGEWhh6ZjSTxbAkhQcXNLj/hltTn21+d8EhSFGE1iq7RxoJJRy06Wv+Q469qERjW6fVWsRbQnVZefhWU1jvVlYQf0woUhsF5pBVhXHxms7SM0HR28CCX1g6sQ9dFHAtEtpCk8oJyIUqhEZXSOQNh9OJCLMOYPoM4me2tFuOSOg5rVvuHBwdX1hUnz/NKPoOEN9jNqMRSgpWywFTa0J1VfIOZYeVcxzTnZ/3creNN9c8EvVdOHjt28mKz081WBb1nO3/32xpS0KpRcdDqq37XWbQmBLlXNLiK5yczhMm9KlEbo3Mrq95lpxeeue7XKmKIetetdDxRZocw7BpbLoSGwbtfSNg7htsSc1tfCH5HPGqiuOYaWkokIpzHrOOJ4UAqgCW24LnQ0ibt4Tojx4vKts7jqBjvXX8t7AnE0+W5iyX99vVqszIvBYJtGrpYaCBo/7VUOcOlZ0ZFoZ+h5eGaXSXXa5Ms2uZ0+1j+X8x2wg6393brrvXn/2bZYDTF5VPhaJgNp1OpJGAlgfTncj0CWmL0G+yyh4cOtPalR2hrq84j5iX8g4UIbWuVHD/S9XJb9JzN8uShzly8x+xXdwvKzkLfszUgo1hsv5UYCmsITRHvKxmsd6a1a55LWuyqmqxDEwtR6HbK9DPcmj9b4uEZysZb0ztkTzpMNI+fo9wSyoeWt2seoxHngbFNguF4UD9Im8VitDjsTjKG7xBWFFRcZZ4huSdX+Wv8wtuls809g+ZYf+YLBGK5fEnJ3U9/RF5uiVYwPUrIYaa4yt98enHcLu+7ha8aRG2n1PX16mvp9np+PoFWiziJDY6qZ0jkbwzxh/GcxHMsnjqI15oISxX3xb/P0Qv1JfpwCXqDeMC3jMQ2AY5ykjAi8pLkArqaijaShjAYTFB2rHvOgNgxBCJGw+5jD8cqbi+G6JQpcicSI7Kn898hVv9UvO1MHQNeGYVALNtaNcs7IXL48wKmTWbPbEzKld29Qr7anGdBKhqr7olw1A8dGTSJ0MR0QksZgmhdye8obylKqXYc62D/STCqaEDZvDXt1LHbjz8IWwLYqz+qAxMqmXoqbDWnJ+okzflf+mliHdjDGB6G0celmq8vnHmnh3j7lgcchfy4bOLvV8vj8z9cA155vJry2JHkj0vO5xcpO0ji9VsGb2IP3yrO8icz7TB9KH12ektH9AXqs5kPiG99W6g+W6niPVIE67OZf8UjW+H6rGv/+FgRsE3hMEIpkhE6bsfnsJqZQGrJGt5Rz4ZiSxMpDsqyenqh/yARXIcnu6JheKraP+sL0ul4qCm9frt1FpyfXVzdVrwc8qqiyi1GsPG5WZKkhIC6xHZ+hY1a0/RwFUQUMvS+QCb33RA9qIchX3Q5PzMyrNLMQEZnHFHOWgppNQzKYpXhtI+Rw0lgEgZUrePfJbA+V6m83ubupN1b5BiJTloODg+/wfBmIHzCqg/A0uK5g9uI1sLQ+03tknMl2m8CLUTcJaZqGmSVuHs51iMc4rPTqqo8y83XWSHHSN8SO2juMDcCNKjtPI3CnxdqQ9cnB432iaS3pLere9VCnmJzEtTWF5hDplloFcIIifV99R3eyD44tx3s0MnIKI5SxYAEqg5a7w0+xGVzeBps59vusDWRyAsG4xQz8gwXb65WhbX80opqFA+yHSzn2pgqrl7hXVPbMVMPjWnKDtjPsvFZ6ykFP7WGOgcjV7dqC7o5WjUmQpHG9eZm9QecbVWXEQgMhD+Zrg+t3hs3HKJQZiwspAQ4drbLKVtFz7CycUf+zGz5G930PT0YO6VJKBH6Sbj5mDsNQ9WhNNbvw22WE5yGKVtduGI+pzF1qkbRFCZ3PrVf31Idy6tnbrABeRuLTwJKvfwb/aQsu0Mo8gYohLrNR43XY8L/Vjw3v6fNu4W+3OZT8xQ8x684GhzazjnCwyF16Zp+FcYWbIMAx/19kFurUYpnIW+g7SZgSKZK3v75Anqu0cZVdd7PCjLUJH+XT/ggYyFnqDcazylmXe/d7IbTs4KH0GMFwAK769TiOCibdtRMto9pHve6zjgLrRbky81oVb2ZT8ooZJMh9Jkimbvk8bhamFpBEjuI1a6QlYUGa4PX49CFcPAza5WnpBmzptMGaqq6g+QeQo67D9OsHjh+L2juyzVFlhmlKfM/+Ntpd+g3Y/cs1OL1Lfji5Ev4zXXxjJSuKpUG70NGITRyOwjX9n1PUfmteHFp/MbeV06pVM7NmZv1T19xfBku50ycqbJq44dLWS8GaMJI0MAxMIvrdtMCZ/LG0bnWRATSXz6HX4jAtwy3eKEB3QLxWAQLGmlHUTRvRZYxJun+Rgv5SYHQDS7g3RXtHwYxdTvl1tuDSVkUsaM61s+L8Wi6mF67dn0kaRare8Wvtb3tPE+w53kklpKEsbnrtroehBUr+8H4VZi13lf6W8tm2otxPkgspNSiGi1ua/qT8WyyD1IUeI4qXiZhVDUte3e7LOcSr+s1tGKXl/gVl5KbAS31smB0MhoVbgdCoQ+q8YP+Sh4UhSMfxkei18RdX25HtxRN+PLF23FHw2i/MOryKkocZ2aI9T3N3/T6RFeUxfh2yEgGlGkPUAgiq+/hnNyOfba/w/pMgozJxXCrVVx4tuziZ1wsyf6WkaOrBVX2Xq0cnwExRR12YCn6d8kL0qw6/Ithw2S2d+XGfpuEoaQlNExB47HbOxOI3VpikjFuu4TFHaHi8djT+5955sVT777RfeDwmU8uT3aau/CSUfJmMDIy/nTPyudjyszWtvveh++lwi1qO6MetNcvyRmirWuy44miiEzshkL0UVM8ZFlJ/bWVHMa3LA9cYxdehtOSkw7b+Cae+37SMqirhesx1BQUlZf+qXHOAt9S0DBxESVQntlDJn1aO3yhaE2SWmgQVZyVjWWa1pXGXt9CixfLCAvyXQ+ZVAzufL7fGafG/k6Im1GPtxZ1nwZJbAxFPYhMs1x/OGZvNsQ5aHt/OOpTzWqCAT17IKlo7tW2MziUVxw4FgxoOBXjZSMkTDSpne4IXuifOt0ep9rIT2yZ9ESpZtpkxKB6oUWjFLukUZAQUaqn51FV2nZUqSeI2NglThz9e8uyTUaTtDPDwtR7kI0zFuioM19/nM7HSzaAoWNISWvvAmt0vAOH8I6sfsflqxG1IiHXEmYs9jQpmqaMaHUYpRHFCJgQciE4CDiN6/l8nLIsmyLd5LtKH/z2uZvOFEVJpXXeaL1eGwJOC4mAFAklCoRGiXLMZeJYvIq2yCMt++iPxLPpyM/aaVv3HWeo01z0KZz1N4vFbnhMsP01dSPgcoJUSNdks1u5FqZsrFy4k451PU7ooCNsG5XduZZWXRgUg+lpmiRf7OsHaxe34gReHYSRYxq6zRjf97M0t5oqUzpEJVBdu+08jabPFyiIbJQgBchXtTOVupqYXLjQgD7NaCVV9IyM546XM9UkkcRFLyDHr07lhEZN2wxdl9RJrY+8rJkQAEoZAEEU8KXkymm/ZQh1kIwHx7EP+yAdkApfQGSH7GfFBnvo+5T6vKJ2L4yF4FiqIyit1C24AHa+9rcfjA5ROiilKicQSlW4NjtPU/VL3bcZ6T+B9i2l3o6m2g45iCEoM7Ls4e47UgOeH/n1CofQe/p+OxWK6bEMX2RLM8W0FP4nLEzmaIzUP0vMYapJCeSC0ZaChD60gncejXe6yNgwqqTEA4k5iGZMofVIqDnHOMkWm/3tHqw1rh9Oi7SW0gjC+wWZcJ4z0Pr+/irchq5uS/E65I/WuD8jKd7MzhOV5h8USrKaTBAsfUoBYdI8RE/v+xfLmZnF2tOWBPNBW8DSOA4Oge2UzQAnh6IoSUKPGkiyBOxjw+9u8NAvLh6RUKWPSfO/Fi9TFsVxVIL+2J+kJx/9KvfsS3L00U8OLq2hla9FPuyYL6XP/7SP7vgd2GQZuYD0PG1Rrr0Mq1S/xjkHyQ07PG3Wu/eygPr3c3fQSSKn6Wmz3kWYbHhl7qSTnOMrZRyS0YvkHYuTgZtno1UuWQmNUzKG6lrtVn/okfPeDWdh/Ypk0YXwI5Qwvgzvy3hFAYTY03YfFpeHfKxB8fA6zwg7SSY3M4lM3KMSrlRpCCmqMryyFWxq7ykS8vfMD+9755b60u9/3bpL/QOMoAVZdJbNyTvvVPc3h4Ch6Y7XKlVdTw50FDSFv5LLEVqLSZ/SqBiHmCmjoP56XeFywk1JWgQqxj4dKkaEZ4jX+t882br/lcMe26r2T/4BjtP8okw3DqNjoXQMizD2LzHBBe35GdmHyIeI11gX4fwdAubxFMzpNjVEnj0JQDSazlebw3GRpEnMwwJ+MRHFWTVSNnVVS2G+nZIG/Qt2wDRGdXemqx31vhSMod8VIcd2Fc/djBhOyu803XpStIMhP62zbLlqQ88xfAv8f1KaNQ9Wr+BDWYyfKbLFdlFPqs2vsjdiHTK8J6CVoADDFqHSDc8rnhgOjx6j8FWNFVaX29l4TBFy+2Vveo2GgjgNKQJcS3Hi6GRWGGP9mmfs5R4vWQ2fZAjdsdgqHUiwOnJkWiFPSitliPB+V4gKv9SFCsLb4YFPeC3g8wE5/GqOgggk0wAfnbAdPVK45bO/+uI1UfbON3dygijuMjvHwrH9QhM2W3MZnLC6AhgpP2mj6r8o/uR0sQhdaMGbP1T6Q/Sxj9+PNoEkBe8fBvAO9tCEy8opHFiJY8KE1i7uTQtxBw4GA4itqBURB29FfGU+QOYfzGoe2FrAWDx+pao8iiqezkaCXo9BKES1uHL7zcDIhbbh9gIpz0uCq1pDgbMj0TW2ibzRVl72KE64gqtoTjZmTu2YDl6/Px+naWaAIcPQd2sViaPz9PeDfiucMhlOqqabg8G0yIOy2O/1frOOVQzHCWKBNe6ap69Y4JDz3vQ3rV0JBnq+SwunIoOuwWqlZGmSttVV6Ac6krXzeb1oa444n8z29hrxPJncKHkcfcVRR0Y2y37DKyodL9v4ylGUsErQhLnXV0Wo3syoCEaqo/d7G4XNeVxIuEbHa62UzJWqmYyJ3kdGKZda0DOOM3y1cXEVhaYfX9442egbW1Gs6eB2W7SiOAViO+mqgCAuwgV+zMnwmqJcm9jwOt5iXBnLO0c8BFTLui4PfU9s29cK0+31upyVQCViYyv2e/mqLSHQYLzpbbKS7EhfcBLSisN2eZ3vJMEVLPV1DFRiwudtWNYnGYsHvFnANSGwsK8CPlNSiYc0H5MiJEG61MoQZvYZqhxLBqLOorEOkTG1UbJrfsyeATzDmaq7Gj0ciFtQhclQ67pOiCeJ26pcXBXWo6JKm+1LxCKoZ7GRDpNGSqW3mJpSEZXcVSKnuQ+Q0SrLAZmK0PSqvcOqChAZOoirwn3fCH5P+eT+nXoSZHaOv9+aGu0180yN4C2rBYoqlxjDySefdDKpnK3fVGH0O9H//+81x+arKpUaki6G/moi8Jq3kvWyQ0aWvwKv4mkF72JqavReOcaA4UpjioSh0hjGhOxoa4grQSMy6EMferYrTYHGdgEIAqmL0JiZYky/FkhKcLW05jcehJdnr8Ftg7zY/w8EBgqAyKVRWnh88mSzCvThIYVDww7uBg2zppR1HnNGoGf3oliwpCaUhGFuC6NKWoCuHnLRetEYARQoLf1cMSobX4axVxi0X1cbdq6dOxpFZqqU8HFwUVjrfCwg/XGMGtvC7+Ldbx0cJcAIrXzzLNz3lifF1Z/0rHJVOqLoZ1d2JeGWiCSi6JcjoaZNiK5GP05WUVn+FablQgEdN7rfG0LuZV3nMRGo6GqFmRgUUxkCkjvQaEwd67hr8vmGXIo7ILSJhyhqdMf1bRqYCY3V6WRWu0bLv9Bolc4LiSP/9kttpFFdimGa2CNDFRPBlXOCKr4QxjtXmkwEhXdqPtC9Mgu//npmypTj02dVdVgUf60azv+3jxcKeAtDSTEAYqoRh+HRi7Vomt0qzfrqMB7tfjWTeeyTrEoZAELXsBbeSGEmrgySly2qcKT69jdXEbuUwtgPI1rKZ8SJqZDclFwy7yKmjbHOU7K+FFy6aJDp0hISYyM2YmOfR6BNAzxDr37PQ66OIz6dS3GCc8JPPPUzQXcNWrCc86WHYrCkLP+UtldfFYsltN+Pbtt27Bg4NVQkvPb+7NvDu3i/X/Ho87eWlkSGK5dqlsGuhtFGGcNA86l+kwPOPCnRKAbtTPG7glM6tF/IWgHJMFJfPSkgCFiViMzrJSEmjPhGZ9xKVD+N2lDECa0wjElZUVr+fnzPqWGnRs3HOA9PRCiVWiJB3SEYp4Su68klr21/mR21TmS83kbId8vXkhmV/jl6I5Ppphpki4QnGCBjag2vU49cgczuwwfjq6mlutGa6s+OQjtapBxIBdR1UYbRzHH2cOqt/6GUZ0K7ONH5Y7Ts8Fl7Z7SNJehjRMA5tZ1xScVSsvGUeQM9rwML4S7FmVx9mUVxvNW8BxUbdSmJ1IGoRs1oef36wbwpI+S5xdlxhsJ8ul5vtoQ3y3HZzNYH2PaaSiD0eaWWIgL8aGBLjHA7jxXx57TVisFgiUyPv/BSii70coTKyi4UtMrO74WdXWrch6gOOvrcoVYyeLB72QcXyxeyXGfftB0XYW8EdLooW0O8Itx7rdxqm+MdIR2kWHuk4C3m9qnb5Ykufu4wN4LB7IQeS7rW/eDY7yQ7hwG+et76FvEpV70WSzq+G4//U+5rVVEEmu4bYa9J6OAUZ9jXAtPvtBG6rAoNYdAhfV5R4mwl9zsgXL6TqrkCU9EYVI0Nu5ikV4QjsaFEAEKpFvRIhCFSrCPi12HSWokwxBqsgWpnNh/HhilQ6BCMCWdZkpvQRHnngCq6YBnLh3d0XKnKOAoI6eKfFIKtTp8P+tESfHLwkxnursePf55Z1ME9kmVCQm9n5gyHlHPCL2gCG0XKLpRsNpPVTOPjDnwKdy5nwhhqAjIzvrHnyjiNhXDKRJTYSOyhQAoRZYxHAFXwcAqPUAjr94R//Honh6L0tz9ISGaiTSSHExVF/O4P5YhRWswFYUokIkI3hokYlAhEcjwRRwshmXpZYidQQ5WZBbYpBkHd7u6L3S4LlVAc3zDvdaIe7jZbf6XpcRSnL75BraKzuVxvEYo3k7mdQYtKm0QjjwRKFAFCwVgahfaI170yWjF6Br+dSJdGR+hwTKV5cZcsXE9sSO7sdHLjzSQ5gzphrC65S/GahHW0nslm1apmrDI9TAQbuOm8k+VSWUJs1cZZ0ddUgh6YjNDaWz2A0JWSlqgCMe3ZmqvhbWrrVB/arv6DeRDQNwiF5EgrB8aUEdS42frDWSxKCXlEQMqYcRLS4EsdEu004yhYHjkWnbgOUFa4GK3EWy65I9yk9HuIY41pYOADmhVlpFR1nSfUt0U353ovykGYhjKOIEukGFACfXcQQFKKqAoM8vravbKNGecitDZNF8hq+JoAYIwuQS2zoleAas2ALi4gzVV/VS5v0DB/meVG7fFrkjd9sO692Xw1KwKdMIGqidd9Ig+Im7zlnTdQ+6qlb/jd3eQIMAI9cRVkL+6WrkbkS5N2NHvuxhtRZw6Er0IngSo6SpOcZINp+JePsnu97rdkaGdhEZvXXuR/SPzE5kJsTIaS4sES1rSQ4ezxna1BE2okZ/0TncBYyOGc7rEUqHLd4EmehrXDlc0u9yDXEosPILW13gqY94YUS9qtcMkZ7eyTDIf+epRhQGApECemU+GFakM0sE2RGSc4roWUIhLQck6rkApi0nk7nej7GG29xXPcoonu0noJ1U4HPjVFxNAaXE9gNQflKq+8RvXG6s4d96UNrtw8EDG2z285HnLVFtnbYu3TRgkxvBsPXSfyIcgnrVtHJ3PHT7ShCbYlsdEYLMZz9PW8dcQkiSwMI2tJPKaTulMpY3fQzqWkJzQuIVYx+o0kD39Gm9KTtwmPfwfWt4WbBOkdCAOyjUwv1MpxVcYve9g+/ErMjMMwml8HdmSEZdejrIwGZCScosDRZctCRmKq8iRKFLVH/4EZJc190RlrKmHVu20pM/VC3S1e7Xqqov/EGtWLpGxXyO73jg5jQAQfnXxpRFsOZRePc8YZcMKa82Jsx9osy7Nu0lk1DZEnFNMU20L+3D6yQYzta5oAGFLfL8RJ2wrZ4OoVlAsOIGUFpGOkdmYHB23jZzxNm+V+pU5izl+PlPijUZ7/r96yWvMWVi9Rg0jZlCwIOoSKVG6ZhEnWwd8Ot7FBvXdvaSr1xWTyD5px6sv9SqU1HPZoDdVmdVI1rKC2ZNdoZKSyHE/RSmFYGTeGLjLJCDqEGIaQZTV/1OmLtmRdrF6ixp6DPYli19TYk5dK5LmtgyUzS1LixHGSMGgpxmrYBnundUvuZRnZxjwgtzfDC06r/dt2/uPLI5bBP/zLtzQColm5FxOmi4tUvTeYcVthWHs8jn2tNBaKJPRsbO/V3b72bhvPn1iZ8nG5oW5W0QtHedp4t7rdBhcUmJ35XKWFaVg3cV51/sOxpAdvmQb9IDXIxGb22CkGv5GcC163zG/LXVoXj94plB8IfXVULhZqdL89qJ6xnnTCpp7le8DO24PRkmwzKWhT6MWF25q5M8N0IuOBymLui5PItgcLWZZt266A7YvBmuL8zVIQPTk7IrEXb8B5/rE3HbTYyDRctdeVBnfujAeK0uEZSZIHuun1zq7GF2dCR5qi9k/PK6N+r8efBOif6D/Arnj0Fvm+ZOmTtX9wv6eFevcjN+j6sFnBXm4Ju5cvrvtb4fzxRDSc7G63SAyh3hhYizWrTSXT4YPboXEDiL66e4sziHeicHMxAbTln/b+N4U0saWEMsSUFKRK9JCWNDBKsPJVp/X8E6xYjJSCLnJqWzGtr3jZw7b0ApJMyo8ig0WsvlhfeL2CNZncHAIYt+0dsr6OECJ/Sxu8mb1svyHvcM3juhzv7d0h13+hdCUaj8MoODN4T6EZq+tWZXwckXOlSJF8M3oeb/UaFLfj9oA/YnFWTOzdsQdXqxzY0A5iHHguAYgwkdAoJAQBl3oBoUzEAmfkjkI6SknMSODan3s3VitJ/+7N2B7mT80WUxkSKOryhX6zhkFpxTXHzx+Q+MK73voHzYzqLr6tl47BzuHXW4XCmjdRU+xR1faN0sXc0g+ecUDERnhBdJWyMxPGT8FDGG9UlK3STFueeOuDtzYiOhmgmjHcr2uzzoNlMEVKTIiMUFd+fRmIe5Pv4oK92VIgtwaysHDrUECi0HIdBADxGUtuU8tlyoB5HpAGECJR1KSICAqzZRowtpV+HMSS/l1Zh1hgbxNaCfs4n/u/Ei1OOrPXJm/cknWtJ7PFrIQmyik+hoNL3Z7E2b8zOK+nznPvhY1w4MVlx4EIjOLUu1DxDCDdbByQpMwSYbWih6lmtUDk7QMGI2Ki6YzfiVSMtG8RM7YBOlRKzzWmARkAF6R4AznjPj8aNBkk2es6egDem/xqOIUE1RNXl7RSTOtKbhdnRdHoOQ0Qbo0pi72xLVkn7iTiIKnnbpeWnNWSahmCU/E8AIlPZswHwdWDXbtCaN3IHWcV2fncejQ1Pwk6GLMgxss2exNrJVKRHyoz5d3SqOhXq+f+N0/Dh6NAgdUVTK0Z2vNQzlSwpv0pBNKFE2JJfBgIC5eEFfSiF7wtkp/kzijyGFubmfcEY/SivzCJKc5+6Sv0eDgUrs5DvC1JeOVu98paeIpEXIyLcaEX16pkiT7vOQPS285zbSF4uqKO6GKnkkpCm8emMKENJ+az7PWGtFIw7JILVq/jgLz2zdTC796+Ll9PSZwffJnajKIXYsOJI0fyefiU0OY/6CfN5cN8H7Kkl2EYB0jWuI6B17/74FpTdRFiNxhCBAD8O2+jgfKkXRokkwDEuRiUclwwYuVvH7DWoRJp4UJZz5WRrbgIF+AiNqaQQUKlNrR+hQzhhEM4hsyWc9aZ5kmIWCoxlsaczWA+1w1a0RvjHGcCsS6ju0YOfvO9DlaLT1VYROO0bRf9xw9tbRVLsCRoYoyqfnS9u01u0pqoePTedx+2z5NPx8nVKMI6NtIJlSFFZzWhiXh0P7xK+1/KrRW2gClRATJU4f3bO8e+DypNPZa8WVIBOOcU67EeazsugXbUPSEyMIoBbAeSGCEYnDJPYxd8APuL9JSSpUud37z+xvN+HMv1X/4563bDyCINfuEd622VUFsOJp/pdu+NIbpZWzdR7wYggnP9ryXMCGbC5Xm25HMXOOVSpgA+HlY4YmMAQox94MO5J1GMAtcneAkZeTgAKBpAKUZ4tLWg6LSEKYbWOSWlMTEKQdgYyOkZoFVxN0DnfvujPi3VuE7mnm4fVU4uPHi3tLVV2ClXaxX5xgAQmOqcy3qyTYWfsqMmBfaw3e6Lzw/dFAWjqbdhjU1Nt4YtnPbOZuhta457WioICBYegSUSG9wiAgg2GaVTSDWIdelW1cFRNXljgRQzcSh4GV6Gl7aSTqplzSiM/U/k1O4sIqNSKtUCfYud7xjXwM5rN24pGScBsqcScBm1cc1SyQUTtDZGbNvSqkqWnCIQqpRFppSRtThVJe8hXlW6v2PbzUr5ns1T82PhGtNz5fVUjOspl+jWDq3nDmPzvLh8yJM8oO1BtN/trBA69l178kiyX5yam+JaoksxPXkt+9Hzv/iTlhXNznyg7uEz5WJ+qwI9qjTl3CrkwfXdIacVW3bpO5KeRatcX6SxT5wLOLVorZEIIRoNdXeaFedrjvQy+hFAKcEwpYm6PGVC8RWrsAqrPE0q0K8jJaUgEI3QYtaEVGtMdEayO9ocpoRLKuXfvmCdHpaFr+/x6sfcsu3vP08+eoqBScu3ps6txDjxA9yTYpGCl/fWu1iyRm+olpSPd+PD8CBO+/yogyMAv/nWTopWayhxi0R/RPBDpmw0dQZnuOCJrzksbU1MW9fcCeJZXf3MzCVaVkA+UKjikgOhKVfGGcEHCRKMgqusNsoA5wRkxjNuESeue///tjc764Ti7SA8Q+CpNS9eJF2iFbibRHO/x5Qu0W7BPlGFwrC02q9qi//4oRsftwC9lEI/pK0ywWwKP5hVnuE/fbjZU5x9TabL0d0JVpdlM5OzzKVKByp4sDvxXwefpiupnNKldF8wVCBTi0OGrFIc+BWtBFDOZYlRxjhboGybcyFXOaOSEcxkXrRI4JyICwcEOuVCrYRBXUz8sxxICakSFApkoqXNjPPezccUtXIWTfGkqIAQQWQNQC1MUHVcmesQfc9ua221d69p6uKua/IILsRHNY7JaT54gdA8gypZnPjJ5919hCANParZ7gDYLc+4q3bvTHZo7LasKbBZZG6nnLQ4pGX3ttG+8f4gPyDa02Y/UqTQD4nFh44Gbi984/luhYvfKSKhq4evbqYiE6DtcxSnwO3eelKQawhjebC65ZU7MsRKzcY1H1gOAf/zU767MV+jGcvNvU/l5QwOyFBpZ413EnjgRRXFYzPAcRKAiSmGrKZKTIx3HUsUZItSTglGUjSo24OTLixmsLchHEY684dUScc4F5Tmq0awnmrdEjFixAEBPoKgaf8EpkbxVUS+bWzSLWY01GpVQkuN0RbTL6fJFbrqtOdoAZ1JjQvSTdOfT3IhOapGH/kxnNkHGt4Y/9+P3wg4RGASokpqB+sYYp9OqWVkYe9Htc3lT/LaFDsO8mPkkImZpCGyh3bvwTi+OVS0eBdgIC8PL/CvCr87ydIR/1+thq3Xzron1sL4HQQ+sYsA7QwA1v0JN9gSijoQk+Ub84Ld4B7//HdFLjZ+NzT0kmzt4BDfFUfZL2/+9NdG7nsTlRvByvg0yQXxWCydyRSnEn8OEcdTgFqJHLyQWaLk6X8/78cNNR5wlAsaEL3lljvuuYcbW/f5uf7TK69uH/gJAhsTcMAb/ziSwIMHOXMkVTKiMIZx10UfyV21iL7spjUujY4nOkSUHhe+v8MmFmMcEi7ojj6M7apFJIuSmTlXIj9JrrER0rtqef4iNnsZmyOFXrCPNaqm1FhCxwCDOtmi9QTQcmLwAJdY2w8qCkrymuS1Av8E4zOMv/qryfvBmBfKvPyPvznVghfuNz+JaEWlxoFGC2atVmFq62Mi8ROUAtQzmZFXhyS9c82i99xYiQts+xR2jXypc+s1+NtXRf//tzoQvaqlDHJ0+ZDQLh//mBprE6Xo4jNRoJcDRqmqlskYz40D5fOqlaAh8lIZPA1PXt2seQBCZPaCm5yR0oRoJ4Rg5WUjyA7VcNioDwoSJVWtWl31g8HcQkMXDDBCvX44VwaGVLj2P+36qOnq+ptV9aqMwPcNBJBzELwyViziuBeZIbev6qYp7L1bUoD9ix3vldu8lcyOt38LWl8Z/NX3+OPRvSDi8Vo3LvIztmtMV0WeHZkhBX1nc9hu9eBmxJyHOEHWLWvB1cLUTRulA5HCzqnQOCoOfmhEFk2UrhyFrhIIkxBuWgsFeq6ON1jf8NlojmsqqBB9aF0r4kWlldc9Dmlr7V7bW04l9WRHLst8Yys2uH5obOzFl35MKkbNCY1edowSl7v+I+uFNd8vqn7TsjzEYAxaCxzRTsI0i06ZO+bi5E09Cgm72JGZMZvtrzo3zkJPX/bjlhzUJvqutUyXP3XjAVyMH/5Vwo74QX7XBLKtrTNjvFI1lqQFx5GdsT+PGjW20IaD4XKsG6YAu3Yw1Y59b0kF6ExEyFNg7TiONhDp8+kAsUNHT+zjk3iKQh8pYgHKYaaDemDHeDUYCLxO+MMSjAI3izOCgSNjyLhk0jeIrKlTl4D4r+NHP0y7qSek27kvFv65gG05AOM0XnKtz7kSi4j2GyYKJJePjWmUBTXYjZqde8sLFWGMRBoJCOXETjBBLX23FabAtae07HZNfOK6d8XfkhPwXo8b2u+FT//2ISqHN507J4ePeX+ojt9mhSXi7K3W+r22opho6R2Jzt6tt0/kYQ0DQhIsJBOMKYN0YhKSSAs3ZxU3XijNn4RguTZciCXIvpla5tQOsfMkTa5+2fI6QOcuOjOYukK3Q0TP/+i3VdGv73+q/PV/e83fvg/s3DLTT8LPDy3+1Z+tLPXDDnHNaiMedPBrtkAp0cWExsBhHKPNggoqKOphEQwSjaBzzerxZ9iTv1vFehXmzkzhrra8jKXV5WPYf+hFJgjLSat+fMz1azBjIX1jhb4NYEAESojYAhkSIqAdRlBF/hhB3TAvB30JnidqzwnFA/CwAuKFUkQqdM1jCRM496LoCGJmvvhvVfHmrIsFkL6rLqx6ERTiE48XTg45/8b0/H9sjhH0CTr/+b+ZfCe+zsU+gmhO10oyTt2cXKj9q6v/aixkPQAqKyDoFhJPMLZBlsdoNKg8lY8KLDGJUiVlrtiVSlLFEs4PgRaX6g+DPl8AGowmzEEIAkhC6cRyvGBaEdqtXxhT+4Ec30jtXq7BmOOj1X57JJB9o55sDTj14cTrRuKmP9JEjp6opK0u7eR2lubXLfgIkXFuCQo1minWc0gdvxWpwnHtkX/aE2CLBjxOsToJegj50huDlGauDmYiw6tthnJv6uY0GlhHsdm3rmdZEHi2TtRGfTWUtTt6EmrDiXoxhVYrIKlG2pzOd5jFgmT7sKkEFMYhFuOxwAd5uSeQc9lRzLBvkTCxH9gvtDbT/60s13FeOV/pQit+1XW9EOPY9Z/K6u8bJ7rmtHx9SOWHEDMNxIFnaKWG59a5XGfXS9nqufJtLj89nigdppAgVxeME3Zhl18b8UYUad8Pg5Rf/1jQXE0SbSvleFG62b7mdvpfznnv+60Vc+uX9bK3RrFKoET3zrMgJyIf7AmvgQkB2quOCs6U2hJhYTf8WpYNWZJVtyMJvKLphg0h8npFgva+z9f2RL4yCNVMdK4A73agekVJOQCtiZBSSFY90dw68+TgeJtbSgYcswemfcRiGqdELfJk2XcpeRyF6LtOZEoL5paUd1zlrGaxVdiyXg27hup/HoKYtvbo2t+ozaWciR1vX/3Jk+fE13akSs9jomNjRuImdtlb3O4Nz1eSkX/2ijvRfrNzFLzeQ7Nbk2rzSsj7v2gYekNFbv+k2YjJv8e4y1Ucx5oU1qjXGxnRQzWK57GdZ/X6xPJek3h1Bs1mZXtre7NMPtiN2VTtifCnj0F23ibiCQBsA6Ft6JrCC5KaN5Al2ZBl6GsjpGAQ6MuCE8Q456deNng8j+EsgkB0v63c0H2Zg8WJlR9Xsq9tbkkFvlJGPPHHoXXOjQDggE3A4u0P5JDWRXfZa1lg20zeA2vXs0xrcdos269lR3hQgWIB/D/hzZM+Lj7NHhTrksQESe3fpZHHoXO9kyFqnxeXaOuXsGWUB63pVEKDUwWjYD3SEqKHsMBwU0b2/3nk3d/wfImqT106d+qUD68NQfxcPucPEPeolr6mdRocayJ+KK9JYPeNGOz83KpXcJ2oHKJCTEPNLXjKS2AM1FWyX/Lg90NAaJvdRZmnJNaYoG7RLbkpO27YmwDpTel2f8WbfJDetHxu8pbpQjgKs4gaAZP9ySPvjlBfYoh5Amkb7RFrLyACok8jf4PHRm8GnImN4BhyMQzi1VohgOTBZ+pmtDZ22eEzwVAdIipbflbi3L82sQ/QWQwk8KfH5d77HNJyByX9dGdodqLX+s0hxLltttQ8kGsi/RKXawHCPq4j1sOXyw6Ll7vJ5g78tAtb3CcQpg74OlEdYhiKEOI95ez7zTxUChSbmRZjTIwd9i8RzBhosFIfcTUReOWGyLPTiK/GZ9qMe+MRSYEjhYGSg+Cb2ykFLJFCCiKbPgAgcXS/1w6apvMd8fCkGQNezRQYbGoSz+I6PHskUxXRxMMwjbZGVk1m86KzSZUVdUuaIks483jSIpSESQRGl10UFdqMJ2OhrcuyLfOozu/cdpqycrrZm9YxAgHY1nzW1JwjJoVQeeSBCYMRuA3/n8bRcVIWtek4wQAipcGKIKWxtWq3tWwtnD9w19o5I09WLUZgSUOqvXf8l0heQFoOV7DUB6QPIrWFcqHQcPUV49PmruSXLyV6Eilq+tE7m/v+ZOlPeYaMcXLi+xx/eO0YyRH/dPzpp504+PTTt/3H82998GFQpZPS33zKyyBUeu6XF11yhfSiC668wy+cet869B82X2OlC6+6/sozj9nlJ+tvSmmzzbfQrFHtLgqN1o0EvgNVncdIJbNbgUHJGzHowzj/Yl+OwJ1U7Fqok8JVf6MwbCx7XcP4aPZX9MbLgqOKkTGh1G3NP3M7jRBQ04hj4G5DLF9LW0ridR+jZHKI3c5mqbSmizhPJXai81VEfCm59eFE3AYoeahtdjBSDPWUJ123BjzJMwYZMjfNE4UaxBoP+EHoKtsm5KeVIjpjAlHIi72uQC3KiLygfNA3OTGXlFR6CoG7CXRdU5CSGKIhq2xtG0Ved2cXj17l4zSIFO0K19gB7NBtRe+3qoLpuY3AK9Ydd0vbHQ46RrgMJu3MiMsJfAFH8IVIRnNcP/C87cX4vCjNldXrybw3UbZFMREDvo94mk+Cme6/GtLOmmY9gxbY0Q0HwU/FZAbkOgidYbMw8k1tSA+pZdIj1FFQGlYLTUQ8T1Rnd54lVm+NDXGlWzlIDozxrcyoEYiw0Foog+jY1yedWMEJIcKs3uLrzMoWH81vtFkl5M0lvlPZTHaBhypnDlvfFu5wmdKoELzGV1eX0kyn2az02S/1B8dmj8XYtDOZ0+9eSMqGkpNTqOrck/UohtqDpBC+CgWecwaQxS5eHM5fQ9RDja3vNTfid0Ov4IDDs69zd4cwkSAuGsqYDo6UzlBHY77j2LglZTxJIRFsSaUOr6xGaSiJIhFSQnCYA49BZPBQSKrpbFLVmLpyiW9PWDCl8Wzf0eKhYE97mZ3EJOy7xB2EZz5qIF30rV1LyRwkTnVtpEqMK0MM1vl6UBmRk1K/h75b6WhnCYaU8d5bJ12MtICYQ2Yx/MCNMcMhr6PUVHMI/KACF4JixTuCuOy0rYMVRHfLDeJ7cVOyxV8Df5WgsurkttI4kBI17jRzqVI4mgdrEP72Sj7/s/kdgQ77uf8XhwfBQUjho+TGia/TJS6oR3Z2F4hw3e9akTgBmNyv4axbqyRbqaVRNk/NU6AzGV4yAomGoHgIPyoc4MNMxMw5BeYgauqgEU3KUmAqiKonBCs0ecACtriyqLOEQWiYRJPlOBeyZrXaTFDejNnJHUsy7AWup+ajqWQlNZMOlGqXF02/Y+fKcsGgWmUxl0VTjQQZV+342gaYDABsZ90ohlEjjKBEckObtLaz17CqrLcarWiNp+WNiSAWPvxBPD+tnWiH+sfT8wR1KOW+H4eO4sKyJaJKPV7l7RB9CdpBd3sdilhd2SqXK427j90WG50+qj3EzwS2fi6E8tCD11EclZzWLVVJUdPlrTwmBhcPNTVoBLue/c+TSYkbd2vv2tnm6uZaUTXLiUzrBajQ8OrSJHLxFg9n5E8yEflOd319kZ6n4CAUmFPsDXO/jYfJx205SosOMgSDmWKKh6Hr3JesDApIaHGwG3oh6JjQTf/qPJFhvFFsEmfRW3Oa0tr5GghqVu/JJcSN7GxoXGm5oNXomFEmWcnE2e4CTyUqEP1F7EzrrEKfqCnNfT5HBldikJwyIeMakaBaFx7H8SnYHCaZRIRsoxDnIsnHq326arMkn6zIJE8EtMk8ygsOwiKPHP16O4SswzAkgR5L54eslU/YX7dxGEk+VWMm9B1w39042rM4KQ0HYzrFfeM4GsbQrmKGCpk402lpMbAyqdasaGUVsh8uBJiu5//Fj6cRQfd3G7eajx+gx69nB8u1FqmVGy2sRLB2vdNu3kG7tXsr1V5bZv+/Vjp7ymDmkZ8uY8PkKP5T+VamBOehYlEINdgdZEGlbCfMzMPoM20xZu7mmNTIgO39NkIwTjvGvDD5wrv6F4KmysTlS5ucskSs9VpV0lGeMmeJCQialeBEY1AU+uDHxoptTLSEJndIjzKGLjC2P0T+teDPa3qeZ7eLG2l5Ky9pTmRhV2am/dYQmB7RqMo18B4jGO5QQ/2+3SUw00maEQ2YWd7f3V03E4JCcfJ6SRqPtLPTLN1gzN9jDN/6ueHYiUM4dFlGDc4diOMaDrjQCmyIcVLE1rqxG7C7IcROY9abvhHX2t95RSKEV/ZYcpDy2orCQmb5jDMkvR4lAuVfizIsxd/PrNVmhSTf0qVzLSTYSeN4q4ITNNshrCAQeJ2vNRql3WpF11SFK2ISLU5Xsm2qCP7JDw6ryGyrSihUJwFlX+6LriY3g3R2dV9fCSgkbbowdhsduUzjHiJubh3yhrClu5YSUewyKEWeFInaGAe/AzAuJ1zGRubhiG86hVyR01FIiT93dsw3fZTMxVTJqGdcHmRFRqkyZ41OFFSEAsFEPE9YsGFxGICB33Rj6TB+5vifjoIGSxF00BIBJZWHjDxKZVlZMJVrbMznk3GvF7gNDYOibFCUA+4dALkDVB5FLL5XJ3cY6eeRSFFDnXbd1P92OnD5NpiACZSAO3gO8fby5cudndXV8fHh8SkqdXp6YmzCNJCxm2ACA6WDxjqz6rkLFhz0xJV5ZVV9p3X0n8uNQSrfJX5CLJ8mJBSXOqA0zHPOOQiZSjEvo4+jUkDz5dbShq2K6MCpMofzOalgwYD5qSxlbifbI6xj8UaVPQlnEzKDwd4wXEY5rQRUKsUB6TKBnFgLWRAjroi44MsjQBsQ6GxgJw/Vl8JcP7regHEPm7gUrGjd3omXAFoAxHoX+7NHAAONb9L1dkFGzBLY1MDNw+AdECWpq5vw/rY+i2sKJZgq78ZHgRNlkBcxJOHqU3FVyqVjPbr7/eGvIAJZVZIqHoCHooI66AZOjyCnp/lLVo8Ik/d2/iAIq+W9nX8OAJ6Fir7G+MwxMlSUPpkgak+DvbNF9TWmB+ETAano6d1So7AEwRqnlf4ORjUm2dPCVLV15FPX96x9/u3jCnTsK1KsnuDsSY/mnSEK+wtpWB6SZLqle41zMv3/4u9EdjqyLJgpXbalZushBwWPL9BpSYvF9CajN3tYy4PLvs5Q2t+b71tvGL166M5mm4Prp607kogxqjiIBId0945BtYigqGEUV3UCbXlos2SyveKVB+tFEz0Fj0HlZDrdv3q4WVBIw7SsqvFiY/hgIcUqQoPo0qL0u+06nYFkyRNK1wSOxEYpMk/j8/D2RpYzwA1ibZco51TxO1Rl/cneM5WfJ30wzrjn4vnGYuO1pLWtlLE+DTfqMCA6L3fVAXDPKQ00XeEGVssu3MXnGmDex/eUI2Hv1W8mVXVJ6fJWkcchck1MEaGYkHJ65XZwlyx0cN5rtWlGghGyO1TWR1g1OctuZDfxnXPhu2Gvc6XrAldPyWOMqx1K+4NuORTiasWMrmLP9lzYlR1obzgpKsg4mSexPYVglBUM3geXzpQxdA2Zvh8oNxm9n0op0uCUmOd2AoaL8TxsU7T7xOHKmG5n22sH06w0pleuzCLIJ+v1si6mm3Wbsq3Z4f7124Goc7NYrKUwHm9k9u0T4ZUY0tuh3rZgabVzeYxtRu0Nngx2ytTw3UnRvbqtnL2Uv2NJLLjw9MCtrwYUyQGkzmy3p+8sT975igyK3Wl+qpV4ZGeAQ5kfmq2CcX6ccx0psnEMnMf8dywahLqp7SxnRhGzbJ3FcfDDaL19ZYZZQOLn+Av+sJARpWa/jWUbqQbbRALqGhWWmYXDKIMzlpVFXpVpJFh47rPAZFy23sl21iQ20VwLVWoaNynuuMkNVDKDsk1fpI/zUvylc5Glv5woZdyWCIVsNy0L6boyxlhx5pi26om9lqGchnLJkVhp1QuI8Ohtu2aF4FBHL4ZpuBZaJyJR5TJztxKvNNXJ8aVWtL7/Jq7PF7y9KNNx06gM2l7tblhWkD60yAiOdv6O6QuGY7qR5FAk//vH6dvsZCeNej0tV33wek0DpDri+oISbrREbn+zWXi/JGSNCC1wYutmYW4alWRFr3UQRO4YaERAqnF+fftqLu5w7A62pQlayJ6WCp/qnnaRqfr2wHG3yJmRipW9pvPq1bm+T63EW+eztw9TE6nqeh89jgiEVhPCODLTTbugYMOzmlgjshaiH5QJhbJM20ev66w7QEKcPwIbihiCns7p5cakZ/tK9vE0quy80RVFEmTBVFHWPntKFDJqIk2zqFKamMTu6211RiBaFLfyTNab+QYMzhsXAYSiCz1UcWp5zSpRI0ELBTYtxu61sESYz8PDUuyE0iMxAOLngCYN+58n4IsGQZfdyG76hC/DxqVHA13t+XsBMgWE2g3+g6zY+dBi2RsZsVN902zv6TjctAQS+1l6XpfL8JsH9tJ4L/IUKuuraNm/OSz8446xiB6ZWEOnFrPJy8qu9rK+vYhCgEGMP4oWl0BJ/On4qUfYjRd3eDYnLF3L0Ge+fGJy37a9J6fmygTRn4jHKLoZ7s9fOxZIWdPApFQnjZMkUqkDrmrey/3D4x82bK+HCxMQAAwp6AFSQMTWjct6txZX+HNmoj4wFb/1ROWjR/WvO0d+cn1gz9t7esshKMibst47YGg2zGGA7tAAGrAfylqNbepYL47PDnAVjU1CM7vNkl9HFnckvld18OEj2ywOAcDUnPdc8M9hWmTqxRO9Au9X4aoPVh/fKRG33Sdl3NyI9OVTI8ZIQ3Fj9VrdMLAU42sFGjKmBgN9ogBrRniVaWKoz8rs4Z51orE4TtCs/JG2LnIJAJs0hNcku+st+hP/if/ea97zmn2/Ldn+zv287bUyX8w2zu05W6B0GydNP9tAyEY4nabgXJ63bvtuWYbg/a335g9h6R02C/Y3S3+S+BJd12RJCKrTNm69WbAjqM/6tpqljRze+q9vAN3/c/hpc/LPNrC/ORhdv1IiYZDsD7KjD+n7oz427KzNKeSP10+SDhCObz4tf/YrJydPZA/8p97Cxt/DiyYYIIpz2Fuboxd3cdxws0Qv2jGF9lg4BHzCGaq76Pl+QOKEQcx4mERxJJUSA+ONh2BwMeE6g8Se9OaUdGnY0WFc1LSTb+5aUusIDFIK2rxF1LuvbR/HrUHmUl48fK2U5nIDIolEL1wcNk2ncicpzqg+hJbGizAWfevuoQ3BkMGaBWclJARmXwqRDDs+1RYhgPn7SdRA+Mj7+bv7Jp9B6f1MNZxxrk/NJ/lqlEGDpAjYCFaZxjfs7bsC8dN+ef59M/4fgQ38tOMcHPzDFttdgfCA28V4JQf+xf/P7R4ndJ34iEFchqHlRACHRpPJ/svlNTmoOevmhvJszL5oR5NZXhRSL3CPsC6HaiWCwzfkBg30z7qdG8I5zfmrZr5GCb+gEEiPW0u1q82OPtLAHuxaTtDO0KkbiWQmA4vk0mP00aofAf3ftxX5xYXZQ/e5T7HsNQO5IqbgE+wyYTnJt56oT77Z2brJtRW3trZvxjmuj9ODkVCOI/wrOaD4c1+vxIiYHn3aXcCX74gnHrgDA8iyvPAOQmrsxgfh0uU+lrjK5yUAJUf4u7sI9HDIKCUYZ8Ko55q6LvMiL0e1Y3/xpyFj4kpKiQMjgBR7VSsCE5uczgk+jbbEJplwdvEWRZvlwmYqGiOZ9hJmTMjlTmHtyiEt/nPcnad+/y5koSagg3Sm02VQDBgB+vW5IDepTM4rUNnba+pWcFN1WUS+ESYoXB/nTf4d2ZtdX75ZgSKkDlW4vPoGUNacCyiFQsVJw0XDaeKhgtEjUBpHWYWG1m0tVcNybJs1ZHtdPwjd4umAY6PiYTDuBEKp6kNQPzvd0rpafAtqMYnmJxfk8ZCg9diqYImy4O1B41/hSq06Lk/YGc8l5A3fl8uFjUJSdlufUI7DwQieHHR2imAbfuaJqbP6+4eExs6a1tnxaE7LLo3xq0cnU0xog4F23pOQUadCQqmEIGXCOQn1hSiTLhEKk2h8ckGEh6gwQ2QjS9gFL+TJX4dzHaU8WPJ26S6tKU85Y+43OS7ftr1Z6ul0MUe1pyUogb/YcunYvn0M2fqOnbt4kYdgqX6e3dKg4CFvxNyz0yMVX5G8JQCwXherFRMZTnCwAHNG+wGMHSJ/MC3Yt1SWKXGUxhVnmb4zh8pfM5bFpSwv5vKCXHXvSmWiAYHWpiDE2TddSyYP/ax5d4dwnbHK+/7ffokS8OWanfsZAPnLDV1l3krk6tfksPiM4Capx8ldXTE2xI0mJyU1ZwsLhmpDl6IR3ZmhFmK4RGvy3SqZEwjcnf4fJXDhPoX7Ue+vBnCJIyhhtkv4BeqNHiNWo4nOSoBodCKaY1rp5lcx4bcTzMEcBz99TH70hWnAXP/M5jZ6Wh06fg8ct5x0/HWoWEjHA9J9ixmAOFQRpyJTPqbmEg9Hr3DZS8MX5l4M06rgP1uNXMI0us62Bb5pT7qrXnqCwjNTC6PmuJkuNotJTkwBS1llGuTvpCknPMLPldbTtKQooX5stz5UPcZY3Mp2PemwLJwl+qXJS1HBNrC1rRieEqNeq24fKdQPPjxXdaFFXEcD1oMxQmB2K8ErkzENEj8jUDGmrvzhlhDOiuVWIGQ8zd4vb6+Cd8UOsMmcjPi7Yt8CVP1LJ9VsUjRxSPj3O8X15X2aOBJ0kLtN/r3Sm05fK1NZlEuzSqNATO/qZoKkiedM5PbWMRbxIONjiaOEfE60ZEeNCofAtpLJjD4JBG5C648mMwjjuwZvwItJ9SKEaL5t5OlfQ3nTFGHwOsdquo03MJrEfQ4Phz1GtkzZtCp3uG4CQUlGk2gpyyVWwgnyFWk0m71wsiS28VbKKVvIKSVCitQqUvroQObzBofo904MF0sh+Fm7IN7mT5p4OT4Ccvhs9FMw0vy9fxBesZRkkMZ21C1JCfs+47SGUAqsdpXLKgZLTQUCkPK0Gk3me/PJqEyKXNDwVTAGtSGlyJhpgIvHrjr9YLZ8R0089ntNlkRJM2vFjY6OhBIbM4JwGOWVYgI1RthOVH4Wi1imtN95H0PjucONpxADZwhIUiMA1AoICCJ3VfxC3bO3DUMG7GBotzJVbU9537uSPaPgHFaOtUSXU00bFXScVXJWj13fmBqbnw7BJB4nGC7FP6vF9Vwoh7RpJcSfeb20Hmkh9RoKQiZkixm/S6snQ9KNG1UyZ0KmtH3VnF/7O9pfGk0Mb/cYQZakzD7R7XdIDMcaMvDcVPvIDcJ0SYjbYTfpm1xxGwqUm1SURdrsL0hH5WoDiDn8NST/MX+pdO3kzxbShXC7tYpupTYKsqFxbp08DAuAfBgGZTJCE5Eq6ozgtPQdtdSZ802taJG87txfeEwVmpi+6RRWVeS3ROEVc7RUEqvwf/LUAa8peK88U+RCcACLLuXmP+Bi5yfNJPz7kwwZsRARFs7eRT1WMN/icYbnyauHGm+19u/pFfs2uZF+5ZWc6RB1SPx2BAHE0LP1nF3L0flfYdxPAHw6Y3kdAF/9IA6UhHr3vgsBCDAABL8Im+feG4zGf/SsIPCfwkraJCRrHHRkuNlNm9Ncmg836jPTF3QZJCtDhmYeUVkBTy086BaA0XBj9dMYg7dVTfjEG2bG6hjwHm+C58BuOjperscU4zhe7+AnOgpbQUnbOsSovwC00430tgo6Gw8KH1NtoBYXgjHyD1IeRIsJBT1of0vomVkAnbUGYV0R+RWbnCM62v83O5ajD8JNX8MNLBSfxhv12CYH7yULFGPsuV+5ES1Ssp5f6CLyaxGi6QFjHeBCIAJxTUHYG0CtFNJovk9uhKA66GwcPDEXSVLwZQJlsyHFRUpl6P1L0uak1XVwVwD+gJJIjwxIeyIvaZAIyRFY3V6nOpizHmK2linjsOWVql9ziLodlrwEk7aCCl3OgbgRkNx7NzN1eRVEhv4bZT7C15P1Zq85RIHf4gYrkA2apoiuhqjdMOpamZwGUj8EbwsgJiWcYxXjvYWwp2zg9J9QLtLNckCdYLUjNMRDUltkIrGSojvghuBB8TTCE1F6B36whjGRxNxylRC5E9HdDEedhN5Oh2gB2bER9noKorsbGk2CyH31ACKfkIzQ0JFl1Z4FY3eBt2NB6QckCUlRAYLswMHVt7AKuOMIRP3JWANpYJ5IyDmazAt3DrmYRKvsr+iZB1MS1dyQFICSVMMymV0CkJyES5oERPZiacdzpdUphud7p5HWT52OSbm40NNhv3DpdAYMdvikND29N01Q5GXSKZJc22nEqet0ZI1gD1dNwK8DoTMgycrOCBmNnVGiTOqMkStAxl39ccJc3cmkq5JMuVqRaVcZmePKkhlXEudp/fCfxFGixIrgI5wmsx7x1OlFuwprUJm2KzGGjsCp39xUknixfBiJEs7fy3QQIEIIsHVG+mPKgK30hCDBFnNl7Hz0+IsXHAoIJduKWgi/mlVBs5OWIiBPxhvjaNHSxgE/scACkCR5rRZO3i0OapjTzFgx0kl+9TE+grC5+hTHf+5RjxODEgNyrZm/UezUkGLtraNEElRKQ0cX8x06BIoXhew47hRp2MxoYKDRNlRPoEGpgyI9m3ZHOHEqz1I/f73IrNjTrpe014JQSjy12JJPTZCdJ/jUBBk2toFoySYskCZI3xDWK66cEgHHZzopQ8lQya+c5kXpASmqzVcrSLbKAClENU7hS34aNYLChozXwoWsjg84g7fcRzIFrbNJSCnEv7/Q03sQdQS08mHATPB12xR3rCcm0UbCTZLaTZo2Q4qCkson5sxb+KULb3qpqZSctyTIigtecYDBH1R+IkN7l60Jtk6TnYPTb3QFIMPqCxUpQrUgM1HMbbMQ3ZZgzE88eGorD8VLkBigQWEdQP8Sh3fmcUnsJUuVJkWNhdpV2EfmyEmxGi4yZBmy+Cc+rLSrT4MKu7GN5ZdJ5H4ZwzNjYqVIgSKKKqa4EkoqpbRylBHhpxX9TSKyKKKKJroYYooltjjiiie+BJzxlf+pV5VEEgNRG0klkxwCHOU4XoDmOsImPVCIgYBcZVFICd4hnYzQkWQWb/qLbQxVl249erW4Ych9GOK0hOQ0BU456bTcyEpNk015cOrIMlcQ+dNHHiaIjwupcS3qeR+D74eUUnoGRiZmFlY2dg5OLm5lreV3xnXPPfbEi+gQ3w1ZHyGEyP8UxSXJ9pY4SmSIon61HW7ZxrQ5U7FRkQFnlfjEMQm/DdogE3GboxGKcEiCpi0uJAltAh94Gm3pHni6LTIkUiJYwl/dWMSH6BwMISTaEIUSIUQJCpEWhggo5M6jEEEihChBIfw1kCHQOQgEBE5GQAkCAgLSIiBwQKcREFCHBnW3bcKlf5iBvqXzK7ngEq6DvtuU/xOfoN9/Bzg85i+DsSGZZw/87/ANYP/vfgLYjecjorc2GT/lsAneEnuWSKREEwTcFD4oO2iY7+PZt+qG/gVf7o3wbWl+lPiEh2sZ3Ig3cwsZHxLuH5jWZmdUVNj/sw/MJOj9o+L/i33mnB5cbq1rDU//XR38Ra5l+l3yl9UAAA==';
function ladeSchrift(){
  try{
    const f = new FontFace('Bricolage Grotesque', 'url(data:font/woff2;base64,'+SCHRIFT+')', {weight:'200 800', style:'normal'});
    document.fonts.add(f); f.load().catch(()=>{});
  }catch(e){}
}
class LogbuchApp extends HTMLElement{
  connectedCallback(){
    if(this._i) return; this._i = 1;
    ladeSchrift();
    const root = this.attachShadow({mode:'open'});
    root.innerHTML = '<style>' + PALETTE_CSS + CSS + EXTRA_CSS + TAP_CSS + GYM_CSS + INTRO_CSS + MARKT_CSS + '</style>' + MARKUP;
    run(root);
  }
}
function run(root){

/* ---------------- Speicher ---------------- */
const KEY = 'logbuch.v1';
const Store = {
  async load(){
    try{
      if(window.storage){
        const r = await window.storage.get(KEY);
        if(r && r.value) return JSON.parse(r.value);
      }
    }catch(e){}
    let l = null;
    try{ l = localStorage.getItem(KEY); }catch(e){}
    if(!l) return null;
    try{ return JSON.parse(l); }
    catch(e){ keepBroken(l); return null; }
  },
  // Gibt zurueck, ob wirklich geschrieben wurde. Frueher wurde ein volles
  // Speicherkontingent stillschweigend verschluckt — die App meldete "gespeichert",
  // obwohl nichts ankam. In einer Tracking-App ist das der teuerste Fehlertyp.
  async save(d){
    const s = JSON.stringify(d);
    let ok = false;
    try{ localStorage.setItem(KEY,s); ok = true; }catch(e){}
    try{ if(window.storage){ await window.storage.set(KEY,s); ok = true; } }catch(e){}
    if(ok) fehlerBis = 0;
    else { try{ toast('Speichern fehlgeschlagen — bitte Backup exportieren', true); }catch(e){} }
    return ok;
  }
};

// Beschaedigten Stand beiseitelegen, bevor der naechste Speichervorgang ihn
// ueberschreibt. Sonst waere nicht mehr zu retten, was noch lesbar ist.
function keepBroken(raw){ try{ localStorage.setItem(KEY+'.defekt', raw); }catch(e){} }

const DEFAULT_EX = ['Bankdrücken','Schrägbankdrücken KH','Kniebeuge','Kreuzheben','Rudern vorgebeugt','Latzug','Schulterdrücken KH','Beinpresse','Bizepscurls KH','Trizepsdrücken Kabel'];
// Mitgelieferter Katalog. Er steht nur im Code: in db.exercises (und damit im
// Backup) landet eine Uebung erst, wenn sie ausgewaehlt wurde.
const KATALOG = {
  'Brust': 'Bankdrücken|Bankdrücken KH|Bankdrücken Multipresse|Negativbankdrücken|Schrägbankdrücken|Schrägbankdrücken KH|Schrägbankdrücken Multipresse|Brustpresse Maschine|Schrägbrustpresse Maschine|Butterfly Maschine|Fliegende KH|Fliegende am Kabel|Liegestütze'.split('|'),
  'Rücken': 'Kreuzheben|Rudern vorgebeugt|Rudern KH einarmig|Rudern am Kabel|Rudern Maschine|T-Bar-Rudern|Rudern mit Brustauflage|Latzug|Latzug eng|Latzug neutral|Latzug einarmig|Klimmzüge|Klimmzüge eng (Untergriff)|Klimmzüge mit Unterstützung|Überzüge am Kabel|Überzüge KH|Hyperextensions|Shrugs KH|Shrugs LH'.split('|'),
  'Schultern': 'Schulterdrücken LH|Schulterdrücken KH|Schulterdrücken Maschine|Arnold Press|Seitheben KH|Seitheben am Kabel|Seitheben Maschine|Frontheben KH|Reverse Fly KH|Reverse Butterfly Maschine|Face Pulls|Aufrechtes Rudern'.split('|'),
  'Beine': 'Kniebeuge|Frontkniebeuge|Kniebeuge Multipresse|Goblet Squat|Hackenschmidt-Kniebeuge|Bulgarische Kniebeuge|Beinpresse|Beinstrecker|Beinbeuger liegend|Beinbeuger sitzend|Rumänisches Kreuzheben|Rumänisches Kreuzheben KH|Sumo-Kreuzheben|Ausfallschritte KH|Ausfallschritte gehend|Step-ups|Hip Thrust|Glute Bridge|Kickbacks am Kabel (Gesäß)|Abduktoren Maschine|Adduktoren Maschine|Wadenheben stehend|Wadenheben sitzend|Wadenheben Beinpresse'.split('|'),
  'Bizeps': 'Bizepscurls LH|Bizepscurls SZ|Bizepscurls KH|Bizepscurls am Kabel|Hammercurls|Schrägbankcurls KH|Konzentrationscurls|Preachercurls SZ|Bizepsmaschine'.split('|'),
  'Trizeps': 'Trizepsdrücken Kabel|Trizepsdrücken Seil|Trizepsdrücken über Kopf am Kabel|Trizepsdrücken über Kopf KH|French Press SZ|Skull Crusher|Enges Bankdrücken|Dips|Dips Maschine|Trizeps-Kickbacks KH'.split('|'),
  'Bauch': 'Crunches|Crunches am Kabel|Bauchmaschine|Sit-ups|Beinheben hängend|Beinheben liegend|Plank|Seitlicher Plank|Russian Twist|Ab Wheel|Mountain Climbers|Käfer (Dead Bug)|Holzhacker am Kabel'.split('|')
};
const KAT_GRUPPE = Object.fromEntries(Object.entries(KATALOG).flatMap(([g,l])=>l.map(e=>[e,g])));
const DEFAULT_MEALS = ['Frühstück','Mittagessen','Abendessen','Snack'];
const DEFAULT_GOALS = {sessions:3, setsPerMuscle:10, kcalTarget:2200, proteinTarget:150, restSec:120};
// RIR = Wiederholungen in Reserve. Bewusst RIR statt RPE: leichter zu schaetzen
// und ohne Umrechnung im Kopf. 0 = nichts mehr gegangen.
const RIR_MAX = 5;
// Zielpause pro Uebung, sonst der globale Wert aus den Zielen.
function restTargetFor(ex){
  const per = (db.exRest||{})[ex];
  if(per>0) return per;
  return (db.goals && db.goals.restSec) || 120;
}
// Umfaenge: Schluessel in db.body[].meas, Reihenfolge = Anzeigereihenfolge.
const MEAS_SITES = [
  {k:'waist',  label:'Bauch',    color:'var(--ink)'},
  {k:'chest',  label:'Brust',    color:'var(--blue)'},
  {k:'arm',    label:'Oberarm',  color:'var(--teal)'},
  {k:'thigh',  label:'Oberschenkel', color:'var(--ochre)'},
  {k:'hip',    label:'Hüfte',    color:'var(--mc)'},
];
// Trainingspause: ab hier gilt eine Luecke als Pause und nicht als Rhythmus.
const PAUSE_MIN_D = 14;

/* Phasen-Modell: Nutzer wählt Phase + Intensität in der App.
   delta = kcal/Tag ggü. dem geschätzten Erhaltungsbedarf. */
const CUT_LEVELS = [
  {id:'sanft',     delta:-300, label:'Sanft',     prog:'~0,27 kg/Woche', fx:'kaum Muskelverlust, Training bleibt stark, gut durchzuhalten. Langsam.'},
  {id:'moderat',   delta:-450, label:'Moderat',   prog:'~0,41 kg/Woche', fx:'geringes Muskelverlust-Risiko bei genug Protein, leichter Hunger.'},
  {id:'zuegig',    delta:-650, label:'Zügig',     prog:'~0,59 kg/Woche', fx:'spürbarer Hunger, Leistung kann sinken, mehr Muskelverlust-Risiko.'},
  {id:'aggressiv', delta:-800, label:'Aggressiv', prog:'~0,73 kg/Woche', fx:'hoher Hunger, deutliches Muskel-/Leistungsrisiko. Nur kurzfristig.'},
];
const BULK_LEVELS = [
  {id:'lean',      delta:200,  label:'Lean',      prog:'~0,18 kg/Woche', fx:'minimaler Fettaufbau, recomp-nah. Langsamer Aufbau.'},
  {id:'standard',  delta:300,  label:'Standard',  prog:'~0,27 kg/Woche', fx:'solider Aufbau bei vertretbarem Fettanteil.'},
  {id:'aggressiv', delta:450,  label:'Aggressiv', prog:'~0,41 kg/Woche', fx:'schneller Aufbau, mehr Fett, danach musst du länger abnehmen.'},
];
const DEFAULT_NUTRITION = { phase:'maintain', cutLevel:'moderat', bulkLevel:'standard', mode:'auto', manualKcal:null };

// Vollstaendiger Startzustand. Eine Quelle fuer Init UND Zuruecksetzen — vorher
// setzte "Alle Daten loeschen" nur vier Felder und die App stuerzte danach ab.
function freshDb(){
  return {exercises:[...DEFAULT_EX], workouts:[], body:[], splits:[], exGroups:{}, exNotes:{},
          customBarcodes:{}, heat:{}, exRest:{}, savedMeals:[], sex:'m', age:null, height:null,
          mealTypes:[...DEFAULT_MEALS], goals:{...DEFAULT_GOALS}, foodFav:[],
          nutrition:{...DEFAULT_NUTRITION}, ui:{theme:'auto'}, lastExport:null};
}
let db = freshDb();

// Macht aus fremden oder alten Daten einen vollstaendigen, startfaehigen Zustand.
// Eine Quelle fuer Start UND Backup-Import. Eintraege, an denen das Rendern
// abstuerzen wuerde, werden ausgelassen und gezaehlt.
// Sicherheit: Zahlen und IDs landen an vielen Stellen ungefiltert im HTML. Hier
// ist die Grenze, an der sie wirklich zu Zahlen und harmlosen IDs werden.
// Freitexte (Namen, Notizen) bleiben unveraendert, die laufen ueber esc().
const NUM_SET  = ['w','r','rir'];
const NUM_DAY  = ['weight','steps','kcal','protein','fat','carbs','water'];
const NUM_MEAL = ['kcal','protein','fat','carbs','salt','fiber','g','k100','p100','f100','c100','s100','fib100'];
const NUM_CART = ['kc','pr','ft','cb','salt','fib','g','k100','p100','f100','c100','s100','fib100'];
const NUM_PROD = ['kc100','pr100','ft100','cb100','s100','fib100','serving'];
const NUM_GOAL = ['sessions','setsPerMuscle','kcalTarget','proteinTarget','proteinPerKg','restSec'];
// Ohne Mahlzeiten heisst eine 0 "nichts eingetragen", sonst zaehlt der Tag als
// Fastentag in den Bedarf. Importierte Summen sind groesser als 0 und bleiben.
function ohneLeereSummen(e){
  if(e.meals && !e.meals.length) for(const k of ['kcal','protein','fat','carbs']) if(e[k]===0) delete e[k];
}
function normalizeDb(d){
  let skipped = 0;
  const toNum = v => typeof v==='number' ? (isFinite(v)?v:null) : typeof v==='string' ? num(v) : null;
  const nums = (o, keys) => { const e={...o}; for(const k of keys) if(e[k]!=null) e[k]=toNum(e[k]); return e; };
  const numMap = o => { const e={}; for(const k in o){ const v=toNum(o[k]); if(v!=null) e[k]=v; } return e; };
  // Gleiche fremde ID → gleiche neue ID, damit Einheiten zusammenbleiben
  const ids = new Map();
  const safeId = v => {
    if(v==null || v==='') return v;
    const s=String(v);
    if(/^[\w.:-]{1,64}$/.test(s)) return v;
    if(!ids.has(s)) ids.set(s, uid());
    return ids.get(s);
  };
  const withId = o => 'id' in o ? {...o, id:safeId(o.id)} : o;
  const isObj = x => !!x && typeof x==='object' && !Array.isArray(x);
  const obj = x => isObj(x) ? x : {};
  const list = (a, ok) => {
    if(a==null) return [];
    if(!Array.isArray(a)){ skipped++; return []; }
    return a.filter(x=>{ const g=ok(x); if(!g) skipped++; return g; });
  };
  const isStr = x => typeof x==='string';
  const strs = (a, std) => { const l=list(a, isStr); return l.length ? l : [...std]; };
  const workouts = list(d.workouts, w=>isObj(w) && isDay(w.date) && isStr(w.exercise)
    && Array.isArray(w.sets) && w.sets.every(isObj)).map(w=>{
      const e = {...withId(w), sets:w.sets.map(s=>nums(s, NUM_SET))};
      if('sessionId' in e) e.sessionId = safeId(e.sessionId);
      return e;
    });
  const body = [];
  for(const b of list(d.body, isObj)){
    // Frueherer Excel-Import machte aus der Tageszahl 45992 das Jahr 45992
    const m = /^\+0(\d{5})-01$/.exec(b.date);
    const date = m ? excelDay(+m[1]) : b.date;
    if(!isDay(date)){ skipped++; continue; }
    const e = {...nums(b, NUM_DAY), date};
    if(e.meals!=null) e.meals = list(e.meals, isObj).map(x=>nums(withId(x), NUM_MEAL));
    ohneLeereSummen(e);   // Altlast: geloeschte Mahlzeiten hinterliessen 0 kcal
    if(e.meas!=null) e.meas = numMap(obj(e.meas));
    const da = m && body.find(x=>x.date===date);
    if(da){ for(const k in e) if(da[k]==null) da[k]=e[k]; }
    else body.push(e);
  }
  // Zielsaetze und -wiederholungen je Uebung: {Name:{s,r}}
  const ziele = o => { const e={}; for(const [k,v] of Object.entries(obj(o))){ const s=toNum(obj(v).s), r=toNum(obj(v).r);
    if(s>=1 && s<=12) e[k]={s:Math.round(s), r:r>=1 && r<=100 ? Math.round(r) : null}; } return e; };
  const splits = list(d.splits, s=>isObj(s) && Array.isArray(s.days)).map(s=>({...withId(s),
    days: list(s.days, isObj).map(t=>({...withId(t), ex:list(t.ex||t.exercises, isStr), ...(t.ziel ? {ziel:ziele(t.ziel)} : {})}))}));
  const customBarcodes = {...obj(d.customBarcodes)};
  // Altlast: "Frei eintragen" speicherte das Klick-Ereignis als Barcode
  for(const k in customBarcodes) if(k.startsWith('[object ') || !isObj(customBarcodes[k])) delete customBarcodes[k];
    else customBarcodes[k] = nums(customBarcodes[k], NUM_PROD);
  const exGroups = {...obj(d.exGroups)};
  for(const k in exGroups) if(!GROUP_ORDER.includes(exGroups[k])) delete exGroups[k];
  const nutrition = nums({...DEFAULT_NUTRITION, ...obj(d.nutrition)}, ['manualKcal']);
  if(!['maintain','cut','bulk'].includes(nutrition.phase)) nutrition.phase = DEFAULT_NUTRITION.phase;
  if(nutrition.mode!=='manual') nutrition.mode = 'auto';
  const goals = nums({...DEFAULT_GOALS, ...obj(d.goals)}, NUM_GOAL);
  for(const k in DEFAULT_GOALS) if(goals[k]==null) goals[k] = DEFAULT_GOALS[k];
  return {skipped, db:{...freshDb(),
    exercises: strs(d.exercises, DEFAULT_EX), workouts, body, splits,
    exGroups, exNotes:obj(d.exNotes), customBarcodes, heat:numMap(obj(d.heat)), exRest:numMap(obj(d.exRest)),
    savedMeals:list(d.savedMeals, m=>isObj(m) && isStr(m.name)).map(m=>({...withId(m), items:list(m.items, isObj).map(x=>nums(x, NUM_CART))})),
    sex:d.sex==='w'?'w':'m', age:toNum(d.age)||null, height:toNum(d.height)||null,
    mealTypes:strs(d.mealTypes, DEFAULT_MEALS), goals,
    foodFav:list(d.foodFav, isObj).map(f=>nums(f, NUM_PROD)), nutrition,
    ui:{theme:'auto', ...obj(d.ui)}, lastExport:isDay(d.lastExport)?d.lastExport:null}};
}

/* ---------------- Helfer ---------------- */
let macroMore = false;   // "Mehr anzeigen" in der Makro-Karte (Ballaststoffe/Salz)
const de = n => Number(n).toLocaleString('de-DE');
// Anzeige immer in deutscher Schreibweise: Komma, Tausenderpunkt, echtes Minus.
const nf = (n,d=1) => Number(n).toLocaleString('de-DE',{maximumFractionDigits:d}).replace('-','−');
const nfs = (n,d=1) => { const t=nf(n,d); return (Number(n)>0 && t!=='0' ? '+' : '')+(t==='−0'?'0':t); };
// Rohtext aus einem Zahlenfeld ("102.5") fuer die Anzeige
const komma = v => String(v).replace('.',',');
const dec1 = n => Number(n).toLocaleString('de-DE',{minimumFractionDigits:1,maximumFractionDigits:1});

const $ = s => root.querySelector(s);
const $$ = s => [...root.querySelectorAll(s)];
const iso = d => new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
let TODAY = iso(new Date());   // wird bei Tageswechsel nachgezogen, siehe refreshToday()
const isDay = s => typeof s==='string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(new Date(s+'T12:00:00'));
// Excel zaehlt Tage; 25569 entspricht dem 01.01.1970.
const excelDay = n => new Date((Math.floor(n)-25569)*864e5).toISOString().slice(0,10);
const fmtDate = s => { const [y,m,d]=s.split('-'); return `${d}.${m}.${y.slice(2)}`; };
const num = v => { const n = parseFloat(String(v).replace(',','.')); return isFinite(n)?n:null; };
// Epley. Zwei Korrekturen gegenueber der reinen Formel:
// bei einer Wiederholung IST das Gewicht das 1RM (Epley wuerde +3,3 % draufgeben),
// und oberhalb von 12 Wiederholungen driftet die Formel stark nach oben — dort
// wird gedeckelt, sonst ergibt ein 20er-Satz einen Fantasiewert.
const E1RM_MAX_REPS = 12;
const e1rm = (w,r) => {
  if(!(r>0)) return 0;
  if(r<=1) return w;
  return w*(1+Math.min(r,E1RM_MAX_REPS)/30);
};
const round = (n,d=1) => Math.round(n*10**d)/10**d;
const uid = () => Math.random().toString(36).slice(2,9);
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');

// Ein Speicherfehler bleibt stehen: die Erfolgsmeldung des Aufrufers darf ihn nicht
// ueberdecken. Aufgehoben nach Ablauf oder sobald wieder gespeichert wurde.
let fehlerBis = 0;
function toast(msg, fehler){
  if(fehler) fehlerBis = Date.now()+2200;
  else if(Date.now()<fehlerBis) return;
  const t=$('#toast'); t.textContent=msg;
  // In offenen Fenstern liegen unten die Hauptknoepfe: Meldung dann oben zeigen
  t.classList.toggle('oben', $$('.pickov,#trainOv').some(o=>o.style.display && o.style.display!=='none'));
  t.classList.add('on'); clearTimeout(t._x); t._x=setTimeout(()=>t.classList.remove('on'),2200); }

// Aufwaermsaetze zaehlen nicht als Trainingsreiz: nicht ins Volumen, nicht in
// den e1RM und nicht gegen das Wochenziel pro Muskelgruppe. Altbestand ohne
// das Feld gilt als Arbeitssatz.
const isWork = s => !s.warm;
function workSets(w){ return (w && w.sets ? w.sets : []).filter(isWork); }
function sessionStats(w){
  const sets = workSets(w).filter(s=>s.w!=null && s.r!=null);
  const vol = sets.reduce((a,s)=>a+s.w*s.r,0);
  const best = sets.reduce((a,s)=>Math.max(a,e1rm(s.w,s.r)),0);
  return {vol, best, n:sets.length};
}
function linSlope(pts){
  const n = pts.length; if(n<2) return null;
  const mx = pts.reduce((a,p)=>a+p.x,0)/n, my = pts.reduce((a,p)=>a+p.y,0)/n;
  let nu=0, de=0;
  for(const p of pts){ nu += (p.x-mx)*(p.y-my); de += (p.x-mx)**2; }
  return de===0 ? null : nu/de;
}

// Gewichtstrend in kg pro Woche, nach Datum gerechnet. Frueher wurden die letzten
// 7 Wiegungen gegen die 7 davor gestellt — wer nur jeden zweiten Tag wiegt, bekam
// damit etwa den doppelten Wert. Gleiches Fenster wie beim Erhaltungsbedarf.
function weightTrend(ws){
  const tag = s => new Date(s+'T12:00:00').getTime()/864e5;
  const pts = ws.map(x=>({x:tag(x.date), y:x.weight})).filter(p=>p.x > tag(TODAY)-EMP_WINDOW_D);
  if(pts.length<3 || pts[pts.length-1].x-pts[0].x < 7) return null;
  const m = linSlope(pts);
  return m==null ? null : m*7;
}
// Bringt die Veraenderung dem Ziel der Phase naeher? 'gut', 'weg' oder '' (egal)
function trendArt(delta){
  const ph=(db.nutrition||{}).phase;
  if(ph==='cut')  return delta<-0.05 ? 'gut' : delta>0.05 ? 'weg' : '';
  if(ph==='bulk') return delta>0.05 ? 'gut' : delta<-0.05 ? 'weg' : '';
  return Math.abs(delta)<=0.2 ? 'gut' : 'weg';
}

/* ---------------- Ernährung: Phase → Kalorienziel ---------------- */
// Geschätzter Erhaltungsbedarf aus Gewichtstrend + Ø-kcal (7700 kcal ≈ 1 kg).
// Gibt null zurück, wenn zu wenig Daten (kein Fantasiewert).
// Mindestdatenlage, ab der der empirische Wert belastbar ist. Darunter ist der
// Gewichtstrend reines Rauschen (Wasser/Darminhalt schwanken um ±1 kg am Tag).
const EMP_MIN_WEIGHTS = 10, EMP_MIN_SPAN_D = 14, EMP_MIN_KCAL_DAYS = 7;
// Auswertungsfenster. Gewichtstrend und kcal-Schnitt MUESSEN aus demselben
// Zeitraum stammen, sonst wird eine alte Phase gegen eine neue gerechnet.
// Frueher lief beides ueber die gesamte Historie: bei langer importierter
// Gewichtsreihe und kurzer kcal-Reihe lag der Erhaltungsbedarf um mehrere
// hundert kcal daneben. 28 Tage sind der Kompromiss aus Rauschunterdrueckung
// (Wasser, Darminhalt) und Aktualitaet.
const EMP_WINDOW_D = 28;
function empWindow(){
  const T = s => new Date(s+'T12:00:00').getTime();
  const from = T(TODAY) - (EMP_WINDOW_D-1)*864e5;
  const rows = bodySorted().filter(x=>T(x.date)>=from && T(x.date)<=T(TODAY));
  const ws = rows.filter(x=>x.weight!=null);
  // Der heutige Tag ist noch nicht fertig gegessen und wuerde den Schnitt druecken.
  const kd = rows.filter(x=>x.kcal!=null && x.date<TODAY);
  const span = ws.length>1 ? Math.round((T(ws[ws.length-1].date)-T(ws[0].date))/864e5) : 0;
  return { ws, kd, weights:ws.length, kcalDays:kd.length, spanDays:span };
}
function empiricalCoverage(){
  const w = empWindow();
  return { weights:w.weights, spanDays:w.spanDays, kcalDays:w.kcalDays, windowDays:EMP_WINDOW_D,
           enough: w.weights>=EMP_MIN_WEIGHTS && w.spanDays>=EMP_MIN_SPAN_D && w.kcalDays>=EMP_MIN_KCAL_DAYS };
}
function estimateMaintenance(){
  const w = empWindow();
  if(!empiricalCoverage().enough) return null;
  const slope = linSlope(w.ws.map(x=>({x:new Date(x.date+'T12:00:00').getTime()/864e5, y:x.weight})));
  if(slope==null) return null;
  const kcAvg = w.kd.reduce((a,c)=>a+c.kcal,0)/w.kd.length;
  const bal = slope*7700;   // kcal/Tag Ueber- bzw. Unterschuss (7700 kcal ~ 1 kg)
  return kcAvg - bal;
}
// Fallback, solange die Messdaten nicht reichen: Mifflin-St-Jeor (BMR) mal
// einem Aktivitätsfaktor aus den Schritten. Reine Schätzung — sobald genug
// gemessen ist, gewinnt immer estimateMaintenance().
function latestWeight(){
  const ws = bodySorted().filter(x=>x.weight!=null);
  return ws.length ? ws[ws.length-1].weight : null;
}
function bmrMifflin(){
  const w = latestWeight(), h = db.height, a = db.age;
  if(!w || !h || !a) return null;
  return 10*w + 6.25*h - 5*a + (db.sex==='w' ? -161 : 5);
}
function activityFactor(){
  const st = bodySorted().map(x=>x.steps).filter(v=>v!=null).slice(-30);
  if(!st.length) return 1.5;
  const avg = st.reduce((a,c)=>a+c,0)/st.length;
  if(avg<5000) return 1.4;
  if(avg<7500) return 1.5;
  if(avg<10000) return 1.6;
  if(avg<12500) return 1.7;
  return 1.8;
}
function estimateFormula(){
  const bmr = bmrMifflin();
  return bmr==null ? null : bmr*activityFactor();
}
function missingProfileFields(){
  const m = [];
  if(!db.age) m.push('Alter');
  if(!db.height) m.push('Größe');
  if(latestWeight()==null) m.push('Gewicht');
  return m;
}
// Aktuelles Phasen-Delta (kcal/Tag) je nach gewählter Phase + Intensität.
function phaseDelta(){
  const n = db.nutrition || DEFAULT_NUTRITION;
  if(n.phase==='cut')  return (CUT_LEVELS.find(l=>l.id===n.cutLevel)   || CUT_LEVELS[1]).delta;
  if(n.phase==='bulk') return (BULK_LEVELS.find(l=>l.id===n.bulkLevel) || BULK_LEVELS[1]).delta;
  return 0; // maintain / recomp
}
// Untergrenze fuer das automatische Ziel. Darunter ist eine ausreichende
// Versorgung ohne aerztliche Begleitung kaum moeglich.
function kcalFloor(){ return db.sex==='w' ? 1200 : 1500; }
function flooredTarget(raw){
  const min = kcalFloor(), k = Math.round(raw);
  return { kcal: Math.max(min, k), floored: k<min };
}
// Das eine Kalorienziel, das die ganze App abfragt (Header, Dashboard, Ziele).
function calorieTarget(){
  const n = db.nutrition || DEFAULT_NUTRITION;
  if(n.mode==='manual') return { kcal: n.manualKcal!=null ? n.manualKcal : (db.goals.kcalTarget||null), source:'manual' };
  const maint = estimateMaintenance();
  if(maint!=null){ const cov=empiricalCoverage();
    return { ...flooredTarget(maint + phaseDelta()), source:'auto', phase:n.phase, maint:Math.round(maint), cov }; }
  // Noch zu wenig gemessen → Formel-Schätzung aus dem Profil
  const est = estimateFormula();
  if(est!=null) return { ...flooredTarget(est + phaseDelta()), source:'formel', phase:n.phase, maint:Math.round(est) };
  const miss = missingProfileFields();
  return { kcal:null, source:'auto', reason: miss.length
    ? 'zu wenig Daten — im Profil ' + miss.join(' & ') + ' eintragen'
    : 'zu wenig Daten (Gewicht + kcal über ~2 Wochen loggen)' };
}
const MUSCLE_RULES = [
  ['Bauch', ['bauch','crunch','plank','situp','sit-up','abs','core','rumpf','beinheben','russian twist','klappmesser']],
  ['Beine', ['kniebeuge','squat','beinpresse','bein','leg','ausfall','lunge','wade','calf','glute','hip','rdl','adduktor','abduktor']],
  ['Trizeps', ['trizep','tricep','pushdown','dip','french','skull','überkopfstreck']],
  ['Bizeps', ['bizep','bicep','curl','hammer']],
  ['Schultern', ['schulter','shoulder','seitheben','lateral','delt','military','overhead','arnold','face pull','reverse fly','frontheben']],
  ['Brust', ['bank','brust','chest','fliegende','butterfly','fly','pec','liegestütz','push-up','pushup']],
  ['Rücken', ['ruder','row','lat','klimm','pull','kreuzheb','deadlift','überzüge','zug','shrug','hyperextension']],
];
function muscleGuess(ex){
  const n = String(ex).toLowerCase();
  for(const [g, words] of MUSCLE_RULES) if(words.some(w=>n.includes(w))) return g;
  return 'Sonstige';
}
function muscleOf(ex){
  if(db.exGroups && db.exGroups[ex]) return db.exGroups[ex];
  return KAT_GRUPPE[ex] || muscleGuess(ex);
}
// Eigene Uebungen plus Katalog, ohne doppelte Namen
function alleUebungen(){
  const da = new Set(db.exercises.map(e=>e.toLowerCase()));
  return [...db.exercises, ...Object.keys(KAT_GRUPPE).filter(e=>!da.has(e.toLowerCase()))].sort((a,b)=>a.localeCompare(b,'de'));
}
const suchtNach = q => { const w=fold(q).split(' ').filter(Boolean); return e=>{ const n=fold(e+' '+muscleOf(e)); return w.every(x=>n.includes(x)); }; };
function lastSession(ex){
  return db.workouts.filter(w=>w.exercise===ex).sort((a,b)=>a.date<b.date?1:-1)[0]||null;
}
function ensureEx(name){
  if(name && !db.exercises.includes(name)){
    db.exercises.push(name);
    db.exercises.sort((a,b)=>a.localeCompare(b,'de'));
  }
}
function allDays(){
  const out=[];
  for(const s of db.splits) for(const d of s.days) out.push({split:s, day:d});
  return out;
}
function findDay(id){
  for(const s of db.splits){ const d=s.days.find(x=>x.id===id); if(d) return {split:s, day:d}; }
  return null;
}
// Neue Einheiten merken sich den Trainingstag, alte kennen nur seinen Namen
const istTag = (w, d) => w.dayId && findDay(w.dayId) ? w.dayId===d.id : !!w.day && w.day===d.name;
function tagZuletzt(d){ let z=null; for(const w of db.workouts) if((!z || w.date>z) && istTag(w,d)) z=w.date; return z; }
const planZuletzt = s => s.days.map(tagZuletzt).filter(Boolean).sort().pop() || null;
// Gewaehlt in db.ui.plan. Sonst gilt der Plan, nach dem zuletzt trainiert wurde.
function aktiverPlan(){
  const p = db.splits.find(s=>s.id===(db.ui||{}).plan);
  if(p || !db.splits.length) return p || null;
  return [...db.splits].map(s=>({s, z:planZuletzt(s)||''})).sort((a,b)=>a.z<b.z?1:a.z>b.z?-1:0)[0].s;
}
// Der Tag nach dem zuletzt trainierten, am Ende wieder von vorn. Leere Tage zaehlen nicht.
function naechsterTag(p){
  const t = p ? p.days.filter(d=>d.ex.length).map(d=>({d, z:tagZuletzt(d)})) : [];
  if(!t.length) return null;
  let i=-1; t.forEach((x,k)=>{ if(x.z && (i<0 || x.z>=t[i].z)) i=k; });
  return {...t[(i+1)%t.length], vorher:i<0 ? null : t[i]};
}
const vorTagen = d => { const n=daysAgo(d); return n<=0 ? 'heute' : n===1 ? 'gestern' : 'vor '+n+' Tagen'; };
const anzahl = (n, eins, viele) => n+' '+(n===1?eins:viele);
function zielVon(ex){ const f=findDay($('#daySel').value); return (f && f.day.ziel && f.day.ziel[ex]) || null; }

/* ---------------- Diagramme ---------------- */
// Catmull-Rom-Spline als kubische Beziers. Die Kontrollpunkte werden auf den
// y-Bereich des jeweiligen Segments geklemmt: eine geglaettete Linie darf
// nirgends ueber den tatsaechlich gemessenen Wert hinausschiessen, sonst zeigt
// der Graph Gewichte an, die es nie gegeben hat.
function smoothPath(cs, t){
  const f = n => n.toFixed(1);
  if(!cs.length) return '';
  if(cs.length===1) return 'M'+f(cs[0][0])+','+f(cs[0][1]);
  if(cs.length===2) return 'M'+f(cs[0][0])+','+f(cs[0][1])+' L'+f(cs[1][0])+','+f(cs[1][1]);
  t = (t==null) ? 0.5 : t;
  let d = 'M'+f(cs[0][0])+','+f(cs[0][1]);
  for(let i=0;i<cs.length-1;i++){
    const p0=cs[i-1]||cs[i], p1=cs[i], p2=cs[i+1], p3=cs[i+2]||cs[i+1];
    const lo=Math.min(p1[1],p2[1]), hi=Math.max(p1[1],p2[1]);
    const c1x=p1[0]+(p2[0]-p0[0])/6*t, c2x=p2[0]-(p3[0]-p1[0])/6*t;
    let c1y=p1[1]+(p2[1]-p0[1])/6*t, c2y=p2[1]-(p3[1]-p1[1])/6*t;
    c1y=Math.max(lo,Math.min(hi,c1y)); c2y=Math.max(lo,Math.min(hi,c2y));
    d += ' C'+f(c1x)+','+f(c1y)+' '+f(c2x)+','+f(c2y)+' '+f(p2[0])+','+f(p2[1]);
  }
  return d;
}

// Runde Achsenwerte (1, 2, 2,5 oder 5 mal Zehnerpotenz), die den Bereich umschliessen
function achse(lo, hi, teile=3){
  if(hi===lo){ const p=Math.abs(hi)*0.1||1; hi+=p; if(lo!==0) lo-=p; }
  const roh=(hi-lo)/teile, z=10**Math.floor(Math.log10(roh));
  const step=[1,2,2.5,5,10].map(f=>f*z).find(x=>x>=roh*0.999);
  const a=Math.floor(lo/step+1e-9), b=Math.ceil(hi/step-1e-9), ticks=[];
  for(let i=a;i<=b;i++) ticks.push(round(i*step,6));
  return {lo:a*step, hi:b*step, ticks};
}
function chart(series, opts={}){
  // Breite nahe an der echten Kartenbreite, damit die Schrift lesbar gross bleibt
  const W=340, H=Math.round((opts.h||190)*0.8), PT=10, PB=24, FS=11.5;
  const leer = `<div class="emptybox"><div class="eb-t">Noch keine Daten</div><div class="eb-s">Sobald Einträge im gewählten Zeitraum liegen, erscheint hier ein Verlauf.</div></div>`;
  const all = series.flatMap(s=>s.pts);
  if(all.length<1) return leer;
  const xs = all.map(p=>p.x), x0=Math.min(...xs), x1=Math.max(...xs);
  const spanX = (x1-x0)||1;
  const axes = {};
  for(const ax of ['l','r']){
    const dazu = series.filter(s=>(s.axis||'l')===ax);
    const v = dazu.flatMap(s=>s.pts.map(p=>p.y)).filter(y=>y!=null);
    if(!v.length) continue;
    let lo=Math.min(...v), hi=Math.max(...v);
    // Balken zeigen Mengen und beginnen immer bei 0
    if((opts.zero && ax==='l') || dazu.some(s=>s.type==='bar')) lo=Math.min(0,lo);
    axes[ax]=achse(lo,hi);
  }
  const A = axes.l || axes.r;
  if(!A) return leer;
  const breit = a => a ? Math.max(...a.ticks.map(t=>nf(t,2).length))*7+8 : 6;
  const PL = breit(A), PR = axes.l && axes.r ? breit(axes.r) : 6;
  // Balken stehen mittig auf ihrem Tag; am Rand braucht der halbe Balken Platz
  const nBar = Math.max(0,...series.filter(s=>s.type==='bar').map(s=>s.pts.filter(p=>p.y!=null).length));
  const bw = nBar ? Math.min(28, Math.max(1.5,(W-PL-PR)/nBar*0.6)) : 0;
  const rand = nBar ? bw/2+1 : 3;
  const X = x => x1===x0 ? (PL+W-PR)/2 : PL+rand + (x-x0)/spanX*(W-PL-PR-2*rand);
  const Y = (y,ax='l') => { const a=axes[ax]; return PT+(1-(y-a.lo)/((a.hi-a.lo)||1))*(H-PT-PB); };
  const text = (x,y,anker,t) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anker}" font-family="var(--mono)" font-size="${FS}" fill="var(--ink-30)">${t}</text>`;
  let g='';
  const haupt = axes.l ? 'l' : 'r';
  for(const t of A.ticks){
    const y=Y(t,haupt);
    g += `<line x1="${PL}" y1="${y.toFixed(1)}" x2="${W-PR}" y2="${y.toFixed(1)}" stroke="var(--grid)" stroke-width="1"/>` + text(PL-6, y+4, 'end', nf(t,2));
  }
  if(axes.l && axes.r) for(const t of axes.r.ticks) g += text(W-PR+6, Y(t,'r')+4, 'start', nf(t,2));
  if(x1===x0) g += text(X(x0), H-6, 'middle', fmtDate(iso(new Date(x0))));
  else g += text(PL, H-6, 'start', fmtDate(iso(new Date(x0)))) + text(W-PR, H-6, 'end', fmtDate(iso(new Date(x1))));
  for(const s of series){
    const ax = s.axis||'l';
    const pts = s.pts.filter(p=>p.y!=null);
    if(!pts.length) continue;
    if(s.type==='bar'){
      const yb=Y(Math.max(0,axes[ax].lo),ax);
      for(const p of pts){
        const y=Y(p.y,ax);
        g += `<rect x="${(X(p.x)-bw/2).toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(0.5,yb-y).toFixed(1)}" rx="${Math.min(bw/2,7,Math.max(0.5,yb-y)/2).toFixed(1)}" fill="${s.color}" opacity="${s.op||1}"/>`;
      }
      continue;
    }
    const co = pts.map(p=>[X(p.x), Y(p.y,ax)]);
    const d = s.smooth ? smoothPath(co) : co.map((c,i)=>`${i?'L':'M'}${c[0].toFixed(1)},${c[1].toFixed(1)}`).join(' ');
    g += `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="${s.w||3.5}" stroke-linejoin="round" stroke-linecap="round" ${s.dash?`stroke-dasharray="1 7"`:''} opacity="${s.op||1}"/>`;
    if(s.dots) for(const p of pts) g += `<circle cx="${X(p.x).toFixed(1)}" cy="${Y(p.y,ax).toFixed(1)}" r="${s.dots}" fill="${s.color}"/>`;
    if(s.prs) for(const p of pts.filter(p=>p.pr)) g += `<circle cx="${X(p.x).toFixed(1)}" cy="${Y(p.y,ax).toFixed(1)}" r="6" fill="var(--sonne)" stroke="var(--ink)" stroke-width="2.5"/>`;
  }
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.name||'Verlauf')}, ${fmtDate(iso(new Date(x0)))} bis ${fmtDate(iso(new Date(x1)))}">${g}</svg>`;
}

/* ---------------- Übungs-Picker (Suche + Muskelgruppen-Filter) ---------------- */
const GROUP_ORDER = ['Brust','Rücken','Schultern','Beine','Bizeps','Trizeps','Bauch','Sonstige'];
const pickOv = document.createElement('div');
pickOv.className = 'pickov ueber';
pickOv.style.display = 'none';
pickOv.innerHTML = `
  <div class="picksheet">
    <input class="picksearch" type="text" placeholder="Übung suchen…" aria-label="Übung suchen">
    <div class="pickchips"></div>
    <div class="picklist"></div>
    <button class="ghost tiny picknew">${ic('plus')}Neue Übung anlegen</button>
    <button class="link pickclose">Abbrechen</button>
  </div>`;
root.appendChild(pickOv);
let pickRes = null;
function closePick(val){
  pickOv.style.display = 'none';
  const r = pickRes; pickRes = null;
  if(val) ensureEx(val);          // aus dem Katalog gewaehlt: ab jetzt eigene Uebung
  if(r) r(val||null);
}
function renderPickChips(){
  const grp = pickOv.dataset.grp || 'Alle';
  const groups = ['Alle', ...GROUP_ORDER.filter(g=>alleUebungen().some(e=>muscleOf(e)===g))];
  pickOv.querySelector('.pickchips').innerHTML = groups.map(g=>`<button class="chip${g===grp?' on':''}" data-g="${g}">${g}</button>`).join('');
  pickOv.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{ pickOv.dataset.grp = b.dataset.g; renderPickChips(); renderPickList(); });
}
function renderPickList(){
  const q = pickOv.querySelector('.picksearch').value.trim();
  const grp = pickOv.dataset.grp || 'Alle';
  const passt = suchtNach(q);
  const zeile = e=>`<button class="pickitem" data-ex="${esc(e)}">${esc(e)}</button>`;
  // Ohne Suche und Filter stehen die zuletzt trainierten Uebungen oben
  const zuletzt = q || grp!=='Alle' ? [] : [...new Set([...db.workouts].sort((a,b)=>a.date<b.date?1:-1).slice(0,60).map(w=>w.exercise))].slice(0,6);
  const items = alleUebungen().filter(e=>passt(e) && (grp==='Alle' || muscleOf(e)===grp));
  const byG = {};
  for(const e of items) (byG[muscleOf(e)] = byG[muscleOf(e)]||[]).push(e);
  pickOv.querySelector('.picklist').innerHTML = items.length
    ? (zuletzt.length ? '<div class="pickgrp">Zuletzt trainiert</div>'+zuletzt.map(zeile).join('') : '')
      + GROUP_ORDER.filter(g=>byG[g]).map(g=>`<div class="pickgrp">${g}</div>` + byG[g].map(zeile).join('')).join('')
    : '<div class="emptybox"><div class="eb-t">Keine Übung gefunden</div><div class="eb-s">Andere Schreibweise probieren oder unten eine neue Übung anlegen.</div></div>';
  pickOv.querySelectorAll('.pickitem').forEach(b=>b.onclick=()=>closePick(b.dataset.ex));
}
pickOv.querySelector('.picksearch').oninput = ()=>renderPickList();
pickOv.querySelector('.pickclose').onclick = ()=>closePick(null);
pickOv.querySelector('.picknew').onclick = async ()=>{
  const name = await neueUebung(pickOv.querySelector('.picksearch').value.trim());
  if(name) closePick(name);
};
pickOv.addEventListener('click', e=>{ if(e.target===pickOv) closePick(null); });

function pickExercise(){
  return new Promise(res=>{
    pickRes = res;
    pickOv.dataset.grp = 'Alle';
    pickOv.querySelector('.picksearch').value = '';
    renderPickChips(); renderPickList();
    pickOv.style.display = 'flex';
  });
}

/* ---------------- Training: Übungsblöcke ---------------- */
function exOptions(sel){
  if(sel) ensureEx(sel);          // im Plan, aber noch nicht in der eigenen Liste
  return db.exercises.map(e=>`<option ${e===sel?'selected':''}>${esc(e)}</option>`).join('')
       + `<option value="__new__">Neue Übung…</option>`;
}
function addBlock(exName, prefill=true, data=null){
  const b = document.createElement('div');
  b.className='block';
  b.dataset.planned = exName||'';
  // Der Block ist standardmaessig zugeklappt: geloggt wird im aktiven Training,
  // hier geht es um Vorbereitung und Korrektur. Der Kopf zeigt trotzdem, was
  // drinsteht, damit man nicht aufklappen muss, um sich zu orientieren.
  b.innerHTML = `
    <div class="block-head">
      <button class="ghost expick"></button>
      <select class="exsel" aria-label="Übung" style="display:none">${exOptions(exName||db.exercises[0])}</select>
      <button class="blocktog" aria-expanded="false" aria-label="Übung aufklappen">${ic('unten')}</button>
      <button class="rm" aria-label="Übung entfernen">${ic('weg')}</button>
    </div>
    <button class="blocksum" aria-label="Übung aufklappen"></button>
    <div class="blockbody">
      <div class="swap-tag" style="display:none">Getauscht — nur diese Einheit</div>
      <div class="ref"></div>
      <button class="link repeatlast" style="display:none">${ic('neu')}Letzte Einheit komplett übernehmen</button>
      <input class="pnote" aria-label="Fester Hinweis zu dieser Übung" placeholder="Fester Hinweis, z. B. Kabelhöhe 4">
      <div class="sets"></div>
      <button class="ghost tiny addset" style="width:100%;margin:2px 0 8px">${ic('plus')}Satz</button>
      ${neuling() ? '<div class="termzeile"><button class="link" data-term="rir">Was ist RIR?</button><button class="link" data-term="aufwaermen">Was ist W?</button></div>' : ''}
      <input class="note" aria-label="Notiz zu dieser Einheit" placeholder="Notiz für nächstes Mal (optional)">
    </div>
  `;
  const sel = b.querySelector('.exsel');
  const setsEl = b.querySelector('.sets');
  const pk = b.querySelector('.expick');
  pk.textContent = sel.value;
  pk.onclick = async ()=>{
    const n = await pickExercise();
    if(!n) return;
    ensureEx(n);
    sel.innerHTML = exOptions(n);
    pk.textContent = n;
    fill();
    markUnsaved();
  };

  function addSetRow(w='',r='',rir='',warm=false){
    const d = document.createElement('div');
    d.className='setrow';
    if(warm) d.dataset.warm='1';
    d.innerHTML = `<div class="setno"></div>
      <input type="number" step="0.5" inputmode="decimal" placeholder="kg" aria-label="Gewicht in kg" value="${w}">
      <input type="number" step="1" inputmode="numeric" placeholder="Wdh." aria-label="Wiederholungen" value="${r}">
      <input type="number" step="1" inputmode="numeric" class="rir" placeholder="RIR" aria-label="RIR, Wiederholungen in Reserve" min="0" max="${RIR_MAX}" value="${rir}">
      <button class="warmtog" title="Aufwärmsatz — zählt nicht ins Volumen" aria-label="Aufwärmsatz">W</button>
      <button class="del" aria-label="Satz entfernen">${ic('weg')}</button>`;
    const wt=d.querySelector('.warmtog');
    const syncWarm=()=>{ wt.setAttribute('aria-pressed', d.dataset.warm==='1'?'true':'false'); };
    wt.onclick=()=>{ if(d.dataset.warm==='1') delete d.dataset.warm; else d.dataset.warm='1'; syncWarm(); markUnsaved(); };
    syncWarm();
    d.querySelector('.del').onclick = ()=>{ d.remove(); renum(); markUnsaved(); };
    const _ins=d.querySelectorAll('input');
    _ins.forEach(inp=>inp.addEventListener('input', markUnsaved));
    _ins.forEach(inp=>inp.addEventListener('change',()=>{ markUnsaved(); if(num(_ins[0].value)!=null && num(_ins[1].value)!=null && num(_ins[1].value)>0) markSet(); }));
    setsEl.appendChild(d); renum();
  }
  function renum(){ [...setsEl.querySelectorAll('.setno')].forEach((n,i)=>n.textContent=i+1); }
  function fill(){
    const ex = sel.value;
    const _pn=b.querySelector('.pnote'); if(_pn) _pn.value=db.exNotes[ex]||'';
    const l = lastSession(ex);
    setsEl.innerHTML='';
    if(l && prefill){
      for(const s of l.sets) addSetRow(s.w, '', '', !!s.warm);
      const st = sessionStats(l);
      b.querySelector('.ref').innerHTML = `Letztes Mal (${fmtDate(l.date)}): ${l.sets.map(x=>`${komma(x.w)}×${x.r}`).join(' · ')} — Vol ${nf(st.vol,0)} kg · e1RM ${nf(st.best,1)}${l.note?`<br>„${esc(l.note)}"`:''}`;
    } else {
      addSetRow(); addSetRow();
      b.querySelector('.ref').textContent = l ? '' : 'Erste Einheit für diese Übung.';
      if(l){
        const st = sessionStats(l);
        b.querySelector('.ref').innerHTML = `Letztes Mal (${fmtDate(l.date)}): ${l.sets.map(x=>`${komma(x.w)}×${x.r}`).join(' · ')} — Vol ${nf(st.vol,0)} kg · e1RM ${nf(st.best,1)}`;
      }
    }
    // Zielsaetze aus dem Plan: fehlende ergaenzen, ueberzaehlige weglassen
    const z = prefill && !data ? zielVon(ex) : null;
    if(z){
      const arbeit = ()=>[...setsEl.children].filter(x=>x.dataset.warm!=='1');
      while(arbeit().length<z.s){ const v=arbeit().pop(); addSetRow(v?v.querySelector('input').value:''); }
      while(arbeit().length>z.s) arbeit().pop().remove();
      if(!l && z.r) arbeit().forEach(x=>{ x.dataset.vorR=z.r; });
      renum();
    }
    // Bisher wurden nur die Gewichte vorbelegt, die Wiederholungen blieben leer.
    // Der Knopf uebernimmt beides — der haeufigste Handgriff beim Loggen.
    // Vorschlag direkt unter der Referenz — dieselbe Regel wie im aktiven Modus
    const _ph = (typeof progressHint==='function') ? progressHint(ex) : null;
    if(_ph && l){
      const rf = b.querySelector('.ref');
      if(rf) rf.insertAdjacentHTML('beforeend', '<div class="refsug">'+esc(_ph.text)+'</div>');
    }
    updateBlockSummaries();
    const rep = b.querySelector('.repeatlast');
    if(rep){
      rep.style.display = l ? 'block' : 'none';
      rep.onclick = ()=>{
        const cur = lastSession(sel.value);
        if(!cur) return;
        setsEl.innerHTML='';
        for(const st of cur.sets) addSetRow(st.w, st.r, st.rir!=null?st.rir:'', !!st.warm);
        markUnsaved();
        toast('Letzte Einheit übernommen');
      };
    }
    const planned = b.dataset.planned;
    const swapped = planned && planned!==ex;
    b.classList.toggle('swapped', !!swapped);
    b.querySelector('.swap-tag').style.display = swapped ? 'block' : 'none';
  }
  sel.onchange = async ()=>{
    if(sel.value==='__new__'){
      const n = await neueUebung();
      if(n) sel.innerHTML = exOptions(n);
      else { sel.innerHTML = exOptions(b.dataset.planned||db.exercises[0]); }
    }
    fill();
  };
  {
    const tog = ()=>{
      const auf = b.dataset.open === '1';
      if(auf) delete b.dataset.open; else b.dataset.open = '1';
      const t = b.querySelector('.blocktog');
      t.innerHTML = ic(auf ? 'unten' : 'oben');
      t.setAttribute('aria-expanded', String(!auf));
      t.setAttribute('aria-label', auf ? 'Übung aufklappen' : 'Übung zuklappen');
    };
    b.querySelector('.blocktog').onclick = tog;
    b.querySelector('.blocksum').onclick = tog;
  }
  b.querySelector('.rm').onclick = ()=>{ b.remove(); markUnsaved(); };
  const _pnoteEl=b.querySelector('.pnote');
  _pnoteEl.addEventListener('change', async()=>{ const ex=sel.value; const v=_pnoteEl.value.trim(); if(v) db.exNotes[ex]=v; else delete db.exNotes[ex]; await Store.save(db); toast('Hinweis gespeichert'); });
  b.querySelector('.addset').onclick = ()=>{
    const rows = setsEl.querySelectorAll('.setrow');
    const last = rows[rows.length-1];
    addSetRow(last?last.querySelectorAll('input')[0].value:'', '', '', false);
    markUnsaved();
  };
  fill();
  if(data){
    setsEl.innerHTML='';
    for(const s of (data.sets&&data.sets.length?data.sets:[{w:'',r:''}])) addSetRow(s.w??'', s.r??'', s.rir!=null?s.rir:'', !!s.warm);
    if(data.note) b.querySelector('.note').value = data.note;
  }
  b.querySelector('.note').addEventListener('input', markUnsaved);
  $('#blocks').appendChild(b);
  markUnsaved();
}

function fillDaySel(keep){
  const sel = $('#daySel');
  const cur = keep ?? sel.value;
  // Beim Bearbeiten steht hier der bisherige Name, er bleibt ohne Auswahl erhalten
  let html = `<option value="">${esc((editingSession && editingDayName) || 'Freies Training')}</option>`;
  for(const s of db.splits){
    if(!s.days.length) continue;
    html += `<optgroup label="${esc(s.name)}">` + s.days.map(d=>`<option value="${d.id}">${esc(d.name)}</option>`).join('') + `</optgroup>`;
  }
  sel.innerHTML = html;
  if(cur && findDay(cur)) sel.value = cur;
}
function loadDay(){
  const id = $('#daySel').value;
  $('#blocks').innerHTML='';
  markUnsaved();
  if(!id){
    $('#dayHint').textContent = 'Ohne Vorlage — Übungen unten einzeln hinzufügen.';
    return;
  }
  const f = findDay(id);
  if(!f) return;
  $('#dayHint').textContent = f.day.ex.length
    ? `${f.split.name} · ${f.day.ex.length} Übungen vorausgefüllt. Tauschen oder entfernen gilt nur für heute.`
    : 'Dieser Tag hat noch keine Übungen.';
  for(const ex of f.day.ex) addBlock(ex);

  if(typeof renderTrainProgress==='function') renderTrainProgress();
}

{ const wd=$('#wdate'); if(wd) wd.addEventListener('change', markUnsaved); }
let _daySelPrev = $('#daySel').value;
$('#daySel').addEventListener('focus', e=>{ _daySelPrev = e.target.value; });
$('#daySel').addEventListener('change', async ()=>{
  if(!await confirmDiscard('Ein anderer Trainingstag lädt neue Übungen und ersetzt sie.')){
    $('#daySel').value = _daySelPrev;
    return;
  }
  _daySelPrev = $('#daySel').value;
  loadDay(); markUnsaved();
});
let editingSession = null;
let editingDayName = null;
// Wird gesetzt, sobald das Overlay des aktiven Trainings existiert. Alles, was
// weiter oben im Code laeuft, aber auf trainOv zugreift, muss darauf warten —
// sonst gibt es beim Start einen ReferenceError, weil const erst spaeter
// initialisiert wird (Temporal Dead Zone).
let atReady = false;
let trainState = (()=>{ try{ return JSON.parse(localStorage.getItem('logbuch.train'))||{startAt:null,lastSetAt:null}; }catch(e){ return {startAt:null,lastSetAt:null}; } })();
function saveTrainState(){ try{ localStorage.setItem('logbuch.train', JSON.stringify(trainState)); }catch(e){} }
function fmtDur(ms){ const s=Math.max(0,Math.floor(ms/1000)), m=Math.floor(s/60), h=Math.floor(m/60); return h>0 ? h+':'+String(m%60).padStart(2,'0')+':'+String(s%60).padStart(2,'0') : String(m).padStart(2,'0')+':'+String(s%60).padStart(2,'0'); }
function markSet(){
  const now=Date.now();
  if(!trainState.startAt) trainState.startAt=now;
  trainState.lastSetAt=now;
  saveTrainState(); updateTimer();
}
function endSession(){ if(atReady) stopRest(); trainState={startAt:null,lastSetAt:null}; saveTrainState(); updateTimer(); }
// Der frueher schwebende Timer-Kasten ist weg: Pause zeigt der aktive Modus,
// die Einheitsdauer steht dort im Kopf. Die Funktion haelt nur noch die Dauer
// aktuell und beendet ueberlange Einheiten.
function updateTimer(){
  if(!trainState.startAt) return;
  const now = Date.now();
  if(now - trainState.startAt > 144e5){ endSession(); return; }
  if(!atReady) return;
  const el = trainOv.querySelector('.atdur');
  if(el) el.textContent = fmtDur(now - trainState.startAt);
}
{ $$('.js-start').forEach(b=>b.onclick=startTraining);
  const so=$('#startOv');
  if(so){
    so.querySelector('.startClose').onclick=()=>{ so.style.display='none'; };
    so.addEventListener('click', e=>{ if(e.target===so) so.style.display='none'; });
  }
  const rb=$('#resumeBar');
  if(rb) rb.querySelector('.rb-go').onclick=()=>{
    const nb=$$('nav button').find(x=>x.dataset.v==='log'); if(nb) nb.click();
    zeigeLogSub('heute'); openLogging(); renderResumeBar();
  };
  setInterval(renderResumeBar, 1000);
  const rs=$('#restSec');
  if(rs){
    rs.value = (db.goals&&db.goals.restSec)||120;
    rs.addEventListener('change', async()=>{
      const v=num(rs.value);
      if(v!=null && v>=20 && v<=600){ db.goals.restSec=Math.round(v); await Store.save(db); toast('Pause: '+Math.round(v)+' s'); }
      else { rs.value=(db.goals&&db.goals.restSec)||120; }
    });
  }
}
/* Beim Tippen schiebt die Tastatur den Speichern-Knopf nach oben, teils genau
   unter den Daumen. Deshalb ist er blockiert, solange ein Satzfeld den Fokus
   hat — und noch kurz danach, weil der Finger beim Schliessen der Tastatur
   schon unterwegs sein kann. */
let lastFieldFocus = 0;
function inSetField(el){
  return !!(el && el.tagName === 'INPUT' && (el.closest('#blocks') || el.closest('.atnow') || el.closest('.picksheet')));
}
function saveBlocked(){
  const ae = root.activeElement;
  if(inSetField(ae)) return true;
  return (Date.now() - lastFieldFocus) < 700;
}
{
  const mark = e => { if(inSetField(e.target)){ lastFieldFocus = Date.now(); root.host.setAttribute('typing','1'); } };
  const unmark = e => {
    if(!inSetField(e.target)) return;
    lastFieldFocus = Date.now();
    setTimeout(()=>{ if(!inSetField(root.activeElement)) root.host.removeAttribute('typing'); }, 250);
  };
  root.addEventListener('focusin', mark, true);
  root.addEventListener('focusout', unmark, true);
}

// Eine begonnene Einheit steht nur im DOM, nicht in der Datenbank. Alles, was
// die Bloecke ersetzt, wuerde sie ersatzlos loeschen — deshalb vorher fragen.
function unsavedSets(){
  let n=0;
  for(const r of $$('#blocks .setrow')){
    const ins=r.querySelectorAll('input');
    if(num(ins[0].value)!=null && num(ins[1].value)!=null && num(ins[1].value)>0) n++;
  }
  return n;
}
// Kurzfassung je Block: was steht drin, ohne aufzuklappen.
function updateBlockSummaries(){
  for(const b of $$('#blocks .block')){
    const el = b.querySelector('.blocksum'); if(!el) continue;
    const rows = [...b.querySelectorAll('.setrow')];
    const fertig = rows.filter(r=>r.dataset.done==='1').length;
    const gefuellt = rows.filter(r=>{ const i=r.querySelectorAll('input'); return num(i[0].value)!=null && num(i[1].value)!=null && num(i[1].value)>0; });
    const txt = gefuellt.map(r=>{
      const i=r.querySelectorAll('input');
      return (r.dataset.warm==='1'?'W ':'') + komma(i[0].value) + '×' + i[1].value;
    }).join(' · ');
    el.innerHTML = gefuellt.length
      ? '<span class="bs-v">'+esc(txt)+'</span>'
        + '<span class="bs-n">'+fertig+'/'+rows.length+' Sätze</span>'
      : '<span class="bs-v bs-leer">Noch nichts eingetragen</span>'
        + '<span class="bs-n">'+rows.length+' Sätze geplant</span>';
    b.classList.toggle('block-fertig', rows.length>0 && fertig===rows.length);
  }
}
/* Entwurf der laufenden Einheit. iOS beendet Web-Apps im Hintergrund ohne
   Vorwarnung, deshalb wird nach jeder Eingabe gesichert und beim Start
   wiederhergestellt. Bewusst ein eigener Schluessel: gespeicherte Einheiten
   und Backups bleiben davon unberuehrt. */
const DRAFT_KEY = 'logbuch.draft';
let draftPaused = true;             // bis restoreDraft() gelaufen ist
let draftOk = false, draftGewarnt = false;
function saveDraft(){
  if(draftPaused) return;
  try{
    if(!atAllRows().length || !(editingSession || sessionOpen())){ localStorage.removeItem(DRAFT_KEY); draftOk=false; return; }
    localStorage.setItem(DRAFT_KEY, JSON.stringify({
      date:$('#wdate').value, dayId:$('#daySel').value, editingSession, editingDayName,
      hint:$('#dayHint').textContent,
      blocks: atBlocks().map(b=>({
        ex:atName(b), planned:b.dataset.planned||'', note:b.querySelector('.note').value,
        rows: atRows(b).map(r=>{
          const v=[...r.querySelectorAll('input')].map(i=>i.value);
          return {w:v[0], r:v[1], rir:v[2], warm:r.dataset.warm==='1', done:r.dataset.done==='1', vorR:r.dataset.vorR};
        })
      }))
    }));
    draftOk = true; draftGewarnt = false;
  }catch(e){
    draftOk = false;
    // Einmal sagen, nicht bei jeder Eingabe
    if(!draftGewarnt){ draftGewarnt = true; toast('Eingaben nicht gesichert. Bitte die App offen lassen.', true); }
  }
}
function restoreDraft(){
  let d=null;
  try{ d=JSON.parse(localStorage.getItem(DRAFT_KEY)); }catch(e){}
  try{
    if(!d || !Array.isArray(d.blocks) || !d.blocks.length) return false;
    // Wurde die bearbeitete Einheit inzwischen geloescht, als neue weiterfuehren
    const edit = d.editingSession && db.workouts.some(w=>(w.sessionId||w.id)===d.editingSession);
    editingSession = edit ? d.editingSession : null;
    editingDayName = edit ? d.editingDayName : null;
    fillDaySel();
    if(d.dayId && findDay(d.dayId)) $('#daySel').value = _daySelPrev = d.dayId;
    if(isDay(d.date)) $('#wdate').value = d.date;
    $('#blocks').innerHTML='';
    for(const x of d.blocks){
      ensureEx(x.ex);
      addBlock(x.ex, false, {sets:x.rows, note:x.note});
      const b = $('#blocks').lastElementChild;
      b.dataset.planned = x.planned;
      const swapped = !!x.planned && x.planned!==x.ex;
      b.classList.toggle('swapped', swapped);
      b.querySelector('.swap-tag').style.display = swapped ? 'block' : 'none';
      atRows(b).forEach((r,i)=>{ if(x.rows[i] && x.rows[i].done) r.dataset.done='1'; if(x.rows[i] && x.rows[i].vorR) r.dataset.vorR=x.rows[i].vorR; });
    }
    $('#dayHint').textContent = d.hint||'';

    return true;
  }catch(e){ $('#blocks').innerHTML=''; editingSession=null; editingDayName=null; return false; }
  finally{ draftPaused=false; markUnsaved(); }
}
function markUnsaved(){
  saveDraft();
  updateBlockSummaries();
  if(typeof renderTrainProgress==='function') renderTrainProgress();
}
async function confirmDiscard(grund){
  const n=unsavedSets();
  if(!n) return true;
  return askJa('Eingaben verwerfen?', (n===1?'Ein Satz ist':n+' Sätze sind')+' eingetragen, aber noch nicht gespeichert. '+grund, 'Verwerfen', true);
}
// Beim Schliessen nur noch warnen, wenn der Entwurf nicht gesichert werden konnte.
window.addEventListener('beforeunload', e=>{
  if(unsavedSets() && !draftOk){ e.preventDefault(); e.returnValue=''; return ''; }
});
$('#saveW').onclick = async ()=>{
  if(saveBlocked()){ toast('Erst die Eingabe abschließen'); return; }
  const date = $('#wdate').value||TODAY;
  const dayId = $('#daySel').value;
  const f = dayId ? findDay(dayId) : null;
  const sid = uid();
  const entries = [];
  const altTag = editingSession ? (db.workouts.find(w=>(w.sessionId||w.id)===editingSession)||{}).dayId : null;
  const tagId = f ? f.day.id : altTag;
  for(const b of $$('#blocks .block')){
    const ex = b.querySelector('.exsel').value;
    if(ex==='__new__') continue;
    const sets = [...b.querySelectorAll('.setrow')].map(r=>{
      const ins = r.querySelectorAll('input');
      const o = {w:num(ins[0].value), r:num(ins[1].value)};
      const ri = num(ins[2] ? ins[2].value : '');
      if(ri!=null && ri>=0 && ri<=RIR_MAX) o.rir = Math.round(ri);
      if(r.dataset.warm==='1') o.warm = true;
      return o;
    }).filter(s=>s.w!=null && s.r!=null && s.r>0);
    if(!sets.length) continue;
    const note = b.querySelector('.note').value.trim()||null;
    entries.push({id:uid(), sessionId:sid, date, exercise:ex, sets, note,
                  day: f ? f.day.name : (editingSession ? editingDayName : null), ...(tagId ? {dayId:tagId} : {}),
                  swapped: b.dataset.planned && b.dataset.planned!==ex ? b.dataset.planned : null});
  }
  if(!entries.length) return toast('Keine vollständigen Sätze eingetragen');
  const vorher = db.workouts;
  db.workouts = vorher.filter(w=>!editingSession || (w.sessionId||w.id)!==editingSession);
  const prs = [];
  for(const e of entries){
    const prior = db.workouts.filter(x=>x.exercise===e.exercise && !(x.sessionId===sid));
    const bestBefore = prior.reduce((a,x)=>Math.max(a,sessionStats(x).best),0);
    const s = sessionStats(e);
    if(prior.length && s.best>bestBefore) prs.push({ex:e.exercise, neu:s.best, alt:bestBefore});
    db.workouts.push(e);
  }
  // Nicht gespeichert: alten Stand zuruecknehmen, Eingaben und Entwurf behalten.
  if(!await Store.save(db)){
    db.workouts = vorher;
    saveDraft(); openAT();
    if(await askJa(editingSession ? 'Änderungen nicht gespeichert' : 'Training nicht gespeichert',
      'Vermutlich ist der Speicher voll. Deine Sätze sind noch da'+(draftOk ? ', auch wenn du die App schließt.' : '. Lass die App offen, sonst gehen sie verloren.'),
      'Nochmal versuchen')) $('#saveW').click();
    return;
  }
  const wasEdit = !!editingSession, dauer = trainState.startAt ? Date.now()-trainState.startAt : null;
  editingSession = null; editingDayName = null; editStand = null; atDatumOffen = false;
  $('#daySel').value = '';
  _daySelPrev = '';
  $('#wdate').value = TODAY;
  $('#blocks').innerHTML='';
  endSession();
  loadDay();
  renderAll();
  renderTrainProgress();
  if(wasEdit) toast('Einheit aktualisiert');
  else zeigeAbschluss(entries, prs, dauer);
};

// Abschluss nach dem Speichern: was die Einheit gebracht hat
const dauerText = ms => { const m=Math.max(1,Math.round(ms/6e4)); return m<60 ? m+' Min.' : Math.floor(m/60)+' Std. '+(m%60 ? m%60+' Min.' : ''); };
function zeigeAbschluss(g, prs, dauer){
  const z=einheitSumme(g), name=g[0].day||'Freies Training';
  const alt={};
  if(g[0].day) for(const w of db.workouts) if(w.sessionId!==g[0].sessionId && w.date<=g[0].date
    && (g[0].dayId && w.dayId ? w.dayId===g[0].dayId : w.day===g[0].day)) (alt[w.sessionId||w.id]=alt[w.sessionId||w.id]||[]).push(w);
  const letzte=Object.values(alt).sort((a,b)=>a[0].date<b[0].date?1:-1)[0];
  const va=letzte ? einheitSumme(letzte).vol : 0, d=va ? (z.vol/va-1)*100 : null, n=naechsterTag(aktiverPlan());
  const kachel=(k,v)=>'<div class="stat"><div class="k">'+k+'</div><div class="v">'+v+'</div></div>';
  const q=x=>abschluss.ov.querySelector(x);
  q('.ab-t').textContent = name+' · '+tagKurz(g[0].date);
  q('.stats').innerHTML = (dauer ? kachel('Dauer', dauerText(dauer)) : '') + kachel('Sätze', z.saetze) + kachel('Volumen', nf(z.vol,0)+' kg') + kachel('Rekorde', prs.length);
  q('.ab-v').textContent = d==null ? '' : Math.abs(d)<1 ? 'Gleich viel Volumen wie '+vorTagen(letzte[0].date)+'.'
    : nf(Math.abs(d),0)+' % '+(d>0?'mehr':'weniger')+' Volumen als beim letzten Mal ('+vorTagen(letzte[0].date)+').';
  q('.ab-l').innerHTML = prs.map(p=>'<li><span>'+esc(p.ex)+'</span><span class="pr">e1RM '+nf(p.neu,1)+' kg</span><span class="ab-alt">vorher '+nf(p.alt,1)+'</span></li>').join('');
  q('.ab-e').style.display = prs.length ? '' : 'none';
  q('.ab-n').textContent = n && g[0].day ? 'Als Nächstes: '+n.d.name : '';
  abschluss.auf();
}
// Zum Bearbeiten dient dasselbe Vollbild wie zum Trainieren, nur ohne Pause und
// Vorschlag. editStand haelt fest, ob sich seit dem Oeffnen etwas geaendert hat.
let editStand = null;
const blockStand = () => JSON.stringify([$('#wdate').value, ...atBlocks().map(b=>[atName(b), b.querySelector('.note').value,
  ...atRows(b).map(x=>[...x.querySelectorAll('input')].map(i=>i.value).join('/')+(x.dataset.warm||''))])]);
async function editSession(key){
  const entries = db.workouts.filter(w=>(w.sessionId||w.id)===key);
  if(!entries.length) return;
  if(!await confirmDiscard('Die Bearbeitung einer alten Einheit ersetzt die aktuelle Eingabe.')) return;
  editingSession = key;
  editingDayName = entries[0].day||null;
  fillDaySel();
  $('#daySel').value = '';
  $('#wdate').value = entries[0].date;
  $('#blocks').innerHTML='';
  markUnsaved();
  for(const e of entries) addBlock(e.exercise, false, {sets:e.sets, note:e.note});
  atAllRows().forEach(x=>{ x.dataset.done='1'; });
  endSession();
  markUnsaved();
  editStand = blockStand();
  zeigeLogSub('heute'); showView('log');
  atEx = 0; openAT();
}

async function moveSession(key){
  const entries = db.workouts.filter(w=>(w.sessionId||w.id)===key);
  if(!entries.length) return;
  const cur = entries[0].date;
  if(await askText('Datum ändern', '', '', {datum:cur, nurDatum:true})===null) return;
  const nd = askOv.querySelector('.askdate').value;
  if(!isDay(nd)) return toast('Bitte ein Datum wählen');
  if(nd===cur) return;
  for(const e of entries) e.date = nd;
  await Store.save(db);
  calSel = nd;
  const d = new Date(nd+'T12:00:00');
  calYM = {y:d.getFullYear(), m:d.getMonth()};
  renderAll();
  toast('Verschoben auf '+fmtDate(nd));
}

async function renameSession(key){
  const entries = db.workouts.filter(w=>(w.sessionId||w.id)===key);
  if(!entries.length) return;
  const n = await askText('Einheit umbenennen', entries[0].day||'', 'leer = Freies Training');
  if(n===null) return;
  const name = n.trim() || null;
  for(const e of entries){ e.day = name; delete e.dayId; }
  await Store.save(db); renderAll(); toast('Umbenannt');
}
async function assignDay(key){
  const days=[...new Set(allDays().map(x=>x.day.name))];
  if(!days.length) return toast('Keine Trainingstage im Plan angelegt');
  const i=await askChoice('Trainingstag zuordnen', [...days, 'Freies Training']);
  if(i===null) return;
  const name = days[i] || null;
  const entries=db.workouts.filter(w=>(w.sessionId||w.id)===key);
  for(const w of entries){ w.day=name; delete w.dayId; }
  await Store.save(db); renderAll(); toast(name?('Übernommen: '+name):'Als Freies Training gesetzt');
}
async function deleteSession(key){
  if(!await askJa('Einheit löschen?', 'Sie verschwindet auch aus Verlauf und Rekorden. Das lässt sich nicht rückgängig machen.', 'Löschen', true)) return;
  db.workouts = db.workouts.filter(w=>(w.sessionId||w.id)!==key);
  await Store.save(db); renderAll(); toast('Gelöscht');
}
// Ein Menue fuer vergangene Einheiten, gleich in der Liste und im Kalender
const menuBtn = key => '<button class="mehrbtn" data-smenu="'+esc(key)+'" aria-label="Einheit bearbeiten, verschieben oder löschen">'+ic('mehr')+'</button>';
async function sessionMenu(key){
  const w = db.workouts.find(x=>(x.sessionId||x.id)===key);
  if(!w) return;
  const i = await askChoice((w.day||'Freies Training')+' · '+fmtDate(w.date),
    ['Bearbeiten','Umbenennen','Trainingstag zuordnen','Datum ändern','Löschen'], 4);
  if(i===null) return;
  await [editSession, renameSession, assignDay, moveSession, deleteSession][i](key);
  // Offen lassen, wenn die Rueckfrage verneint wurde
  if(i===0 && editingSession===key) calOv.style.display='none';
}
let wlistLimit=5, wlistOffen=null;
const tagKurz = d => new Date(d+'T12:00:00').toLocaleDateString('de-DE',{weekday:'short', day:'numeric', month:'short', ...(d.slice(0,4)===TODAY.slice(0,4)?{}:{year:'numeric'})});
const einheitSumme = g => g.reduce((a,w)=>{ const x=sessionStats(w); return {vol:a.vol+x.vol, saetze:a.saetze+x.n}; }, {vol:0, saetze:0});
// Uebungen dieser Einheit, deren e1RM ueber allem davor liegt. Die allererste zaehlt nicht.
function rekorde(g){
  const out=[];
  for(const w of g){
    const davor=db.workouts.filter(x=>x.exercise===w.exercise && x.date<w.date), neu=sessionStats(w).best;
    const alt=davor.reduce((a,x)=>Math.max(a,sessionStats(x).best),0);
    if(alt && neu>alt+1e-9) out.push({ex:w.exercise, neu, alt});
  }
  return out;
}
const saetzeText = l => l.map(x=>(x.warm?'W ':'')+komma(x.w)+' × '+x.r).join(', ');
const uebungZeile = (w, pr) => '<div class="uebung"><b>'+esc(w.exercise)+'</b>'+(pr.some(p=>p.ex===w.exercise)?' <span class="pr">Rekord</span>':'')
  + (w.swapped?'<span class="uebung-s">statt '+esc(w.swapped)+'</span>':'')
  + '<span class="uebung-s">'+saetzeText(w.sets)+'</span>'+(w.note?'<span class="uebung-s">„'+esc(w.note)+'“</span>':'')+'</div>';
function renderWList(){
  const groups = {};
  for(const w of db.workouts){
    const k = w.sessionId || w.id;
    (groups[k] = groups[k]||[]).push(w);
  }
  const gs = Object.values(groups).sort((a,b)=>a[0].date<b[0].date?1:-1).slice(0,wlistLimit);
  $('#wlist').innerHTML = gs.length ? gs.map(g=>{
    const key=g[0].sessionId||g[0].id, auf=wlistOffen===key, pr=rekorde(g), z=einheitSumme(g);
    return `<li class="einheit">
      <button class="zeile" data-einheit="${esc(key)}" aria-expanded="${auf}">
        <span class="zeile-m"><span class="li-t">${esc(g[0].day||'Freies Training')} <span class="einheit-d">${tagKurz(g[0].date)}</span></span>
        <span class="li-s">${anzahl(g.length,'Übung','Übungen')} · ${anzahl(z.saetze,'Satz','Sätze')} · ${nf(z.vol,0)} kg</span>
        ${pr.length?`<span class="pr">${anzahl(pr.length,'Rekord','Rekorde')}</span>`:''}</span>${ic(auf?'oben':'unten')}</button>${menuBtn(key)}
      ${auf?`<div class="einheit-m">${g.map(w=>uebungZeile(w, pr)).join('')}</div>`:''}
    </li>`;
  }).join('') : '<div class="emptybox"><div class="eb-t">Noch keine Einheit</div><div class="eb-s">Nach deinem ersten Training steht sie hier.</div></div>';
  $$('#wlist [data-einheit]').forEach(b=>b.onclick=()=>{ wlistOffen = wlistOffen===b.dataset.einheit ? null : b.dataset.einheit; renderWList(); });
  $$('#wlist [data-smenu]').forEach(b=>b.onclick=()=>sessionMenu(b.dataset.smenu));
  const _wm=$('#wlistMore'); const _wtot=Object.keys(groups).length;
  if(_wm){ if(_wtot>5){ _wm.style.display=''; _wm.textContent = wlistLimit>=_wtot ? 'Weniger anzeigen' : 'Mehr anzeigen'; } else _wm.style.display='none'; }
}

/* ---------------- Plan ---------------- */
const HILFE_SPLIT = "<button class=\"hilfe\" data-term=\"split\" aria-label=\"Was bedeutet Split?\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M9.6 9.4a2.5 2.5 0 114 2c-.9.6-1.6 1.1-1.6 2.2M12 16.8v.1\"></path></svg></button>";
let openDay = null, planOffen = null;     // offener Tag, offener (nicht aktiver) Plan
const zeileBtn = (attr, titel, unter, marke='') => '<li><button class="zeile" '+attr+'><span class="zeile-m"><span class="li-t">'+titel+marke+'</span><span class="li-s">'+unter+'</span></span>'+ic('rechts')+'</button></li>';
const mitTage = z => z ? 'zuletzt '+vorTagen(z) : 'noch nicht trainiert';
function renderPlan(){
  const host=$('#splits'), aktiv=aktiverPlan(), f=openDay ? findDay(openDay) : null;
  if(!f) openDay=null;
  if(planOffen && !db.splits.some(s=>s.id===planOffen)) planOffen=null;
  $('#planUnten').style.display = openDay || planOffen ? 'none' : '';
  if(f){ renderPlanTag(host, f.split, f.day); return; }
  const s = db.splits.find(x=>x.id===planOffen) || aktiv;
  if(!s){
    host.innerHTML='<div class="card"><div class="cardhead"><h2>Dein Plan</h2>'+HILFE_SPLIT+'</div><p class="hint" style="margin:0 0 14px">Noch kein Plan. Zum Loslegen gibt es eine Vorlage: '+VORLAGE.name+' mit zwei Tagen im Wechsel. Du kannst danach alles ändern.</p><button id="vorlageBtn" style="width:100%">Vorlage übernehmen</button></div>';
    $('#vorlageBtn').onclick=async()=>{ await vorlageAnlegen(); toast('Vorlage angelegt'); };
    return;
  }
  const n = s===aktiv ? naechsterTag(s) : null, andere = planOffen ? [] : db.splits.filter(x=>x!==s);
  host.innerHTML=(planOffen ? '<button class="link zurueck" data-a="zurueck">'+ic('links')+'Alle Pläne</button>' : '')
    + '<div class="card"><div class="cardhead"><h2>'+esc(s.name)+'</h2><button class="mehrbtn" data-a="planMenu" aria-label="Plan umbenennen, teilen oder löschen">'+ic('mehr')+'</button></div>'
    + '<p class="hint planstand">'+(s===aktiv ? 'Aktiver Plan' : 'Nicht aktiv')+' · '+mitTage(planZuletzt(s))+'</p>'
    + (s.days.length ? '<ul class="list">'+s.days.map(d=>zeileBtn('data-tag="'+esc(d.id)+'"', esc(d.name),
        (d.ex.length ? d.ex.map(esc).join(' · ') : 'Noch keine Übungen'), n && n.d===d ? '<span class="marke">als Nächstes</span>' : '')).join('')+'</ul>'
      : '<p class="hint">Noch keine Trainingstage.</p>')
    + '<button class="ghost tiny" data-a="addD" style="width:100%;margin-top:12px">'+ic('plus')+'Trainingstag</button>'
    + (s===aktiv ? '' : '<button data-a="aktiv" style="width:100%;margin-top:8px">Als aktiven Plan nutzen</button>')+'</div>'
    + (andere.length ? '<div class="card"><h2>Weitere Pläne</h2><ul class="list">'+andere.map(x=>zeileBtn('data-plan="'+esc(x.id)+'"', esc(x.name),
        anzahl(x.days.length,'Tag','Tage')+' · '+mitTage(planZuletzt(x)))).join('')+'</ul></div>' : '');
  const q=a=>host.querySelector('[data-a='+a+']'), oben=()=>{ renderPlan(); window.scrollTo(0,0); };
  if(q('zurueck')) q('zurueck').onclick=()=>{ planOffen=null; oben(); };
  if(q('aktiv')) q('aktiv').onclick=async()=>{ db.ui={...(db.ui||{}), plan:s.id}; planOffen=null; await Store.save(db); renderAll(); window.scrollTo(0,0); toast('Aktiver Plan: '+s.name); };
  host.querySelectorAll('[data-plan]').forEach(b=>b.onclick=()=>{ planOffen=b.dataset.plan; oben(); });
  host.querySelectorAll('[data-tag]').forEach(b=>b.onclick=()=>{ openDay=b.dataset.tag; oben(); });
  q('addD').onclick=async()=>{
    const name = await askText('Name des Trainingstags', '', 'z. B. Push A');
    if(!name || !name.trim()) return;
    const d = {id:uid(), name:name.trim(), ex:[], ziel:{}};
    s.days.push(d); openDay = d.id;
    await Store.save(db); renderAll(); window.scrollTo(0,0);
  };
  q('planMenu').onclick=async()=>{
    const i=await askChoice(s.name, ['Umbenennen','Löschen','Teilen'], 1);
    if(i===2) await teile({plaene:[s]});
    else if(i===0){
      const name = await askText('Neuer Name für den Plan', s.name);
      if(name && name.trim()){ s.name=name.trim(); await Store.save(db); renderAll(); }
    } else if(i===1){
      if(!await askJa('Plan löschen?', `„${s.name}“ wird mit allen Trainingstagen gelöscht. Deine bisherigen Einheiten bleiben erhalten.`, 'Löschen', true)) return;
      db.splits = db.splits.filter(x=>x!==s); planOffen=null;
      await Store.save(db); renderAll(); toast('Plan gelöscht');
    }
  };
}
function renderPlanTag(host, s, d){
  if(!d.ziel) d.ziel={};
  const zt = e => { const z=d.ziel[e]; return z ? (z.r ? z.s+' × '+z.r : anzahl(z.s,'Satz','Sätze')) : 'Ziel festlegen'; };
  host.innerHTML='<button class="link zurueck" data-a="zurueck">'+ic('links')+esc(s.name)+'</button>'
    + '<div class="card"><div class="cardhead"><h2>'+esc(d.name)+'</h2><button class="mehrbtn" data-a="tagMenu" aria-label="Trainingstag umbenennen oder löschen">'+ic('mehr')+'</button></div>'
    + '<p class="hint planstand">'+anzahl(d.ex.length,'Übung','Übungen')+' · '+mitTage(tagZuletzt(d))+'</p>'
    + (d.ex.length ? '<ul class="list">'+d.ex.map((e,i)=>'<li class="uebz"><div class="uebz-m"><div class="li-t">'+esc(e)+'</div><button class="link" data-ziel="'+i+'" aria-label="Ziel für '+esc(e)+'">'+zt(e)+'</button></div>'
        + '<button class="rund" data-hoch="'+i+'" aria-label="'+esc(e)+' nach oben"'+(i?'':' disabled')+'>'+ic('oben')+'</button>'
        + '<button class="rund" data-runter="'+i+'" aria-label="'+esc(e)+' nach unten"'+(i<d.ex.length-1?'':' disabled')+'>'+ic('unten')+'</button>'
        + '<button class="rund" data-weg="'+i+'" aria-label="'+esc(e)+' entfernen">'+ic('weg')+'</button></li>').join('')+'</ul>' : '')
    + '<button class="'+(d.ex.length?'ghost tiny':'')+'" data-a="addEx" style="width:100%;margin-top:12px">'+ic('plus')+'Übung hinzufügen</button>'
    + (d.ex.length ? '<button data-a="los" style="width:100%;margin-top:8px">Diesen Tag trainieren</button>' : '')+'</div>';
  const q=a=>host.querySelector('[data-a='+a+']'), sichern=async()=>{ await Store.save(db); renderAll(); };
  q('zurueck').onclick=()=>{ openDay=null; if(s!==aktiverPlan()) planOffen=s.id; renderPlan(); window.scrollTo(0,0); };
  if(q('los')) q('los').onclick=()=>{ if(atBlocks().length){ toast('Es läuft schon ein Training'); return; } zeigeLogSub('heute'); startWithDay(d.id); };
  const tausche=(i,k)=>{ [d.ex[i],d.ex[k]]=[d.ex[k],d.ex[i]]; return sichern(); };
  host.querySelectorAll('[data-hoch]').forEach(b=>b.onclick=()=>tausche(+b.dataset.hoch, +b.dataset.hoch-1));
  host.querySelectorAll('[data-runter]').forEach(b=>b.onclick=()=>tausche(+b.dataset.runter, +b.dataset.runter+1));
  host.querySelectorAll('[data-weg]').forEach(b=>b.onclick=()=>{ const [e]=d.ex.splice(+b.dataset.weg,1); if(!d.ex.includes(e)) delete d.ziel[e]; return sichern(); });
  host.querySelectorAll('[data-ziel]').forEach(b=>b.onclick=()=>openZiel(d, d.ex[+b.dataset.ziel]));
  q('addEx').onclick=async()=>{
    const name = await pickExercise();
    if(!name) return;
    if(d.ex.includes(name)){ toast('Schon in diesem Trainingstag'); return; }
    d.ex.push(name); await sichern();
  };
  q('tagMenu').onclick=async()=>{
    const i=await askChoice(d.name, ['Umbenennen','Löschen'], 1);
    if(i===0){
      const name = await askText('Neuer Name', d.name);
      if(name && name.trim()){
        // Alte Einheiten kennen nur den Namen. Sie behalten ihn, gehoeren aber weiter zu diesem Tag.
        for(const w of db.workouts) if(!w.dayId && istTag(w,d)) w.dayId=d.id;
        d.name=name.trim(); await sichern();
      }
    } else if(i===1){
      if(!await askJa('Trainingstag löschen?', `„${d.name}“ wird aus dem Plan gelöscht. Deine bisherigen Einheiten bleiben erhalten.`, 'Löschen', true)) return;
      s.days = s.days.filter(x=>x!==d); openDay=null; if(s!==aktiverPlan()) planOffen=s.id;
      await sichern(); toast('Trainingstag gelöscht');
    }
  };
}
$('#addSplit').onclick = async()=>{
  const n = await askText('Name des Plans', '', 'z. B. Push Pull Legs');
  if(!n || !n.trim()) return;
  const s={id:uid(), name:n.trim(), days:[]};
  db.splits.push(s); planOffen=s.id;
  await Store.save(db); renderAll(); window.scrollTo(0,0);
};
let logSub='heute';
function zeigeLogSub(v){
  logSub=v;
  $$('#logSub button').forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.s===v)));
  $('#v-heute').style.display = v==='heute' ? '' : 'none';
  $('#v-plaene').style.display = v==='plaene' ? '' : 'none';
}
$$('#logSub button').forEach(b=>b.onclick=()=>{ openDay=null; planOffen=null; renderPlan(); zeigeLogSub(b.dataset.s); window.scrollTo(0,0); });
$('#addExCat').onclick = ()=>neueUebung($('#exSearch').value.trim());

/* ---------------- Körper ---------------- */
function bodySorted(){ return [...db.body].sort((a,b)=>a.date<b.date?-1:1); }
function renderBody(){
  renderProfile();
  const b = bodySorted();
  const ws = b.filter(x=>x.weight!=null);
  const last = ws[ws.length-1];
  const m = a => a.length ? a.reduce((x,y)=>x+y,0)/a.length : null;
  // Schnitt der 7 Tage bis zur letzten Wiegung
  const ab = last ? iso(new Date(new Date(last.date+'T12:00:00').getTime()-6*864e5)) : '';
  const cur = m(ws.filter(x=>x.date>=ab).map(x=>x.weight));
  const delta = weightTrend(ws);
  // Linie: gleitender 7-Tage-Schnitt, damit Tagesschwankungen nicht ablenken
  const tag = x => new Date(x.date+'T12:00:00').getTime();
  const zeig = ws.slice(-28);
  const linie = zeig.map(x=>({x:tag(x), y:m(ws.filter(y=>tag(y)<=tag(x) && tag(y)>tag(x)-6.5*864e5).map(y=>y.weight))}));
  const kopf = '<div class="cardhead"><h2>Gewicht</h2><button class="wadd">Wiegen</button></div>';
  $('#weightCard').innerHTML = last ? `${kopf}
    <div class="w-zeile"><div><div class="w-big">${dec1(cur)} kg</div><div class="lab">Schnitt aus 7 Tagen</div></div>
    <div class="w-delta ${delta!=null?trendArt(delta):''}">${delta!=null?(delta>=0?'+':'−')+Math.abs(delta).toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2})+' kg<br>pro Woche':'Noch kein<br>Trend'}</div></div>
    ${sparkSVG(linie)}
    <div class="w-sub">${linie.length>1?'<span>seit '+fmtDate(zeig[0].date)+'</span>':''}<span>zuletzt ${dec1(last.weight)} kg · ${fmtDate(last.date)}</span></div>`
  : `${kopf}<div class="w-sub">Trag dein erstes Gewicht ein, dann erscheint hier dein Verlauf.</div>`;
  $('#weightCard').onclick = wiegen;
}
// Schnellster Weg zum Wiegen: Tipp auf die Gewichtskarte
async function wiegen(){
  const zuletzt = bodySorted().filter(x=>x.weight!=null).pop();
  const v = await askText('Gewicht eintragen', '', 'kg', {mode:'decimal', hint:zuletzt ? 'Zuletzt '+dec1(zuletzt.weight)+' kg am '+fmtDate(zuletzt.date) : 'In Kilogramm', datum:$('#bdate').value||TODAY});
  if(v===null) return;
  const kg = num(v), d = askOv.querySelector('.askdate').value||TODAY;
  if(kg==null || kg<20 || kg>400){ toast('Bitte ein Gewicht in kg eingeben, z. B. 82,5'); return; }
  dayEntry(d,true).weight = Math.round(kg*100)/100;
  if(await Store.save(db)!==false){ renderAll(); toast(nf(kg,2)+' kg gespeichert — '+fmtDate(d)); }
}
// Mini-Verlauf für die Gewichtskarte
function sparkSVG(p){
  if(!p || p.length<2) return '';
  const w=320, h=84, pad=10;
  const ys=p.map(q=>q.y), min=Math.min(...ys), span=(Math.max(...ys)-min)||1, x0=p[0].x, dx=(p[p.length-1].x-x0)||1;
  const co=p.map(q=>[pad+(q.x-x0)/dx*(w-2*pad), pad+(1-(q.y-min)/span)*(h-2*pad)]), z=co[co.length-1];
  return '<svg viewBox="0 0 '+w+' '+h+'" class="w-spark" aria-hidden="true">'
    +'<path d="'+smoothPath(co)+'" fill="none" stroke="var(--blue)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'
    +'<circle cx="'+z[0].toFixed(1)+'" cy="'+z[1].toFixed(1)+'" r="9" fill="var(--ink)"/></svg>';
}
function renderSteps(){
  const e=dayEntry($('#bdate').value||TODAY)||{};
  $('#steps').value = e.steps!=null ? de(e.steps) : '';
}
$('#steps').addEventListener('change', async()=>{
  const d=$('#bdate').value||TODAY, roh=$('#steps').value.trim(), n=Number(roh.replace(/[.\s\u00a0]/g,''));
  if(roh && !(Number.isInteger(n) && n>=0 && n<=200000)){ toast('Bitte eine ganze Zahl eingeben, z. B. 8500'); renderSteps(); return; }
  if(roh) dayEntry(d,true).steps=n; else { const e=dayEntry(d); if(!e || e.steps==null) return; delete e.steps; }
  await Store.save(db); renderAll(); toast(roh ? de(n)+' Schritte gespeichert' : 'Schritte gelöscht');
});
$('#steps').addEventListener('keydown', e=>{ if(e.key==='Enter') e.target.blur(); });
$('#dayNote').addEventListener('keydown', e=>{ if(e.key==='Enter') e.target.blur(); });

let curMeal = null;
// Ein gewaehlter Tag fuer Essen und Koerper; #bdate haelt ihn
const tagPlus = (d,n) => { const x=new Date(d+'T12:00:00'); x.setDate(x.getDate()+n); return iso(x); };
const tagName = d => ({[TODAY]:'Heute', [tagPlus(TODAY,-1)]:'Gestern', [tagPlus(TODAY,1)]:'Morgen'})[d]
  || new Date(d+'T12:00:00').toLocaleDateString('de-DE',{weekday:'long'});
function setzeTag(d){
  const ae=root.activeElement; if(ae && ae.closest('#v-koerper')) ae.blur();   // Eingabe noch unter dem alten Tag sichern
  $('#bdate').value=d; $('#bdate').dispatchEvent(new Event('change'));
}
function renderDayName(){
  const d = $('#bdate').value||TODAY, name = tagName(d), nah = /^(Heute|Gestern|Morgen)$/.test(name), kurz = nah ? tagKurz(d) : tagKurz(d).replace(/^\S+ /,'');
  $$('.daybar').forEach(b=>{
    b.querySelector('.tagwahl b').textContent = name;
    b.querySelector('.tagwahl span').textContent = kurz;
    b.querySelector('.tagwahl').setAttribute('aria-label', name+', '+kurz+'. Kalender öffnen');
    b.querySelector('.tagheute').style.display = d===TODAY ? 'none' : '';
  });
  $('#mealTitle').textContent = 'Mahlzeiten ' + (nah ? name.toLowerCase() : 'am '+fmtDate(d).slice(0,6));
}
$$('.daybar [data-tag]').forEach(b=>b.onclick=()=>setzeTag(+b.dataset.tag ? tagPlus($('#bdate').value||TODAY, +b.dataset.tag) : TODAY));
$$('.daybar .tagwahl').forEach(b=>b.onclick=()=>{ calSel=$('#bdate').value||TODAY; openCal(); });
// Vor einer Aenderung am Tag merken, danach sichern(). Klappt das nicht, gilt
// ueberall wieder der gespeicherte Stand, und der Aufrufer meldet keinen Erfolg.
function tagMerken(d){
  const alt = JSON.stringify(dayEntry(d)||null);
  return async ()=>{
    const ok = await Store.save(db);
    if(!ok){
      const war = JSON.parse(alt), i = db.body.findIndex(x=>x.date===d);
      if(i>=0) db.body.splice(i, 1, ...(war ? [war] : []));
    }
    invalidateFoodIdx();
    renderAll();
    return ok;
  };
}
function renderMeals(){
  const d = $('#bdate').value||TODAY;
  renderDayName();
  const e = db.body.find(x=>x.date===d);
  const meals = (e&&e.meals)||[];
  const sum = meals.reduce((a,m)=>a+(m.kcal||0), 0);
  const kt = (calorieTarget().kcal)||null;
  const macroStr=(f,c,p,pct)=>{
    const seg=[];
    // Nur zeigen, was angegeben wurde; ein Schnelleintrag hat oft nur Kalorien
    if(f!=null) seg.push('<b>'+Math.round(f)+'</b> F');
    if(c!=null) seg.push('<b>'+Math.round(c)+'</b> KH');
    if(p!=null) seg.push('<b>'+Math.round(p)+'</b> Eiw');
    if(pct!=null) seg.push(pct+' %');
    return seg.join(' · ');
  };
  const order = db.mealTypes||[];
  const byType = {};
  for(const m of meals){ const t=m.name||'Mahlzeit'; (byType[t]=byType[t]||[]).push(m); }
  const typeOrder = [...order, ...Object.keys(byType).filter(t=>!order.includes(t))];
  const groups = typeOrder.map(t=>{
    const items=byType[t]||[];
    const gk=items.reduce((a,m)=>a+(m.kcal||0),0), gp=items.reduce((a,m)=>a+(m.protein||0),0);
    const gf=items.reduce((a,m)=>a+(m.fat||0),0), gc=items.reduce((a,m)=>a+(m.carbs||0),0);
    const getb=kt?Math.round(gk/kt*100):null;
    const collapsed=!openMeals.has(t);
    const rows=items.map(m=>{
      const nm=m.pname||m.text||'Eintrag';
      const amt=m.g?Math.round(m.g)+' g':'';
      const etb=kt?Math.round((m.kcal||0)/kt*100):null;
      return '<div class="mi"><div class="mi-main"><div class="mi-t">'+esc(nm)+'</div>'
        +(amt?'<div class="mi-amt">'+amt+'</div>':'')
        +'<div class="mi-macros">'+macroStr(m.fat,m.carbs,m.protein,etb)+(m.salt!=null?' · '+nf(m.salt,2)+' Salz':'')+(m.fiber!=null?' · '+nf(m.fiber,1)+' Ballast':'')+'</div></div>'
        +'<div class="mi-side"><div class="mi-k">'+nf(m.kcal||0,0)+'</div>'
        +(m.k100!=null?'<button class="link" data-medit="'+m.id+'">Menge</button>':'')
        +'<button class="link warn" data-mdel="'+m.id+'">löschen</button></div></div>';
    }).join('');
    return '<div class="mealgrp">'
      +'<div class="mealgrp-head">'
        +'<button class="mealgrp-toggle" data-collapse="'+esc(t)+'"><span class="chev">'+ic(collapsed?'rechts':'unten')+'</span>'+esc(t)+'</button>'
        +'<span class="mealgrp-right"><span class="mealgrp-k">'+nf(gk,0)+' kcal</span><button class="mealgrp-add" data-add="'+esc(t)+'" aria-label="'+esc(t)+': Essen hinzufügen">'+ic('plus')+'</button></span>'
      +'</div>'
      +((foodCarts[cartKey(t)]||[]).length ? '<button class="link mealgrp-offen" data-add="'+esc(t)+'">'+foodCarts[cartKey(t)].length+' ausgewählt, noch nicht eingetragen</button>' : '')
      +(collapsed?'':('<div class="mealgrp-sub">'+macroStr(gf,gc,gp,getb)+'</div>'+(items.length?rows:'<div class="mi-empty">Noch nichts eingetragen</div>')))
      +'</div>';
  }).join('');
  const _mt=$('#mealTotal'); if(_mt) _mt.textContent = meals.length ? de(Math.round(sum))+' kcal' : '—';
  $('#mealList').innerHTML = groups;
  $$('#mealList [data-add]').forEach(b=>b.onclick=()=>{ curMeal=b.dataset.add; openFood(); });
  $$('#mealList [data-collapse]').forEach(b=>b.onclick=()=>{ const t=b.dataset.collapse; if(openMeals.has(t)) openMeals.delete(t); else openMeals.add(t); renderMeals(); });
  $$('#mealList [data-mdel]').forEach(b=>b.onclick=async()=>{
    const m = meals.find(x=>x.id===b.dataset.mdel);
    if(!m) return;
    const sichern = tagMerken(d);
    e.kcal = Math.max(0, Math.round((e.kcal||0) - (m.kcal||0)));
    e.protein = Math.max(0, Math.round((e.protein||0) - (m.protein||0)));
    if(m.fat!=null) e.fat = Math.max(0, Math.round((e.fat||0) - m.fat));
    if(m.carbs!=null) e.carbs = Math.max(0, Math.round((e.carbs||0) - m.carbs));
    e.meals = e.meals.filter(x=>x.id!==m.id);
    ohneLeereSummen(e);
    if(await sichern()) toast('Mahlzeit entfernt');
  });
  $$('#mealList [data-medit]').forEach(b=>b.onclick=async()=>{
    const m = meals.find(x=>x.id===b.dataset.medit);
    if(!m) return;
    const inp = await askText('Neue Menge (g / ml)', m.g||'', 'z. B. 150', {mode:'decimal', live:v=>{ const x=num(v); return x>0
      ? de(Math.round((m.k100||0)*x/100))+' kcal, '+de(Math.round((m.p100||0)*x/100))+' g Protein. Bisher '+de(Math.round(m.kcal||0))+' kcal.' : 'Bisher '+de(Math.round(m.kcal||0))+' kcal.'; }});
    if(inp===null) return;
    const g = num(inp); if(!(g>0)){ toast('Bitte eine Menge angeben'); return; }
    const nk = Math.round((m.k100||0)*g/100), np = Math.round((m.p100||0)*g/100);
    const nf = m.f100!=null?Math.round((m.f100||0)*g/100):null, nc = m.c100!=null?Math.round((m.c100||0)*g/100):null;
    const nsa = m.s100!=null?Math.round((m.s100||0)*g/100*10)/10:null, nfi = m.fib100!=null?Math.round((m.fib100||0)*g/100*10)/10:null;
    const sichern = tagMerken(d);
    e.kcal = Math.max(0, Math.round((e.kcal||0) - (m.kcal||0) + nk));
    e.protein = Math.max(0, Math.round((e.protein||0) - (m.protein||0) + np));
    if(m.fat!=null && nf!=null) e.fat = Math.max(0, Math.round((e.fat||0) - m.fat + nf));
    if(m.carbs!=null && nc!=null) e.carbs = Math.max(0, Math.round((e.carbs||0) - m.carbs + nc));
    m.kcal = nk; m.protein = np; if(nf!=null) m.fat = nf; if(nc!=null) m.carbs = nc; if(nsa!=null) m.salt = nsa; if(nfi!=null) m.fiber = nfi; m.g = g;
    if(m.pname) m.text = `${m.pname} — ${g} g`;
    else if(m.text) m.text = m.text.replace(/—\s*[\d.,]+\s*g/, '— '+g+' g');
    if(await sichern()) toast('Menge geändert');
  });
}
$('#bdate').addEventListener('change', ()=>{ renderMeals(); renderNutri(); renderWater(); renderMeas(); renderDayNote(); renderSteps(); });


/* ---------------- Suche: Normalisierung, Fuzzy-Scoring, lokale Quellen ---------------- */
// Ziel: Tippfehler- und umlauttolerante Suche, eigene Historie zuerst, Rohware findbar
// ohne exakten Markennamen. Alles hier ist synchron/offline — kein API-Call nötig.
const _FOLD = {'ä':'ae','ö':'oe','ü':'ue','ß':'ss','â':'a','à':'a','á':'a','ã':'a','å':'a','æ':'ae','ç':'c','è':'e','é':'e','ê':'e','ë':'e','ì':'i','í':'i','î':'i','ï':'i','ñ':'n','ò':'o','ó':'o','ô':'o','õ':'o','ø':'o','ù':'u','ú':'u','û':'u','ý':'y'};
function fold(s){
  const t = String(s==null?'':s).toLowerCase();
  let out = '';
  for(const ch of t) out += (_FOLD[ch]!==undefined ? _FOLD[ch] : ch);
  return out.replace(/[^a-z0-9]+/g,' ').trim();
}
function toks(s){ const f=fold(s); return f?f.split(' '):[]; }

// Levenshtein mit früher Abbruchgrenze — nur für kurze Wörter, daher billig.
function lev(a,b,max){
  if(a===b) return 0;
  const la=a.length, lb=b.length;
  if(Math.abs(la-lb)>max) return max+1;
  let prev=new Array(lb+1), cur=new Array(lb+1);
  for(let j=0;j<=lb;j++) prev[j]=j;
  for(let i=1;i<=la;i++){
    cur[0]=i; let best=cur[0];
    for(let j=1;j<=lb;j++){
      const c = a.charCodeAt(i-1)===b.charCodeAt(j-1) ? 0 : 1;
      cur[j]=Math.min(prev[j]+1, cur[j-1]+1, prev[j-1]+c);
      if(cur[j]<best) best=cur[j];
    }
    if(best>max) return max+1;
    const t=prev; prev=cur; cur=t;
  }
  return prev[lb];
}
// Wie gut passt ein Such-Token auf irgendeines der Namens-Token?
function tokScore(qt, nts){
  let best=0;
  for(const nt of nts){
    let s=0;
    if(nt===qt) s=100;
    else if(nt.startsWith(qt)) s=82-Math.min(22, nt.length-qt.length);
    else if(qt.length>=5 && qt.startsWith(nt)) s=60;              // "haehnchenbrust" vs. "haehnchen"
    else if(qt.length>=4 && nt.indexOf(qt)>=0) s=48;              // Wortmitte
    else if(qt.length>=4){
      const max = qt.length>=7 ? 2 : 1;                            // Tippfehlertoleranz
      const d = lev(qt, nt, max);
      if(d<=max) s=58-12*d;
      else if(qt.length>=5 && nt.length>qt.length){
        // abgebrochenes Wort MIT Tippfehler: "susskart" → "suesskartoffel"
        const m2 = qt.length>=8 ? 2 : 1;
        let bd = m2+1;
        for(let k=-1;k<=1;k++){
          const L=qt.length+k;
          if(L<3 || L>nt.length) continue;
          const d2=lev(qt, nt.slice(0,L), m2);
          if(d2<bd) bd=d2;
        }
        if(bd<=m2) s=52-10*bd;
      }
    }
    if(s>best) best=s;
  }
  return best;
}
// Gesamtscore eines Produktnamens gegen die Suchanfrage. 0 = passt nicht.
function scoreName(name, brand, extra, q){
  const qts=toks(q); if(!qts.length) return 0;
  const nts=toks(name); if(!nts.length) return 0;
  const bts=toks(brand);
  const xts=toks(extra);
  let sum=0;
  for(const qt of qts){
    const s=Math.max(tokScore(qt,nts), tokScore(qt,xts)*0.95, tokScore(qt,bts)*0.6);
    if(s<=0) return 0;                       // jedes Such-Token muss irgendwo matchen
    sum+=s;
  }
  let sc=sum/qts.length;
  const nf=nts.join(' '), qf=qts.join(' ');
  if(nf===qf) sc+=140;                       // exakter Treffer ganz nach oben
  else if(nf.startsWith(qf)) sc+=70;         // "Süßkartoffel …" vor "Bio-Pommes aus Süßkartoffel"
  sc-=Math.max(0, nts.length-qts.length)*7;  // je mehr Zusatzwörter, desto unspezifischer
  sc-=Math.min(25, nf.length/8);             // lange Namen = eher Fertigprodukt
  return Math.max(1, sc);
}

// ---- Grundnahrungsmittel: Rohware, die in Open Food Facts kaum sauber existiert ----
// [Name, kcal, Protein, Fett, KH, Salz, Ballaststoffe, Portion in g, Synonyme]
// Werte pro 100 g, roh/trocken sofern nicht anders angegeben.
const BASE_FOODS_RAW=[
["Süßkartoffel, roh",86,1.6,0.1,20,0.02,3,200,"sweet potato batate"],
["Kartoffel, roh",77,2,0.1,17,0.01,2.2,200,"potato erdapfel"],
["Karotte",41,0.9,0.2,9.6,0.17,2.8,80,"mohrrübe möhre carrot"],
["Brokkoli",34,2.8,0.4,7,0.08,2.6,200,"broccoli"],
["Blumenkohl",25,1.9,0.3,5,0.08,2,200,"karfiol cauliflower"],
["Zucchini",17,1.2,0.3,3.1,0.02,1,200,"courgette"],
["Paprika, rot",31,1,0.3,6,0.01,2.1,150,"peperoni bell pepper"],
["Tomate",18,0.9,0.2,3.9,0.01,1.2,120,"tomato"],
["Gurke",15,0.7,0.1,3.6,0.01,0.5,150,"cucumber salatgurke"],
["Zwiebel",40,1.1,0.1,9.3,0.01,1.7,80,"onion"],
["Knoblauch",149,6.4,0.5,33,0.04,2.1,5,"garlic"],
["Spinat",23,2.9,0.4,3.6,0.2,2.2,150,"spinach"],
["Champignons",22,3.1,0.3,3.3,0.01,1,150,"pilze mushrooms"],
["Aubergine",25,1,0.2,5.9,0.01,3,200,"eggplant melanzani"],
["Grüne Bohnen",31,1.8,0.1,7,0.02,2.7,150,"buschbohnen green beans"],
["Erbsen",81,5.4,0.4,14,0.01,5.1,150,"peas"],
["Mais",86,3.3,1.4,19,0.04,2,100,"corn"],
["Rosenkohl",43,3.4,0.3,9,0.06,3.8,200,"brussels sprouts"],
["Weißkohl",25,1.3,0.1,5.8,0.04,2.5,200,"weisskraut cabbage"],
["Rotkohl",31,1.4,0.2,7.4,0.07,2.1,200,"blaukraut red cabbage"],
["Kürbis (Hokkaido)",26,1,0.1,6.5,0.01,0.5,200,"pumpkin"],
["Rote Bete",43,1.6,0.2,10,0.19,2.8,150,"beete beetroot randen"],
["Sellerie",16,0.7,0.2,3,0.2,1.6,100,"celery"],
["Lauch",61,1.5,0.3,14,0.05,1.8,150,"porree leek"],
["Kopfsalat",14,1.4,0.2,1.1,0.02,1.3,80,"salat lettuce"],
["Feldsalat",14,1.8,0.4,0.7,0.03,1.5,50,"rapunzel"],
["Avocado",160,2,15,8.5,0.02,6.7,150,"avocado"],
["Spargel",20,2.2,0.1,3.9,0.01,2.1,250,"asparagus"],
["Banane",89,1.1,0.3,23,0.01,2.6,120,"banana"],
["Apfel",52,0.3,0.2,14,0.01,2.4,150,"apple"],
["Birne",57,0.4,0.1,15,0.01,3.1,150,"pear"],
["Orange",47,0.9,0.1,12,0.01,2.4,180,"apfelsine"],
["Mandarine",53,0.8,0.3,13,0.01,1.8,80,"clementine"],
["Erdbeeren",32,0.7,0.3,7.7,0.01,2,150,"strawberries"],
["Heidelbeeren",57,0.7,0.3,14,0.01,2.4,125,"blaubeeren blueberries"],
["Himbeeren",52,1.2,0.7,12,0.01,6.5,125,"raspberries"],
["Weintrauben",69,0.7,0.2,18,0.01,0.9,150,"trauben grapes"],
["Ananas",50,0.5,0.1,13,0.01,1.4,150,"pineapple"],
["Mango",60,0.8,0.4,15,0.01,1.6,150,"mango"],
["Wassermelone",30,0.6,0.2,7.6,0.01,0.4,250,"melone watermelon"],
["Kiwi",61,1.1,0.5,15,0.01,3,80,"kiwi"],
["Pfirsich",39,0.9,0.3,10,0.01,1.5,150,"peach nektarine"],
["Zitrone",29,1.1,0.3,9,0.01,2.8,60,"lemon"],
["Datteln, getrocknet",282,2.5,0.4,75,0.01,8,25,"dates medjool"],
["Rosinen",299,3.1,0.5,79,0.03,3.7,30,"raisins sultaninen"],
["Hähnchenbrustfilet, roh",106,23,1.2,0,0.15,0,150,"huhn hühnchen chicken poulet haehnchenbrust"],
["Hähnchenschenkel",172,18,11,0,0.2,0,150,"keule chicken thigh"],
["Putenbrustfilet",105,24,1,0,0.15,0,150,"pute truthahn turkey"],
["Rinderhackfleisch, mager (5%)",137,21,5,0,0.15,0,150,"hack hackfleisch rind beef mince"],
["Gemischtes Hackfleisch",232,18,18,0,0.2,0,150,"hack hackfleisch mett"],
["Schweineschnitzel",108,22,2,0,0.15,0,150,"schwein pork"],
["Rumpsteak",130,22,4.5,0,0.15,0,200,"steak rind beef"],
["Lachs, roh",208,20,13,0,0.1,0,150,"salmon"],
["Lachs, geräuchert",180,22,10,0,3.5,0,50,"raeucherlachs smoked salmon"],
["Thunfisch, Dose im eigenen Saft",116,26,1,0,0.9,0,120,"tuna"],
["Kabeljau",82,18,0.7,0,0.2,0,150,"dorsch cod"],
["Forelle",119,20,3.5,0,0.1,0,150,"trout"],
["Garnelen",99,24,0.3,0,0.4,0,150,"shrimps scampi prawns"],
["Ei (Hühnerei)",143,12.6,9.5,0.7,0.35,0,58,"eier egg huehnerei"],
["Eiklar",52,11,0.2,0.7,0.4,0,33,"eiweiss egg white"],
["Eigelb",322,16,27,3.6,0.1,0,17,"dotter egg yolk"],
["Magerquark",67,12,0.2,4,0.1,0,250,"quark curd"],
["Speisequark 20%",109,12,5.1,3.2,0.1,0,250,"quark"],
["Skyr",63,11,0.2,4,0.1,0,150,"skyr"],
["Naturjoghurt 3,5%",63,3.5,3.5,4.7,0.13,0,150,"joghurt yogurt"],
["Griechischer Joghurt 10%",133,5.5,10,3.5,0.1,0,150,"joghurt greek yogurt"],
["Milch 3,5%",64,3.4,3.5,4.8,0.13,0,200,"vollmilch milk"],
["Milch 1,5%",47,3.4,1.5,4.9,0.13,0,200,"milk fettarme"],
["Hüttenkäse",98,12,4.3,3,0.5,0,200,"koerniger frischkaese cottage cheese"],
["Gouda",356,25,28,0,2,0,30,"kaese cheese"],
["Mozzarella",254,18,20,1,1.2,0,125,"kaese cheese"],
["Feta",264,14,21,4.1,3,0,50,"schafskaese kaese"],
["Parmesan",392,36,27,0,1.6,0,15,"kaese parmigiano"],
["Frischkäse",253,6,24,3,0.8,0,30,"cream cheese philadelphia"],
["Butter",741,0.7,82,0.6,1.2,0,10,"butter"],
["Harzer Käse",125,30,0.7,0,3,0,125,"harzer roller kaese"],
["Reis, weiß (roh)",351,7,0.6,77,0.01,1.3,75,"rice basmati langkorn"],
["Reis, Vollkorn (roh)",350,7.8,2.7,70,0.01,3.5,75,"naturreis brown rice"],
["Nudeln, Hartweizen (roh)",358,12.5,1.5,71,0.01,3,100,"pasta spaghetti penne"],
["Vollkornnudeln (roh)",337,14,2.5,60,0.01,9,100,"pasta vollkorn"],
["Haferflocken",372,13.5,7,59,0.01,10,60,"hafer oats porridge"],
["Couscous (trocken)",358,12,0.6,72,0.01,5,80,"couscous"],
["Quinoa (trocken)",368,14,6.1,58,0.01,7,75,"quinoa"],
["Linsen (trocken)",353,25,1.1,60,0.01,11,80,"lentils"],
["Kichererbsen (trocken)",364,19,6,61,0.02,17,80,"chickpeas"],
["Kidneybohnen, Dose",100,7,0.5,13,0.5,6,120,"bohnen beans"],
["Vollkornbrot",210,7,1.5,38,1.1,6.5,45,"brot bread"],
["Toastbrot",265,8,3.5,48,1.1,3,25,"toast brot"],
["Weizenbrötchen",275,9,1.5,55,1.2,3,60,"broetchen semmel roll"],
["Knäckebrot",350,10,1.5,66,1.1,16,10,"knaeckebrot"],
["Weizenmehl Type 405",348,10,1,72,0.01,3,100,"mehl flour"],
["Mandeln",589,21,51,5.4,0.01,12,30,"almonds nuesse"],
["Walnüsse",654,15,65,7,0.01,6.7,30,"walnuts nuesse"],
["Haselnüsse",644,15,62,7,0.01,8,30,"hazelnuts nuesse"],
["Cashewkerne",553,18,44,27,0.02,3.3,30,"cashews nuesse"],
["Erdnüsse",567,26,49,8,0.02,8.5,30,"peanuts nuesse"],
["Erdnussbutter",588,25,50,12,0.5,6,20,"peanut butter erdnussmus"],
["Sonnenblumenkerne",584,21,51,11,0.01,8.6,20,"kerne seeds"],
["Leinsamen",534,18,42,1.6,0.03,27,15,"flaxseed"],
["Chiasamen",486,17,31,6,0.02,34,15,"chia"],
["Olivenöl",884,0,100,0,0,0,10,"oel oil olive"],
["Rapsöl",884,0,100,0,0,0,10,"oel oil canola"],
["Kokosöl",892,0,99,0,0,0,10,"oel oil coconut"],
["Tofu, natur",127,13,7.5,1,0.02,1,200,"tofu soja"],
["Räuchertofu",160,17,9.5,1,1,1.5,200,"tofu smoked"],
["Sojamilch, ungesüßt",33,3.3,1.8,0.6,0.09,0.6,200,"soja drink soy milk"],
["Hafermilch",45,0.5,1.5,6.6,0.09,0.8,200,"hafer drink oat milk"],
["Whey Protein (Pulver)",375,78,4,6,0.5,0,30,"eiweisspulver proteinpulver shake"],
["Honig",304,0.3,0,82,0.01,0.2,20,"honey"],
["Zucker",400,0,0,100,0,0,5,"sugar haushaltszucker"],
["Zartbitterschokolade 85%",592,10,46,22,0.02,12,25,"schokolade dark chocolate"],
["Vollmilchschokolade",535,7.3,30,59,0.08,3.4,25,"schokolade chocolate"],
["Ketchup",102,1.2,0.1,24,1.8,0.4,20,"tomatenketchup"],
["Mayonnaise",680,1.1,75,1.5,1.2,0,15,"mayo"],
["Senf",66,4.4,3.5,5,3,3,10,"mustard"]
];
// Häufig geloggte Basics gewinnen bei knappen Scores gegen exotischere Nachbarn
// ("chicken" soll Hähnchenbrust bringen, nicht Hähnchenschenkel).
const BASE_PRIO=new Set(['Süßkartoffel, roh','Kartoffel, roh','Karotte','Brokkoli','Tomate','Gurke','Zwiebel','Paprika, rot','Avocado','Banane','Apfel','Heidelbeeren','Hähnchenbrustfilet, roh','Putenbrustfilet','Rinderhackfleisch, mager (5%)','Lachs, roh','Thunfisch, Dose im eigenen Saft','Ei (Hühnerei)','Magerquark','Skyr','Naturjoghurt 3,5%','Milch 3,5%','Hüttenkäse','Gouda','Butter','Reis, weiß (roh)','Nudeln, Hartweizen (roh)','Haferflocken','Linsen (trocken)','Kichererbsen (trocken)','Vollkornbrot','Mandeln','Erdnussbutter','Olivenöl','Tofu, natur','Whey Protein (Pulver)']);
const BASE_FOODS=BASE_FOODS_RAW.map(r=>({code:'', name:r[0], brand:'', kc100:r[1], pr100:r[2], ft100:r[3], cb100:r[4], s100:r[5], fib100:r[6], qty:'', serving:r[7], _alias:r[8]||'', _prio:BASE_PRIO.has(r[0])?1:0, _base:true}));

// ---- Index über alles, was Robert schon mal gegessen hat ----
let _localIdx=null;
function invalidateFoodIdx(){ _localIdx=null; }
function localFoods(){
  if(_localIdx) return _localIdx;
  const map=new Map();
  const put=(p,date)=>{
    if(!p || p.kc100==null || !String(p.name||'').trim()) return;
    const key=fold(p.name)+'|'+fold(p.brand||'');
    if(key==='|') return;
    const e=map.get(key);
    if(e){ e.uses++; if(date && date>e.last) e.last=date; if(!e.p.code && p.code) e.p.code=p.code; if(!e.p.serving && p.serving) e.p.serving=p.serving; }
    else map.set(key,{p:Object.assign({},p), uses:1, last:date||''});
  };
  // Eigene Barcodes zuerst: nach einer Korrektur gelten ihre Werte, nicht die alten
  for(const code of Object.keys(db.customBarcodes||{})){ const p=customToProd(code); if(p) put(p,''); }
  for(const f of (db.foodFav||[])) put({code:f.code||'', name:f.name, brand:f.brand||'', kc100:f.kc100, pr100:f.pr100||0, ft100:f.ft100||0, cb100:f.cb100||0, s100:f.s100, fib100:f.fib100, qty:f.qty||'', serving:f.serving||0}, '');
  for(const d of (db.body||[])){
    for(const m of (d.meals||[])){
      if(m.k100==null) continue;
      const nm=String(m.pname||m.text||'').replace(/\s+[—-]\s+[\d.,]+\s*(g|ml|×|x).*$/i,'').trim();
      put({code:'', name:nm, brand:'', kc100:m.k100, pr100:m.p100||0, ft100:m.f100||0, cb100:m.c100||0, s100:(m.s100!=null?m.s100:null), fib100:(m.fib100!=null?m.fib100:null), qty:'', serving:m.g||0}, d.date||'');
    }
  }
  _localIdx=[...map.values()];
  return _localIdx;
}
function daysAgo(d){ if(!d) return 9999; const a=new Date(d+'T00:00:00'), b=new Date(TODAY+'T00:00:00'); if(isNaN(a)) return 9999; return Math.round((b-a)/86400000); }
function searchLocal(q, limit){
  const out=[];
  for(const e of localFoods()){
    let s=scoreName(e.p.name, e.p.brand, '', q);
    if(!s) continue;
    s+=Math.min(20, (e.uses-1)*4);                        // oft gegessen = wahrscheinlicher
    const da=daysAgo(e.last);
    if(da<=7) s+=15; else if(da<=30) s+=8;                // kürzlich gegessen
    out.push({p:e.p, s});
  }
  out.sort((a,b)=>b.s-a.s);
  return out.slice(0, limit||8).map(x=>x.p);
}
function searchBase(q, limit){
  const out=[];
  for(const p of BASE_FOODS){
    let s=scoreName(p.name, '', p._alias, q);
    if(s>0){ if(p._prio) s+=10; out.push({p,s}); }
  }
  out.sort((a,b)=>b.s-a.s);
  return out.slice(0, limit||6).map(x=>x.p);
}
// OFF liefert unsortiert — deshalb hier nach Relevanz nachranken und Dubletten raus.
// Passt nicht jedes Suchwort, zaehlt der Anteil: "ehrmann pudding" soll auch dann
// etwas zeigen, wenn die Marke in der Datenbank fehlt. Solche Treffer stehen immer hinten.
function rankOff(res, q, exclude){
  const seen=new Set((exclude||[]).map(p=>fold(p.name)+'|'+fold(p.brand||'')));
  const voll=[], teil=[], qts=toks(q);
  for(const p of (res||[])){
    const key=fold(p.name)+'|'+fold(p.brand||'');
    if(seen.has(key)) continue;
    seen.add(key);
    let s=scoreName(p.name, p.brand, '', q);
    if(s>0){
      if(!p.brand) s+=12;            // ohne Marke = eher das generische Produkt
      if(p.serving>0) s+=2;
      if(p.lang==='de') s+=15;
      voll.push({p,s});
    } else {
      const da=qts.filter(t=>scoreName(p.name, p.brand, '', t)>0).length;
      if(da && da*2>=qts.length) teil.push({p, s:da+(p.lang==='de'?0.5:0)});
    }
  }
  voll.sort((a,b)=>b.s-a.s); teil.sort((a,b)=>b.s-a.s);
  return voll.concat(teil.slice(0,15)).map(x=>x.p);
}

/* ---------------- Open Food Facts: Produktsuche & Barcode ---------------- */
const OFF='https://world.openfoodfacts.org';
const OFF_SUCHE='https://search.openfoodfacts.org';
const OFF_FELDER='code,product_name,product_name_de,brands,nutriments,quantity,serving_quantity,lang';
// Die Suche liefert Marken als Liste mit Vorsatz ("xx:k-classic"), der Barcode-Abruf als Text
function offMarke(b){
  const m=String((Array.isArray(b) ? b[0] : String(b||'').split(',')[0])||'').trim();
  return /^[a-z]{2}:/.test(m) ? m.slice(3).replace(/[-_]+/g,' ').replace(/(^|\s)\S/g, c=>c.toUpperCase()) : m;
}
// Alles, was die Datenbank weiss. Fehlende Werte bleiben null; Energie notfalls aus kJ.
function mapRoh(p){
  const n=p.nutriments||{};
  let kc=num(n['energy-kcal_100g']);
  if(kc==null){ const kj=num(n['energy-kj_100g']) ?? num(n['energy_100g']); if(kj!=null) kc=Math.round(kj/4.184); }
  let sa=num(n['salt_100g']);
  if(sa==null){ const so=num(n['sodium_100g']); if(so!=null) sa=Math.round(so*2.5*100)/100; }
  let fb=num(n['fiber_100g']); if(fb==null) fb=num(n['fibers_100g']);
  return {code:p.code, name:String(p.product_name_de||p.product_name||'').trim(), brand:offMarke(p.brands), kc100:kc, pr100:num(n['proteins_100g']), ft100:num(n['fat_100g']),
    cb100:num(n['carbohydrates_100g']), s100:sa, fib100:fb, qty:String(p.quantity||'').trim(), serving:num(p.serving_quantity)||0, lang:p.lang||''};
}
function mapProd(p){
  const r=mapRoh(p);
  return r.kc100==null ? null : {...r, name:r.name||'Unbenannt', pr100:r.pr100??0, ft100:r.ft100??0, cb100:r.cb100??0};
}
// Sonderzeichen und grosses OR/AND haben in der Suche eine Bedeutung. Die Woerter
// werden mit OR verknuepft, weil sonst eine Marke im Suchtext alles ausschliesst.
const offAnfrage = q => q.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim().split(' ').join(' OR ');
// OFF-Server liefern pro Anfrage zufällig mal keinen CORS-Header → "Failed to fetch".
// Deshalb mehrfach wiederholen; ein neuer Versuch trifft meist einen funktionierenden Server.
async function fetchJSONRetry(u, {signal, tries=3, delay=300, ok404=false}={}){
  let last;
  for(let i=0;i<tries;i++){
    if(signal && signal.aborted) throw Object.assign(new Error('abort'),{name:'AbortError'});
    try{
      const r=await fetch(u,{signal});
      if(r.status===404 && ok404) return null;
      if(!r.ok) throw Object.assign(new Error('HTTP '+r.status), {status:r.status});
      return await r.json();
    }catch(e){
      if(e.name==='AbortError') throw e;
      last=e;
      if(e.status>=400 && e.status<500) break;      // Ablehnung: Nachhaken macht es schlimmer
      if(i<tries-1) await new Promise(res=>setTimeout(res, delay*2**i));
    }
  }
  throw last||new Error('fetch fehlgeschlagen');
}
const _offCache=new Map();   // Treffer dieser Sitzung, damit gleiche Suchen nicht erneut anfragen
async function offSearch(q, signal){
  const key=fold(q);
  if(_offCache.has(key)) return _offCache.get(key);
  const neu=OFF_SUCHE+'/search?q='+encodeURIComponent(offAnfrage(q))+'&langs=de&page_size=100&fields='+OFF_FELDER;
  const alt=OFF+'/cgi/search.pl?search_terms='+encodeURIComponent(q)+'&search_simple=1&action=process&json=1&page_size=60&fields='+OFF_FELDER;
  let uhr;
  const zuLang=new Promise((_,nein)=>{ uhr=setTimeout(()=>nein(new Error('Zeitlimit')), 12000); });
  const holen=async()=>{
    try{ return await fetchJSONRetry(neu,{signal, tries:2}); }
    // Faellt die Suche aus, hilft vielleicht die aeltere. Bei "zu viele Anfragen" nicht nachhaken.
    catch(e){ if(e.name==='AbortError' || e.status===429) throw e; return fetchJSONRetry(alt,{signal, tries:1}); }
  };
  let d;
  try{ d=await Promise.race([holen(), zuLang]); } finally{ clearTimeout(uhr); }
  const res=(d.hits||d.products||[]).map(mapProd).filter(Boolean);
  if(_offCache.size>=30) _offCache.delete(_offCache.keys().next().value);
  _offCache.set(key, res);
  return res;
}
async function offBarcode(code){
  const u=OFF+'/api/v2/product/'+encodeURIComponent(code)+'.json?fields='+OFF_FELDER;
  // Bei haengendem Netz nicht endlos warten
  const ac=new AbortController(), t=setTimeout(()=>ac.abort(), 10000);
  let d;
  try{ d=await fetchJSONRetry(u,{signal:ac.signal, ok404:true}); }   // 404 = Produkt unbekannt
  finally{ clearTimeout(t); }
  if(!d || d.status!==1 || !d.product) return null;
  return mapProd(d.product) || {...mapRoh(d.product), unvollstaendig:true};   // bekannt, aber ohne Kalorien
}
// Letzte Ziffer von EAN-8, UPC-A und EAN-13. Faengt Tippfehler beim Abschreiben ab.
function pruefziffer(code){
  if(!/^(\d{8}|\d{12,13})$/.test(code)) return true;
  const z=[...code].reverse().map(Number);
  return z.reduce((a,c,i)=>a+c*(i%2?3:1),0)%10===0;
}

/* ---------------- Naehrwerttabelle aus erkanntem Text ----------------
   Die Texterkennung macht das iPhone ("Text scannen"), hier wird nur gelesen.
   Je nach Packung kommt der Text zeilenweise (Fett 7,0 g) oder spaltenweise an
   (erst alle Namen, dann alle Werte). Gesucht sind die Werte pro 100 g. */
function leseNaehrwerte(text){
  const t=String(text||'').toLowerCase().replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ß/g,'ss')
    .replace(/\bo(?=[.,]\d)/g,'0').replace(/(\d)\s*([.,])\s*(?=\d)/g,'$1$2').replace(/(\d)[.](\d{3})(?=\s*kj)/g,'$1$2');
  const out={kc100:null, pr100:null, ft100:null, cb100:null, s100:null, fib100:null};
  const iPort=t.search(/portion|serving/), i100=t.search(/100\s*(?:g|ml)\b/);
  const zweite = iPort>=0 && i100>iPort;                       // Spalte "pro Portion" steht zuerst
  const zahl = x => parseFloat(x.replace(',','.'));
  const waehle = l => l.length ? l[zweite && l.length>1 ? 1 : 0] : null;
  // Energie: am sichersten an der Einheit zu erkennen
  let kc=waehle([...t.matchAll(/(\d+(?:[.,]\d+)?)\s*kcal/g)].map(m=>zahl(m[1])));
  if(kc==null){ const m=t.match(/(?:kj\s*\/\s*kcal|kcal\s*\/\s*kj)\D*(\d+)\s*\/\s*(\d+)/); if(m) kc=Math.min(+m[1], +m[2]); }
  if(kc==null){ const kj=waehle([...t.matchAll(/(\d+(?:[.,]\d+)?)\s*kj/g)].map(m=>zahl(m[1]))); if(kj!=null) kc=Math.round(kj/4.184); }
  if(kc!=null && kc<=950) out.kc100=kc;
  // Namen der Zeilen; x = Unterzeile wie "davon Zucker", die nicht gebraucht wird
  const NAMEN=/((?:davon|of which)?[\s:-]*(?:gesattigte?\w*(?:\s+fettsauren)?|(?:einfach|mehrfach)\s+ungesattigte?\w*(?:\s+fettsauren)?|ges\.\s*fetts\w*|saturates|saturated fat|zucker\w*|sugars?|mehrwertige alkohole|starke))|(eiweiss\w*|eiweib|protein\w*)|(kohlenhydrate?\w*|carbohydrates?)|(ballaststoffe?|fib(?:re|er))|(\bsalz|\bsalt\b)|(\bfett\b|\bfat\b)/g;
  const ART=['x','pr100','cb100','fib100','s100','ft100'];
  let f=[...t.matchAll(NAMEN)].map(m=>({art:ART[m.slice(1).findIndex(Boolean)], von:m.index, bis:m.index+m[0].length}));
  if(!f.length) return out;
  const stoff = s => s.replace(/\d+(?:[.,]\d+)?\s*(?:kj|kcal)/g,' ').replace(/\d+(?:[.,]\d+)?\s*%/g,' ')
    .replace(/(?:pro|je|per)\s*\d+\s*(?:g|ml)\b/g,' ').replace(/\(\s*\d+\s*(?:g|ml)\s*\)/g,' ');
  const werte = s => [...stoff(s).matchAll(/(\d+(?:[.,]\d+)?)\s*(mg)?/g)].map(m=>zahl(m[1])/(m[2]?1000:1));
  // Mehrsprachig: "Fett / Fat" ist eine Zeile
  f=f.filter((x,i)=>!(i+1<f.length && f[i+1].art===x.art && x.art!=='x' && !/\d/.test(t.slice(x.bis, f[i+1].von))));
  f.forEach((x,i)=>{ x.w=werte(t.slice(x.bis, i+1<f.length ? f[i+1].von : undefined)); });
  const setze=(art,v)=>{ if(art!=='x' && out[art]==null && v!=null && v<=100) out[art]=v; };
  if(f.length>1 && f.slice(0,-1).filter(x=>!x.w.length).length*2 >= f.length-1){
    // Spaltenweise: nur zuordnen, wenn die Anzahl aufgeht, sonst waere es geraten
    const l=f[f.length-1].w, n=f.length;
    if(f.slice(0,-1).every(x=>!x.w.length) && l.length && l.length%n===0){
      const ab = zweite && l.length>=2*n ? n : 0;
      f.forEach((x,i)=>setze(x.art, l[ab+i]));
    }
  } else f.forEach(x=>setze(x.art, waehle(x.w)));
  return out;
}

/* ---------------- Gespeicherte Mahlzeiten & Tag kopieren ----------------
   Wer jeden Morgen dasselbe isst, soll das mit einem Tipp eintragen koennen
   statt vier Produkte einzeln zu suchen. Eine gespeicherte Mahlzeit ist ein
   Buendel fertiger Eintraege — genau das, was sonst im Warenkorb liegt. */
async function saveMealSet(name, items){
  const alt = db.savedMeals;
  db.savedMeals = [...(alt||[])];
  const clean = items.map(i=>Object.assign({}, i));
  const idx = db.savedMeals.findIndex(m=>m.name.toLowerCase()===name.toLowerCase());
  if(idx>=0) db.savedMeals[idx] = {id:db.savedMeals[idx].id, name, items:clean};
  else db.savedMeals.unshift({id:uid(), name, items:clean});
  db.savedMeals = db.savedMeals.slice(0,40);
  const ok = await Store.save(db);
  if(!ok) db.savedMeals = alt;
  return ok;
}
function mealSetKcal(m){ return Math.round((m.items||[]).reduce((a,i)=>a+(i.kc||0),0)); }
function applyMealSet(m){
  for(const it of (m.items||[])) foodCart.push(Object.assign({}, it));
  renderCart();
  toast(m.name+' ist in der Auswahl');
}
// Alle Mahlzeiten eines frueheren Tages zusaetzlich in den aktuellen Tag legen.
async function copyDayMeals(vonDatum, art){
  const von = db.body.find(x=>x.date===vonDatum);
  const liste = ((von&&von.meals)||[]).filter(m=>!art || (m.name||'Mahlzeit')===art);
  if(!liste.length){ toast('Dieser Tag hat keine Mahlzeiten'); return; }
  const d = $('#bdate').value||TODAY;
  if(d===vonDatum){ toast('Das ist der aktuelle Tag'); return; }
  const sichern = tagMerken(d), e = dayEntry(d,true);
  e.meals = e.meals||[];
  for(const m of liste){
    const k = Object.assign({}, m, {id:uid()});
    e.meals.push(k);
    e.kcal=Math.round((e.kcal||0)+(k.kcal||0));
    if(k.protein!=null) e.protein=Math.round((e.protein||0)+k.protein);
    if(k.fat!=null) e.fat=Math.round((e.fat||0)+k.fat);
    if(k.carbs!=null) e.carbs=Math.round((e.carbs||0)+k.carbs);
  }
  if(await sichern()) toast((art ? art+' von ' : anzahl(liste.length,'Eintrag','Einträge')+' von ')+tagKurz(vonDatum)+' übernommen');
}
function openCopyDay(){
  const ov=$('#copyOv'); if(!ov) return;
  const heute=$('#bdate').value||TODAY;
  const tage=bodySorted().filter(x=>x.date!==heute && (x.meals||[]).length).slice(-14).reverse();
  const list=$('#copyList');
  const titel=d=>/^(Heute|Gestern|Morgen)$/.test(tagName(d)) ? tagName(d)+', '+new Date(d+'T12:00:00').toLocaleDateString('de-DE',{weekday:'long'}) : tagName(d)+', '+tagKurz(d).replace(/^\S+ /,'');
  $('#copyHint').textContent='Kommt zu „'+tagName(heute)+'“ dazu, vorhandene Einträge bleiben. Tippe auf den ganzen Tag oder auf eine einzelne Mahlzeit.';
  list.innerHTML = tage.length
    ? tage.map(x=>{
        const arten=[...new Set(x.meals.map(m=>m.name||'Mahlzeit'))].sort((a,b)=>(db.mealTypes.indexOf(a)+1||99)-(db.mealTypes.indexOf(b)+1||99));
        const namen=[...new Set(x.meals.map(m=>m.pname||m.text||'Eintrag'))];
        return '<div class="kopie"><button class="pickitem" data-d="'+x.date+'"><div class="li-t">'+titel(x.date)+' <span class="einheit-d">'+nf(x.meals.reduce((a,m)=>a+(m.kcal||0),0),0)+' kcal</span></div>'
          + '<div class="li-s">'+namen.slice(0,4).map(esc).join(', ')+(namen.length>4?' und '+(namen.length-4)+' mehr':'')+'</div></button>'
          + (arten.length>1 ? '<div class="pickchips">'+arten.map(a=>'<button class="chip" data-d="'+x.date+'" data-art="'+esc(a)+'">Nur '+esc(a)+'</button>').join('')+'</div>' : '')+'</div>';
      }).join('')
    : '<div class="emptybox"><div class="eb-t">Keine Tage mit Mahlzeiten</div><div class="eb-s">Sobald an anderen Tagen Mahlzeiten stehen, kannst du sie hier übernehmen.</div></div>';
  list.querySelectorAll('[data-d]').forEach(b=>b.onclick=async()=>{ ov.style.display='none'; await copyDayMeals(b.dataset.d, b.dataset.art); });
  ov.style.display='flex';
}
function pushFav(p){
  db.foodFav=(db.foodFav||[]).filter(f=>!(f.name===p.name && f.brand===p.brand));
  db.foodFav.unshift({code:p.code,name:p.name,brand:p.brand,kc100:p.kc100,pr100:p.pr100,ft100:p.ft100||0,cb100:p.cb100||0,s100:p.s100,fib100:p.fib100,qty:p.qty||'',serving:p.serving||0});
  db.foodFav=db.foodFav.slice(0,24);
}
function showFavs(){
  const list=foodOv.querySelector('.prodlist');
  const favs=db.foodFav||[];
  const sets=db.savedMeals||[];
  if(!favs.length && !sets.length){
    list.innerHTML='<div class="emptybox"><div class="eb-t">Noch nichts gespeichert</div>'
      + '<div class="eb-s">Tippen, scannen oder aus den Grundnahrungsmitteln wählen. Was du in der Auswahl sammelst, kannst du als eigene Mahlzeit speichern.</div></div>';
    return;
  }
  // Gespeicherte Mahlzeiten stehen oben: sie sind der schnellste Weg.
  const setHtml = sets.length
    ? '<div class="pickgrp">Meine Mahlzeiten</div>' + sets.map((m,i)=>
        '<div class="mealset-z"><button class="pickitem mealset" data-ms="'+i+'"><div class="li-t">'+esc(m.name)+'</div>'
        + '<div class="li-s">'+((m.items||[]).length)+((m.items||[]).length===1?' Eintrag · ':' Einträge · ')+mealSetKcal(m)+' kcal</div></button><button class="mehrbtn mealset-x" data-msx="'+i+'" aria-label="'+esc(m.name)+' teilen oder löschen">'+ic('mehr')+'</button></div>').join('')
    : '';
  if(favs.length) renderGroups([{title:'Zuletzt genutzt', items:favs}], list, '');
  else list.innerHTML='';
  if(setHtml) list.insertAdjacentHTML('afterbegin', setHtml);
  list.querySelectorAll('.mealset').forEach(b=>{
    const m = sets[+b.dataset.ms];
    b.onclick = ()=>applyMealSet(m);
  });
  list.querySelectorAll('.mealset-x').forEach(b=>{
    const m = sets[+b.dataset.msx];
    b.onclick = async ()=>{
      const i=await askChoice(m.name, ['Gespeicherte Mahlzeit löschen','Teilen'], 0);
      if(i===1) await teile({mahlzeiten:[m]});
      else if(i===0){
        db.savedMeals = db.savedMeals.filter(x=>x.id!==m.id);
        await Store.save(db); showFavs();
      }
    };
  });
}

const foodOv=document.createElement('div'); foodOv.id='foodOv'; foodOv.className='pickov'; foodOv.style.display='none';
foodOv.innerHTML=`<div class="picksheet">
  <div class="foodtitle" id="foodTitle">Hinzufügen</div>
  <div class="foodhead"><input class="picksearch prodq" aria-label="Produkt suchen" type="text" enterkeyhint="search" placeholder="Produkt suchen …"></div>
  <div class="foodacts"><button class="ghost tiny scanbtn">${ic('code')}Barcode</button><button class="ghost tiny freebtn">${ic('stift')}Frei eintragen</button></div>
  <div class="picklist prodlist"></div>
  <div class="proddetail" style="display:none"></div>
  <div class="freeform" style="display:none"></div>
  <div class="foodcart" style="display:none"></div>
  <button class="cartgo" style="display:none;width:100%;margin-top:8px">Eintragen</button>
  <button class="link foodclose" style="margin-top:6px;text-align:center;width:100%">Schließen</button>
</div>`;
root.appendChild(foodOv);
// Angefangene Auswahl je Tag und Mahlzeit. Sie ueberlebt das Schliessen des Fensters
// und auch, dass iOS die App zwischendurch beendet; nach zwei Tagen verfaellt sie.
const CART_KEY = 'logbuch.auswahl';
let foodCarts = {}, cartId = '';
try{
  const c = JSON.parse(localStorage.getItem(CART_KEY)||'null');
  if(c && Date.now()-c.t < 2*864e5) for(const [k,v] of Object.entries(c.carts||{}))
    if(Array.isArray(v)) foodCarts[k] = v.filter(x=>x && typeof x==='object');
}catch(e){}
let foodCart=[];
const cartKey = t => ($('#bdate').value||TODAY)+'|'+t;
function saveCarts(){
  if(cartId){ if(foodCart.length) foodCarts[cartId]=foodCart; else delete foodCarts[cartId]; }
  try{
    if(Object.keys(foodCarts).length) localStorage.setItem(CART_KEY, JSON.stringify({t:Date.now(), carts:foodCarts}));
    else localStorage.removeItem(CART_KEY);
  }catch(e){}
}
const openMeals=new Set(); const openExGroups=new Set();
function closeFood(){
  foodOv.style.display='none'; releaseCam();
  if(foodCart.length) toast('Auswahl bleibt gemerkt, noch nicht eingetragen');
  cartId=''; foodCart=[];
  renderMeals();
}
// Genau eine Ansicht im Produkt-Sheet sichtbar machen.
// Vorher setzte jede Funktion nur die Felder, an die sie gerade dachte —
// deshalb blieb die "Kein Produkt gefunden"-Box unter einem danach doch
// gefundenen Produkt stehen. Hier wird jedes Mal alles gesetzt.
function showPane(name){
  const on = (sel, sichtbar, wie) => {
    const el = foodOv.querySelector(sel);
    if(el) el.style.display = sichtbar ? (wie||'block') : 'none';
  };
  on('.foodhead',   name==='list', 'flex');
  on('.foodacts',   name==='list', 'flex');
  on('.prodlist',   name==='list');
  on('.proddetail', name==='detail');
  on('.freeform',   name==='free');
  foodPane = name; zeigeAuswahl();
  // Inhalt der verlassenen Ansicht wegwerfen, damit nichts Altes durchblitzt
  if(name!=='free'){ const ff=foodOv.querySelector('.freeform'); if(ff) ff.innerHTML=''; }
  if(name!=='detail'){ const dt=foodOv.querySelector('.proddetail'); if(dt) dt.innerHTML=''; }
}
function showList(){
  showPane('list');
  showFavs();
}
// Die Auswahl steht nur unter der Suche. Beim Produkt gibt es dafuer eigene Knoepfe.
let foodPane='list';
function zeigeAuswahl(){
  const da = foodPane==='list' && foodCart.length;
  foodOv.querySelector('.foodcart').style.display = da ? 'block' : 'none';
  foodOv.querySelector('.cartgo').style.display = da ? 'block' : 'none';
}
// Ein Produkt geht mit einem Tipp in den Tag; wer mehrere sammelt, nimmt den zweiten Knopf
const eintragKnoepfe = (klasse) => foodCart.length
  ? '<button class="'+klasse+'" style="width:100%">Zur Auswahl hinzufügen</button><button class="ghost direkt" style="width:100%;margin-top:8px">Mit der Auswahl eintragen ('+(foodCart.length+1)+')</button>'
  : '<button class="direkt" style="width:100%">Eintragen</button><button class="ghost '+klasse+'" style="width:100%;margin-top:8px">Weitere dazu sammeln</button>';
function renderCart(){
  saveCarts(); zeigeAuswahl();
  const cart=foodOv.querySelector('.foodcart'), go=foodOv.querySelector('.cartgo');
  if(!foodCart.length) return;
  const tot=foodCart.reduce((a,i)=>a+(i.kc||0),0);
  cart.innerHTML='<div class="cart-h">Auswahl</div>'+foodCart.map((i,ix)=>'<div class="cart-i"><span class="cart-t">'+esc(i.pname||i.text||'Eintrag')+'</span><span class="cart-k">'+nf(i.kc||0,0)+' kcal</span><button class="link warn cart-x" aria-label="Entfernen" data-ci="'+ix+'">'+ic('weg')+'</button></div>').join('')+'<div class="cart-sum">Summe: '+nf(tot,0)+' kcal</div>';
  cart.insertAdjacentHTML('beforeend','<button class="link cart-save" style="width:100%;text-align:center;margin-top:4px">'+ic('plus')+'Als Mahlzeit speichern</button>');
  cart.querySelector('.cart-save').onclick=async()=>{
    const nm=await askText('Name der Mahlzeit', '', 'z. B. Frühstück Standard');
    if(nm===null) return;
    const name=String(nm).trim();
    if(!name){ toast('Name angeben'); return; }
    if(await saveMealSet(name, foodCart)) toast('Mahlzeit gespeichert');
  };
  cart.querySelectorAll('.cart-x').forEach(b=>b.onclick=()=>{ foodCart.splice(+b.dataset.ci,1); renderCart(); });
  go.textContent='Eintragen ('+foodCart.length+')';
}
function addToCart(it){ foodCart.push(it); renderCart(); }
async function commitCart(){
  if(!foodCart.length){ closeFood(); return; }
  const date=$('#bdate').value||TODAY;
  const sichern=tagMerken(date), e=dayEntry(date,true);
  e.meals=e.meals||[];
  for(const it of foodCart){
    e.kcal=Math.round((e.kcal||0)+(it.kc||0));
    if(it.pr!=null) e.protein=Math.round((e.protein||0)+it.pr);
    if(it.ft!=null) e.fat=Math.round((e.fat||0)+it.ft);
    if(it.cb!=null) e.carbs=Math.round((e.carbs||0)+it.cb);
    e.meals.push({id:uid(), name:curMeal||'Mahlzeit', text:it.text||'', kcal:Math.round(it.kc||0), protein:it.pr!=null?Math.round(it.pr):null, fat:it.ft!=null?Math.round(it.ft):null, carbs:it.cb!=null?Math.round(it.cb):null, k100:it.k100, p100:it.p100, f100:it.f100, c100:it.c100, salt:it.salt!=null?it.salt:null, fiber:it.fib!=null?it.fib:null, s100:it.s100, fib100:it.fib100, g:it.g, pname:it.pname});
  }
  // Sofort leeren, damit ein zweiter Tipp nichts doppelt eintraegt
  const auswahl=foodCart, n=auswahl.length; foodCart=[]; saveCarts();
  if(!await sichern()){
    foodCart=auswahl; showList(); renderCart();
    toast('Nicht gespeichert, vermutlich ist der Speicher voll. Deine Auswahl ist noch da.', true);
    return;
  }
  closeFood(); toast(n===1 ? 'Eingetragen' : n+' Einträge eingetragen');
}
// Selbst eingetragenes oder korrigiertes Produkt unter seinem Barcode merken
function merkeProdukt(code, w){
  db.customBarcodes={...(db.customBarcodes||{}), [code]:w};
  db.foodFav=(db.foodFav||[]).map(f=>f.code===code ? {...f, ...w} : f);
  invalidateFoodIdx(); lastLocal=null;
  return Store.save(db);
}
// vor: schon bekannte Angaben zum Barcode, zum Ergaenzen oder Korrigieren
function showFree(barcode, vor={}){
  showPane('free');
  const ff=foodOv.querySelector('.freeform');
  ff.innerHTML=`<button class="link freeback">${ic('links')}zurück</button>${barcode?'<div class="missbanner">'+(vor.korrektur ? 'Deine Werte gelten ab jetzt für diesen Barcode. Bisherige Einträge bleiben, wie sie sind.' : vor.unvollstaendig ? 'Das Produkt ist bekannt, aber die Kalorien fehlen. Ergänze sie von der Packung.' : 'Barcode '+esc(barcode)+' — wird für künftige Scans gemerkt')+'</div>':''}
    <label class="f" style="margin-top:8px">Bezeichnung</label>
    <input aria-label="Bezeichnung" class="ff-name" placeholder="z. B. Pizza Margherita">
    ${barcode?'':'<div class="seg ff-mode" role="group" aria-label="Art der Angabe" style="margin-top:12px"><button data-m="ganz" aria-pressed="true">Gesamt</button><button data-m="genau" aria-pressed="false">Pro 100 g</button></div>'}
    <div class="ff-ganz"${barcode?' style="display:none"':''}>
      <div class="row" style="margin-top:8px"><div><label class="f">Kalorien</label><input aria-label="Kalorien gesamt" type="text" class="ff-kg" inputmode="decimal" placeholder="kcal"></div><div><label class="f">Protein (freiwillig)</label><input aria-label="Protein gesamt in Gramm, freiwillig" type="text" class="ff-pg" inputmode="decimal" placeholder="g"></div></div>
      <p class="hint" style="margin:10px 0 0">Eine Schätzung reicht, zum Beispiel im Restaurant.</p>
    </div>
    <div class="ff-genau"${barcode?'':' style="display:none"'}>
    <div class="seg ff-unit" style="margin-top:10px"><button data-u="gml" aria-pressed="true">g / ml</button><button data-u="piece" aria-pressed="false">Stück</button></div>
    <div class="ff-gml"><label class="f">Menge (g / ml)</label><input aria-label="Menge (g / ml)" type="text" class="ff-g" inputmode="decimal" placeholder="z. B. 150"></div>
    <div class="ff-piece" style="display:none">
      <label class="f">Größe wählen (z. B. Ei) — oder Gramm selbst eintragen</label>
      <div class="pickchips ff-sizes"><button class="chip" data-gp="48">S · 48 g</button><button class="chip" data-gp="58">M · 58 g</button><button class="chip" data-gp="68">L · 68 g</button><button class="chip" data-gp="73">XL · 73 g</button></div>
      <div class="row" style="margin-top:8px"><div><label class="f">Gramm pro Stück</label><input aria-label="Gramm pro Stück" type="text" class="ff-gp" inputmode="decimal" placeholder="g"></div><div><label class="f">Anzahl</label><input aria-label="Anzahl" type="text" class="ff-count" inputmode="decimal" value="1"></div></div>
    </div>
    <div class="ff-hint">Nährwerte pro 100 g / 100 ml eingeben (Komma erlaubt):</div>
    <button class="ghost tiny ff-foto" aria-expanded="false" style="width:100%;margin-top:8px">Von der Packung einlesen</button>
    <div class="ff-fotobox" style="display:none">
      <p class="hint" style="margin:10px 0 8px">Tippe ins Feld, tippe noch einmal und wähle „Text scannen“. Richte die Kamera auf die Nährwerttabelle. Oder kopiere den Text aus einem Foto und setze ihn hier ein. Es wird nichts hochgeladen.</p>
      <textarea class="ff-text" rows="3" autocomplete="off" aria-label="Text der Nährwerttabelle" placeholder="Text der Nährwerttabelle" style="width:100%"></textarea>
      <p class="hint ff-fund" role="status" style="margin:8px 0 0"></p>
    </div>
    <div class="row" style="margin-top:8px"><div><label class="f">Kalorien /100</label><input aria-label="Kalorien /100" type="text" class="ff-kc" inputmode="decimal" placeholder="kcal"></div><div><label class="f">Protein /100</label><input aria-label="Protein /100" type="text" class="ff-pr" inputmode="decimal" placeholder="g"></div></div>
    <div class="row" style="margin-top:10px"><div><label class="f">Fett /100</label><input aria-label="Fett /100" type="text" class="ff-ft" inputmode="decimal" placeholder="g"></div><div><label class="f">Kohlenhydrate /100</label><input aria-label="Kohlenhydrate /100" type="text" class="ff-cb" inputmode="decimal" placeholder="g"></div></div>
    <div class="row" style="margin-top:10px"><div><label class="f">Salz /100</label><input aria-label="Salz /100" type="text" class="ff-salt" inputmode="decimal" placeholder="g"></div><div><label class="f">Ballaststoffe /100</label><input aria-label="Ballaststoffe /100" type="text" class="ff-fib" inputmode="decimal" placeholder="g"></div></div>
    <div class="ff-calc"></div>
    </div>
    <div style="margin-top:16px">${eintragKnoepfe('ff-add')}</div>
    ${barcode?'<button class="link ff-nur" style="width:100%;text-align:center;margin-top:10px">Nur merken, nicht eintragen</button>':''}`;
  const qf=s=>ff.querySelector(s);
  const calc=qf('.ff-calc');
  const WERTE={kc100:'.ff-kc', pr100:'.ff-pr', ft100:'.ff-ft', cb100:'.ff-cb', s100:'.ff-salt', fib100:'.ff-fib'};
  if(vor.name) qf('.ff-name').value=vor.name;
  for(const k in WERTE) if(vor[k]!=null) qf(WERTE[k]).value=komma(round(vor[k],2));
  let unit='gml', ganz=!barcode;
  function grams(){ if(unit==='piece'){ return (num(qf('.ff-gp').value)||0)*(num(qf('.ff-count').value)||1); } return num(qf('.ff-g').value)||0; }
  const per=()=>({kc:num(qf('.ff-kc').value), pr:num(qf('.ff-pr').value), ft:num(qf('.ff-ft').value), cb:num(qf('.ff-cb').value), salt:num(qf('.ff-salt').value), fib:num(qf('.ff-fib').value)});
  function upd(){
    const g=grams(); const p=per();
    const sc=x=>x!=null?Math.round(x*g/100*10)/10:null;
    const kc=p.kc!=null?Math.round(p.kc*g/100):null;
    calc.innerHTML = p.kc==null ? '' : g>0 ? '<b>'+nf(kc,0)+' kcal</b> für '+nf(g,1)+' g' : 'Noch die Menge angeben';
    return {g, p, kc, pr:sc(p.pr), ft:sc(p.ft), cb:sc(p.cb), salt:sc(p.salt), fib:sc(p.fib)};
  }
  ff.querySelectorAll('input').forEach(i=>i.addEventListener('input',upd));
  qf('.ff-foto').onclick=e=>{ const b=qf('.ff-fotobox'), auf=b.style.display==='none'; b.style.display=auf?'':'none'; e.currentTarget.setAttribute('aria-expanded', String(auf)); };
  qf('.ff-text').addEventListener('input', e=>{
    const w=leseNaehrwerte(e.target.value), NAME={kc100:'Kalorien', pr100:'Protein', ft100:'Fett', cb100:'Kohlenhydrate', s100:'Salz', fib100:'Ballaststoffe'};
    const da=Object.keys(NAME).filter(k=>w[k]!=null), fehlt=['kc100','pr100','ft100','cb100','s100'].filter(k=>w[k]==null);
    for(const k in WERTE) qf(WERTE[k]).value = w[k]!=null ? komma(w[k]) : '';     // nichts vom vorigen Versuch stehen lassen
    // Gegenprobe: Kalorien muessen ungefaehr zu den Makros passen
    const soll=(w.pr100||0)*4+(w.cb100||0)*4+(w.ft100||0)*9+(w.fib100||0)*2;
    const schief=['kc100','pr100','ft100','cb100'].every(k=>w[k]!=null) && Math.abs(soll-w.kc100)>Math.max(20, w.kc100*0.2);
    qf('.ff-fund').textContent = !e.target.value.trim() ? '' : !da.length ? 'Keine Nährwerte erkannt. Versuch es noch einmal oder tipp sie ein.'
      : 'Erkannt: '+da.map(k=>NAME[k]).join(', ')+'.'+(fehlt.length?' Nicht erkannt: '+fehlt.map(k=>NAME[k]).join(', ')+'.':'')
        +(schief?' Achtung: Kalorien und Nährwerte passen nicht zusammen.':'')+' Bitte mit der Packung vergleichen.';
    upd();
  });
  ff.querySelectorAll('.ff-unit button').forEach(b=>b.onclick=()=>{ unit=b.dataset.u; ff.querySelectorAll('.ff-unit button').forEach(x=>x.setAttribute('aria-pressed', String(x.dataset.u===unit))); qf('.ff-gml').style.display= unit==='gml'?'block':'none'; qf('.ff-piece').style.display= unit==='piece'?'block':'none'; upd(); });
  ff.querySelectorAll('.ff-sizes .chip').forEach(c=>c.onclick=()=>{ qf('.ff-gp').value=c.dataset.gp; ff.querySelectorAll('.ff-sizes .chip').forEach(x=>x.classList.toggle('on',x===c)); upd(); });
  ff.querySelectorAll('.ff-mode button').forEach(b=>b.onclick=()=>{
    ganz=b.dataset.m==='ganz';
    ff.querySelectorAll('.ff-mode button').forEach(x=>x.setAttribute('aria-pressed', String(x===b)));
    qf('.ff-ganz').style.display=ganz?'':'none'; qf('.ff-genau').style.display=ganz?'none':'';
  });
  qf('.freeback').onclick=showList;
  const gemerkt=(name,p)=>({name:name||'Produkt', brand:vor.brand||'', kc100:p.kc, pr100:p.pr, ft100:p.ft, cb100:p.cb, s100:p.salt, fib100:p.fib});
  const werteOk=p=>{
    if(p.kc==null || p.kc<0){ toast('Bitte Kalorien pro 100 g angeben'); return false; }
    if(p.kc>950){ toast('Mehr als 900 kcal pro 100 g gibt es nicht. Ist das der kJ-Wert?'); return false; }
    if([p.pr,p.ft,p.cb,p.salt,p.fib].some(x=>x!=null && (x<0 || x>100))){ toast('Auf 100 g passen höchstens 100 g'); return false; }
    return true;
  };
  if(barcode) qf('.ff-nur').onclick=async()=>{
    const p=per(); if(!werteOk(p)) return;
    if(await merkeProdukt(barcode, gemerkt(qf('.ff-name').value.trim(), p))){ showList(); toast('Produkt gemerkt'); }
  };
  let merken=null;
  const nimm=()=>{
    const name=qf('.ff-name').value.trim();
    if(ganz){
      const kg=num(qf('.ff-kg').value), pg=num(qf('.ff-pg').value);
      if(kg==null || kg<0 || kg>20000){ toast('Bitte die Kalorien angeben, z. B. 900'); return false; }
      if(pg!=null && (pg<0 || pg>1000)){ toast('Bitte das Protein in Gramm angeben, z. B. 30'); return false; }
      addToCart({pname:name||'Freier Eintrag', text:name||'Freier Eintrag', kc:Math.round(kg), pr:pg});
      return true;
    }
    const {g,p,kc,pr,ft,cb,salt,fib}=upd();
    if(!werteOk(p)) return false;
    if(!(g>0)){ toast(unit==='piece'?'Gramm pro Stück und Anzahl angeben':'Menge angeben'); return false; }
    let text;
    if(unit==='piece'){ const cnt=num(qf('.ff-count').value)||1, gp=num(qf('.ff-gp').value)||0; text=(name||'Freier Eintrag')+' — '+cnt+' × '+gp+' g'; }
    else { text=(name||'Freier Eintrag')+' — '+Math.round(g)+' g'; }
    if(barcode) merken=merkeProdukt(barcode, gemerkt(name, p));
    addToCart({pname:name||'Freier Eintrag', text, kc, pr, ft, cb, salt, fib, g:Math.round(g), k100:p.kc, p100:p.pr, f100:p.ft, c100:p.cb, s100:p.salt, fib100:p.fib});
    return true;
  };
  qf('.ff-add').onclick=async()=>{ if(!nimm()) return; showList(); if(await merken!==false) toast(barcode?'In der Auswahl, Barcode gemerkt':'In der Auswahl'); };
  qf('.direkt').onclick=()=>{ if(nimm()) commitCart(); };
  if(!vor.name) setTimeout(()=>{ const el=qf('.ff-name'); if(el) el.focus(); },60);
}
foodOv.querySelector('.foodclose').onclick=closeFood;
foodOv.addEventListener('click', e=>{ if(e.target===foodOv) closeFood(); });
foodOv.querySelector('.cartgo').onclick=commitCart;
foodOv.querySelector('.freebtn').onclick=()=>showFree();   // nicht direkt: das Klick-Ereignis waere sonst der Barcode
foodOv.querySelector('.scanbtn').onclick=openScan;
{ const _amt=$('#addMealType'); if(_amt) _amt.onclick=async()=>{ const nm=await askText('Name der neuen Mahlzeit', '', 'z. B. Pre-Workout'); if(!nm||!nm.trim()) return; const name=nm.trim(); if(!db.mealTypes.includes(name)) db.mealTypes.push(name); await Store.save(db); renderMeals(); }; }
function openFood(){
  cartId=cartKey(curMeal||'Mahlzeit'); foodCart=foodCarts[cartId]||[];
  invalidateFoodIdx(); lastLocal=null; curQuery='';
  foodOv.querySelector('.prodq').value='';
  const tt=foodOv.querySelector('#foodTitle'); if(tt) tt.textContent=(curMeal||'Mahlzeit')+' · hinzufügen';
  showList();
  renderCart();
  foodOv.style.display='flex';
  setTimeout(()=>{ const q=foodOv.querySelector('.prodq'); if(q) q.focus(); },60);
}
let searchAbort=null, curQuery='', lastLocal=null;
function prodRow(p, i){
  const sub=(p.brand?esc(p.brand)+' · ':'')+nf(p.kc100,0)+' kcal · '+nf(p.pr100||0,1)+' g P / 100 g'+(p.qty?' · '+esc(p.qty):'');
  return `<button class="pickitem prod" data-i="${i}"><div class="li-t">${esc(p.name)}</div><div class="li-s">${sub}</div></button>`;
}
// Rendert mehrere Ergebnisgruppen (eigene Historie, Grundnahrungsmittel, Datenbank)
// in eine gemeinsame Liste und verdrahtet die Klicks über einen flachen Index.
function renderGroups(groups, list, foot, leer){
  const flat=[];
  let html='';
  for(const g of groups){
    if(!g || !g.items || !g.items.length) continue;
    html+='<div class="pickgrp">'+esc(g.title)+'</div>';
    html+=g.items.map(p=>prodRow(p, flat.push(p)-1)).join('');
  }
  if(!html && (leer || !foot)) html='<div class="emptybox"><div class="eb-t">Nichts gefunden</div><div class="eb-s">'+(leer||'Probier einen anderen Begriff, scann den Barcode oder trag es frei ein.')+'</div></div>';
  // Fussnote unter den Treffern (Suchstatus), bewusst kein Leerzustand
  if(foot) html+='<div class="empty searchfoot">'+foot+'</div>';
  list.innerHTML=html;
  list.querySelectorAll('.prod').forEach(b=>b.onclick=()=>showProdDetail(flat[+b.dataset.i]));
}
function localGroups(q){
  if(!lastLocal || lastLocal.q!==q) lastLocal={q, mine:searchLocal(q), base:searchBase(q)};
  return [{title:'Deine Produkte', items:lastLocal.mine},{title:'Grundnahrungsmittel', items:lastLocal.base}];
}
async function runSearch(q){
  const list=foodOv.querySelector('.prodlist');
  if(searchAbort) searchAbort.abort();
  searchAbort=new AbortController();
  curQuery=q;
  const gs=localGroups(q);
  renderGroups(gs, list, 'Datenbank wird durchsucht …');
  try{
    const res=await offSearch(q, searchAbort.signal);
    if(curQuery!==q) return; // veraltet
    const known=gs[0].items.concat(gs[1].items);
    const ranked=rankOff(res, q, known);
    renderGroups(gs.concat([{title:'Datenbank (Open Food Facts)', items:ranked}]), list, ranked.length || !known.length ? '' : 'In der Datenbank nichts Passendes gefunden');
  }catch(e){
    if(e.name==='AbortError' || curQuery!==q) return;
    renderGroups(gs, list, (e.status===429 ? 'Zu viele Anfragen an die Datenbank — bitte kurz warten.'
      : e.status ? 'Die Datenbank antwortet gerade nicht richtig ('+e.status+').'
      : 'Keine Verbindung zur Datenbank.')+' Du kannst das Produkt oben frei eintragen.'+onlineBtn('Nochmal versuchen'));
  }
}
function onlineBtn(text){ return '<button class="ghost tiny onlinego" style="width:100%;margin-top:8px">'+text+'</button>'; }
foodOv.querySelector('.prodlist').addEventListener('click', e=>{ if(e.target.closest('.onlinego')) searchNow(); });
function searchNow(){ const q=foodOv.querySelector('.prodq').value.trim(); if(q.length>=2) runSearch(q); }
function onQueryInput(){
  const q=foodOv.querySelector('.prodq').value.trim();
  if(searchAbort) searchAbort.abort();
  const list=foodOv.querySelector('.prodlist');
  if(q.length<2){ curQuery=''; showFavs(); return; }
  // Beim Tippen nur lokal suchen. Open Food Facts sperrt Apps, die bei jedem
  // Buchstaben anfragen — online geht es erst auf Wunsch.
  curQuery=q;
  renderGroups(localGroups(q), list, onlineBtn('Online nach mehr Produkten suchen'), 'Weder bei deinen Produkten noch bei den Grundnahrungsmitteln. Such online weiter oder trag es frei ein.');
}
foodOv.querySelector('.prodq').addEventListener('input', onQueryInput);
// iOS meldet die neue Viewport-Hoehe teils erst nach der Tastatur-Animation
foodOv.querySelector('.prodq').addEventListener('focus', ()=>{ setTimeout(syncViewport,120); setTimeout(syncViewport,400); });
foodOv.querySelector('.prodq').addEventListener('keydown',e=>{ if(e.key==='Enter') searchNow(); });
function showProdDetail(p){
  showPane('detail');
  const det=foodOv.querySelector('.proddetail');
  const presets=[];
  if(p.serving>0) presets.push([Math.round(p.serving),'1 Portion ('+Math.round(p.serving)+' g)']);
  [50,100,150,200].forEach(g=>presets.push([g, g+' g']));
  det.innerHTML=`
    <button class="link prodback">${ic('links')}zurück</button>
    <div class="li-t" style="font-size:16px;margin:6px 0 2px">${esc(p.name)}</div>
    <div class="li-s">${p.brand?esc(p.brand)+' · ':''}${nf(p.kc100,0)} kcal · ${nf(p.pr100,1)} g P · ${nf(p.ft100||0,1)} g F · ${nf(p.cb100||0,1)} g KH${p.s100!=null?' · '+nf(p.s100,2)+' g Salz':''}${p.fib100!=null?' · '+nf(p.fib100,1)+' g Ballast':''} / 100 g</div>
    <label class="f" style="margin-top:16px">Menge (g / ml)</label>
    <input aria-label="Menge (g / ml)" type="number" class="prodg" inputmode="numeric" value="${p.serving>0?Math.round(p.serving):100}">
    <div class="pickchips prodport" style="margin-top:8px">${presets.map(([g,l])=>`<button class="chip" data-g="${g}">${l}</button>`).join('')}</div>
    <div class="prodcalc" style="margin:14px 0"></div>
    ${eintragKnoepfe('prodadd')}
    ${p.code?'<button class="link prodfix" style="width:100%;text-align:center;margin-top:10px">Nährwerte korrigieren</button>':''}`;
  const g=det.querySelector('.prodg'), calc=det.querySelector('.prodcalc');
  function upd(){ const grams=num(g.value)||0; const kc=p.kc100*grams/100, pr=p.pr100*grams/100, ft=(p.ft100||0)*grams/100, cb=(p.cb100||0)*grams/100, sa=(p.s100||0)*grams/100, fb=(p.fib100||0)*grams/100; calc.innerHTML=`<b>${nf(kc,0)} kcal</b> · ${nf(pr,1)} g P · ${nf(ft,1)} g F · ${nf(cb,1)} g KH`+(p.s100!=null?` · ${nf(sa,2)} g Salz`:'')+(p.fib100!=null?` · ${nf(fb,1)} g Ballast`:''); return {kc,pr,ft,cb,sa,fb,grams}; }
  g.oninput=upd; upd();
  det.querySelectorAll('.prodport .chip').forEach(b=>b.onclick=()=>{ g.value=b.dataset.g; upd(); });
  det.querySelector('.prodback').onclick=()=>{ showList(); };
  if(p.code) det.querySelector('.prodfix').onclick=()=>showFree(p.code, {...p, korrektur:true});
  const nimm=()=>{
    const {kc,pr,ft,cb,sa,fb,grams}=upd();
    if(!(grams>0)){ toast('Menge angeben'); return false; }
    const text=`${p.name}${p.brand?' ('+p.brand+')':''} — ${Math.round(grams)} g`;
    pushFav(p); addToCart({pname:p.name+(p.brand?' ('+p.brand+')':''), text, kc, pr, ft, cb, salt:(p.s100!=null?Math.round(sa*100)/100:null), fib:(p.fib100!=null?Math.round(fb*10)/10:null), g:Math.round(grams), k100:p.kc100, p100:p.pr100, f100:p.ft100||0, c100:p.cb100||0, s100:p.s100, fib100:p.fib100});
    return true;
  };
  det.querySelector('.prodadd').onclick=()=>{ if(nimm()){ showList(); toast('In der Auswahl'); } };
  det.querySelector('.direkt').onclick=()=>{ if(nimm()) commitCart(); };
}

/* ---- Barcode-Scanner ---- */
const _libs={};
// Zusatzbibliotheken liegen im eigenen Ordner vendor/, nicht auf fremden Servern.
// Scheitert das Laden, darf der naechste Versuch es erneut probieren.
function loadLib(name, src){
  if(window[name]) return Promise.resolve(window[name]);
  return _libs[name] = _libs[name] || new Promise((res,rej)=>{
    const s=document.createElement('script'); s.src=src;
    s.onload=()=>res(window[name]);
    s.onerror=()=>{ s.remove(); delete _libs[name]; rej(new Error(name+' konnte nicht geladen werden')); };
    document.head.appendChild(s);
  });
}
const loadZX = ()=>loadLib('ZXing','vendor/zxing.min.js');
const loadXLSX = ()=>loadLib('XLSX','vendor/xlsx.full.min.js');
const scanOv=document.createElement('div'); scanOv.id='scanOv'; scanOv.className='pickov'; scanOv.style.display='none';
scanOv.innerHTML=`<div class="picksheet">
  <div class="li-t" style="margin-bottom:8px">Barcode scannen</div>
  <div class="scanwrap"><video class="scanvid" playsinline muted></video><div class="scanreticle"><span class="scanline"></span></div></div>
  <div class="scaninfo li-s" style="margin-top:8px">Kamera wird gestartet…</div>
  <label class="f scanlab" style="margin-top:12px">oder Barcode-Nummer eingeben</label>
  <div class="row"><input class="scancode" aria-label="Barcode-Nummer" inputmode="numeric" placeholder="z. B. 4056489095736"><button class="ghost tiny scango" style="flex:0 0 auto">Suchen</button></div>
  <button class="link scanclose" style="margin-top:12px;text-align:center;width:100%">Schließen</button>
</div>`;
root.appendChild(scanOv);
let scanStream=null, scanRAF=null, scanZX=null, scanActive=false;
// Beim Drehen des Handys wechselt das Kamerabild zwischen hoch und quer. ZXing
// merkt sich die Bildgroesse vom Start und wuerde danach nur einen Ausschnitt lesen.
scanOv.querySelector('.scanvid').addEventListener('resize', ()=>{ if(scanZX && scanZX._destroyCaptureCanvas) scanZX._destroyCaptureCanvas(); });
// iOS merkt sich die Kamera-Erlaubnis bei Homescreen-Web-Apps nicht (bekannte
// WebKit-Einschraenkung) — jedes getUserMedia fragt erneut. Deshalb laeuft der
// Stream nach dem Schliessen noch kurz weiter: Wer im Laden mehrere Produkte
// hintereinander scannt, wird nur einmal gefragt und der Scanner oeffnet sofort.
// Freigegeben wird er nach CAM_WARM_MS oder sobald die App in den Hintergrund geht.
const CAM_WARM_MS = 90000;
let camWarmTimer = null;
function releaseCam(){
  if(camWarmTimer){ clearTimeout(camWarmTimer); camWarmTimer=null; }
  if(scanStream){ try{ scanStream.getTracks().forEach(t=>t.stop()); }catch(e){} scanStream=null; }
}
function camWarmStart(){
  if(camWarmTimer){ clearTimeout(camWarmTimer); camWarmTimer=null; }
  if(camLive()) camWarmTimer = setTimeout(releaseCam, CAM_WARM_MS);
  else scanStream = null;
}
function camLive(){
  return !!(scanStream && scanStream.getTracks && scanStream.getTracks().some(t=>t.readyState==='live'));
}
async function getCam(){
  if(camLive()){                                  // noch warm — keine neue Nachfrage
    if(camWarmTimer){ clearTimeout(camWarmTimer); camWarmTimer=null; }
    return scanStream;
  }
  releaseCam();
  scanStream = await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}}});
  return scanStream;
}
try{ document.addEventListener('visibilitychange', ()=>{ if(document.hidden) releaseCam(); }); }catch(e){}

// hart=true gibt die Kamera sofort frei, sonst laeuft sie noch warm weiter.
function stopScan(hart){
  scanActive=false;
  if(scanRAF){ cancelAnimationFrame(scanRAF); scanRAF=null; }
  if(scanZX){
    // ZXing wuerde beim reset() die Tracks unseres Streams mitstoppen — die
    // Referenz vorher kappen, damit uns der warme Stream erhalten bleibt.
    try{ if(!hart) scanZX.stream = undefined; }catch(e){}
    try{ scanZX.reset(); }catch(e){}
    scanZX=null;
  }
  const _v=scanOv.querySelector('.scanvid'); if(_v) _v.srcObject=null;
  if(hart) releaseCam(); else camWarmStart();
}
function closeScan(){
  stopScan();
  scanOv.style.display='none';
}
scanOv.querySelector('.scanclose').onclick=closeScan;
scanOv.addEventListener('click', e=>{ if(e.target===scanOv) closeScan(); });
const scanGoSync = ()=>{ scanOv.querySelector('.scango').disabled = !scanOv.querySelector('.scancode').value.trim(); };
scanOv.querySelector('.scancode').addEventListener('input', scanGoSync);
scanOv.querySelector('.scango').onclick=()=>{ const c=scanOv.querySelector('.scancode').value.trim(); if(c) handleCode(c); };
scanOv.querySelector('.scancode').addEventListener('keydown',e=>{ if(e.key==='Enter'){ const c=e.target.value.trim(); if(c) handleCode(c); } });
function customToProd(code){ const c=db.customBarcodes&&db.customBarcodes[code]; if(!c) return null; return {code, name:c.name||'Produkt', brand:String(c.brand||''), kc100:c.kc100||0, pr100:c.pr100||0, ft100:c.ft100||0, cb100:c.cb100||0, s100:(c.s100!=null?c.s100:null), fib100:(c.fib100!=null?c.fib100:null), qty:'', serving:0}; }
function showBarcodeMiss(code){
  showPane('free');
  const ff=foodOv.querySelector('.freeform');
  ff.innerHTML='<button class="link missback">'+ic('links')+'zurück</button><div class="missbox"><div class="miss-t">Kein Produkt gefunden</div><div class="miss-s">Zu diesem Barcode gibt es keinen Eintrag in der Datenbank (auch nicht bei Open Food Facts).'+(pruefziffer(code)?'':' Die letzte Ziffer passt nicht zu den anderen, vielleicht ist es ein Tippfehler.')+'</div><div class="miss-code">'+esc(code)+'</div></div>'
    +'<button class="missnew" style="width:100%;margin-top:14px">Selbst eintragen und merken</button>'
    +'<button class="ghost missscan" style="width:100%;margin-top:8px">Erneut scannen</button>';
  ff.querySelector('.missnew').onclick=()=>showFree(code);
  ff.querySelector('.missback').onclick=showList;
  ff.querySelector('.missscan').onclick=openScan;
}
// Kein Netz ist etwas anderes als "gibt es nicht" — sonst legt man Produkte
// von Hand an, die laengst in der Datenbank stehen.
function showBarcodeOffline(code){
  showPane('free');
  const ff=foodOv.querySelector('.freeform');
  ff.innerHTML='<button class="link missback">'+ic('links')+'zurück</button><div class="missbox"><div class="miss-t">Keine Verbindung</div><div class="miss-s">Die Produktdatenbank ist gerade nicht erreichbar. Ob es das Produkt gibt, ist deshalb noch offen.</div><div class="miss-code">'+esc(code)+'</div></div>'
    +'<button class="missretry" style="width:100%;margin-top:14px">Nochmal versuchen</button>'
    +'<button class="ghost missnew" style="width:100%;margin-top:8px">Selbst eintragen und merken</button>';
  ff.querySelector('.missretry').onclick=()=>handleCode(code);
  ff.querySelector('.missnew').onclick=()=>showFree(code);
  ff.querySelector('.missback').onclick=showList;
}
async function handleCode(code){
  code=String(code).replace(/[\s-]/g,'');      // auf der Packung stehen die Ziffern in Gruppen
  stopScan(); scanOv.style.display='none';
  let p = customToProd(code);
  let offline = false;
  if(!p){ toast('Suche Produkt…'); try{ p=await offBarcode(code); }catch(e){ offline = true; } }
  foodOv.style.display='flex';
  if(offline){ showBarcodeOffline(code); return; }
  if(!p){ showBarcodeMiss(code); return; }
  if(p.unvollstaendig){ showFree(code, p); return; }
  showProdDetail(p);
}
// Ohne Kamera bleibt nur das Zahlenfeld, kein leerer schwarzer Kasten
function ohneKamera(){
  scanActive=false; releaseCam();
  scanOv.querySelector('.scanwrap').style.display='none'; scanOv.classList.add('ohne-kamera');
  scanOv.querySelector('.scaninfo').textContent='Die Kamera ist nicht verfügbar. Tipp die Zahlen unter dem Barcode ab.';
  scanOv.querySelector('.scanlab').textContent='Barcode-Nummer';
}
// ZXing liest nur waagerechte Barcodes. Dreht man das Handy, stehen sie im Bild
// senkrecht: deshalb zusaetzlich ein um 90 Grad gedrehtes Bild pruefen. (Der
// Hinweis TRY_HARDER taugt dafuer nicht, er macht waagerechte unlesbar.)
function scanGedreht(ZX, vid, fund){
  const mein=scanZX, leser=new ZX.MultiFormatReader(), k=document.createElement('canvas'), x=k.getContext('2d',{willReadFrequently:true});
  const Quelle=ZX.HTMLCanvasElementLuminanceSource;
  const lauf=()=>{
    if(!scanActive || scanZX!==mein) return;
    const w=vid.videoWidth, h=vid.videoHeight;
    if(w && h){
      const f=Math.min(1, 800/Math.max(w,h)), takt=Quelle.FRAME_INDEX;
      k.width=Math.round(h*f); k.height=Math.round(w*f);
      x.translate(k.width/2,k.height/2); x.rotate(Math.PI/2); x.drawImage(vid,-w*f/2,-h*f/2,w*f,h*f);
      let treffer=null;
      try{ treffer=leser.decode(new ZX.BinaryBitmap(new ZX.HybridBinarizer(new Quelle(k)))); }catch(e){}   // kein Barcode im Bild
      Quelle.FRAME_INDEX=takt;     // ZXing zaehlt Bilder mit; der Hauptleser darf nicht aus dem Takt kommen
      if(treffer){ fund(treffer); return; }
    }
    setTimeout(lauf, 350);
  };
  lauf();
}
async function openScan(){
  scanOv.querySelector('.scanwrap').style.display=''; scanOv.classList.remove('ohne-kamera');
  scanOv.querySelector('.scanlab').textContent='oder Barcode-Nummer eingeben';
  scanOv.querySelector('.scancode').value=''; scanGoSync();
  const vid=scanOv.querySelector('.scanvid'), info=scanOv.querySelector('.scaninfo');
  info.textContent='Kamera wird gestartet…';
  scanOv.style.display='flex';
  scanActive=true;
  // Weg 1: nativer BarcodeDetector (Android/Chrome)
  if('BarcodeDetector' in window){
    try{
      scanStream=await getCam();
      vid.srcObject=scanStream; await vid.play();
      info.textContent='Kamera auf den Barcode richten.';
      const det=new window.BarcodeDetector({formats:['ean_13','ean_8','upc_a','upc_e','code_128','code_39','itf']});
      const loop=async()=>{ if(!scanActive) return; try{ const cs=await det.detect(vid); if(cs&&cs.length){ handleCode(cs[0].rawValue); return; } }catch(e){} scanRAF=requestAnimationFrame(loop); };
      loop();
    }catch(e){ ohneKamera(); }
    return;
  }
  // Weg 2: ZXing steuert die Kamera selbst (iOS Safari)
  try{
    const ZX=await loadZX();
    scanZX=new ZX.BrowserMultiFormatReader();
    const cb=(result)=>{ if(result && scanActive){ scanActive=false; handleCode(result.getText()); } };
    info.textContent='Kamera auf den Barcode richten.';
    scanGedreht(ZX, vid, cb);
    // Erst den Stream selbst holen, dann ZXing darauf ansetzen — nur so bleibt
    // die Kamera in unserer Hand und kann warm gehalten werden.
    try{
      const st = await getCam();
      vid.srcObject = st;
      try{ await vid.play(); }catch(e0){}
      if(typeof scanZX.decodeFromStream === 'function') await scanZX.decodeFromStream(st, vid, cb);
      else await scanZX.decodeFromConstraints({video:{facingMode:{ideal:'environment'}}}, vid, cb);
    }catch(e1){
      try{
        await scanZX.decodeFromConstraints({video:{facingMode:{ideal:'environment'}}}, vid, cb);
      }catch(e2){
        await scanZX.decodeFromVideoDevice(undefined, vid, cb);
      }
    }
  }catch(e){ ohneKamera(); }
}


/* ---------------- Aktives Training ----------------
   Der Modus ist eine Ansicht AUF die Blöcke im Training-Tab, keine zweite
   Datenhaltung: er liest und schreibt dieselben Eingabefelder. Dadurch bleibt
   "Einheit speichern" unverändert, und die beiden Ansichten können nicht
   auseinanderlaufen. Ein erledigter Satz wird über data-done markiert.
   ------------------------------------------------------------------------ */
let atEx = 0;                       // Index der aktuellen Übung
let restEndAt = null, restTickTimer = null;
let atOpenedAt = 0;
let audioCtx = null, beepDone = true;

function atBlocks(){ return $$('#blocks .block'); }
function atRows(b){ return b ? [...b.querySelectorAll('.setrow')] : []; }
function atName(b){ const s=b&&b.querySelector('.exsel'); return s?s.value:''; }
function atAllRows(){ return $$('#blocks .setrow'); }
function atDoneCount(){ return atAllRows().filter(r=>r.dataset.done==='1').length; }

/* --- Signal am Ende der Pause. iOS Safari kennt keine Vibration-API, also Ton.
       Der AudioContext wird beim Abhaken erzeugt — das ist die Nutzergeste,
       ohne die iOS keinen Ton zulässt. --- */
function beepArm(){
  try{
    if(!audioCtx){ const C = window.AudioContext || window.webkitAudioContext; if(C) audioCtx = new C(); }
    if(audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  }catch(e){}
  beepDone = false;
}
function beep(){
  if(beepDone) return;
  beepDone = true;
  try{
    if(!audioCtx) return;
    const t = audioCtx.currentTime;
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type='sine'; o.frequency.setValueAtTime(880, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.3, t+0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t+0.4);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(t); o.stop(t+0.42);
  }catch(e){}
}

/* --- Progressionsvorschlag ---
   Bewusst eine einfache, nachvollziehbare Regel statt einer Formel, die mehr
   Präzision vortäuscht als die Daten hergeben: Standen letztes Mal im schwersten
   Arbeitssatz mindestens 8 Wiederholungen und war (falls geloggt) noch Reserve
   übrig, dann Gewicht steigern. Sonst erst die Wiederholungen erhöhen. --- */
function progressHint(ex){
  const l = lastSession(ex);
  if(!l) return null;
  const ws = workSets(l).filter(s=>s.w!=null && s.r!=null && s.r>0);
  if(!ws.length) return null;
  const topW = Math.max(...ws.map(s=>s.w));
  const minR = Math.min(...ws.filter(s=>s.w===topW).map(s=>s.r));
  const rirs = ws.filter(s=>s.rir!=null).map(s=>s.rir);
  const avgRir = rirs.length ? rirs.reduce((a,c)=>a+c,0)/rirs.length : null;
  const step = topW >= 60 ? 2.5 : 1.25;
  const z = (zielVon(ex)||{}).r, neuR = z || minR;     // Ziel aus dem Plan geht vor
  if(minR >= (z||8) && (avgRir == null || avgRir >= 1)){
    return { von: topW, w: topW+step, r: neuR, text: 'Vorschlag: '+nf(topW+step,2)+' kg × '+neuR };
  }
  if(z && minR >= z) return { von: topW, w: topW, r: z, text: 'Vorschlag: '+nf(topW,2)+' kg × '+z+', Gewicht noch halten' };
  return { von: topW, w: topW, r: minR+1, text: 'Vorschlag: '+nf(topW,2)+' kg × '+(minR+1)+' — erst Wdh. steigern' };
}

/* --- Vorbelegung ---
   Wiederholungen stehen nur im aktiven Satz und in der Vorschau, nie im Block
   selbst: dort gelten sie als eingetragen und wuerden mitgespeichert.
   Reihenfolge: uebernommener Vorschlag, derselbe Satz vom letzten Mal, der
   vorige erledigte Satz von heute, der letzte Satz vom letzten Mal. --- */
function atVorgabe(rows, i, l){
  const r = rows[i], warm = r.dataset.warm==='1';
  const art = x=>(x.dataset.warm==='1')===warm;
  const k = rows.slice(0,i).filter(art).length;
  const alt = l ? l.sets.filter(x=>!!x.warm===warm && x.r>0) : [];
  const heute = rows.slice(0,i).filter(x=>art(x) && x.dataset.done==='1').map(x=>{
    const v=x.querySelectorAll('input'); return {w:v[0].value, r:v[1].value}; }).pop();
  const q = alt[k] || heute || alt[alt.length-1] || {};
  return { w: q.w ?? '', r: r.dataset.vorR || (q.r ?? '') };
}

/* --- Overlay --- */
const trainOv = document.createElement('div');
trainOv.id = 'trainOv';
trainOv.className = 'atov';
trainOv.style.display = 'none';
trainOv.innerHTML = `
  <div class="atwrap">
    <div class="athead">
      <button class="link atclose">${ic('weg')}Schließen</button>
      <span class="atdur" title="Dauer der Einheit"></span>
      <button class="mehrbtn atmehr" aria-label="Mehr zu dieser Einheit" aria-expanded="false">${ic('mehr')}</button>
      <div class="atmenu" style="display:none">
        <button class="link" data-at="tausch"></button>
        <button class="link" data-at="notiz">Notiz und Hinweis</button>
        <button class="link" data-at="weg">Übung entfernen</button>
        <button class="link" data-at="neu">Übung hinzufügen</button>
        <button class="link" data-at="datum">Datum ändern</button>
        <button class="link warn atcancel"></button>
      </div>
    </div>
    <div class="atdatum" style="display:none"><label for="atDatum">Datum</label><input type="date" id="atDatum"></div>
    <div class="atbar"><i></i></div>
    <div class="atzeile"><span class="atcount"></span><span class="atprog"></span></div>
    <div class="atex"></div>
    <div class="atbody"></div>
    <div class="atrest" style="display:none">
      <div class="atrest-z">
      <div class="atrest-t"><div class="atrest-l">Pause</div><div class="atrest-v">0:00</div></div>
      <div class="atrest-a">
        <button class="ghost tiny atrest-minus">−30 s</button>
        <button class="ghost tiny atrest-plus">+30 s</button>
        <button class="ghost tiny atrest-skip">Überspringen</button>
      </div></div>
    </div>
    <div class="atnav">
      <button class="ghost atprev">${ic('links')}Übung</button>
      <button class="ghost atnext">Übung${ic('rechts')}</button>
    </div>
    <button class="atsave">Einheit speichern</button>
  </div>`;
root.appendChild(trainOv);

function openAT(){
  if(!atBlocks().length){ toast('Erst eine Übung hinzufügen'); return; }
  atEx = Math.max(0, Math.min(atEx, atBlocks().length-1));
  // Bei der ersten offenen Übung einsteigen
  const off = atBlocks().findIndex(b => atRows(b).some(r => r.dataset.done !== '1'));
  if(off >= 0) atEx = off;
  trainOv.style.display = 'flex';
  atOpenedAt = Date.now();
  if(!editingSession && !trainState.startAt){ trainState.startAt=Date.now(); saveTrainState(); updateTimer(); }
  renderAT();
  renderResumeBar();
}
// Schliessen heisst nur wegklappen: die Pause laeuft weiter und steht in der
// Fortsetzen-Leiste. Beendet wird sie beim Speichern oder Abbrechen (endSession).
function closeAT(){ trainOv.style.display='none'; updateBlockSummaries(); renderResumeBar(); }

function renderAT(){
  const bs = atBlocks();
  if(!bs.length){ stopRest(); closeAT(); return; }
  atEx = Math.max(0, Math.min(atEx, bs.length-1));
  const b = bs[atEx];
  const ex = atName(b);
  const rows = atRows(b);
  const gesamt = atAllRows().length, fertig = atDoneCount();

  trainOv.querySelector('.atex').textContent = ex;
  trainOv.querySelector('.atcount').textContent = 'Übung ' + (atEx+1) + ' von ' + bs.length;
  trainOv.querySelector('.atprev').disabled = atEx===0;
  trainOv.querySelector('.atnext').disabled = atEx===bs.length-1;
  trainOv.querySelector('.atbar i').style.width = gesamt ? Math.round(fertig/gesamt*100)+'%' : '0%';
  const edit = !!editingSession;
  trainOv.querySelector('.atprog').textContent = edit ? 'Einheit bearbeiten' : fertig + ' von ' + gesamt + ' Sätzen erledigt';
  trainOv.querySelector('.atbar').style.display = trainOv.querySelector('.atdur').style.display = edit ? 'none' : '';
  // Hervorgehoben wird Speichern erst, wenn alle Saetze erledigt sind
  trainOv.querySelector('.atsave').classList.toggle('ghost', !edit && fertig < gesamt);
  trainOv.querySelector('.atsave').textContent = edit ? 'Änderungen speichern' : 'Einheit speichern';
  trainOv.querySelector('.atcancel').textContent = edit ? 'Änderungen verwerfen' : 'Training verwerfen';
  trainOv.querySelector('[data-at=tausch]').textContent = edit ? 'Übung ändern' : 'Übung tauschen';
  $('#atDatum').value = $('#wdate').value;
  $('.atdatum').style.display = edit || atDatumOffen || $('#wdate').value!==TODAY ? '' : 'none';

  // Beim Bearbeiten zaehlt nur, was vor dieser Einheit war
  const l = edit ? db.workouts.filter(w=>w.exercise===ex && w.date<$('#wdate').value && (w.sessionId||w.id)!==editingSession).sort((a,b)=>a.date<b.date?1:-1)[0] || null : lastSession(ex);
  const ph = edit ? null : progressHint(ex);
  const ziel = edit ? null : zielVon(ex), notiz = b.querySelector('.note').value.trim(), hinweis = (db.exNotes[ex]||'').trim();
  const refText = (ziel ? 'Ziel: '+(ziel.r ? ziel.s+' × '+ziel.r : anzahl(ziel.s,'Satz','Sätze'))+'. ' : '') + (edit && !l ? '' : l
    ? 'Letztes Mal ('+fmtDate(l.date)+'): ' + l.sets.map(x=>(x.warm?'W ':'')+komma(x.w)+'×'+x.r).join(' · ')
    : 'Erste Einheit für diese Übung.');

  // Erledigte und offene Sätze der aktuellen Übung
  const liste = rows.map((r,i)=>{
    const v = r.querySelectorAll('input');
    const done = r.dataset.done === '1';
    const warm = r.dataset.warm === '1';
    // Nur erledigte Saetze reagieren auf Antippen, nur sie sind ein Knopf
    const tag = done ? 'button' : 'div';
    const vor = done ? {} : atVorgabe(rows, i, l);
    return '<'+tag+' class="atset'+(done?' done':'')+(warm?' warm':'')+'" data-i="'+i+'"'
      + (done ? ' aria-label="'+(warm?'Aufwärmsatz':'Satz '+(i+1))+': '+esc(komma(v[0].value))+' kg, '+esc(v[1].value)+' Wiederholungen, erledigt. Antippen, um ihn wieder zu öffnen"' : '')+'>'
      + '<span class="ats-n">'+(warm?'W':(i+1))+'</span>'
      + '<span class="ats-v">'+(komma(v[0].value||vor.w)||'—')+' kg × '+(v[1].value||vor.r||'—')
      + (v[2] && v[2].value!=='' ? ' · RIR '+v[2].value : '')+'</span>'
      + '<span class="ats-c">'+(done?ic('ok'):'')+'</span></'+tag+'>';
  }).join('');

  const offen = rows.findIndex(r => r.dataset.done !== '1');
  const akt = offen >= 0 ? rows[offen] : null;
  const av = akt ? akt.querySelectorAll('input') : null;
  const vor = akt ? atVorgabe(rows, offen, l) : null;

  trainOv.querySelector('.atbody').innerHTML =
      '<div class="atref">'+esc(refText)+'</div>'
    + (hinweis ? '<div class="atnotiz"><b>Hinweis:</b> '+esc(hinweis)+'</div>' : '')
    + (notiz ? '<div class="atnotiz"><b>Notiz:</b> '+esc(notiz)+'</div>' : '')
    + (!edit && l && l.note ? '<div class="atnotiz"><b>Letztes Mal notiert:</b> '+esc(l.note)+'</div>' : '')
    + (!edit && !l && neuling() ? '<div class="anfang">Nimm ein Gewicht, mit dem du 8 bis 12 saubere Wiederholungen schaffst.</div>' : '')
    + (ph ? '<div class="atsug">'+esc(ph.text)+'<button class="link atsug-use">übernehmen</button></div>' : '')
    + '<div class="atsets">'+liste+'</div>'
    + (akt
        ? '<div class="atnow">'
          + '<div class="atnow-l">Satz '+(offen+1)+(akt.dataset.warm==='1'?' · Aufwärmen':'')+'<button class="rund at-weg" aria-label="Diesen Satz entfernen">'+ic('weg')+'</button></div>'
          + '<div class="atnow-in">'
          +   '<label><span>kg</span><input class="at-w" type="number" step="0.5" inputmode="decimal" value="'+(av[0].value||vor.w)+'"></label>'
          +   '<label><span>Wdh.</span><input class="at-r" type="number" step="1" inputmode="numeric" value="'+(av[1].value||vor.r)+'"></label>'
          +   '<div class="atf"><div class="atf-l"><span aria-hidden="true">RIR</span>'+hilfeBtn('rir')+'</div><input class="at-rir" aria-label="RIR, Wiederholungen in Reserve" type="number" step="1" min="0" max="'+RIR_MAX+'" inputmode="numeric" value="'+((av[2]&&av[2].value)||'')+'"></div>'
          + '</div>'
          + '<div class="atnow-a">'
          +   '<button class="ghost at-warm" aria-pressed="'+(akt.dataset.warm==='1')+'">'+(akt.dataset.warm==='1'?ic('ok'):'')+'Aufwärmsatz</button>'
          +   '<button class="at-ok">'+ic('ok')+'Satz fertig</button>'
          + '</div></div>'
        : edit || !rows.length ? '<p class="hint atfertig">'+(rows.length ? 'Tippe auf einen Satz, um ihn zu ändern.' : 'Noch kein Satz.')+'</p>'
        : '<div class="emptybox"><div class="eb-t">'+(fertig===gesamt ? 'Alle Sätze geschafft' : 'Übung abgeschlossen')+'</div><div class="eb-s">'+(fertig===gesamt ? 'Speichere die Einheit, dann siehst du dein Ergebnis.' : 'Weiter zur nächsten Übung.')+'</div></div>')
    + '<button class="ghost tiny at-add" style="width:100%;margin-top:10px">'+ic('plus')+'Satz</button>';

  // Verdrahtung
  const q = sel => trainOv.querySelector(sel);
  if(ph) q('.atsug-use').onclick = ()=>{
    // Gilt fuer die offenen Arbeitssaetze mit dem Spitzengewicht vom letzten Mal.
    // Aufwaermsaetze und leichtere Saetze danach bleiben, wie sie sind.
    let n=0;
    rows.forEach(r=>{
      if(r.dataset.done==='1' || r.dataset.warm==='1') return;
      const v=r.querySelectorAll('input'), w=num(v[0].value);
      if(w!=null && w!==ph.von && r!==akt) return;
      v[0].value=ph.w; v[1].value=''; r.dataset.vorR=ph.r; n++;
    });
    if(!n){ toast('Kein offener Arbeitssatz'); return; }
    markUnsaved(); renderAT();
    toast('Übernommen für '+n+(n===1?' Arbeitssatz':' Arbeitssätze'));
  };
  if(akt){
    q('.at-weg').onclick = ()=>{ akt.querySelector('.del').click(); renderAT(); };
    q('.at-warm').onclick = ()=>{
      if(akt.dataset.warm==='1') delete akt.dataset.warm; else akt.dataset.warm='1';
      markUnsaved(); renderAT();
    };
    q('.at-ok').onclick = ()=>{
      const w=num(q('.at-w').value), r=num(q('.at-r').value), ri=num(q('.at-rir').value);
      if(w==null || r==null || !(r>0)){ toast('Gewicht und Wiederholungen eintragen'); return; }
      av[0].value = q('.at-w').value;
      av[1].value = q('.at-r').value;
      if(av[2]) av[2].value = (ri!=null && ri>=0 && ri<=RIR_MAX) ? String(Math.round(ri)) : '';
      akt.dataset.done = '1';
      if(edit){ markUnsaved(); renderAT(); return; }
      markSet(); markUnsaved();
      if(akt.dataset.warm !== '1') startRest(ex);   // nach Aufwärmsätzen keine volle Pause
      // Ist die Übung fertig, automatisch zur nächsten offenen springen
      const restOffen = atRows(atBlocks()[atEx]).some(x=>x.dataset.done!=='1');
      if(!restOffen){
        const nx = atBlocks().findIndex((bb,ix)=> ix>atEx && atRows(bb).some(x=>x.dataset.done!=='1'));
        if(nx>=0) atEx = nx;
      }
      renderAT();
    };
  }
  q('.at-add').onclick = ()=>{
    const addBtn = b.querySelector('.addset');
    if(addBtn) addBtn.click();
    renderAT();
  };
  // Das Eingabefeld des aktuellen Satzes bleibt im Blick, auch wenn die Pause laeuft
  const body=q('.atbody'), now=q('.atnow');
  if(now) body.scrollTop = Math.max(0, now.offsetTop-body.offsetTop+now.offsetHeight+8-body.clientHeight);
  else body.scrollTop = 0;
  trainOv.querySelectorAll('button.atset').forEach(el=>el.onclick = ()=>{
    // Auf einen erledigten Satz tippen macht ihn wieder offen
    const r = rows[+el.dataset.i];
    if(r && r.dataset.done==='1'){ delete r.dataset.done; markUnsaved(); renderAT(); }
  });
}

trainOv.querySelector('.atclose').onclick = ()=>{
  // Nur angesehen, nichts geaendert: die Bearbeitung ist damit zu Ende
  if(editingSession && editStand===blockStand()) cancelTraining(); else closeAT();
};
$('#atDatum').addEventListener('change', e=>{
  if(!isDay(e.target.value)){ e.target.value=$('#wdate').value; return; }
  $('#wdate').value=e.target.value; markUnsaved();
});
let atDatumOffen = false;
// Menue: alles, was die Uebungen selbst betrifft
const atAktion = {
  async tausch(b){
    const fertig=atRows(b).filter(x=>x.dataset.done==='1').length;
    const n=await pickExercise(); if(!n || n===atName(b)) return;
    if(!editingSession && fertig && !await askJa('Übung tauschen?', (fertig===1?'Der erledigte Satz geht':'Die '+fertig+' erledigten Sätze gehen')+' dabei verloren.', 'Tauschen', true)) return;
    const sel=b.querySelector('.exsel');
    sel.innerHTML=exOptions(n); b.querySelector('.expick').textContent=n;
    if(editingSession) b.dataset.planned=''; else await sel.onchange();   // beim Bearbeiten bleiben die Saetze
    await Store.save(db);
  },
  async neu(){
    const n=await pickExercise(); if(!n) return;
    addBlock(n, true); atEx=atBlocks().length-1;
    await Store.save(db);
  },
  async weg(b){
    if(atBlocks().length===1){ toast('Die letzte Übung kannst du nicht entfernen'); return; }
    if(atRows(b).some(x=>x.dataset.done==='1') && !await askJa('Übung entfernen?', '„'+atName(b)+'“ wird mit allen Sätzen aus dieser Einheit entfernt.', 'Entfernen', true)) return;
    b.querySelector('.rm').click();
  },
  datum(){ atDatumOffen=true; },
  notiz(b){
    const q=x=>notizSheet.ov.querySelector(x);
    q('.nz-h').textContent=atName(b); q('#nzNotiz').value=b.querySelector('.note').value; q('#nzHinweis').value=db.exNotes[atName(b)]||'';
    q('.nz-ok').onclick=async()=>{
      const h=q('#nzHinweis').value.trim(), ex=atName(b);
      b.querySelector('.note').value=q('#nzNotiz').value.trim();
      if(h) db.exNotes[ex]=h; else delete db.exNotes[ex];
      b.querySelector('.pnote').value=h;
      notizSheet.zu(); markUnsaved(); await Store.save(db); renderAT();
    };
    notizSheet.auf();
  },
};
trainOv.querySelectorAll('[data-at]').forEach(k=>k.onclick=async()=>{
  atMenue(false);
  await atAktion[k.dataset.at](atBlocks()[atEx]);
  markUnsaved(); renderAT();
  if(k.dataset.at==='datum') $('#atDatum').focus();
});
// Verwerfen steht nicht mehr neben "Schliessen", sondern im Menue daneben
function atMenue(auf){
  trainOv.querySelector('.atmenu').style.display = auf ? 'block' : 'none';
  trainOv.querySelector('.atmehr').setAttribute('aria-expanded', String(auf));
}
trainOv.querySelector('.atmehr').onclick = ()=>atMenue(trainOv.querySelector('.atmenu').style.display==='none');
trainOv.addEventListener('click', e=>{ if(!e.target.closest('.atmehr')) atMenue(false); });
trainOv.querySelector('.atcancel').onclick = ()=>{ atMenue(false); cancelTraining(); };
trainOv.querySelector('.atprev').onclick = ()=>{ if(atEx>0){ atEx--; renderAT(); } };
trainOv.querySelector('.atnext').onclick = ()=>{ if(atEx < atBlocks().length-1){ atEx++; renderAT(); } };
trainOv.querySelector('.atsave').onclick = async ()=>{
  if(saveBlocked()){ toast('Erst die Eingabe abschließen'); return; }
  const gesamt = atAllRows().length, da = unsavedSets(), offen = gesamt-da;
  if(!da){ toast(editingSession ? 'Kein Satz eingetragen. Zum Löschen nimm das Menü der Einheit.' : 'Noch kein Satz erledigt'); return; }
  if(offen && !await askJa('Einheit jetzt speichern?', offen+' von '+gesamt+' Sätzen '+(offen===1?'ist':'sind')+' noch offen und '
    + (offen===1?'wird':'werden')+' nicht gespeichert.'+(editingSession?'':' Das Training ist danach beendet.'), 'Speichern')) return;
  closeAT(); const sb=$('#saveW'); if(sb) sb.click();
};
trainOv.querySelector('.atrest-skip').onclick = stopRest;
trainOv.querySelector('.atrest-plus').onclick = ()=>{ if(restEndAt){ restEndAt += 30000; beepDone=false; tickRest(); } };
trainOv.querySelector('.atrest-minus').onclick = ()=>{ if(restEndAt){ restEndAt -= 30000; tickRest(); } };

// Ab hier existiert trainOv — erst jetzt duerfen Timer und Leiste darauf zugreifen.
// Eine Einheit verwerfen, ohne sie zu speichern. Bewusst mit Rueckfrage und
// bewusst nicht im Speichern-Knopf versteckt — das sind zwei gegensaetzliche
// Absichten, die nicht am selben Ort stehen sollten.
async function cancelTraining(){
  const n = unsavedSets();
  if(n && !(editingSession && editStand===blockStand()) && !await askJa(editingSession ? 'Änderungen verwerfen?' : 'Training verwerfen?',
    editingSession ? 'Die gespeicherte Einheit bleibt, wie sie war.' : (n===1?'Ein Satz geht':n+' Sätze gehen')+' verloren. Nichts wird gespeichert.', 'Verwerfen', true)) return false;
  const warEdit = !!editingSession, still = warEdit && editStand===blockStand();
  atDatumOffen = false; editStand = null;
  closeAT();
  $('#blocks').innerHTML='';
  editingSession = null; editingDayName = null;
  $('#daySel').value = '';
  if(typeof _daySelPrev!=='undefined') _daySelPrev = '';
  $('#wdate').value = TODAY;
  $('#dayHint').textContent = '';
  fillDaySel();
  endSession();
  markUnsaved(); renderTrainProgress(); renderResumeBar();
  if(!still) toast(warEdit ? 'Änderungen verworfen' : 'Training verworfen');
  return true;
}

atReady = true;
setInterval(updateTimer, 1000); updateTimer();

function startRest(ex){
  beepArm();
  restEndAt = Date.now() + restTargetFor(ex)*1000;
  trainOv.querySelector('.atrest').style.display='block';
  tickRest();
  if(!restTickTimer) restTickTimer = setInterval(tickRest, 250);
}
function stopRest(){
  restEndAt = null; beepDone = true;
  if(restTickTimer){ clearInterval(restTickTimer); restTickTimer = null; }
  const el = trainOv.querySelector('.atrest'); if(el){ el.style.display='none'; el.classList.remove('over'); }
}
function tickRest(){
  const el = trainOv.querySelector('.atrest'); if(!el || !restEndAt) return;
  const ms = restEndAt - Date.now();
  const v = el.querySelector('.atrest-v');
  const s = Math.ceil(Math.abs(ms)/1000);
  v.textContent = (ms<0?'+':'') + Math.floor(s/60) + ':' + String(s%60).padStart(2,'0');
  if(ms <= 0){ el.classList.add('over'); beep(); }
  else el.classList.remove('over');
}

/* --- Heute dran --- */
function renderHeute(){
  const el=$('#heuteCard'), n=atBlocks().length ? null : naechsterTag(aktiverPlan());
  el.style.display = n ? '' : 'none';
  if(!n) return;
  const heute = n.vorher && n.vorher.z===TODAY;
  el.innerHTML='<h2>'+(heute?'Als Nächstes: ':'Heute dran: ')+esc(n.d.name)+'</h2>'
    + '<p>'+n.d.ex.map(esc).join(' · ')+'</p>'
    + '<p class="heute-z">'+(heute ? esc(n.vorher.d.name)+' hast du heute schon trainiert.' : n.z ? 'Zuletzt '+vorTagen(n.z) : 'Noch nicht trainiert')+'</p>'
    + '<button class="heute-los">'+esc(n.d.name)+' starten</button>';
  el.querySelector('.heute-los').onclick=()=>startWithDay(n.d.id);
}
/* --- Einstieg --- */
// Beim Start zuerst den Trainingstag waehlen lassen — vorher landete man bei
// "Freies Training" sofort im Uebungspicker, ohne die Wahl gehabt zu haben.
function openStartPicker(plan){
  const ov=$('#startOv'); if(!ov) return;
  const p = plan || aktiverPlan(), n = p && p===aktiverPlan() ? naechsterTag(p) : null;
  const tage = p ? p.days : [], andere = db.splits.filter(s=>s!==p && s.days.length);
  const list=$('#startList');
  // Ganz am Anfang gibt es noch keinen Plan: statt einer leeren Auswahl die Vorlage anbieten
  $('#startHint').textContent = tage.length ? 'Plan: '+p.name
    : allDays().length ? 'Dieser Plan hat noch keine Trainingstage.'
    : 'Noch kein Plan? Nimm die Vorlage. Sie liegt danach unter „Pläne“ und lässt sich ändern.';
  const knopf=(attr,t,u,marke='')=>'<button class="pickitem" '+attr+'><div class="li-t">'+t+marke+'</div><div class="li-s">'+u+'</div></button>';
  list.innerHTML = (allDays().length ? '' : knopf('data-day="__vorlage__"', VORLAGE.name+'-Vorlage', VORLAGE.days[0].ex.map(esc).join(' · ')))
    + tage.map(d=>knopf('data-day="'+esc(d.id)+'"', esc(d.name), anzahl(d.ex.length,'Übung','Übungen')+' · '+mitTage(tagZuletzt(d)),
        n && n.d===d ? '<span class="marke">als Nächstes</span>' : '')).join('')
    + knopf('data-day="__free__"','Freies Training','Übungen einzeln hinzufügen')
    + (andere.length ? '<div class="pickgrp">Anderer Plan</div>'+andere.map(s=>knopf('data-plan="'+esc(s.id)+'"', esc(s.name), anzahl(s.days.length,'Tag','Tage')+' · '+mitTage(planZuletzt(s)))).join('') : '');
  list.querySelectorAll('[data-plan]').forEach(b=>b.onclick=()=>{ openStartPicker(db.splits.find(s=>s.id===b.dataset.plan)); ov.querySelector('.picksheet').scrollTop=0; });
  list.querySelectorAll('[data-day]').forEach(b=>b.onclick=async()=>{
    ov.style.display='none';
    if(b.dataset.day==='__free__') await startFree();
    else if(b.dataset.day==='__vorlage__') await startWithDay((await vorlageAnlegen()).days[0].id);
    else await startWithDay(b.dataset.day);
  });
  ov.style.display='flex';
}
async function startWithDay(dayId){
  $('#daySel').value = dayId;
  if(typeof _daySelPrev!=='undefined') _daySelPrev = dayId;
  loadDay();
  if(!atBlocks().length){ toast('Dieser Trainingstag hat noch keine Übungen'); return; }
  openLogging();
}
async function startFree(){
  $('#daySel').value = '';
  if(typeof _daySelPrev!=='undefined') _daySelPrev = '';
  loadDay();
  const n = await pickExercise();
  if(!n) return;
  ensureEx(n); addBlock(n, true); await Store.save(db);
  openLogging();
}
function openLogging(){ openAT(); }
async function startTraining(){
  const nb = $$('nav button').find(b=>b.dataset.v==='log');
  if(nb) nb.click();
  zeigeLogSub('heute');
  // Laeuft schon etwas, wird nicht gefragt, sondern fortgesetzt.
  if(atBlocks().length){ openLogging(); return; }
  if(!allDays().length && db.workouts.length){ await startFree(); return; }
  openStartPicker();
}

/* --- Fortsetzen-Leiste: zeigt in allen anderen Reitern, dass noch eine
       Einheit offen ist, und bringt mit einem Tipp zurueck. Im Training-Tab
       ausgeblendet, weil dort schon der grosse Knopf steht. --- */
function sessionOpen(){
  return atBlocks().length > 0;
}
const sessionBegonnen = () => atDoneCount() > 0 || unsavedSets() > 0;
/* --- Bildschirm anlassen, solange trainiert wird. Bei gesperrtem Handy haelt iOS
       die App an, dann kaeme auch kein Pausensignal. Nach 15 Minuten ohne Satz
       wird freigegeben, damit eine vergessene Einheit nicht den Akku leert.
       Das System gibt die Sperre beim Verlassen der App selbst frei; der
       Sekundentakt der Leiste holt sie danach zurueck. --- */
const WAKE_IDLE_MS = 15*60000;
let wakeLock = null, wakeBusy = false, wakeRetryAt = 0;
function wakeWanted(){
  const zuletzt = Math.max(trainState.lastSetAt||0, atOpenedAt);
  return !document.hidden && Date.now()-zuletzt < WAKE_IDLE_MS
    && (trainOv.style.display!=='none' || !!restEndAt);
}
async function syncWake(){
  if(wakeBusy || !navigator.wakeLock) return;
  const will = wakeWanted(), hat = !!wakeLock && !wakeLock.released;
  if(will===hat || (will && Date.now()<wakeRetryAt)) return;
  wakeBusy = true;
  try{
    if(will) wakeLock = await navigator.wakeLock.request('screen');
    else { const w=wakeLock; wakeLock=null; await w.release(); }
  }catch(e){ wakeLock=null; wakeRetryAt = Date.now()+30000; }   // z. B. Stromsparmodus
  finally{ wakeBusy = false; }
}
function renderResumeBar(){
  if(!atReady) return;
  syncWake();
  const bar=$('#resumeBar'); if(!bar) return;
  const imTraining = $('#v-log') && $('#v-log').classList.contains('on');
  const overlayOffen = trainOv && trainOv.style.display !== 'none';
  // Im Training-Tab nur waehrend einer Pause, sonst steht dort schon der grosse Knopf
  const zeigen = sessionOpen() && (!imTraining || !!restEndAt) && !overlayOffen;
  bar.style.display = zeigen ? 'flex' : 'none';
  if(!zeigen) return;
  bar.querySelector('.rb-t').textContent = editingSession ? 'Einheit in Bearbeitung' : 'Training läuft · ' + atDoneCount() + '/' + atAllRows().length + ' Sätze';
  const rb=bar.querySelector('.rb-r');
  if(restEndAt){
    const ms = restEndAt - Date.now();
    const sec = Math.ceil(Math.abs(ms)/1000);
    rb.textContent = (ms<0?'+':'') + Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');
    rb.style.display='inline';
    bar.classList.toggle('over', ms<=0);
  } else { rb.style.display='none'; bar.classList.remove('over'); }
}
function renderTrainProgress(){
  const gesamt = atAllRows().length, fertig = atDoneCount(), offen = sessionOpen();
  renderHeute();
  const heute = $('#heuteCard').style.display!=='none';
  // Laeuft nichts, startet die Karte darueber den naechsten Tag. Der Knopf
  // darunter oeffnet dann die Auswahl.
  $$('.js-start').forEach(b=>{
    b.innerHTML = editingSession ? 'Bearbeitung fortsetzen'
      : offen ? 'Training fortsetzen<span class="sb-s">' + fertig + ' von ' + gesamt + ' Sätzen</span>'
      : heute ? 'Anderes Training wählen' : 'Training starten';
    b.classList.toggle('resume', offen);
    b.classList.toggle('neben', heute);
  });
  renderResumeBar();
}

/* ---------------- Ziele ---------------- */
function goalBar(title, cur, target){
  const pct = target>0 ? Math.min(100, Math.round(cur/target*100)) : 0;
  const done = cur>=target && target>0;
  return `<div class="goal">
    <div class="goal-top"><div class="goal-t">${title}</div>
      <div class="goal-v"><b>${cur}</b> / ${target}${done?' '+ic('ok'):''}</div></div>
    <div class="goal-bar"><i class="${done?'done':''}" style="width:${pct}%"></i></div>
  </div>`;
}
function renderGoals(){
  const host = $('#goals');
  if(!host) return;
  const g = db.goals || DEFAULT_GOALS;
  const T = s => new Date(s+'T12:00:00').getTime();
  const _nd=new Date(); const _dow=(_nd.getDay()+6)%7;
  const _mon=new Date(_nd.getFullYear(),_nd.getMonth(),_nd.getDate()-_dow,0,0,0,0).getTime();
  const _sun=_mon+7*864e5;
  const inWeek = d => { const t=T(d); return t>=_mon && t<_sun; };
  // Einheiten (eindeutige Session-IDs mit Datum in den letzten 7 Tagen)
  const sessDates = {};
  for(const w of db.workouts){ if(inWeek(w.date)){ sessDates[w.sessionId||w.id] = true; } }
  const sessions = Object.keys(sessDates).length;
  // Sätze pro Muskelgruppe in den letzten 7 Tagen
  const byG = {};
  for(const w of db.workouts){ if(inWeek(w.date)){ const grp = muscleOf(w.exercise); byG[grp] = (byG[grp]||0) + workSets(w).length; } }
  let html = goalBar('Einheiten', sessions, g.sessions);
  const da = GROUP_ORDER.filter(x=>byG[x]), voll = da.filter(x=>byG[x]>=g.setsPerMuscle).length;
  if(da.length){
    html += '<button class="more" id="goalMehr" aria-expanded="'+goalsAuf+'">'+(goalsAuf ? 'Sätze pro Muskelgruppe (Ziel '+g.setsPerMuscle+')' : anzahl(da.length,'Muskelgruppe','Muskelgruppen')+' trainiert, '+voll+' am Ziel')+ic(goalsAuf?'oben':'unten')+'</button>';
    if(goalsAuf) html += da.map(x=>goalBar(x, byG[x], g.setsPerMuscle)).join('');
  }
  host.innerHTML = html;
  const gm=$('#goalMehr'); if(gm) gm.onclick=()=>{ goalsAuf=!goalsAuf; renderGoals(); };
}
let goalsAuf = false;
const _goalEdit = $('#goalEdit');
if(_goalEdit) _goalEdit.onclick = ()=>openGoalSheet(true);

/* ---------------- Analyse ---------------- */
/* ---- Lange Zeitraeume buendeln ----
   Ueber Monate und Jahre wird aus Tageswerten ein dicker Balken. Deshalb zeigt
   ein Diagramm bis 45 Tage jeden Tag, bis gut ein Jahr Wochen, danach Monate. */
const mittag = s => new Date(s+'T12:00:00').getTime();
const montagVon = s => { const d=new Date(s+'T12:00:00'); d.setDate(d.getDate()-(d.getDay()+6)%7); return iso(d); };
function korn(tage){
  if(!tage.length) return 'tag';
  const t=tage.map(mittag), spanne=(Math.max(...t)-Math.min(...t))/864e5;
  return spanne<=45 ? 'tag' : spanne<=400 ? 'woche' : 'monat';
}
// pts: [{date, y}]. Liefert je Tag, Woche oder Monat einen Punkt (Schnitt oder Bestwert).
function buendel(pts, k, art){
  const m=new Map();
  for(const p of pts){
    if(p.y==null) continue;
    const s = k==='monat' ? p.date.slice(0,7)+'-01' : k==='woche' ? montagVon(p.date) : p.date;
    if(!m.has(s)) m.set(s,[]);
    m.get(s).push(p.y);
  }
  return [...m].sort((a,b)=>a[0]<b[0]?-1:1).map(([date,v])=>({date, x:mittag(date),
    y: art==='max' ? Math.max(...v) : v.reduce((a,c)=>a+c,0)/v.length}));
}
const kornDatum = (date,k) => k==='monat' ? new Date(date+'T12:00:00').toLocaleDateString('de-DE',{month:'long',year:'numeric'})
  : k==='woche' ? 'Schnitt der Woche ab '+fmtDate(date) : fmtDate(date);
const kornWort = (k, tag='Je Tag') => k==='monat' ? 'Monatsschnitt' : k==='woche' ? 'Wochenschnitt' : tag;

function weightChart(pts){
  const W=340, H=170, PL=8, PR=44, PT=14, PB=24;
  const x0=pts[0].x, spanX=(pts[pts.length-1].x-x0)||1;
  const ys=pts.map(p=>p.y), skala=achse(Math.min(...ys), Math.max(...ys)), spanY=(skala.hi-skala.lo)||1;
  const X=x=> pts.length===1 ? (PL+W-PR)/2 : PL+5 + (x-x0)/spanX*(W-PL-PR-10);
  const Y=y=> PT + (1-(y-skala.lo)/spanY)*(H-PT-PB);
  const text=(x,y,anker,t)=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anker+'" font-family="var(--mono)" font-size="11.5" fill="var(--ink-30)">'+t+'</text>';
  let g='';
  for(const val of skala.ticks){ const y=Y(val); g+='<line x1="'+PL+'" y1="'+y.toFixed(1)+'" x2="'+(W-PR)+'" y2="'+y.toFixed(1)+'" stroke="var(--grid)" stroke-width="1"/>'+text(W-PR+6,(y+4).toFixed(1),'start',nf(val,2)); }
  const co=pts.map(p=>[X(p.x), Y(p.y)]);
  g+='<path d="'+smoothPath(co)+'" fill="none" stroke="var(--blue)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>';
  g+='<g class="wcur"></g><rect class="wgrab" x="0" y="0" width="'+W+'" height="'+H+'" fill="transparent"/>';
  g+=text(PL,H-5,'start',fmtDate(pts[0].date));
  if(pts.length>1) g+=text(W-PR,H-5,'end',fmtDate(pts[pts.length-1].date));
  return { svg:'<svg class="chart wchart" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Gewichtsverlauf, '+fmtDate(pts[0].date)+' bis '+fmtDate(pts[pts.length-1].date)+'">'+g+'</svg>',
    W, H, PT, PB, px:co.map(c=>c[0]), py:co.map(c=>c[1]) };
}
// Zeichnet die Kurve und laesst sie mit dem Finger ablesen. Der Wert steht gross darueber.
function zeichneGewicht(roh){
  const host=$('#c-weight'), wahl=$('#weightSel');
  if(!roh.length){ host.innerHTML=''; wahl.innerHTML=''; $('#weightLegende').textContent=''; return; }
  const k=korn(roh.map(p=>p.date)), pts=buendel(roh,k), r=weightChart(pts);
  let sel=pts.length-1;
  host.innerHTML=r.svg;
  $('#weightLegende').textContent = (k==='tag' ? '' : kornWort(k)+'. ')+(pts.length>1 ? 'Zieh über die Kurve, um einzelne Werte zu sehen.' : '');
  const svg=host.querySelector('svg'), cur=svg.querySelector('.wcur');
  const male=()=>{
    const cx=r.px[sel].toFixed(1), p=pts[sel];
    cur.innerHTML='<line x1="'+cx+'" y1="'+r.PT+'" x2="'+cx+'" y2="'+(r.H-r.PB)+'" stroke="var(--ink-30)" stroke-width="1.5"/><circle cx="'+cx+'" cy="'+r.py[sel].toFixed(1)+'" r="8" fill="var(--blue)" stroke="var(--card)" stroke-width="3"/>';
    wahl.innerHTML='<span class="wsel-w">'+dec1(p.y)+' kg</span><span class="wsel-d">'+kornDatum(p.date,k)+'</span>';
  };
  const suche=clientX=>{
    const bb=svg.getBoundingClientRect(); if(!bb.width) return;
    const vx=(clientX-bb.left)/bb.width*r.W;
    let bi=0, bd=Infinity;
    r.px.forEach((x,i)=>{ const d=Math.abs(x-vx); if(d<bd){ bd=d; bi=i; } });
    if(bi!==sel){ sel=bi; male(); }
  };
  let zieht=false, fest=false;
  svg.addEventListener('pointerdown', e=>{ zieht=true; fest=false; try{ svg.setPointerCapture(e.pointerId); fest=true; }catch(_){} suche(e.clientX); });
  svg.addEventListener('pointermove', e=>{ if(zieht){ e.preventDefault(); suche(e.clientX); } });
  const ende=e=>{ if(!zieht) return; zieht=false; try{ svg.releasePointerCapture(e.pointerId); }catch(_){} };
  svg.addEventListener('pointerup', ende);
  svg.addEventListener('pointercancel', ende);
  // Nur ohne Pointer-Capture: sonst bricht das Verlassen des Diagramms den Zug ab
  svg.addEventListener('pointerleave', e=>{ if(!fest) ende(e); });
  male();
}
// Die Analyse ist mit Abstand die teuerste Ansicht. Beim Speichern wird sie nur
// erneuert, wenn sie zu sehen ist; beim Oeffnen baut die Navigation sie frisch auf.
function renderAnalysisIfOpen(){ if($('#v-an').classList.contains('on')) renderAnalysis(); }
/* Lesart im Vergleich Kraft/Gewicht. Unter 2 % gilt beides als gleich geblieben:
   so viel schwankt das Gewicht schon durch Wasser. Recomp heisst Kraftzuwachs
   bei etwa gleichem Gewicht. Vor drei Einheiten in zwei Wochen kein Urteil. */
function kraftLesart(dW, dE, n, tage){
  if(n<3 || tage<14) return 'Noch zu früh';
  if(dW<-2) return dE<-2 ? 'Abnehmen, Kraft fällt' : dE>2 ? 'Abnehmen, Kraft steigt' : 'Abnehmen, Kraft gehalten';
  if(dW>2) return dE>2 ? 'Aufbau läuft' : 'Mehr Gewicht, nicht mehr Kraft';
  return dE>2 ? 'Recomp' : dE<-2 ? 'Kraft fällt' : 'Stabil';
}
/* Leere Karten blenden sich aus, statt je einen leeren Kasten zu zeigen.
   Pro Ansicht bleibt ein Hinweis mit dem Knopf zum Eintragen. */
function anLeer(sub, teile, irgendwas, text, knopf, los){
  const box=$('#v-an [data-sub='+sub+']'); if(!box) return;
  let host=box.querySelector('.anleer');
  if(!host){ host=document.createElement('div'); host.className='card anleer'; box.appendChild(host); }
  const fehlt=teile.filter(t=>!t.da), alles=fehlt.length===teile.length;
  teile.forEach(t=>$(t.id).closest('.card').style.display = t.da ? '' : 'none');
  host.style.display=fehlt.length?'':'none';
  if(!fehlt.length) return;
  const WO={body:'Essen', koerper:'Körper'}, wo=[...new Set(fehlt.map(t=>t.wo||'body'))];
  const zeit=alles && irgendwas && anPeriod!=='all';
  host.innerHTML='<h2>'+(zeit?'Nichts in diesem Zeitraum':alles?'Noch keine Daten':'In diesem Zeitraum ohne Daten')+'</h2>'
    + '<p class="hint" style="margin:0 0 14px">'+(zeit?'Davor gibt es aber Einträge.':alles?text:fehlt.map(t=>t.name).join(', ')+'. Eintragen kannst du das unter '+wo.map(w=>'„'+WO[w]+'“').join(' und ')+'.')+'</p>'
    + '<button class="'+(alles?'':'ghost')+'" style="width:100%">'+(zeit?'Alles anzeigen':alles?knopf:'Zu „'+WO[wo[0]]+'“')+'</button>';
  host.querySelector('button').onclick=()=>{
    if(zeit){ anPeriod='all'; renderAnPeriod(); renderAnalysis(); }
    else if(alles) los();
    else showView(wo[0]);
  };
}
const kachel = (k,v,s) => '<div class="stat"><div class="k">'+k+'</div><div class="v">'+v+'</div><div class="s">'+s+'</div></div>';
const mittel = a => a.length ? a.reduce((s,c)=>s+c,0)/a.length : null;
// Kleine Kurve fuer die Uebungsliste. Unter 5 % Spanne bleibt sie sichtbar flach.
function miniKurve(pts){
  if(pts.length<2) return '';
  const w=64, h=28, p=4, ys=pts.map(q=>q.y), mitte=(Math.max(...ys)+Math.min(...ys))/2, sp=Math.max(Math.max(...ys)-Math.min(...ys), mitte*0.05)||1;
  const x0=pts[0].x, dx=(pts[pts.length-1].x-x0)||1;
  return '<svg class="mini" viewBox="0 0 '+w+' '+h+'" aria-hidden="true"><path d="'+smoothPath(pts.map(q=>[p+(q.x-x0)/dx*(w-2*p), h/2-(q.y-mitte)/sp*(h-2*p)]))+'" fill="none" stroke="var(--blue)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}
// Veraenderung erst ab drei Einheiten bewerten, vorher ist es Zufall
const kraftPlus = p => p.length>=3 && p[0].best>0 ? (p[p.length-1].best/p[0].best-1)*100 : null;
let anDetail=false, anExAlle=false, anRollen=0;
function oeffneUebung(ex){ anRollen=window.scrollY; anExSel=ex; anDetail=true; renderAnalysis(); window.scrollTo(0,0); }
$('#krZurueck').insertAdjacentHTML('afterbegin', ic('links'));
$('#krZurueck').onclick=()=>{ anDetail=false; renderAnalysis(); window.scrollTo(0,anRollen); };

function anKoerper(b){
  const T=mittag;
  const wiegungen=b.filter(x=>x.weight!=null);
  zeichneGewicht(wiegungen.map(x=>({date:x.date, y:x.weight})));
  // Ueber Monate gemittelt sagt eine Steigung nichts ueber heute: dann zaehlen die letzten 60 Tage.
  // Unter zwei Wochen ist sie vor allem Wasser: dann gibt es kein Urteil.
  const erst=wiegungen[0], letzt=wiegungen[wiegungen.length-1], spanne=letzt ? (T(letzt.date)-T(erst.date))/864e5 : 0, lang=spanne>120;
  const frisch=x=>!lang || T(x.date)>T(letzt.date)-60*864e5;
  const slope=spanne>=13 ? linSlope(wiegungen.filter(frisch).map(x=>({x:T(x.date)/864e5, y:x.weight}))) : null;
  const perWk=slope!=null ? slope*7 : null;
  const kcAvg=mittel(b.filter(x=>x.date<TODAY && x.kcal!=null && frisch(x)).map(x=>x.kcal));   // ohne den unfertigen heutigen Tag
  const maint=(slope!=null && kcAvg!=null) ? kcAvg-slope*7700 : null;
  let satz='Nach zwei Wochen mit Wiegungen siehst du hier deinen Trend. Kürzere Schwankungen sind meist nur Wasser.';
  if(perWk!=null){
    const ph=(db.nutrition||{}).phase;
    const urteil = ph==='cut' ? (perWk<-0.1?' Passt zum Abnehmen.':perWk>0.05?' Du willst abnehmen, nimmst aber zu. Prüf dein Kalorienziel.':' Dein Gewicht bewegt sich kaum. Zum Abnehmen brauchst du eventuell weniger Kalorien.')
      : ph==='bulk' ? (perWk>0.1?' Sauberer Aufbau.':perWk<-0.05?' Du willst aufbauen, nimmst aber ab. Iss mehr.':' Dein Gewicht steigt kaum. Für den Aufbau brauchst du eventuell mehr Kalorien.')
      : Math.abs(perWk)<0.1 ? ' Stabil, passt zum Halten.' : '';
    satz=(lang ? 'Insgesamt '+nfs(letzt.weight-erst.weight,1)+' kg, zuletzt <b>' : 'Im Schnitt <b>')+nfs(perWk,2)+' kg pro Woche</b>.'+urteil;
  }
  $('#i-weight').innerHTML=satz;
  $('#bodyStats').innerHTML = maint==null ? '' :
      kachel('Erhaltungs&shy;bedarf'+hilfeBtn('erhalt'), nf(maint,0), 'kcal am Tag, geschätzt')
    + kachel('ø Kalorien', nf(kcAvg,0), lang?'kcal am Tag, letzte 60 Tage':'kcal am Tag gegessen');

  // Umfaenge
  const rows=b.filter(x=>x.meas && MEAS_SITES.some(m=>x.meas[m.k]!=null));
  const aktiv=MEAS_SITES.filter(m=>rows.some(r=>r.meas[m.k]!=null)), km=korn(rows.map(r=>r.date));
  const reihe=m=>rows.filter(r=>r.meas[m.k]!=null).map(r=>({date:r.date, y:r.meas[m.k]}));
  $('#c-meas').innerHTML = rows.length ? chart(aktiv.map(m=>{ const p=buendel(reihe(m),km); return {pts:p, color:m.color, w:3.5, smooth:true, dots:p.length<=14?4.5:0}; }), {h:190, name:'Umfänge in cm'}) : '';
  $('#measLegend').innerHTML = aktiv.map(m=>'<span><i style="background:'+m.color+'"></i>'+m.label+'</span>').join('');
  $('#measStats').innerHTML = aktiv.map(m=>{ const v=reihe(m), z=v[v.length-1].y; return kachel(m.label, dec1(z), v.length>1 ? nfs(z-v[0].y,1)+' cm im Zeitraum' : 'cm, erste Messung'); }).join('');

  // Schritte
  const st=b.filter(x=>x.steps!=null).map(x=>({date:x.date, y:x.steps})), ks=korn(st.map(x=>x.date));
  $('#i-steps').innerHTML = st.length ? 'Im Schnitt <b>'+nf(mittel(st.map(x=>x.y)),0)+' Schritte</b> am Tag, eingetragen an '+anzahl(st.length,'Tag','Tagen')+'.' : '';
  $('#c-steps').innerHTML = st.length ? chart([{pts:buendel(st,ks), color:'var(--fiber)', type:'bar'}], {zero:true, h:170, name:'Schritte, '+kornWort(ks)}) : '';
  $('#stepsLegende').textContent = ks==='tag' ? '' : kornWort(ks)+' der Schritte am Tag';

  const hatM=x=>x.meas&&Object.keys(x.meas).length;
  anLeer('koerper', [
    {id:'#c-weight', name:'Gewicht', wo:'koerper', da:wiegungen.length>0},
    {id:'#c-meas', name:'Umfänge', wo:'koerper', da:rows.length>0},
    {id:'#c-steps', name:'Schritte', wo:'koerper', da:st.length>0},
  ], db.body.some(x=>x.weight!=null||x.steps!=null||hatM(x)),
  'Wiege dich ein paar Mal, dann siehst du hier deinen Verlauf. Umfänge und Schritte kommen dazu, sobald du sie einträgst.', 'Gewicht eintragen',
  ()=>{ showView('koerper'); const wb=$('.wadd'); if(wb) wb.click(); });
}

function anKraft(b, inWin, win){
  const T=mittag, wo=db.workouts.filter(w=>inWin(w.date)).sort((a,c)=>a.date<c.date?-1:1);
  const jeUeb=new Map();
  for(const w of wo){ if(!jeUeb.has(w.exercise)) jeUeb.set(w.exercise,[]); jeUeb.get(w.exercise).push({date:w.date, ...sessionStats(w)}); }

  // ---- Liste aller Uebungen ----
  const liste=[...jeUeb].map(([ex,p])=>({ex, p, plus:kraftPlus(p)})).sort((a,c)=>c.p.length-a.p.length || a.ex.localeCompare(c.ex,'de'));
  const wertbar=liste.filter(x=>x.plus!=null), rauf=wertbar.filter(x=>x.plus>1).length, runter=wertbar.filter(x=>x.plus<-1).length, halt=wertbar.length-rauf-runter;
  $('#i-kraft').innerHTML = wertbar.length
    ? (rauf ? 'Bei <b>'+rauf+' von '+anzahl(wertbar.length,'Übung','Übungen')+'</b> wirst du stärker.' : 'In diesem Zeitraum wirst du bei <b>keiner Übung</b> stärker.')+(halt?' '+halt+' '+(halt===1?'bleibt':'bleiben')+' gleich.':'')+(runter?' '+runter+' '+(runter===1?'geht':'gehen')+' zurück.':'')
    : 'Ab drei Einheiten einer Übung siehst du hier, ob du stärker wirst.';
  $('#exUebersicht').innerHTML = (anExAlle?liste:liste.slice(0,6)).map(({ex,p,plus})=>{
    const k=korn(p.map(x=>x.date)), z=p[p.length-1];
    return '<li><button class="zeile" data-uebung="'+esc(ex)+'"><span class="zeile-m"><span class="li-t">'+esc(ex)+'</span><span class="li-s">'+(z.best>0?'e1RM '+nf(z.best,1)+' kg':'ohne Gewicht')+'</span></span>'
      + miniKurve(buendel(p.map(x=>({date:x.date,y:x.best})),k,'max'))+'<span class="ue-g'+(plus==null?' wenig':'')+'">'+(plus!=null?nfs(plus,1)+' %':anzahl(p.length,'Einheit','Einheiten'))+'</span>'+ic('rechts')+'</button></li>';
  }).join('') + (liste.length>6 ? '<li class="li-mehr"><button class="more" aria-expanded="'+anExAlle+'">'+(anExAlle?'Weniger anzeigen':'Alle '+liste.length+' anzeigen')+'</button></li>' : '');
  $$('#exUebersicht [data-uebung]').forEach(x=>x.onclick=()=>oeffneUebung(x.dataset.uebung));
  { const mb=$('#exUebersicht .more'); if(mb) mb.onclick=()=>{ anExAlle=!anExAlle; renderAnalysis(); }; }

  // ---- Details einer Uebung ----
  const zeigDetail=anDetail && wo.length>0;
  $('#krListe').style.display=zeigDetail?'none':'';
  $('#krDetail').style.display=zeigDetail?'':'none';
  if(zeigDetail) anUebung(anExSel, jeUeb.get(anExSel)||[], b);

  // ---- Training pro Woche: Volumen und Regelmaessigkeit ----
  const tage=[...new Map(wo.map(w=>[w.sessionId||w.id, w.date])).values()].sort(), nSess=tage.length, verschieden=[...new Set(tage)];
  if(nSess){
    const erste=tage[0], letzte=tage[nSess-1], spanne=(T(letzte)-T(erste))/864e5+1;
    const vor=vorTagen(letzte), pausen=trainingPauses(win.from, win.to), pt=pausen.reduce((a,c)=>a+c.days,0);
    $('#i-woche').innerHTML=(spanne>=14 ? 'Im Schnitt <b>'+nf(nSess/(spanne/7),1)+' Einheiten pro Woche</b>, die letzte '+vor+'.' : '<b>'+anzahl(nSess,'Einheit','Einheiten')+'</b> im Zeitraum, die letzte '+vor+'.')
      + (pausen.length ? ' '+(pausen.length===1?'Eine Pause':pausen.length+' Pausen')+' mit '+(pausen.length===1?'':'zusammen ')+pt+' Tagen '+(pausen.length===1?'zählt':'zählen')+' dabei mit.' : '');
    const woche=new Map();
    for(const d=new Date(montagVon(erste)+'T12:00:00'), bis=T(montagVon(letzte)); d.getTime()<=bis+36e5; d.setDate(d.getDate()+7)) woche.set(iso(d),0);   // auch Wochen ohne Training
    for(const w of wo){ const m=montagVon(w.date); woche.set(m,(woche.get(m)||0)+sessionStats(w).vol); }
    const wp=[...woche].map(([date,y])=>({date,y})), kw=wp.length>60?'monat':'woche';
    $('#c-vol').innerHTML=chart([{pts:buendel(wp,kw), color:'var(--vol)', type:'bar'}],{zero:true,h:150,name:'Volumen pro Woche in kg'});
    $('#volLegende').textContent='Volumen pro Woche in kg'+(kw==='monat'?', im Schnitt je Monat':'');
    let pause=0; for(let i=1;i<verschieden.length;i++) pause=Math.max(pause,Math.round((T(verschieden[i])-T(verschieden[i-1]))/864e5));
    $('#consist').innerHTML=kachel('Volumen ø', nf(mittel(wp.map(p=>p.y)),0), 'kg pro Woche')+kachel('Längster Abstand', pause||'–', pause===1?'Tag zwischen Einheiten':'Tage zwischen Einheiten');
  }

  // ---- Saetze pro Muskelgruppe und Woche ----
  const je={}; for(const w of wo){ const g=muscleOf(w.exercise); je[g]=(je[g]||0)+sessionStats(w).n; }
  const ziel=db.goals.setsPerMuscle||10;
  if(nSess){
    const von=Math.max(win.from||0, T(tage[0])), wochen=Math.max(1,(Date.now()-von)/6048e5), max=Math.max(ziel,...Object.values(je).map(v=>v/wochen));
    $('#muscleHint').textContent='Arbeitssätze pro Woche im Schnitt. Dein Ziel sind '+ziel+' je Muskelgruppe.';
    $('#muscleBal').innerHTML=GROUP_ORDER.filter(g=>je[g]).map(g=>{ const v=je[g]/wochen;
      return '<div class="mbar"><div class="mbar-top"><span>'+g+'</span><span class="mbar-v">'+nf(v,1)+(nf(v,1)==='1'?' Satz':' Sätze')+'</span></div><div class="mbar-track"><i style="width:'+Math.round(v/max*100)+'%"></i></div></div>'; }).join('');
  }

  // ---- Rekorde ----
  const bestBy={}, prLog=[];
  for(const w of [...db.workouts].sort((a,c)=>a.date<c.date?-1:1)){ const e=sessionStats(w).best; if(e>(bestBy[w.exercise]||0)+1e-9){ if(inWin(w.date)) prLog.push({date:w.date,ex:w.exercise,e}); bestBy[w.exercise]=e; } }
  prLog.reverse();
  $('#prlog').innerHTML = prLog.length ? (prAlle?prLog:prLog.slice(0,5)).map(p=>`<li><div class="li-main"><div class="li-t">${esc(p.ex)}</div><div class="li-s">e1RM ${nf(p.e,1)} kg</div></div><div class="li-d">${fmtDate(p.date)}</div></li>`).join('')
    + (prLog.length>5 ? '<li class="li-mehr"><button class="more" aria-expanded="'+prAlle+'">'+(prAlle?'Weniger anzeigen':'Alle '+prLog.length+' anzeigen')+'</button></li>' : '')
    : '<div class="emptybox"><div class="eb-t">Keine neuen Rekorde</div><div class="eb-s">Ein Rekord entsteht, wenn der e1RM einer Übung den bisherigen Bestwert übertrifft.</div></div>';
  { const mb=$('#prlog .more'); if(mb) mb.onclick=()=>{ prAlle=!prAlle; renderAnalysis(); }; }

  anLeer('kraft', ['#exUebersicht','#c-vol','#muscleBal','#prlog'].map(id=>({id, da:nSess>0})), db.workouts.length>0,
  'Nach deinem ersten Training siehst du hier Kraft, Volumen und Rekorde.', 'Training starten', startTraining);
}

function anUebung(ex, p, b){
  const T=mittag, plus=kraftPlus(p), mitKg=p.some(x=>x.best>0), k=korn(p.map(x=>x.date));
  $('#exTitel').textContent=ex||'Keine Übung';
  $('#i-str').innerHTML = !p.length ? 'Im gewählten Zeitraum gibt es keine Einheit mit dieser Übung.'
    : !mitKg ? 'Für diese Übung ist kein Gewicht eingetragen. Deshalb lässt sich keine Maximalkraft schätzen.'
    : plus==null ? (p.length===1?'Erst eine Einheit':'Erst zwei Einheiten')+' im Zeitraum. Ab drei siehst du hier, ob du stärker wirst.'
    : (plus>1?'Du wirst stärker: ':plus<-1?'Deine Kraft geht zurück: ':'Deine Kraft ist gehalten: ')+'<b>'+nfs(plus,1)+' %</b> über '+p.length+' Einheiten.'+(plus<-1?' Achte auf Erholung und Volumen.':'');
  let best=0;
  const e1=buendel(p.map(x=>({date:x.date,y:x.best})),k,'max').map(x=>{ const pr=x.y>best+1e-9; best=Math.max(best,x.y); return {...x,pr}; });
  // Bei vielen Punkten nur den Bestwert markieren, sonst verdecken die Markierungen die Kurve
  const viele=e1.length>14, top=e1.findIndex(x=>x.y===best);
  if(viele) e1.forEach((x,i)=>{ x.pr=i===top; });
  $('#strLegende').textContent='Geschätztes Höchstgewicht (e1RM) in kg'+(k==='tag'?'':k==='woche'?', bester Wert je Woche':', bester Wert je Monat')+'. '+(viele?'Der gelbe Punkt ist dein Bestwert.':'Ein gelber Punkt ist ein neuer Bestwert.');
  $('#c-str').innerHTML = mitKg ? chart([{pts:e1, color:'var(--blue)', w:3.5, dots:e1.length<=14?3:0, prs:true}], {name:'e1RM in kg'}) : '';
  $('#strLegende').style.display=mitKg?'':'none';
  $('#exStats').innerHTML = mitKg ? kachel('Bestes e1RM', nf(best,1), 'kg im Zeitraum')+kachel('Einheiten', p.length, 'zuletzt '+vorTagen(p[p.length-1].date)) : '';
  // Volumen: eigenes Diagramm statt zweiter Achse
  $('#exVolCard').style.display=mitKg?'':'none';
  $('#c-exvol').innerHTML = mitKg ? chart([{pts:buendel(p.map(x=>({date:x.date,y:x.vol})),k), color:'var(--vol)', type:'bar'}],{zero:true,h:150,name:'Volumen pro Einheit in kg'}) : '';
  $('#exVolLegende').textContent='Volumen pro Einheit in kg'+(k==='tag'?'':', '+kornWort(k));

  // Kraft und Koerpergewicht
  const gewogen=b.filter(x=>x.weight!=null).map(x=>({t:T(x.date), w:x.weight}));
  const bwAt=d=>{   // naechstgelegene Wiegung, hoechstens 5 Tage entfernt
    const t=T(d); let g0=null, bd=Infinity;
    for(const g of gewogen){ const a=Math.abs(g.t-t); if(a<bd){ bd=a; g0=g; } }
    return g0 && bd<=5*864e5 ? g0.w : null;
  };
  const rel=mitKg ? p.map(x=>({date:x.date, e:x.best, w:bwAt(x.date)})).filter(x=>x.w!=null && x.e>0) : [];
  $('#relCard').style.display=rel.length>=2?'':'none';
  if(rel.length<2) return;
  const A=rel[0], L=rel[rel.length-1], dW=(L.w/A.w-1)*100, dE=(L.e/A.e-1)*100, dR=((L.e/L.w)/(A.e/A.w)-1)*100;
  $('#i-rel').innerHTML='<b>'+kraftLesart(dW,dE,rel.length,(T(L.date)-T(A.date))/864e5)+'.</b> Pro Kilo Körpergewicht bist du '+(Math.abs(dR)<1 ? 'gleich stark geblieben.' : nf(Math.abs(dR),1)+' % '+(dR>0?'stärker':'schwächer')+' geworden.');
  $('#c-rel').innerHTML=chart([
    {pts:buendel(rel.map(x=>({date:x.date,y:(x.w/A.w-1)*100})),k), color:'var(--ochre)', w:3.5},
    {pts:buendel(rel.map(x=>({date:x.date,y:(x.e/A.e-1)*100})),k), color:'var(--blue)', w:3.5},
  ], {name:'Veränderung von Kraft und Körpergewicht in Prozent'});
}

function anErnaehrung(b, win){
  const T=mittag, kt=calorieTarget().kcal || db.goals.kcalTarget || null;
  const alle=b.filter(x=>x.kcal!=null).map(x=>({date:x.date,y:x.kcal})), fertig=alle.filter(x=>x.date<TODAY), k=korn(alle.map(x=>x.date));
  // Der heutige Tag ist noch nicht zu Ende und zaehlt deshalb nicht als verfehlt
  let drin=0, drueber=0, drunter=0;
  if(kt) for(const x of fertig){ const d=x.y-kt; if(Math.abs(d)<=kt*0.07) drin++; else if(d>0) drueber++; else drunter++; }
  $('#i-kcal').innerHTML = !kt ? 'Leg ein Kalorienziel fest, dann siehst du hier, wie oft du es triffst.'
    : !fertig.length ? 'Ab morgen siehst du hier, wie oft du dein Ziel triffst.'
    : 'Du triffst dein Ziel von '+nf(kt,0)+' kcal an <b>'+Math.round(drin/fertig.length*100)+' % der Tage</b>. Bis zu 7 % daneben zählt als Treffer.';
  const bk=buendel(alle,k);
  $('#c-kcaltarget').innerHTML = alle.length ? chart([{pts:bk, color:'var(--mf)', type:'bar'}].concat(kt&&bk.length>1?[{pts:[bk[0],bk[bk.length-1]].map(p=>({x:p.x,y:kt})), color:'var(--ink)', w:3, dash:true}]:[]), {zero:true, name:'Kalorien, '+kornWort(k)}) : '';
  const seit=win.from!=null ? win.from : alle.length ? T(alle[0].date) : 0, moeglich=Math.max(alle.length, Math.round((T(TODAY)-seit)/864e5)+(win.from!=null?0:1));
  $('#kcalCoverage').textContent=(kornWort(k)+(kt&&bk.length>1?', gepunktet dein Ziel':''))+'. Eingetragen an '+alle.length+' von '+anzahl(moeglich,'Tag','Tagen')+'.';
  const av=mittel(fertig.map(x=>x.y));
  $('#kcalStats').innerHTML = av==null ? '' : kachel('ø pro Tag', nf(av,0), 'kcal'+(kt ? Math.round(Math.abs(av-kt))===0?', genau im Ziel' : ', '+nf(Math.abs(av-kt),0)+(av>kt?' über':' unter')+' dem Ziel' : ''))
    + (kt ? kachel('Über dem Ziel', drueber, (drueber===1?'Tag':'Tage')+'. Unter dem Ziel: '+drunter) : '');

  const avg=f=>mittel(b.map(x=>x[f]).filter(v=>v!=null))||0;
  const ap=avg('protein'), af=avg('fat'), ac=avg('carbs'), teile=[['Protein',ap,ap*4,'var(--mp)'],['Fett',af,af*9,'var(--mf)'],['KH',ac,ac*4,'var(--mc)']], ktot=(ap*4+af*9+ac*4)||1;
  const gew=b.filter(x=>x.weight!=null).pop();
  let off=0; const R=46, C=2*Math.PI*R;
  $('#macroSplit').innerHTML = ap||af||ac ? '<div style="display:flex;align-items:center;gap:18px"><svg width="120" height="120" viewBox="0 0 120 120" style="flex:none" aria-hidden="true"><circle cx="60" cy="60" r="'+R+'" fill="none" stroke="var(--grid)" stroke-width="24"/>'
      + teile.map(([,,v,f])=>{ const l=C*v/ktot, s='<circle cx="60" cy="60" r="'+R+'" fill="none" stroke="'+f+'" stroke-width="24" stroke-dasharray="'+l+' '+(C-l)+'" stroke-dashoffset="'+(-off)+'" transform="rotate(-90 60 60)"/>'; off+=l; return s; }).join('')
      + '</svg><div class="macrolegend">'+teile.map(([n,g,v,f])=>'<div class="ml"><i style="background:'+f+'"></i><b>'+nf(g,0)+' g</b> '+n+'<span>'+Math.round(v/ktot*100)+' %</span></div>').join('')+'</div></div>'
      + '<p class="hint" style="margin:12px 0 0">Im Schnitt pro eingetragenem Tag'+(ap&&gew?'. Das sind '+nf(ap/gew.weight,1)+' g Protein pro kg Körpergewicht':'')+'.</p>' : '';

  // Wasser. Das Ziel schwankt mit Training und Wetter, die Linie zeigt den Schnitt.
  const wa=b.filter(x=>x.water!=null), kwa=korn(wa.map(x=>x.date));
  if(wa.length){
    const lw=latestWeight(), vols=volumeByDay(), ziel=wa.map(x=>waterTarget(x.date,lw,vols)), zs=mittel(ziel)/1000, bw=buendel(wa.map(x=>({date:x.date,y:x.water/1000})),kwa);
    $('#c-water').innerHTML=chart([{pts:bw, color:'var(--blue)', type:'bar'}].concat(bw.length>1?[{pts:[bw[0],bw[bw.length-1]].map(p=>({x:p.x,y:zs})), color:'var(--ink)', w:3, dash:true}]:[]), {h:170, zero:true, name:'Wasser in Litern'});
    $('#waterStats').innerHTML='Im Schnitt <b>'+dec1(mittel(wa.map(x=>x.water))/1000)+' Liter</b> am Tag, das Ziel erreicht an '+wa.filter((x,i)=>x.water>=ziel[i]).length+' von '+anzahl(wa.length,'Tag','Tagen')+'.';
    $('#waterLegende').textContent=kornWort(kwa)+' in Litern'+(bw.length>1?', gepunktet dein Ziel':'');
  } else { $('#c-water').innerHTML=''; $('#waterStats').innerHTML=''; $('#waterLegende').textContent=''; }

  anLeer('ernaehrung', [
    {id:'#c-kcaltarget', name:'Kalorien', da:alle.length>0},
    {id:'#macroSplit', name:'Makros', da:!!(ap||af||ac)},
    {id:'#c-water', name:'Wasser', da:wa.length>0},
  ], db.body.some(x=>x.kcal!=null||x.water!=null||x.protein!=null),
  'Trag eine Mahlzeit ein, dann siehst du hier, wie gut du dein Kalorienziel triffst.', 'Mahlzeit eintragen',
  ()=>{ showView('body'); curMeal=mahlzeitJetzt(); openFood(); });
}
function renderAnalysis(){
  renderGoals();
  renderAnPeriod();
  const win=anWindow(), inWin=date=>{ const t=mittag(date); return (win.from==null||t>=win.from) && (win.to==null||t<=win.to); };
  const b=bodySorted().filter(x=>inWin(x.date));
  anKoerper(b); anKraft(b, inWin, win); anErnaehrung(b, win);
}
let prAlle=false;
let anPeriod='all';
const AN_PERIODS=[['7','7 Tage'],['30','30 Tage'],['90','3 Monate'],['365','1 Jahr'],['all','Alles']];
function anWindow(){
  const now=Date.now();
  if(anPeriod==='all') return {from:null, to:null};
  return {from: now-parseInt(anPeriod,10)*864e5, to:null};
}
function renderAnPeriod(){
  const host=$('#anPeriod');
  host.innerHTML=AN_PERIODS.map(([v,l])=>`<button class="chip${v===anPeriod?' on':''}" data-p="${v}" aria-pressed="${v===anPeriod}">${l}</button>`).join('');
  host.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{ anPeriod=b.dataset.p; renderAnPeriod(); renderAnalysis(); });
}

/* ---------------- Übungskatalog ---------------- */
function renderExList(){
  const q=$('#exSearch').value.trim(), passt=suchtNach(q), byG={}, n={};
  for(const w of db.workouts) (n[w.exercise]=n[w.exercise]||new Set()).add(w.sessionId||w.id);
  for(const e of alleUebungen()) if(passt(e)) (byG[muscleOf(e)] = byG[muscleOf(e)]||[]).push(e);
  let html = '';
  for(const g of GROUP_ORDER){
    if(!byG[g]) continue;
    const open=!!q || openExGroups.has(g);
    html += '<li class="exgrp-head"><button class="exgrp-toggle" data-exg="'+esc(g)+'" aria-expanded="'+open+'"><span class="chev">'+ic(open?'unten':'rechts')+'</span>'+g+'<span class="exgrp-n">'+byG[g].length+'</span></button></li>';
    if(open){
      html += byG[g].map(e=>{
        const k = n[e] ? n[e].size : 0;
        return '<li class="exsub"><div class="li-main"><div class="li-t">'+esc(e)+'</div>'+(k?'<div class="li-s">'+k+(k===1?' Einheit':' Einheiten')+'</div>':'')+'</div>'
          +'<div class="li-d"><button class="exmenu" data-exmenu="'+esc(e)+'" aria-label="'+esc(e)+' bearbeiten">'+ic('mehr')+'</button></div></li>';
      }).join('');
    }
  }
  $('#exlist').innerHTML = html || '<div class="emptybox"><div class="eb-t">Keine Übung gefunden</div><div class="eb-s">Andere Schreibweise probieren oder unten eine neue Übung anlegen.</div></div>';
  $$('#exlist [data-exg]').forEach(b=>b.onclick=()=>{ const g=b.dataset.exg; if(openExGroups.has(g)) openExGroups.delete(g); else openExGroups.add(g); renderExList(); });
  $$('#exlist [data-exmenu]').forEach(b=>b.onclick=()=>openExEdit(b.dataset.exmenu));
}

$('#exSearch').oninput = renderExList;
function renderDataStats(){
  renderBackupHinweis();
  // Alles liegt nur lokal auf diesem Geraet. Wer nie exportiert, verliert bei
  // Cache-Leerung oder Geraetewechsel alles — deshalb hier sichtbar erinnern.
  const warn=$('#backupWarn');
  if(warn){
    const hatDaten = (db.workouts.length + db.body.length) > 0;
    const tage = db.lastExport ? Math.round((new Date(TODAY+'T12:00:00') - new Date(db.lastExport+'T12:00:00'))/864e5) : null;
    if(!hatDaten){ warn.style.display='none'; }
    else if(tage==null){ warn.style.display='block'; warn.className='hint warnbox'; warn.textContent='Du hast noch kein Backup. Alle Daten liegen nur auf diesem Gerät.'; }
    else if(tage>=30){ warn.style.display='block'; warn.className='hint warnbox'; warn.textContent='Letztes Backup vor '+tage+' Tagen. Zeit für ein neues.'; }
    else { warn.style.display='block'; warn.className='hint'; warn.textContent='Letztes Backup: '+fmtDate(db.lastExport)+' ('+(tage<1?'heute':'vor '+tage+(tage===1?' Tag':' Tagen'))+')'; }
  }
}
/* Dieselbe Warnung auf der Startseite, aber erst nach einer Woche Nutzung.
   "Später" gilt sieben Tage und steht bewusst nicht im Backup. */
const BACKUP_KEY='logbuch.backupSpaeter';
function renderBackupHinweis(){
  const host=$('#backupHost'); if(!host) return;
  const vor=d=>Math.round((new Date(TODAY+'T12:00:00') - new Date(d+'T12:00:00'))/864e5);
  const erster=[...db.workouts, ...db.body].map(x=>x.date).filter(Boolean).sort()[0];
  let spaeter=null; try{ spaeter=localStorage.getItem(BACKUP_KEY); }catch(e){}
  const faellig = erster && (db.lastExport ? vor(db.lastExport)>=30 : vor(erster)>=7);
  if(!faellig || (spaeter && vor(spaeter)<7)){ host.innerHTML=''; return; }
  host.innerHTML='<div class="card backupkarte"><p>'+(db.lastExport
      ? 'Dein letztes Backup ist '+vor(db.lastExport)+' Tage alt.' : 'Du hast noch kein Backup. Alle Daten liegen nur auf diesem Gerät.')+'</p>'
    + '<div class="row"><button class="ghost tiny" id="backupSpaeter">Später</button><button class="tiny" id="backupJetzt">Jetzt sichern</button></div></div>';
  $('#backupJetzt').onclick=()=>$('#expJson').click();
  $('#backupSpaeter').onclick=()=>{ try{ localStorage.setItem(BACKUP_KEY, TODAY); }catch(e){} host.innerHTML=''; };
}
{ $$('#v-data [data-pick]').forEach(b=>b.onclick=()=>{ const f=$('#'+b.dataset.pick); if(f) f.click(); }); }

/* ---------------- CSV / Sicherung ---------------- */
let csv = null;
function parseCSV(text){
  const sep = (text.split('\n')[0].match(/;/g)||[]).length > (text.split('\n')[0].match(/,/g)||[]).length ? ';' : ',';
  const rows = text.trim().split(/\r?\n/).map(line=>{
    const out=[]; let cur='', q=false;
    for(let i=0;i<line.length;i++){
      const c=line[i];
      if(c==='"'){ if(q && line[i+1]==='"'){cur+='"';i++;} else q=!q; }
      else if(c===sep && !q){ out.push(cur); cur=''; }
      else cur+=c;
    }
    out.push(cur);
    return out.map(s=>s.trim());
  }).filter(r=>r.some(c=>c!==''));
  return {head:rows[0], body:rows.slice(1)};
}
function guess(head, words, exclude=[]){
  return head.findIndex(h=>{
    const l = h.toLowerCase();
    return words.some(w=>l.includes(w)) && !exclude.some(w=>l.includes(w));
  });
}
function parseDate(s){ const d = parseDateRaw(s.trim()); return isDay(d) ? d : null; }
function parseDateRaw(s){
  let m = s.match(/^(\d{4})-(\d{2})-(\d{2})/); if(m) return `${m[1]}-${m[2]}-${m[3]}`;
  m = s.match(/^(\d{1,2})[.\/](\d{1,2})[.\/](\d{4})/); if(m) return `${m[3]}-${String(m[2]).padStart(2,'0')}-${String(m[1]).padStart(2,'0')}`;
  m = s.match(/^(\d{1,2})[.\/](\d{1,2})[.\/](\d{2})(?!\d)/); if(m) return `20${m[3]}-${String(m[2]).padStart(2,'0')}-${String(m[1]).padStart(2,'0')}`;
  if(/^\d{5}([.,]\d+)?$/.test(s)) return excelDay(num(s));   // Excel-Tageszahl
  const d = new Date(s); return isNaN(d) ? null : iso(d);
}
// Zellen mit Komma ("80,5") quoten, sonst zerfallen sie in zwei Spalten.
function xlsxCell(c){
  const t = c==null ? '' : String(c).replace(/[\r\n]+/g,' ');
  return /[",;]/.test(t) ? '"'+t.replace(/"/g,'""')+'"' : t;
}
async function fileLines(f){
  if(/\.xlsx?$/i.test(f.name)){
    const XLSX = await loadXLSX();
    const wb = XLSX.read(await f.arrayBuffer(), {type:'array'});
    const ws = wb.Sheets[wb.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(ws, {header:1, blankrows:true});
    return rows.map(r=> (r && r.length) ? Array.from(r, xlsxCell).join(',') : '');
  }
  const buf = await f.arrayBuffer();
  let text = new TextDecoder('utf-8').decode(buf);
  if(text.indexOf('�')>=0){ try{ text = new TextDecoder('windows-1252').decode(buf); }catch(e){} }
  if(text.charCodeAt(0)===0xFEFF) text = text.slice(1);
  return text.split(/\r?\n/);
}
$('#csvFile').onchange = async e=>{
  const f = e.target.files[0]; if(!f) return;
  $('#csvInfo').textContent='Lese Datei…';
  let lines;
  try{ lines = await fileLines(f); }
  catch(err){ $('#csvInfo').textContent='Datei nicht lesbar: '+err.message; return; }
  csv = parseCSV(lines.join('\n'));
  const opts = ['<option value="-1">— keine —</option>', ...csv.head.map((h,i)=>`<option value="${i}">${esc(h)||'Spalte '+(i+1)}</option>`)].join('');
  ['#mapDate','#mapW','#mapK','#mapP'].forEach(s=>$(s).innerHTML=opts);
  $('#mapDate').value = guess(csv.head,['time','date','datum','zeit','messung'],['zeitraum']);
  $('#mapW').value    = guess(csv.head,['weight','gewicht','kg','masse'],['fettfrei','optimal','knochen','muskel','ziel','bmi']);
  $('#mapK').value    = guess(csv.head,['calorie','kcal','kalorien','energy'],['grundumsatz','umsatz','bmr']);
  $('#mapP').value    = guess(csv.head,['protein','eiweiß','eiweiss'],['%']);
  $('#csvMap').style.display='block';
  const isRenpho = csv.head.join(' ').toLowerCase().includes('grundumsatz');
  $('#csvInfo').textContent = `${csv.body.length} Zeilen gelesen.` + (isRenpho ? ' Renpho-Export erkannt — Datum und Gewicht sind vorausgewählt (Grundumsatz/Eiweiß % werden bewusst nicht als kcal/Protein importiert).' : ' Spalten prüfen und importieren.');
};
$('#csvGo').onclick = async ()=>{
  const di=+$('#mapDate').value, wi=+$('#mapW').value, ki=+$('#mapK').value, pi=+$('#mapP').value;
  if(di<0) return toast('Datumsspalte wählen');
  let n=0;
  for(const r of csv.body){
    const d = parseDate(r[di]||''); if(!d) continue;
    const patch = {};
    if(wi>=0 && num(r[wi])!=null) patch.weight = num(r[wi]);
    if(ki>=0 && num(r[ki])!=null) patch.kcal = num(r[ki]);
    if(pi>=0 && num(r[pi])!=null) patch.protein = num(r[pi]);
    if(!Object.keys(patch).length) continue;
    let e = db.body.find(x=>x.date===d);
    if(!e){ e={date:d}; db.body.push(e); }
    Object.assign(e, patch); n++;
  }
  const ok = await Store.save(db); renderAll();
  $('#csvInfo').textContent = ok ? `${n} Tage importiert.` : 'Import nicht gespeichert, vermutlich ist der Speicher voll.';
  toast(n+' Tage importiert');
};

function dl(name, text, type='application/json'){
  const b = new Blob([text],{type}); const u = URL.createObjectURL(b);
  const a = document.createElement('a'); a.href=u; a.download=name; a.click(); URL.revokeObjectURL(u);
}
$('#expJson').onclick = async ()=>{
  dl(`logbuch-${TODAY}.json`, JSON.stringify(db,null,1));
  db.lastExport = TODAY;                 // fuer die Erinnerung auf der Daten-Seite
  await Store.save(db); renderDataStats();
};
$('#impJsonBtn').onclick = ()=>$('#impJson').click();
$('#impJson').onchange = async e=>{
  const feld=e.target, f=feld.files[0]; if(!f) return;
  try{
    const d = JSON.parse(await f.text());
    if(d && d.logbuchTeil){ feld.value=''; await teilVorschau(d); return; }   // geteilte Datei, kein Backup
    if(!d || !Array.isArray(d.workouts) || !Array.isArray(d.body)) throw 0;
    const neu = normalizeDb(d);
    // Stand im Backup etwas, aber nichts davon ist brauchbar: nicht einspielen.
    if(d.workouts.length + d.body.length > 0 && !(neu.db.workouts.length + neu.db.body.length)) throw 0;
    // Ueberschreiben ist nicht rueckgaengig zu machen: erst zeigen, was drin ist
    // und was ersetzt wird, dann den aktuellen Stand sicherheitshalber exportieren.
    const hab = db.workouts.length + db.body.length;
    if(hab > 0 || neu.skipped){
      const satz=(w,k)=>anzahl(w,'Übungseintrag','Übungseinträge')+' und '+anzahl(k,'Körpertag','Körpertage');
      const txt = 'In der Datei: '+satz(neu.db.workouts.length, neu.db.body.length)+'.\n'
        + (neu.skipped ? 'Beschädigt und ausgelassen: '+neu.skipped+'.\n' : '')
        + 'Ersetzt wird: '+satz(db.workouts.length, db.body.length)+'.'
        + (hab > 0 ? '\n\nDein aktueller Stand wird vorher als Datei gesichert.' : '');
      if(!await askJa('Backup einspielen?', txt, 'Einspielen', hab > 0)){ feld.value=''; return; }
      if(hab > 0) dl(`logbuch-vor-import-${TODAY}.json`, JSON.stringify(db,null,1));
    }
    const alt = db;
    db = neu.db;
    if(!db.lastExport) db.lastExport = alt.lastExport||null;
    // Erst anzeigen, dann speichern: scheitert die Anzeige, bleibt der alte Stand.
    try{ renderAll(); renderAnalysis(); }
    catch(err){ db = alt; renderAll(); throw err; }
    if(await Store.save(db)) toast('Backup eingespielt');
    feld.value='';
  }catch(err){ toast('Backup nicht lesbar — nichts geändert'); feld.value=''; }
};
$('#expCsv').onclick = ()=>{
  // Enthaelt jetzt auch Fett, Kohlenhydrate, Salz, Ballaststoffe, Schritte und
  // die einzelnen Mahlzeiten — vorher fehlte gut die Haelfte der erfassten Daten.
  const c = v => v==null ? '' : String(v).replace(/;/g,',').replace(/[\r\n]+/g,' ');
  const MS = MEAS_SITES.map(m=>m.k);
  const a = ['datum;typ;tag;bezeichnung;saetze;volumen_kg;e1rm_kg;gewicht_kg;schritte;kcal;protein_g;fett_g;kh_g;salz_g;ballast_g;menge_g;wasser_ml;rir;aufwaermsaetze;'
           + MS.map(k=>'umfang_'+k+'_cm').join(';') + ';notiz'];
  for(const w of [...db.workouts].sort((x,y)=>x.date<y.date?-1:1)){
    const st = sessionStats(w);
    const rirs = w.sets.filter(x=>x.rir!=null).map(x=>x.rir);
    a.push([w.date,'training',w.day||'',c(w.exercise),
            w.sets.map(x=>(x.warm?'W':'')+x.w+'x'+x.r+(x.rir!=null?'@'+x.rir:'')).join(' '),
            round(st.vol,0),round(st.best,1),'','','','','','','','','','',
            rirs.length?round(rirs.reduce((p,q)=>p+q,0)/rirs.length,1):'',
            w.sets.filter(x=>x.warm).length,
            ...MS.map(()=>''), c(w.note)].join(';'));
  }
  for(const b of bodySorted()){
    a.push([b.date,'koerper','','','','','',b.weight??'',b.steps??'',b.kcal??'',b.protein??'',
            b.fat??'',b.carbs??'','','','',b.water??'','','',
            ...MS.map(k=>(b.meas&&b.meas[k]!=null)?b.meas[k]:''), c(b.note)].join(';'));
    for(const m of (b.meals||[])){
      a.push([b.date,'mahlzeit',c(m.name),c(m.pname||m.text),'','','','','',m.kcal??'',m.protein??'',
              m.fat??'',m.carbs??'',m.salt??'',m.fiber??'',m.g??'','','','',
              ...MS.map(()=>''), ''].join(';'));
    }
  }
  dl(`logbuch-${TODAY}.csv`, a.join('\n'), 'text/csv');
};
$('#wipe').onclick = async ()=>{
  if(!await askJa('Alles löschen?', 'Alle Trainings-, Plan- und Körperdaten werden gelöscht. Ohne Backup sind sie endgültig weg.', 'Alles löschen', true)) return;
  db = freshDb();
  foodCarts = {}; saveCarts();
  $('#blocks').innerHTML=''; editingSession=null; editingDayName=null;
  endSession(); markUnsaved();             // laufenden Entwurf mitloeschen
  await Store.save(db); renderAll(); toast('Zurückgesetzt');
};

/* ---------------- Kalender ---------------- */
let calYM = (()=>{ const d=new Date(); return {y:d.getFullYear(), m:d.getMonth()}; })();
let calSel = TODAY;

/* ---- Kalender-Overlay (öffnet über das Datum oben rechts) ---- */
const calOv=document.createElement('div'); calOv.className='pickov calov'; calOv.style.display='none';
calOv.innerHTML=`<div class="picksheet">
  <div class="cal-head">
    <button class="ghost tiny" id="calPrev" aria-label="Voriger Monat">${ic('links')}</button>
    <div class="t" id="calTitle"></div>
    <button class="ghost tiny" id="calNext" aria-label="Nächster Monat">${ic('rechts')}</button>
  </div>
  <div class="cal-grid" id="calGrid"></div>
  <div class="legend">
    <span><i style="background:var(--blue);width:6px;height:6px;border-radius:50%"></i>Training</span>
    <span><i style="background:var(--mf);width:6px;height:6px;border-radius:50%"></i>Gewicht</span>
    <span><i style="background:var(--teal);width:6px;height:6px;border-radius:50%"></i>Essen</span>
  </div>
  <div style="border-top:1px solid var(--grid);margin-top:12px;padding-top:12px">
    <div class="cal-sec-t" id="calDayTitle"></div>
    <div id="calDayBody"></div>
  </div>
  <button class="link calclose" style="margin-top:12px;text-align:center;width:100%">Schließen</button>
</div>`;
root.appendChild(calOv);
calOv.querySelector('.calclose').onclick=()=>{ calOv.style.display='none'; };
calOv.addEventListener('click',e=>{ if(e.target===calOv) calOv.style.display='none'; });
function openCal(){ const d=new Date(calSel+'T12:00:00'); calYM={y:d.getFullYear(),m:d.getMonth()}; calOv.style.display='flex'; renderCal(); }

/* ---- Header-Controls & Verlauf-Toggle ---- */
const _today=$('#today'); if(_today) _today.onclick=openCal;
const _phaseSeg=$('#phaseSeg');
function updatePhaseSeg(ph){ const _ph=$('#phaseHint'); if(_ph) _ph.textContent=PHASEN[ph]||''; if(_phaseSeg) _phaseSeg.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.phase===ph))); }
if(_phaseSeg) _phaseSeg.querySelectorAll('button').forEach(b=>b.onclick=async()=>{ db.nutrition.phase=b.dataset.phase; await Store.save(db); renderNutri(); renderGoals(); toast('Phase: '+b.textContent); });
function openGoalSheet(training){
  const ov=$('#goalOv'); if(!ov) return;
  renderNutri();
  $('#gSess').value=db.goals.sessions; $('#gSets').value=db.goals.setsPerMuscle;
  ov.style.display='flex';
  ov.querySelector('.picksheet').scrollTop=0;
  if(training===true) $('#goalTrain').scrollIntoView({block:'end'});
}
for(const [id,k,max] of [['#gSess','sessions',21],['#gSets','setsPerMuscle',99]]) $(id).addEventListener('change', async e=>{
  const v=Math.round(num(e.target.value)||0);
  if(v<1 || v>max){ e.target.value=db.goals[k]; toast('Zahl von 1 bis '+max+' angeben'); return; }
  e.target.value=db.goals[k]=v;
  await Store.save(db); renderGoals(); toast('Ziel gespeichert');
});
function closeGoalSheet(){ const ov=$('#goalOv'); if(ov) ov.style.display='none'; }
{ const gc=$('#goalClose'); if(gc) gc.onclick=closeGoalSheet; }
{ const ov=$('#goalOv'); if(ov) ov.onclick=(e)=>{ if(e.target===ov) closeGoalSheet(); }; }
const _nutriEdit=$('#nutriEdit');
if(_nutriEdit) _nutriEdit.onclick=async()=>{
  const g=db.goals||{};
  const jeKg = g.proteinPerKg!=null, w=latestWeight();
  const cur = jeKg ? komma(g.proteinPerKg) : (g.proteinTarget||'');
  const p=await askText('Protein-Ziel', cur, '', {mode:'decimal',
    einheiten:['g pro Tag','g pro kg'], einheit:jeKg?1:0,
    umrechnen:(v,i)=>!w||!(v>0) ? null : i ? komma(Math.round(v/w*10)/10) : String(Math.round(v*w)),
    hint:'„g pro kg“ rechnet mit deinem letzten Gewicht'+(w?' ('+dec1(w)+' kg)':'')+' und passt sich an, wenn du ab- oder zunimmst. Üblich sind 1,6 bis 2,2.'});
  if(p===null) return;
  const t=String(p).trim().toLowerCase().replace(',','.');
  if(/kg\s*$/.test(t)){
    const v=parseFloat(t);
    if(isFinite(v)&&v>0&&v<=5){ db.goals.proteinPerKg=v; }
    else { toast('Wert zwischen 0 und 5 g/kg angeben'); return; }
  } else {
    const pn=parseInt(t,10);
    if(!(isFinite(pn)&&pn>=0)){ toast('Zahl angeben'); return; }
    if(pn>0 && pn<10){ toast('Für '+t.replace('.',',')+' g pro kg bitte oben umschalten'); return; }
    db.goals.proteinTarget=pn; db.goals.proteinPerKg=null;
  }
  await Store.save(db); renderAll(); toast('Protein-Ziel: '+proteinTargetG()+' g');
};
{ const _dn=$('#dayNote');
  if(_dn) _dn.addEventListener('change', async()=>{
    const d=$('#bdate').value||TODAY;
    const v=_dn.value.trim();
    if(v){ dayEntry(d,true).note=v; }
    else { const e=dayEntry(d); if(e) delete e.note; }
    await Store.save(db); renderDayNote();
    toast(v?'Notiz gespeichert':'Notiz gelöscht');
  });
}
{ const cb=$('#copyDayBtn'); if(cb) cb.onclick=openCopyDay;
  const co=$('#copyOv');
  if(co){
    co.querySelector('.copyClose').onclick=()=>{ co.style.display='none'; };
    co.addEventListener('click', e=>{ if(e.target===co) co.style.display='none'; });
  }
}
{ const _mo=$('#measOv');
  if(_mo){
    _mo.querySelector('.measClose').onclick=()=>{ _mo.style.display='none'; };
    _mo.addEventListener('click', e=>{ if(e.target===_mo) _mo.style.display='none'; });
  }
}

function calData(){
  const map = {};
  for(const w of db.workouts){
    const e = map[w.date] = map[w.date]||{};
    e.t = true; (e.ws = e.ws||[]).push(w);
  }
  for(const b of db.body){
    const e = map[b.date] = map[b.date]||{};
    if(b.weight!=null) e.w = true;
    if(b.kcal!=null || b.protein!=null) e.k = true;
    e.body = b;
  }
  return map;
}
function renderCal(){
  const {y,m} = calYM;
  $('#calTitle').textContent = new Date(y,m,1).toLocaleDateString('de-DE',{month:'long',year:'numeric'});
  const map = calData();
  const start = (new Date(y,m,1).getDay()+6)%7;
  const dim = new Date(y,m+1,0).getDate();
  let html = ['Mo','Di','Mi','Do','Fr','Sa','So'].map(d=>`<div class="cal-dow">${d}</div>`).join('');
  for(let i=0;i<start;i++) html += '<div></div>';
  for(let d=1;d<=dim;d++){
    const ds = `${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const e = map[ds]||{};
    html += `<button class="cal-day${ds===TODAY?' today':''}${ds===calSel?' sel':''}" data-d="${ds}">${d}<span class="cal-dots">${e.t?'<i style="background:var(--blue)"></i>':''}${e.w?'<i style="background:var(--mf)"></i>':''}${e.k?'<i style="background:var(--teal)"></i>':''}</span></button>`;
  }
  $('#calGrid').innerHTML = html;
  $$('#calGrid .cal-day').forEach(b=>b.onclick = ()=>{ calSel = b.dataset.d; renderCal(); });
  renderCalDay(map);
}
function renderCalDay(map){
  map = map || calData();
  const e = map[calSel]||{};
  $('#calDayTitle').textContent = new Date(calSel+'T12:00:00').toLocaleDateString('de-DE',{weekday:'long',day:'2-digit',month:'2-digit',year:'numeric'});
  let html = '';
  if(e.ws && e.ws.length){
    const groups = {};
    for(const w of e.ws){ const k = w.sessionId||w.id; (groups[k]=groups[k]||[]).push(w); }
    for(const g of Object.values(groups)){
      const key = g[0].sessionId||g[0].id;
      const byGroup = {};
      for(const w of g){ const grp = muscleOf(w.exercise); byGroup[grp] = (byGroup[grp]||0) + w.sets.length; }
      const grpStr = Object.entries(byGroup).map(([k,v])=>`${k} ${v}`).join(' · ');
      html += `<div class="cal-sec"><div class="cal-kopf"><div class="cal-sec-t">Training — ${g[0].day?esc(g[0].day):'Freies Training'}</div>${menuBtn(key)}</div>`
        + `<div class="li-s" style="color:var(--ink-60)">${grpStr} Sätze</div>`
        + g.map(w=>{
            const st = sessionStats(w);
            return `<div class="li-s">${esc(w.exercise)}${w.swapped?` <span style="color:var(--ochre)">(statt ${esc(w.swapped)})</span>`:''}: ${w.sets.map(x=>`${komma(x.w)}×${x.r}`).join(' ')} — e1RM ${nf(st.best,1)}${w.note?` — „${esc(w.note)}“`:''}</div>`;
          }).join('')
        + `</div>`;
    }
  } else {
    html += `<div class="cal-sec"><div class="cal-sec-t">Training</div><div class="li-s" style="color:var(--ink-30)">Keine Einheit</div></div>`;
  }
  const b = e.body;
  html += `<div class="cal-sec"><div class="cal-sec-t">Körper &amp; Essen</div>`;
  if(b){
    html += `<div class="li-s">${[
      b.weight!=null ? dec1(b.weight)+' kg' : null,
      b.kcal!=null ? nf(b.kcal,0)+' kcal' : null,
      b.protein!=null ? b.protein+' g Protein' : null,
      b.steps!=null ? nf(b.steps,0)+' Schritte' : null
    ].filter(Boolean).join(' · ')}</div>`;
    if(b.meals && b.meals.length){
      html += b.meals.map(m=>`<div class="li-s">${esc(m.name||'Mahlzeit')}: ${m.text?esc(m.text)+' — ':''}${nf(m.kcal||0,0)} kcal · ${Math.round(m.protein||0)} g P</div>`).join('');
    }
  } else {
    html += `<div class="li-s" style="color:var(--ink-30)">Kein Eintrag</div>`;
  }
  html += `</div><div class="row cal-auf"><button class="ghost" data-auf="body">In Essen öffnen</button><button class="ghost" data-auf="koerper">In Körper öffnen</button></div>`;
  $('#calDayBody').innerHTML = html;
  $$('#calDayBody [data-auf]').forEach(b=>b.onclick=()=>{ calOv.style.display='none'; setzeTag(calSel); showView(b.dataset.auf); });
  $$('#calDayBody [data-smenu]').forEach(b=>b.onclick=()=>sessionMenu(b.dataset.smenu));
}
$('#calPrev').onclick = ()=>{ calYM.m--; if(calYM.m<0){ calYM.m=11; calYM.y--; } renderCal(); };
$('#calNext').onclick = ()=>{ calYM.m++; if(calYM.m>11){ calYM.m=0; calYM.y++; } renderCal(); };

/* ---------------- Navigation & Rendern ---------------- */
function markiereTab(v){
  $$('nav button').forEach(x=>{ if(x.dataset.v===v) x.setAttribute('aria-current','page'); else x.removeAttribute('aria-current'); });
}
function renderTab(v){
  if(v==='an') renderAnalysis();
  if(v==='body') renderMeals();
  if(v==='koerper') renderBody();
  if(v==='data') renderDataStats();
}
let vorTab='body';          // wohin „zurück“ in den Einstellungen fuehrt
function setzeTab(v){
  if(v==='data'){
    const von=$('.view.on').id.slice(2); if(von!=='data') vorTab=von;
    $('#dataZu span').textContent = $$('nav button').find(b=>b.dataset.v===vorTab).textContent.trim();
  }
  $('#openData').toggleAttribute('aria-current', v==='data');
  markiereTab(v);
  $$('.view').forEach(x=>x.classList.toggle('on', x.id==='v-'+v));
  window.scrollTo(0,0);
  renderResumeBar();
}
let wischFertig = null;   // bringt einen noch laufenden Wechsel sofort zu Ende
function showView(v){ if(wischFertig) wischFertig(); setzeTab(v); renderTab(v); }
$$('nav button').forEach(b=>b.onclick=()=>showView(b.dataset.v));
$('#openData').onclick=()=>showView($('#v-data').classList.contains('on') ? vorTab : 'data');
$('#dataZu').onclick=()=>showView(vorTab);

/* Wischen: die Seite folgt dem Finger, der Nachbar aus der unteren Leiste kommt
   daneben mit, beim Loslassen rastet eine von beiden ein. Nur auf der Seite selbst:
   Fenster und das aktive Training liegen ausserhalb von <main>. Ausgenommen sind
   das Gewichtsdiagramm (dort zieht man die Linie), das gerade benutzte Feld und
   die Bildschirmraender, die iOS fuer seine eigenen Gesten braucht. */
{
  const host = root.host, main = $('main');
  let g = null;           // laufende Geste
  const schiebe = (el,x) => { el.style.transform = 'translate3d('+x+'px,0,0)'; };
  const raeume = el => { if(el) el.removeAttribute('style'); };
  // Nachbar neben die aktuelle Seite legen, so hoch, wie er nach dem Wechsel steht
  function hole(dir){
    raeume(g.neu); g.dir = dir; g.neu = null;
    const tabs = $$('nav button'), i = tabs.findIndex(x=>x.hasAttribute('aria-current')), b = tabs[i+dir];
    if(i<0 || !b) return;             // Einstellungen haben keine Nachbarn
    const v = b.dataset.v, el = $('#v-'+v), rand = getComputedStyle(main).paddingLeft;
    el.style.cssText = 'display:block;position:absolute;top:'+scrollY+'px;left:'+rand+';right:'+rand+';will-change:transform';
    schiebe(el, dir*g.breite);
    g.neu = el; g.v = v;
    if(!g.gebaut.has(v)){ g.gebaut.add(v); renderTab(v); }
  }
  function zeichne(){
    if(!g || !g.fest) return;
    g.bild = 0;
    const dir = g.dx<0 ? 1 : -1;
    if(g.dx && dir!==g.dir) hole(dir);
    // Am Ende der Leiste gibt die Seite nur zaeh nach
    g.x = g.neu ? Math.max(-g.breite, Math.min(g.breite, g.dx)) : g.dx*.22;
    schiebe(g.alt, g.x);
    if(g.neu) schiebe(g.neu, g.x+g.dir*g.breite);
  }
  function lasseLos(abbruch){
    if(!g) return;
    if(!g.fest){ g = null; return; }
    cancelAnimationFrame(g.bild); zeichne();
    const {alt, neu, v, dir, breite, x} = g, jetzt = performance.now();
    // Tempo der letzten Zehntelsekunde in Pixel je Millisekunde
    const spur = g.spur.filter(p=>jetzt-p.t<100), a = spur[0], z = spur[spur.length-1];
    const tempo = spur.length>1 && z.t>a.t ? (z.x-a.x)/(z.t-a.t) : 0, vorwaerts = -tempo*dir;
    const wechsel = !abbruch && !!neu && (vorwaerts>.3 ? Math.abs(x)>12 : vorwaerts>-.3 && Math.abs(x)>breite*.4);
    g = null;
    const ziel = wechsel ? -dir*breite : 0;
    const ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const dauer = ruhig ? 0 : Math.max(200, Math.min(380, Math.abs(ziel-x)/Math.max(Math.abs(tempo),.8)*1.7));
    if(wechsel){
      const ae = root.activeElement;
      if(ae && alt.contains(ae)) ae.blur();     // Eingaben vor dem Wechsel sichern
      markiereTab(v);
    }
    const lauf = [[alt,x,ziel]].concat(neu ? [[neu,x+dir*breite,ziel+dir*breite]] : []).map(([el,von,bis])=>{
      schiebe(el,bis);
      return el.animate([{transform:'translate3d('+von+'px,0,0)'},{transform:'translate3d('+bis+'px,0,0)'}],
        {duration:dauer, easing:'cubic-bezier(.2,.75,.25,1)'});
    });
    wischFertig = ()=>{
      wischFertig = null;
      lauf.forEach(l=>{ l.onfinish = null; l.cancel(); });
      raeume(alt); raeume(neu);
      if(wechsel) setzeTab(v);
    };
    lauf[0].onfinish = wischFertig;
  }
  host.addEventListener('touchstart', e=>{
    if(g){ lasseLos(true); return; }            // zweiter Finger beendet das Wischen
    const t = e.composedPath()[0], p = e.touches[0], x = p.clientX;
    if(e.touches.length>1 || x<24 || x>innerWidth-24) return;
    if(window.visualViewport && visualViewport.scale>1.05) return;
    if(t!==host && !t.closest('main,header')) return;
    if(t!==host && (t.closest('.wchart') || (t===root.activeElement && t.matches('input,select,textarea')))) return;
    g = {x0:x, y0:p.clientY, dx:0, x:0, dir:0, spur:[], gebaut:new Set()};
  }, {passive:true});
  host.addEventListener('touchmove', e=>{
    if(!g) return;
    const p = e.touches[0];
    if(!g.fest){
      const dx = p.clientX-g.x0, dy = p.clientY-g.y0;
      if(Math.hypot(dx,dy)<8) return;
      if(Math.abs(dx)<1.3*Math.abs(dy)){ g = null; return; }   // senkrecht: normal scrollen
      if(wischFertig) wischFertig();
      g.fest = true; g.x0 = p.clientX; g.breite = main.offsetWidth; g.alt = $('.view.on');
      g.alt.style.willChange = 'transform';
    }
    if(e.cancelable) e.preventDefault();
    g.dx = p.clientX-g.x0;
    g.spur.push({t:performance.now(), x:p.clientX});
    if(g.spur.length>30) g.spur.shift();
    if(!g.bild) g.bild = requestAnimationFrame(zeichne);
  }, {passive:false});
  host.addEventListener('touchend', ()=>lasseLos(false));
  host.addEventListener('touchcancel', ()=>lasseLos(true));
}

let anExSel = null;
function fillAnEx(){
  if(!anExSel || !db.exercises.includes(anExSel)) anExSel = db.exercises[0]||null;
  }
const _anExBtn = $('#anExBtn');
if(_anExBtn) _anExBtn.onclick = async ()=>{
  const n = await pickExercise();
  if(!n) return;
  ensureEx(n); anExSel = n; fillAnEx(); renderAnalysis();
};
let anSubActive='koerper';
{ const seg=$('#anSub'); if(seg) seg.querySelectorAll('button').forEach(b=>b.onclick=()=>{ anSubActive=b.dataset.s; seg.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed', String(x.dataset.s===anSubActive))); $$('#v-an .ansub').forEach(v=>v.style.display = v.dataset.sub===anSubActive?'block':'none'); window.scrollTo(0,0); }); }
{ const _wm=$('#wlistMore'); if(_wm) _wm.onclick=()=>{ wlistLimit = wlistLimit>=new Set(db.workouts.map(w=>w.sessionId||w.id)).size ? 5 : wlistLimit+10; renderWList(); }; }
/* ---- Eingabe-Dialog (statt prompt – zuverlässig in iOS-PWA) ----
   askText liefert den Text oder null bei Abbruch. opt: {hint, mode} mit
   mode = inputmode der Tastatur (decimal/numeric),
   datum = zusaetzliches Datumsfeld mit diesem Startwert (.askdate),
   nurDatum = ohne Textfeld, live = Funktion fuer eine Vorschau unter dem Feld,
   einheiten/einheit/umrechnen = Umschalter ueber dem Feld. Ist die zweite
   Einheit gewaehlt, endet der Text auf "/kg". */
const askOv=document.createElement('div'); askOv.className='pickov ueber'; askOv.style.display='none';
askOv.innerHTML=`<div class="picksheet">
  <div class="foodtitle asktitle" id="askTitel"></div>
  <p class="hint askhint" style="margin:0 0 10px;white-space:pre-line"></p>
  <div class="seg askeinheit" role="group" aria-label="Einheit" style="display:none"></div>
  <input class="askinput" type="text" aria-labelledby="askTitel">
  <p class="asklive" aria-live="polite" style="display:none"></p>
  <input class="askdate" type="date" aria-label="Datum" style="display:none;margin-top:10px">
  <div class="row" style="margin-top:14px"><button class="ghost askcancel">Abbrechen</button><button class="askok">Speichern</button></div>
</div>`;
root.appendChild(askOv);
let _askRes=null, _askEinheit=0;
const _askWert=()=>{ const v=askOv.querySelector('.askinput').value; return _askEinheit && v.trim() && !/kg\s*$/i.test(v) ? v+'/kg' : v; };
function _askClose(val){ askOv.style.display='none'; const r=_askRes; _askRes=null; if(r) r(val); }
function askText(title, value, placeholder, opt={}){
  return new Promise(res=>{
    _askRes=res;
    askOv.querySelector('.asktitle').textContent=title||'';
    const inp=askOv.querySelector('.askinput');
    inp.value=value==null?'':value; inp.placeholder=placeholder||'';
    inp.inputMode=opt.mode||'text';
    const h=askOv.querySelector('.askhint'); h.textContent=opt.hint||''; h.style.display=opt.hint?'block':'none';
    const dt=askOv.querySelector('.askdate');
    dt.value=opt.datum||''; dt.style.display=opt.datum?'block':'none';
    inp.style.display=opt.nurDatum?'none':'';
    const lv=askOv.querySelector('.asklive'), vorschau=()=>{ lv.textContent=opt.live(inp.value); };
    lv.style.display=opt.live?'':'none'; inp.oninput=opt.live?vorschau:null;
    if(opt.live) vorschau();
    const eh=askOv.querySelector('.askeinheit');
    _askEinheit = opt.einheiten ? opt.einheit||0 : 0;
    eh.style.display=opt.einheiten?'flex':'none';
    eh.innerHTML=(opt.einheiten||[]).map((t,i)=>'<button aria-pressed="'+(i===_askEinheit)+'">'+esc(t)+'</button>').join('');
    [...eh.children].forEach((b,i)=>b.onclick=()=>{
      if(i===_askEinheit) return;
      _askEinheit=i;
      [...eh.children].forEach((x,j)=>x.setAttribute('aria-pressed', String(j===i)));
      const neu=opt.umrechnen(num(inp.value), i);
      if(neu!=null) inp.value=neu;
      inp.focus();
    });
    askOv.style.display='flex';
    // Sofort fokussieren: iOS oeffnet die Tastatur nur direkt im Tipp
    if(!opt.nurDatum) try{ inp.focus(); inp.select(); }catch(e){}
  });
}
// Rueckfrage im eigenen Fenster statt confirm(). Liefert true oder false.
const jaOv=document.createElement('div'); jaOv.className='pickov ueber'; jaOv.style.display='none';
jaOv.innerHTML=`<div class="picksheet">
  <div class="foodtitle ja-t" id="jaTitel"></div>
  <p class="ja-x"></p>
  <div class="row" style="margin-top:18px"><button class="ghost janein">Abbrechen</button><button class="jaok"></button></div>
</div>`;
root.appendChild(jaOv);
let _jaRes=null;
function _jaClose(v){ jaOv.style.display='none'; const r=_jaRes; _jaRes=null; if(r) r(v); }
function askJa(titel, text, ja, warn){
  _jaClose(false);
  return new Promise(res=>{
    _jaRes=res;
    jaOv.querySelector('.ja-t').textContent=titel;
    jaOv.querySelector('.ja-x').textContent=text;
    const ok=jaOv.querySelector('.jaok'); ok.textContent=ja; ok.classList.toggle('gefahr', !!warn);
    jaOv.style.display='flex';
  });
}
jaOv.querySelector('.janein').onclick=()=>_jaClose(false);
jaOv.querySelector('.jaok').onclick=()=>_jaClose(true);
jaOv.addEventListener('click',e=>{ if(e.target===jaOv) _jaClose(false); });
// Auswahl aus einer Liste. Liefert den Index oder null bei Abbruch.
const choiceOv=document.createElement('div'); choiceOv.className='pickov'; choiceOv.style.display='none';
choiceOv.innerHTML=`<div class="picksheet">
  <div class="foodtitle choicetitle"></div>
  <div class="picklist choicelist"></div>
  <button class="link choicecancel" style="width:100%;margin-top:10px;text-align:center">Abbrechen</button>
</div>`;
root.appendChild(choiceOv);
let _choiceRes=null;
function _choiceClose(val){ choiceOv.style.display='none'; const r=_choiceRes; _choiceRes=null; if(r) r(val); }
function askChoice(title, labels, warn=-1){
  return new Promise(res=>{
    _choiceRes=res;
    choiceOv.querySelector('.choicetitle').textContent=title;
    choiceOv.querySelector('.choicelist').innerHTML=labels.map((l,i)=>'<button class="pickitem'+(i===warn?' warn':'')+'" data-choice="'+i+'">'+esc(l)+'</button>').join('');
    choiceOv.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>_choiceClose(+b.dataset.choice));
    choiceOv.style.display='flex';
  });
}
choiceOv.querySelector('.choicecancel').onclick=()=>_choiceClose(null);
choiceOv.addEventListener('click',e=>{ if(e.target===choiceOv) _choiceClose(null); });
askOv.querySelector('.askcancel').onclick=()=>_askClose(null);
askOv.querySelector('.askok').onclick=()=>_askClose(_askWert());
askOv.addEventListener('click',e=>{ if(e.target===askOv) _askClose(null); });
askOv.querySelector('.askinput').addEventListener('keydown',e=>{ if(e.key==='Enter') _askClose(_askWert()); });

/* ---- Übung umbenennen (überall konsistent) ---- */
function applyExerciseRename(oldName, name){
  if(!name || name===oldName) return false;
  const merged = db.exercises.some(e=>e!==oldName && e.toLowerCase()===name.toLowerCase());
  db.exercises = db.exercises.filter(e=>e!==oldName);
  if(!db.exercises.includes(name)) db.exercises.push(name);
  db.exercises.sort((a,b)=>a.localeCompare(b,'de'));
  for(const w of db.workouts){ if(w.exercise===oldName) w.exercise=name; if(w.swapped===oldName) w.swapped=name; }
  for(const s of db.splits) for(const d of s.days) {
    d.ex = d.ex.map(x=>x===oldName?name:x);
    if(d.ziel && d.ziel[oldName]){ d.ziel[name]=d.ziel[name]||d.ziel[oldName]; delete d.ziel[oldName]; }
  }
  if(db.exGroups && db.exGroups[oldName]!=null){ if(db.exGroups[name]==null) db.exGroups[name]=db.exGroups[oldName]; delete db.exGroups[oldName]; }
  if(db.exNotes && db.exNotes[oldName]!=null){ if(db.exNotes[name]==null) db.exNotes[name]=db.exNotes[oldName]; delete db.exNotes[oldName]; }
  if(typeof anExSel!=='undefined' && anExSel===oldName) anExSel=name;
  return merged;
}

/* ---- Übung bearbeiten (Name + Muskelgruppe) ---- */
const exEdOv=document.createElement('div'); exEdOv.className='pickov ueber'; exEdOv.style.display='none';
exEdOv.innerHTML=`<div class="picksheet">
  <div class="foodtitle exed-t"></div>
  <label class="f">Name</label>
  <input class="exed-name" aria-label="Name der Übung" type="text">
  <label class="f" style="margin-top:12px">Muskelgruppe</label>
  <div class="pickchips exed-groups"></div>
  <p class="hint exed-info"></p>
  <button class="exed-save" style="width:100%;margin-top:14px">Speichern</button>
  <button class="link warn exed-del" style="width:100%;margin-top:10px;text-align:center">Übung löschen</button>
  <button class="link exed-close" style="width:100%;margin-top:2px;text-align:center">Abbrechen</button>
</div>`;
root.appendChild(exEdOv);
let _exEdName=null,_exEdGrp=null,_exEdRes=null,_exEdFest=false;   // _exEdFest: Gruppe selbst gewaehlt, nicht mehr raten
function _exEdRenderGroups(){
  exEdOv.querySelector('.exed-groups').innerHTML=GROUP_ORDER.map(g=>'<button class="chip'+(g===_exEdGrp?' on':'')+'" data-g="'+esc(g)+'">'+esc(g)+'</button>').join('');
  exEdOv.querySelectorAll('.exed-groups .chip').forEach(c=>c.onclick=()=>{ _exEdGrp=c.dataset.g; _exEdFest=true; _exEdRenderGroups(); });
}
function _exEdClose(name){ exEdOv.style.display='none'; _exEdName=null; const r=_exEdRes; _exEdRes=null; if(r) r(typeof name==='string' ? name : null); }
// Neue Uebung im selben Fenster wie das Bearbeiten. Liefert den Namen oder null.
function neueUebung(vorschlag=''){
  return new Promise(res=>{
    openExEdit(null, vorschlag);
    _exEdRes=res;
  });
}
function openExEdit(name, vorschlag=''){
  const neu=name==null;
  _exEdName=name; _exEdFest=!neu; _exEdGrp=neu ? muscleGuess(vorschlag) : muscleOf(name);
  exEdOv.querySelector('.exed-t').textContent=neu?'Neue Übung':'Übung bearbeiten';
  exEdOv.querySelector('.exed-name').value=neu?vorschlag:name;
  _exEdRenderGroups();
  const used=db.workouts.filter(w=>w.exercise===name).length;
  exEdOv.querySelector('.exed-info').textContent = neu ? 'Die Muskelgruppe schlägt die App nach dem Namen vor. Du kannst sie ändern.' : used ? 'Umbenennen gilt auch für alle bisherigen Einheiten.' : KAT_GRUPPE[name] ? 'Diese Übung gehört zum mitgelieferten Katalog.' : 'Diese Übung wurde noch nicht benutzt.';
  exEdOv.querySelector('.exed-del').style.display = neu || used || KAT_GRUPPE[name] ? 'none':'block';
  exEdOv.style.display='flex';
  setTimeout(()=>{ try{ exEdOv.querySelector('.exed-name').focus(); }catch(e){} },60);
}
exEdOv.querySelector('.exed-close').onclick=()=>_exEdClose();
exEdOv.querySelector('.exed-name').addEventListener('input', e=>{ if(!_exEdFest){ _exEdGrp=muscleGuess(e.target.value); _exEdRenderGroups(); } });
exEdOv.addEventListener('click',e=>{ if(e.target===exEdOv) _exEdClose(); });
exEdOv.querySelector('.exed-save').onclick=async()=>{
  const old=_exEdName, nm=(exEdOv.querySelector('.exed-name').value||'').trim();
  if(!old){
    if(!nm){ toast('Bitte einen Namen eingeben'); return; }
    const da=alleUebungen().find(e=>e.toLowerCase()===nm.toLowerCase());
    ensureEx(da||nm);
    if(!da) db.exGroups[nm]=_exEdGrp||'Sonstige';
    await Store.save(db); renderExList();
    _exEdClose(da||nm);
    toast(da ? da+' gibt es schon' : 'Übung angelegt');
    return;
  }
  let merged=false, final=old;
  if(nm && nm!==old){ merged=applyExerciseRename(old,nm); final=nm; }
  if(_exEdGrp) db.exGroups[final]=_exEdGrp;
  await Store.save(db); renderAll(); _exEdClose();
  toast(merged? ('Zusammengeführt mit '+final) : 'Gespeichert');
};
exEdOv.querySelector('.exed-del').onclick=async()=>{
  const name=_exEdName; if(!name) return;
  db.exercises=db.exercises.filter(e=>e!==name);
  delete db.exGroups[name]; if(db.exNotes) delete db.exNotes[name];
  for(const s of db.splits) for(const d of s.days) d.ex=d.ex.filter(x=>x!==name);
  await Store.save(db); renderAll(); _exEdClose(); toast('Übung gelöscht');
};
{ const ss=$('#sexSeg'); if(ss) ss.querySelectorAll('button').forEach(b=>b.onclick=async()=>{ db.sex=b.dataset.sex; ss.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed', String(x.dataset.sex===db.sex))); await Store.save(db); renderNutri(); renderProfile(); }); }
{ const bind=(sel,key,min,max)=>{ const el=$(sel); if(!el) return; el.onchange=async()=>{ const v=parseInt(el.value,10); db[key]=(isFinite(v)&&v>=min&&v<=max)?v:null; if(db[key]==null) el.value=''; await Store.save(db); renderNutri(); renderProfile(); }; };
  bind('#pAge','age',10,100); bind('#pHeight','height',120,230); }
function renderAll(){
  fillDaySel();
  fillAnEx();
  renderWList(); renderPlan(); renderBody(); renderAnalysisIfOpen(); renderExList(); renderCal();
  renderMeals(); renderNutri(); renderGoals(); renderDataStats();
  renderWater(); renderMeas(); renderDayNote(); renderSteps(); renderIntro();
  if(typeof renderTrainProgress==='function') renderTrainProgress();
}

/* ---------------- PWA & Tagesziele ---------------- */
const ICON180='data:image/png;base64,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';
const ICON512='data:image/png;base64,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';
function setupPWA(){
  const head=document.head;
  const has=sel=>head.querySelector(sel);
  const meta=(n,c)=>{ if(!has('meta[name="'+n+'"]')){ const m=document.createElement('meta'); m.name=n; m.content=c; head.appendChild(m); } };
  const link=(rel,href)=>{ const l=document.createElement('link'); l.rel=rel; l.href=href; head.appendChild(l); };
  meta('theme-color', tok('--bg'));
  meta('apple-mobile-web-app-capable','yes');
  meta('apple-mobile-web-app-status-bar-style','black-translucent');
  meta('apple-mobile-web-app-title','Logbuch');
  if(!has('link[rel="apple-touch-icon"]')) link('apple-touch-icon', ICON180);
  if(!has('link[rel="icon"][href^="data:image/png"]')) link('icon', ICON512);
  try{
    const manifest={name:'Logbuch',short_name:'Logbuch',start_url:'.',scope:'.',display:'standalone',background_color:tok('--bg',true),theme_color:tok('--bg'),icons:[{src:ICON512,sizes:'512x512',type:'image/png',purpose:'any maskable'},{src:ICON180,sizes:'180x180',type:'image/png'}]};
    link('manifest', URL.createObjectURL(new Blob([JSON.stringify(manifest)],{type:'application/manifest+json'})));
  }catch(e){}
  try{ if(navigator.storage&&navigator.storage.persist) navigator.storage.persist(); }catch(e){}
  try{ if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{}); }catch(e){}

}
// Macro-Ziele aus dem (phasenabhängigen) Kalorienziel ableiten.
// Lagen frueher unter eigenen localStorage-Schluesseln und fehlten deshalb im
// "vollstaendigen" Backup. Jetzt Teil von db; alte Schluessel werden beim Start
// einmalig uebernommen (siehe migrateHeat).
function _getHeat(d){ return (db.heat && db.heat[d]) || 0; }
function _setHeat(d,v){ db.heat = db.heat||{}; if(v) db.heat[d]=v; else delete db.heat[d]; Store.save(db); }
function migrateHeat(){
  try{
    let n=0;
    for(let i=localStorage.length-1;i>=0;i--){
      const k=localStorage.key(i);
      if(!k || k.indexOf('logbuch.heat.')!==0) continue;
      const d=k.slice(13), v=+localStorage.getItem(k)||0;
      db.heat=db.heat||{}; if(v && db.heat[d]==null){ db.heat[d]=v; n++; }
      localStorage.removeItem(k);
    }
    return n;
  }catch(e){ return 0; }
}
function saltTarget(d,heat){ let vol=0,tr=false; for(const w of db.workouts){ if(w.date===d){ tr=true; vol+=sessionStats(w).vol; } } let t=(db.sex==='w')?4.5:5; if(tr) t+=1.5+Math.min(2,vol/8000); t+=(heat||0)*1.25; return Math.round(t*2)/2; }
/* ---------------- Wasser ---------------- */
// Grundbedarf ~35 ml je kg, plus Zuschlag fuers Training (Schweissverlust
// steigt mit dem Volumen) und fuer Hitze — dieselbe Logik wie beim Salzziel,
// damit beide Ziele nicht auseinanderlaufen.
function volumeByDay(){
  const m = new Map();
  for(const x of db.workouts) m.set(x.date, (m.get(x.date)||0)+sessionStats(x).vol);
  return m;
}
function waterTarget(d, gewicht=latestWeight(), vols=volumeByDay()){
  let ml = (gewicht||75)*35;
  if(vols.has(d)) ml += 500 + Math.min(700, vols.get(d)/12);
  ml += (_getHeat(d)||0)*400;
  return Math.round(ml/50)*50;
}
function dayEntry(d, create){
  let e = db.body.find(x=>x.date===d);
  if(!e && create){ e={date:d}; db.body.push(e); }
  return e;
}
async function addWater(ml){
  const d=$('#bdate').value||TODAY;
  const e=dayEntry(d,true);
  e.water = Math.max(0, Math.round((e.water||0)+ml));
  if(!e.water) delete e.water;
  await Store.save(db);
  renderWater(); renderDataStats();
}
function renderWater(){
  const host=$('#waterCard'); if(!host) return;
  const d=$('#bdate').value||TODAY;
  const e=dayEntry(d)||{};
  const ml=e.water||0, t=waterTarget(d);
  const pct=t>0?Math.min(100,Math.round(ml/t*100)):0;
  const rest=Math.max(0,t-ml);
  host.innerHTML =
      '<div class="drow-h"><h2>Wasser</h2>'
    +   '<span class="dh-v">'+dec1(ml/1000)+' / '+dec1(t/1000)+' l</span></div>'
    + '<div class="goal-bar"><i class="'+(ml>=t?'done':'')+'" style="width:'+pct+'%;background:var(--blue)"></i></div>'
    + '<div class="dchips">'
    +   [250,500,750].map(v=>'<button class="dchip" data-w="'+v+'">+'+v+'</button>').join('')
    +   '<button class="dchip" data-w="-250"'+(ml?'':' disabled')+'>−250</button>'
    + '</div>';
  host.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>addWater(+b.dataset.w));
}

/* ---------------- Umfänge ---------------- */
function measSorted(){
  return bodySorted().filter(x=>x.meas && MEAS_SITES.some(m=>x.meas[m.k]!=null));
}
function renderMeas(){
  const host=$('#measCard'); if(!host) return;
  const rows=measSorted();
  const last=rows[rows.length-1];
  const prev=rows.length>1?rows[rows.length-2]:null;
  // Kompakt: eine Zeile mit den zuletzt gemessenen Werten, Details im Sheet.
  const werte = last
    ? MEAS_SITES.filter(m=>last.meas[m.k]!=null).map(m=>{
        const v=last.meas[m.k];
        const p=prev && prev.meas && prev.meas[m.k]!=null ? prev.meas[m.k] : null;
        const d=p!=null ? (v-p) : null;
        return m.label+' '+dec1(v)+(d!=null&&Math.abs(d)>=0.05 ? ' ('+nfs(d,1)+')' : '');
      }).join(' · ')
    : '';
  host.innerHTML='<div class="cardhead"><h2>Umfänge</h2>'
    + '<button class="link" id="measEdit">'+(last?'eintragen':'jetzt messen')+'</button></div>'
    + '<div class="dh-s">'+(werte ? esc(werte)+' · '+fmtDate(last.date)
        : 'Noch nichts gemessen — Bauchumfang allein reicht schon.')+'</div>';
  const b=host.querySelector('#measEdit'); if(b) b.onclick=openMeas;
}
function openMeas(){
  const ov=$('#measOv'); if(!ov) return;
  const d=$('#bdate').value||TODAY;
  const e=dayEntry(d)||{};
  const cur=e.meas||{};
  // Als Vorbelegung die zuletzt gemessenen Werte anbieten — man misst selten alles neu.
  const rows=measSorted(); const lastM=(rows[rows.length-1]||{}).meas||{};
  $('#measTitle').textContent='Umfänge · '+fmtDate(d);
  $('#measForm').innerHTML=MEAS_SITES.map(m=>
    '<div class="profrow"><span class="proflab" style="flex:1">'+m.label+'</span>'
    + '<input type="text" inputmode="decimal" class="profnum meas-in" data-k="'+m.k+'" '
    + 'value="'+(cur[m.k]!=null?komma(round(cur[m.k],1)):'')+'" '
    + 'placeholder="'+(lastM[m.k]!=null?komma(round(lastM[m.k],1)):'—')+'">'
    + '<span class="profunit">cm</span></div>').join('');
  ov.style.display='flex';
  $('#measSave').onclick=async()=>{
    const en=dayEntry(d,true);
    const meas={};
    ov.querySelectorAll('.meas-in').forEach(i=>{
      const v=num(i.value);
      if(v!=null && v>0 && v<300) meas[i.dataset.k]=Math.round(v*10)/10;
    });
    if(Object.keys(meas).length) en.meas=meas; else delete en.meas;
    await Store.save(db);
    ov.style.display='none';
    renderMeas(); renderAnalysisIfOpen(); renderDataStats();
    toast(Object.keys(meas).length?'Umfänge gespeichert':'Umfänge gelöscht');
  };
}

/* ---------------- Tagesnotiz ---------------- */
function renderDayNote(){
  const ta=$('#dayNote'); if(!ta) return;
  const d=$('#bdate').value||TODAY;
  const e=dayEntry(d)||{};
  ta.value=e.note||'';
}

/* ---------------- Trainingspausen ---------------- */
// Laengere Luecken sind fuer jede Statistik relevant: sie ziehen Durchschnitte
// und Steigungen still nach unten. Deshalb werden sie erkannt und ausgewiesen,
// statt sie als Rhythmus mitzurechnen.
function trainingPauses(fromDate, toDate){
  const T=s=>new Date(s+'T12:00:00').getTime();
  const days=[...new Set(db.workouts.map(w=>w.date))].sort();
  const out=[];
  for(let i=1;i<days.length;i++){
    const gap=Math.round((T(days[i])-T(days[i-1]))/864e5);
    if(gap>=PAUSE_MIN_D) out.push({from:days[i-1], to:days[i], days:gap});
  }
  const heute=Math.round((T(TODAY)-T(days[days.length-1]||TODAY))/864e5);
  if(days.length && heute>=PAUSE_MIN_D) out.push({from:days[days.length-1], to:TODAY, days:heute, laufend:true});
  if(fromDate!=null||toDate!=null){
    return out.filter(p=>(fromDate==null||T(p.to)>=fromDate) && (toDate==null||T(p.from)<=toDate));
  }
  return out;
}

/* ---------------- Theme: Auto / Hell / Dunkel ---------------- */
const THEMES = ['auto','light','dark'];
function currentTheme(){ const t=(db.ui||{}).theme; return THEMES.includes(t) ? t : 'auto'; }
function resolvedDark(){
  const t=currentTheme();
  if(t==='dark') return true;
  if(t==='light') return false;
  try{ return matchMedia('(prefers-color-scheme:dark)').matches; }catch(e){ return false; }
}
function applyTheme(){
  const t=currentTheme();
  if(root.host) root.host.setAttribute('theme', t);
  // Seitenhintergrund hinter der Komponente mitziehen, sonst blitzt bei
  // erzwungenem Hell auf einem dunklen System der alte Ton durch.
  try{ document.documentElement.style.background = resolvedDark() ? tok('--bg',true) : tok('--bg'); }catch(e){}
  const seg=$('#themeSeg');
  if(seg) seg.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.t===t)));
  const hint=$('#themeHint');
  if(hint) hint.textContent = t==='auto'
    ? 'Folgt der Systemeinstellung — aktuell '+(resolvedDark()?'dunkel':'hell')+'.'
    : (t==='dark' ? 'Immer dunkel, unabhängig vom System.' : 'Immer hell, unabhängig vom System.');
}
async function setTheme(t){
  if(!THEMES.includes(t)) return;
  db.ui={...(db.ui||{}), theme:t};
  await Store.save(db); applyTheme();
}
{
  const seg=$('#themeSeg');
  if(seg) seg.querySelectorAll('button').forEach(b=>b.onclick=()=>setTheme(b.dataset.t));
}
{
  try{ matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>{ if(currentTheme()==='auto') applyTheme(); }); }catch(e){}
}

// Profil-Karte: Zustand spiegeln + erklären, wofür die Werte gerade gebraucht werden.
function renderProfile(){
  const ss=$('#sexSeg');
  if(ss) ss.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.sex===(db.sex||'m'))));
  const a=$('#pAge'), h=$('#pHeight');
  if(a && document.activeElement!==a) a.value = db.age!=null ? db.age : '';
  if(h && document.activeElement!==h) h.value = db.height!=null ? db.height : '';
  const hint=$('#profHint'); if(!hint) return;
  const cov = empiricalCoverage();
  if(cov.enough){
    hint.textContent = 'Kalorienziel wird aus deinen Messdaten berechnet ('+anzahl(cov.weights,'Wiegung','Wiegungen')+', '+anzahl(cov.kcalDays,'kcal-Tag','kcal-Tage')+'). Alter & Größe dienen nur noch als Reserve.';
  } else {
    const miss = missingProfileFields();
    hint.textContent = miss.length
      ? 'Noch zu wenig Messdaten fürs Kalorienziel. Trag '+miss.join(' & ')+' ein, dann schätzt die App vorläufig per Formel.'
      : 'Kalorienziel ist aktuell eine Formel-Schätzung (Mifflin-St-Jeor + Schritte). Ab '+EMP_MIN_WEIGHTS+' Wiegungen über '+EMP_MIN_SPAN_D+' Tage und '+EMP_MIN_KCAL_DAYS+' kcal-Tagen rechnet die App mit deinen echten Daten.';
  }
}
// Proteinziel: entweder feste Gramm (db.goals.proteinTarget) oder g pro kg
// Koerpergewicht (db.goals.proteinPerKg). Letzteres wandert beim Abnehmen mit.
function proteinTargetG(){
  const g = db.goals||{};
  if(g.proteinPerKg!=null){
    const w = latestWeight();
    if(w!=null) return Math.round(g.proteinPerKg*w);
  }
  return g.proteinTarget||0;
}
function macroTargets(){
  const t=calorieTarget();
  const kcal=t.kcal;
  const pt=proteinTargetG();
  let fat=null, carb=null, conflict=null;
  if(kcal!=null){
    fat=Math.round(kcal*0.25/9);
    const rest = kcal - pt*4 - fat*9;
    if(rest < 0){
      // Protein- und Fettziel passen nicht in das Kalorienziel. Frueher wurden die
      // Kohlenhydrate einfach bei 0 abgeschnitten — dann summierten sich die drei
      // angezeigten Makros nicht mehr auf das Ziel, ohne Hinweis. Jetzt wird das
      // Fett zurueckgenommen und der Konflikt gemeldet.
      fat = Math.max(0, Math.round((kcal - pt*4)/9));
      carb = 0;
      conflict = (pt*4 > kcal) ? 'protein' : 'fett';
    } else {
      carb = Math.round(rest/4);
    }
  }
  return {kcal, protein:pt||null, fat, carb, conflict, info:t};
}
function renderNutri(){
  const ringHost=$('#ringCard'); const host=$('#nutriBars');
  if(!ringHost && !host) return;
  const n=db.nutrition||DEFAULT_NUTRITION;
  if(typeof updatePhaseSeg==='function') updatePhaseSeg(n.phase);
  const tg=macroTargets();
  const d=$('#bdate').value||TODAY;
  const e=db.body.find(x=>x.date===d)||{};
  const kc=Math.round(e.kcal||0), pr=Math.round(e.protein||0), ft=Math.round(e.fat||0), cb=Math.round(e.carbs||0);
  const _meals=e.meals||[];
  const saltC=Math.round(_meals.reduce((a,m)=>a+(m.salt||0),0)*10)/10;
  const fibC=Math.round(_meals.reduce((a,m)=>a+(m.fiber||0),0)*10)/10;
  const _heat=_getHeat(d), saltT=saltTarget(d,_heat), fibT=30;

  let kt=null, metaStr='';
  const phaseLabel=PHASE_NAME[n.phase]||n.phase;
  if(n.mode==='manual'){ kt=(n.manualKcal!=null?n.manualKcal:(db.goals.kcalTarget||null)); metaStr='manuell'; }
  else if(tg.kcal==null){ kt=null; metaStr='<button class="link tofix" id="toProfile">'+(tg.info.reason||'zu wenig Daten')+'</button>'; }
  else {
    const dl=phaseDelta(); kt=tg.kcal; const est=tg.info.source==='formel';
    metaStr=phaseLabel+(tg.info.maint?' · '+(est?'geschätzt':'Erhalt')+' ~'+nf(tg.info.maint,0):'')+(dl?' · '+nfs(dl,0)+' kcal':'')+(est?' · Schätzung':'');
    // Woraus die Zahl stammt — macht aus einem Wert, dem man glauben muss, einen,
    // den man einordnen kann.
    const cv=tg.info.cov;
    if(cv) metaStr += '<br><span class="tbasis">Basis: '+anzahl(cv.weights,'Wiegung','Wiegungen')+' · '+anzahl(cv.kcalDays,'kcal-Tag','kcal-Tage')+' aus '+cv.windowDays+' Tagen</span>';
    else if(est) metaStr += '<br><span class="tbasis">Aus Profil gerechnet — für die gemessene Schätzung fehlen noch Wiegungen oder kcal-Tage</span>';
  }

  if(ringHost){
    // --- Obstkiste: eine Frucht steht fuer 100 kcal (bei sehr hohem Ziel 200) ---
    const over=(kt&&kc>kt);
    const gross=(kt!=null)?(over?'+'+de(kc-kt):de(Math.max(0,kt-kc))):de(kc);
    const wort=(kt==null)?'kcal gegessen':(over?'kcal drüber':'kcal übrig');
    let kiste='';
    if(kt>0){
      const je=kt>3600?200:100, plaetze=Math.max(1,Math.round(kt/je)), voll=Math.min(plaetze,kc>0?Math.max(1,Math.round(kc/je)):0);
      // Farben nach dem Anteil der Makros; ohne Makro-Angaben bleibt die Frucht neutral
      const teile=[['var(--mp)',pr*4],['var(--mf)',ft*9],['var(--mc)',cb*4]], summe=teile.reduce((x,t)=>x+t[1],0);
      const farben=[];
      if(summe>0){ let bis=0; for(const [f,k] of teile){ bis+=k; while(farben.length<Math.round(bis/summe*voll)) farben.push(f); } }
      while(farben.length<voll) farben.push('var(--neutral)');
      kiste='<div class="kiste" role="img" aria-label="'+de(kc)+' von '+de(kt)+' kcal gegessen">'
        +Array.from({length:plaetze},(_,i)=>i<voll
          ? '<svg viewBox="0 0 30 34"><path d="M15 8c1-4 4-7 8-7 0 4-3 7-8 7z" fill="var(--blatt)"/><circle cx="15" cy="20" r="13.5" fill="'+farben[i]+'"/></svg>'
          : '<svg viewBox="0 0 30 34"><circle cx="15" cy="20" r="13.5" fill="var(--platz)"/></svg>').join('')
        +'</div><div class="held-s">1 Frucht = '+je+' kcal</div>';
    }
    ringHost.innerHTML='<div class="held-z"><span class="held-g'+(gross.length>5?' sehrlang':gross.length>4?' lang':'')+'">'+gross+'</span><span class="held-w">'+wort+'<br>'+(kt!=null?de(kc)+' von '+de(kt):'noch kein Ziel')+'</span></div>'+kiste;

    // --- Makro-Karte ---
    const bar=(label,cur,target,varc,unit,small,grenze)=>{
      const pct=target>0?Math.min(100,Math.round(cur/target*100)):0;
      const ov=grenze&&target>0&&cur>target;   // Rot nur, wo zu viel schadet (Salz)
      const fmt=v=>Number.isInteger(v)?de(v):dec1(v);
      return '<div class="bar"><div class="bar-top"><span class="k">'+label+'</span>'
        +'<span class="v"><b>'+fmt(cur)+'</b> / '+(target?fmt(target):'—')+' '+(unit||'g')+'</span></div>'
        +'<div class="track'+(small?' sm':'')+'"><i style="width:'+pct+'%;background:'+(ov?'var(--signal)':varc)+'"></i></div></div>';
    };
    const mb=$('#macroBars');
    // Fuellstand je Makro; ueber dem Ziel sagt es zusaetzlich der Text
    const saeule=(label,cur,ziel,farbe)=>{
      const pct=ziel>0?Math.min(100,Math.round(cur/ziel*100)):0, mehr=ziel>0?cur-ziel:0;
      return '<div><div class="saeule"><i style="height:'+(cur>0?Math.max(8,pct):0)+'%;background:'+farbe+'"></i></div><b>'+de(cur)+' g</b>'
        +'<div class="mak-s">von '+(ziel?de(ziel):'—')+' g<br>'+label+(mehr>0?'<br><span class="mak-m">'+de(mehr)+' g drüber</span>':'')+'</div></div>';
    };
    if(mb) mb.innerHTML = '<div class="mak">'+saeule('Protein',pr,tg.protein||0,'var(--mp)')
      + saeule('Fett',ft,tg.fat||0,'var(--mf)')
      + saeule('Kohlen&shy;hydrate',cb,tg.carb||0,'var(--mc)')+'</div>';

    const moreBtn=$('#macroMore'), extra=$('#macroExtra');
    if(moreBtn) moreBtn.innerHTML = macroMore ? 'Weniger anzeigen'+ic('oben') : 'Mehr anzeigen'+ic('unten');
    if(extra) extra.innerHTML = macroMore
      ? '<div class="extra">'
        + bar('Ballaststoffe',fibC,fibT,'var(--fiber)','g',true)
        + bar('Salz'+(_heat?', '+['','warmer','heißer'][_heat]+' Tag':''),saltC,saltT,'var(--salt)','g',true,true)
        + '</div>'
      : '';
    if(moreBtn) moreBtn.onclick=()=>{ macroMore=!macroMore; renderNutri(); };
    $('#heatLab').textContent='Wetter '+(d===TODAY?'heute':'am '+fmtDate(d));
    $$('#heatSeg button').forEach(b=>{ b.setAttribute('aria-pressed', String(+b.dataset.h===_heat)); b.onclick=()=>{ _setHeat(d,+b.dataset.h); renderNutri(); renderWater(); }; });

    // --- Phase-Pill im Karten-Kopf: zeigt Phase + Stufe, springt zur Phase-Zeile ---
    const pill=$('#phasePill');
    if(pill){
      let lvlLab='';
      if(n.mode==='manual') lvlLab='manuell';
      else if(n.phase==='cut')  lvlLab=(CUT_LEVELS.find(l=>l.id===n.cutLevel)||CUT_LEVELS[1]).label;
      else if(n.phase==='bulk') lvlLab=(BULK_LEVELS.find(l=>l.id===n.bulkLevel)||BULK_LEVELS[1]).label;
      pill.textContent = phaseLabel + (lvlLab?' · '+lvlLab:'');
      pill.title='Ziele';
      pill.onclick=openGoalSheet;
    }

    const gm=$('#goalMeta');
    const gk=$('#goalKcal');
    if(gk) gk.innerHTML = kt!=null ? '<b>'+de(kt)+'</b> kcal am Tag' : 'Noch kein Kalorienziel';
    const gp=$('#goalProt');
    if(gp) gp.textContent = db.goals.proteinPerKg!=null && latestWeight()!=null
      ? proteinTargetG()+' g pro Tag ('+komma(db.goals.proteinPerKg)+' g pro kg)' : (proteinTargetG() ? proteinTargetG()+' g pro Tag' : 'noch kein Ziel');
    if(gm) gm.textContent=metaStr.replace(/<br>/g,' · ').replace(/<[^>]*>/g,'').trim();
    const meta=$('#targetMeta');
    if(meta){
      const _mt=macroTargets();
      const _min=de(kcalFloor());
      if(tg.info.floored) metaStr += '<br><span class="tbasis" style="color:var(--signal)">Auf die Untergrenze von '+_min+' kcal angehoben — weniger nur mit ärztlicher Begleitung</span>';
      else if(n.mode==='manual' && kt!=null && kt<kcalFloor()) metaStr += '<br><span class="tbasis" style="color:var(--signal)">Unter '+_min+' kcal pro Tag — nur mit ärztlicher Begleitung</span>';
      if(_mt.conflict==='protein') metaStr += '<br><span class="tbasis" style="color:var(--signal)">Protein-Ziel passt nicht in das Kalorienziel — Ziel oder Phase anpassen</span>';
      else if(_mt.conflict==='fett') metaStr += '<br><span class="tbasis">Fett wurde reduziert, damit Protein und Kalorienziel zusammenpassen</span>';
      meta.innerHTML=metaStr;
      const _tp=meta.querySelector('#toProfile'); if(_tp) _tp.onclick=()=>{
        const card=$('#profileCard'); if(!card) return;
        showView('data');
        card.scrollIntoView({behavior:'smooth', block:'center'});
        card.classList.add('flash'); setTimeout(()=>card.classList.remove('flash'), 1400);
        const first = [$('#pAge'), $('#pHeight')].find(el=>el && !el.value);
        if(first) setTimeout(()=>{ first.focus(); try{ first.select(); }catch(_){} }, 350);
      };
    }
  }

  if(host){
    let lvl='';
    if(n.mode==='auto' && n.phase==='cut'){
      lvl='<div class="lvlrow"><label class="f">Defizit-Stufe</label><select aria-label="Defizit-Stufe" id="lvlSel">'+CUT_LEVELS.map(l=>'<option value="'+l.id+'"'+(l.id===n.cutLevel?' selected':'')+'>'+l.label+' ('+nfs(l.delta,0)+' kcal · '+l.prog+')</option>').join('')+'</select></div>';
    } else if(n.mode==='auto' && n.phase==='bulk'){
      lvl='<div class="lvlrow"><label class="f">Überschuss-Stufe</label><select aria-label="Überschuss-Stufe" id="lvlSel">'+BULK_LEVELS.map(l=>'<option value="'+l.id+'"'+(l.id===n.bulkLevel?' selected':'')+'>'+l.label+' ('+nfs(l.delta,0)+' kcal · '+l.prog+')</option>').join('')+'</select></div>';
    }
    const manual = n.mode==='manual'
      ? '<div class="manualrow"><div style="flex:1"><label class="f" for="manKcal">Ziel kcal</label><input type="number" id="manKcal" inputmode="numeric" value="'+(n.manualKcal!=null?n.manualKcal:'')+'" placeholder="'+(db.goals.kcalTarget||2200)+'"></div><button class="ghost tiny" id="manSave" style="flex:0 0 auto">Speichern</button></div>'
      : '';
    host.innerHTML=
      '<div class="seg"><button data-mode="auto" aria-pressed="'+(n.mode!=='manual')+'">Automatische Analyse</button><button data-mode="manual" aria-pressed="'+(n.mode==='manual')+'">Manuell</button></div>'
      +lvl+manual;
    host.querySelectorAll('.seg button').forEach(bt=>bt.onclick=async()=>{ db.nutrition.mode=bt.dataset.mode; await Store.save(db); renderNutri(); renderGoals(); });
    const ls=host.querySelector('#lvlSel'); if(ls) ls.onchange=async()=>{ if(n.phase==='cut') db.nutrition.cutLevel=ls.value; else db.nutrition.bulkLevel=ls.value; await Store.save(db); renderNutri(); renderGoals(); };
    const ms=host.querySelector('#manSave'); if(ms) ms.onclick=async()=>{ const v=num(host.querySelector('#manKcal').value); db.nutrition.manualKcal=(v!=null?Math.round(v):null); await Store.save(db); renderNutri(); renderGoals(); toast('Manuelles Ziel gesetzt'); };
  }
}

/* ---------------- Einstieg: Begriffe ---------------- */
const PHASEN = {
  maintain:'Gewicht halten (Maintain): Du isst ungefähr so viel, wie du verbrauchst.',
  cut:'Abnehmen (Cut): Du isst etwas weniger, als du verbrauchst.',
  bulk:'Aufbauen (Bulk): Du isst etwas mehr, als du verbrauchst.',
};
// Gespeichert bleiben maintain/cut/bulk, damit alte Daten und Backups passen
const PHASE_NAME = {maintain:'Halten', cut:'Abnehmen', bulk:'Aufbauen'};
const BEGRIFFE = {
  rir:{ kurz:'RIR', titel:'RIR: Wiederholungen in Reserve',
    text:'Wie viele saubere Wiederholungen hättest du am Ende des Satzes noch geschafft?',
    bsp:'Nach 8 Wiederholungen wären noch 2 gegangen: RIR 2. Ging nichts mehr: RIR 0. Das Feld darf leer bleiben. Trägst du es ein, berücksichtigt die App es beim Vorschlag fürs nächste Mal.' },
  aufwaermen:{ kurz:'Aufwärmsatz', titel:'Aufwärmsatz (W)',
    text:'Ein leichter Satz zur Vorbereitung. Er zählt nicht zum Volumen und nicht zu deinen Rekorden.',
    bsp:'In der Satzliste markierst du ihn mit W, im aktiven Training mit dem Knopf „Aufwärmsatz“.' },
  e1rm:{ kurz:'e1RM', titel:'e1RM: geschätztes Maximalgewicht',
    text:'Das Gewicht, das du rechnerisch genau einmal schaffen würdest. So lassen sich Sätze mit verschiedenen Gewichten und Wiederholungen vergleichen.',
    bsp:'60 kg × 10 ergibt rund 80 kg e1RM. Es ist eine Schätzung, du musst das Gewicht nicht ausprobieren.' },
  volumen:{ kurz:'Volumen', titel:'Volumen',
    text:'Gewicht mal Wiederholungen, zusammengezählt über alle Arbeitssätze.',
    bsp:'3 Sätze mit 50 kg × 10 sind 1.500 kg Volumen.' },
  split:{ kurz:'Plan (Split)', titel:'Trainingsplan (Split)',
    text:'Dein Trainingsplan, aufgeteilt auf mehrere Tage. Jeder Tag hat feste Übungen.',
    bsp:'Push / Pull / Legs heißt: ein Tag für Drücken, einer für Ziehen, einer für Beine. Für den Anfang reicht Ganzkörper mit zwei Tagen im Wechsel.' },
  phase:{ kurz:'Cut und Bulk', titel:'Phase: Abnehmen, Halten, Aufbauen',
    text:'Die Phase sagt, was dein Gewicht tun soll. Danach richtet sich dein Kalorienziel. Abnehmen heißt auch Cut, Aufbauen heißt auch Bulk, Halten heißt auch Maintain.',
    bsp:'Recomp bedeutet, bei ungefähr gleichem Gewicht Fett zu verlieren und Muskeln aufzubauen.' },
  erhalt:{ kurz:'Erhaltungsbedarf', titel:'Erhaltungsbedarf',
    text:'So viele Kalorien brauchst du am Tag, damit dein Gewicht gleich bleibt.',
    bsp:'Die App berechnet ihn aus deinem Gewichtsverlauf und deinen Kalorien. Je regelmäßiger du beides einträgst, desto genauer wird er.' },
  relativ:{ kurz:'Relative Kraft', titel:'Relative Kraft',
    text:'Deine Kraft im Verhältnis zu deinem Körpergewicht, also e1RM geteilt durch Körpergewicht.',
    bsp:'Alle Linien starten bei 100. Steht eine später bei 110, ist der Wert um 10 % gestiegen.' },
};
function hilfeBtn(key){
  return '<button class="hilfe" data-term="'+key+'" aria-label="Was bedeutet '+BEGRIFFE[key].kurz+'?">'
    + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 114 2c-.9.6-1.6 1.1-1.6 2.2M12 16.8v.1"/></svg></button>';
}
// Wer erst wenige Einheiten hat, bekommt zusaetzliche Hinweise beim Loggen.
function neuling(){ return new Set(db.workouts.map(w=>w.sessionId||w.id)).size < 3; }

// Bottom-Sheet mit Tastaturbedienung: Escape schliesst, Tab bleibt im Sheet,
// danach geht der Fokus dorthin zurueck, wo er herkam.
function baueSheet(id, titelId, html){
  const ov=document.createElement('div');
  ov.className='pickov'; ov.id=id; ov.style.display='none';
  ov.innerHTML='<div class="picksheet" role="dialog" aria-modal="true" aria-labelledby="'+titelId+'" tabindex="-1" style="outline:none">'+html+'</div>';
  root.appendChild(ov);
  let zurueck=null;
  const zu=()=>{ ov.style.display='none'; const z=zurueck; zurueck=null; if(z && z.isConnected) z.focus({preventScroll:true}); };
  const auf=()=>{ zurueck=root.activeElement; ov.style.display='flex'; const p=ov.querySelector('.picksheet'); p.scrollTop=0; p.focus({preventScroll:true}); };
  ov.addEventListener('click', e=>{ if(e.target===ov) zu(); });
  ov.addEventListener('keydown', e=>{
    if(e.key==='Escape'){ e.stopPropagation(); zu(); return; }
    if(e.key!=='Tab') return;
    const f=[...ov.querySelectorAll('button,input')].filter(x=>x.offsetParent);
    const a=root.activeElement, erst=f[0], letzt=f[f.length-1];
    if(e.shiftKey && (a===erst || !f.includes(a))){ e.preventDefault(); letzt.focus(); }
    else if(!e.shiftKey && a===letzt){ e.preventDefault(); erst.focus(); }
  });
  return {ov, auf, zu};
}
// Alle uebrigen Fenster: Rolle und Name fuer die Vorlesefunktion, Escape schliesst,
// Tab bleibt im Fenster, danach geht der Fokus zurueck auf den ausloesenden Knopf.
function fensterAusstatten(){
  const ebene = o => +getComputedStyle(o).zIndex || 0;
  const offen = () => [...$$('.pickov'), trainOv].filter(o=>o.style.display!=='none')
    .sort((a,b)=>ebene(b)-ebene(a) || (a.compareDocumentPosition(b)&4 ? 1 : -1))[0];
  let nr=0;
  for(const ov of [...$$('.pickov'), trainOv]){
    const sheet = ov.firstElementChild;
    if(!sheet || sheet.getAttribute('role')==='dialog') continue;
    sheet.setAttribute('role','dialog'); sheet.setAttribute('aria-modal','true'); sheet.tabIndex=-1;
    const titel = ov===trainOv ? null : sheet.querySelector('.foodtitle,.grptitle,#calTitle');
    if(titel){ titel.id = titel.id || 'fenster'+(++nr); sheet.setAttribute('aria-labelledby', titel.id); }
    else sheet.setAttribute('aria-label', ov===trainOv ? 'Aktives Training' : ov===pickOv ? 'Übung wählen' : ov===scanOv ? 'Barcode scannen' : 'Bearbeiten');
    let auf=false, zurueck=null;
    new MutationObserver(()=>{
      const jetzt = ov.style.display!=='none';
      if(jetzt===auf) return;
      auf = jetzt;
      const a = root.activeElement;
      if(auf){
        if(ov.contains(a)) return;            // z. B. Eingabefeld hat schon den Fokus
        zurueck = a; sheet.focus({preventScroll:true});
      } else {
        // Nur auf Knoepfe zurueck: ein Eingabefeld wuerde am Handy die Tastatur oeffnen
        if((!a || ov.contains(a)) && zurueck && zurueck.isConnected && zurueck.tagName==='BUTTON') zurueck.focus({preventScroll:true});
        zurueck = null;
      }
    }).observe(ov, {attributes:true, attributeFilter:['style']});
  }
  document.addEventListener('keydown', e=>{
    if(e.key!=='Escape' && e.key!=='Tab') return;
    const ov = offen(); if(!ov) return;
    if(e.key==='Escape'){ if(ov===trainOv) closeAT(); else ov.click(); return; }   // wie ein Tipp daneben
    const f=[...ov.querySelectorAll('button,input,select,textarea')].filter(x=>x.offsetParent && !x.disabled);
    const i=f.indexOf(root.activeElement);
    if(!f.length) return;
    if(e.shiftKey ? i<=0 : i===f.length-1){ e.preventDefault(); f[e.shiftKey ? f.length-1 : 0].focus(); }
  });
}
const termSheet = baueSheet('termOv','termH',
  '<h2 class="term-h" id="termH"></h2><p class="term-p"></p><p class="term-b"></p><button class="term-ok">Verstanden</button>');
termSheet.ov.querySelector('.term-ok').onclick = termSheet.zu;
root.addEventListener('click', e=>{
  const b = e.target.closest && e.target.closest('[data-term]');
  const t = b && BEGRIFFE[b.dataset.term];
  if(!t) return;
  termSheet.ov.querySelector('.term-h').textContent = t.titel;
  termSheet.ov.querySelector('.term-p').textContent = t.text;
  termSheet.ov.querySelector('.term-b').textContent = t.bsp;
  termSheet.auf();
});
const abschluss = baueSheet('abschlussOv','abH',
  '<h2 class="term-h" id="abH">Training geschafft</h2><p class="ab-t"></p><div class="stats"></div><p class="ab-v"></p><ul class="ab-l"></ul><p class="ab-e hint">e1RM ist dein geschätztes Höchstgewicht für eine einzige Wiederholung.</p><p class="ab-n"></p><button class="ab-ok" style="width:100%">Fertig</button>');
abschluss.ov.querySelector('.ab-ok').onclick = abschluss.zu;
const notizSheet = baueSheet('notizOv','nzH',
  '<h2 class="term-h nz-h" id="nzH"></h2>'
  + '<label class="f" for="nzNotiz">Notiz zu dieser Einheit</label><input id="nzNotiz" type="text" autocomplete="off" placeholder="z. B. Schulter zwickt">'
  + '<label class="f" for="nzHinweis" style="margin-top:14px">Fester Hinweis, jedes Mal sichtbar</label><input id="nzHinweis" type="text" autocomplete="off" placeholder="z. B. Kabelhöhe 4">'
  + '<div class="row" style="margin-top:16px"><button class="ghost nz-ab">Abbrechen</button><button class="nz-ok">Speichern</button></div>');
notizSheet.ov.querySelector('.nz-ab').onclick = notizSheet.zu;
const zielSheet = baueSheet('zielOv','zlH',
  '<h2 class="term-h" id="zlH"></h2><p class="hint" style="margin:0 0 12px">So viele Arbeitssätze stehen beim Start bereit. Aufwärmsätze zählen nicht mit.</p>'
  + '<div class="row"><div><label class="f" for="zlS">Sätze</label><input id="zlS" type="number" inputmode="numeric" min="1" max="12"></div>'
  + '<div><label class="f" for="zlR">Wiederholungen</label><input id="zlR" type="number" inputmode="numeric" min="1" max="100"></div></div>'
  + '<div class="row" style="margin-top:16px"><button class="ghost zl-weg"></button><button class="zl-ok">Speichern</button></div>');
function openZiel(d, ex){
  const q=x=>zielSheet.ov.querySelector(x), z=d.ziel[ex];
  q('#zlH').textContent=ex; q('#zlS').value=z?z.s:3; q('#zlR').value=z?(z.r||''):10;
  q('.zl-weg').textContent = z ? 'Entfernen' : 'Abbrechen';
  q('.zl-weg').onclick=async()=>{ zielSheet.zu(); if(z){ delete d.ziel[ex]; await Store.save(db); renderAll(); } };
  q('.zl-ok').onclick=async()=>{
    const a=num(q('#zlS').value), w=num(q('#zlR').value);
    if(!(a>=1 && a<=12)){ toast('1 bis 12 Sätze angeben'); return; }
    if(w!=null && !(w>=1 && w<=100)){ toast('1 bis 100 Wiederholungen angeben'); return; }
    d.ziel[ex]={s:Math.round(a), r:w==null?null:Math.round(w)};
    zielSheet.zu(); await Store.save(db); renderAll();
  };
  zielSheet.auf();
}
$('#termChips').innerHTML = Object.keys(BEGRIFFE).map(k=>'<button class="chip" data-term="'+k+'">'+BEGRIFFE[k].kurz+'</button>').join('');

/* ---------------- Einstieg: Trainingsvorlage ---------------- */
// Nur Uebungen aus dem mitgelieferten Katalog. Wird als normaler Split angelegt.
const VORLAGE = { name:'Ganzkörper', days:[
  {name:'Ganzkörper A', ex:['Beinpresse','Bankdrücken','Latzug']},
  {name:'Ganzkörper B', ex:['Kniebeuge','Schulterdrücken KH','Rudern vorgebeugt']},
]};
async function vorlageAnlegen(){
  const s={id:uid(), name:VORLAGE.name, days:VORLAGE.days.map(d=>({id:uid(), name:d.name, ex:[...d.ex]}))};
  s.days.forEach(d=>d.ex.forEach(ensureEx));
  db.splits.push(s);
  await Store.save(db); renderAll();
  return s;
}

/* ---------------- Teilen ----------------
   Produkte, Mahlzeiten und Plaene als Datei, ohne Server. Hinein kommt nur, was
   hier ausdruecklich genannt ist: keine Einheiten, Koerperwerte, Notizen oder IDs.
   Beim Empfaenger kommt alles dazu, nie wird etwas ersetzt. */
const nurFelder = (o, zahlen, texte) => { const e={}; for(const k of texte) if(o[k]) e[k]=String(o[k]).slice(0,120); for(const k of zahlen) if(o[k]!=null) e[k]=o[k]; return e; };
const teilProdukt = (code, c) => ({code, ...nurFelder(c, ['kc100','pr100','ft100','cb100','s100','fib100'], ['name','brand'])});
const teilMahlzeit = m => ({name:String(m.name).slice(0,80), items:(m.items||[]).map(i=>nurFelder(i, NUM_CART, ['pname','text']))});
const teilPlan = s => ({name:String(s.name||'Plan').slice(0,80), days:s.days.map(d=>{
  const z={}; for(const e of d.ex) if(d.ziel && Object.hasOwn(d.ziel,e)) z[e]={s:d.ziel[e].s, r:d.ziel[e].r};
  return {name:String(d.name||'Tag').slice(0,80), ex:[...d.ex], ziel:z}; })});
async function teile({produkte=[], mahlzeiten=[], plaene=[]}){
  const gruppen={};
  for(const s of plaene) for(const d of s.days) for(const e of d.ex) if(!KAT_GRUPPE[e]) gruppen[e]=muscleOf(e);
  const inhalt={logbuchTeil:1, produkte:produkte.map(c=>teilProdukt(c, db.customBarcodes[c])), mahlzeiten:mahlzeiten.map(teilMahlzeit), plaene:plaene.map(teilPlan), gruppen};
  const einzeln = produkte.length+mahlzeiten.length+plaene.length===1 ? (plaene[0]||mahlzeiten[0]||db.customBarcodes[produkte[0]]).name : '';
  const name='logbuch-teilen'+(einzeln ? '-'+fold(einzeln).replace(/ /g,'-').slice(0,40) : '')+'.json', text=JSON.stringify(inhalt,null,1);
  try{
    const f=new File([text], name, {type:'application/json'});
    if(navigator.canShare && navigator.canShare({files:[f]})){ await navigator.share({files:[f]}); return; }
  }catch(e){ if(e.name==='AbortError') return; }        // selbst abgebrochen
  dl(name, text); toast('Datei gespeichert');
}
// Fremde Datei: durch dieselbe Pruefung wie ein Backup, danach nur bekannte Felder
function teilPruefen(d){
  const roh={}; for(const x of Array.isArray(d.produkte)?d.produkte:[]) if(x && /^\d{6,14}$/.test(x.code)) roh[x.code]=x;
  const n=normalizeDb({workouts:[], body:[], customBarcodes:roh, savedMeals:d.mahlzeiten, splits:d.plaene}).db;
  // Unsinnige Zahlen (negativ, riesig) wuerden Tagessummen verderben
  const heil=(o,max)=>{ const e={...o}; for(const k in e) if(typeof e[k]==='number' && !(e[k]>=0 && e[k]<=max)) delete e[k]; return e; };
  const text=x=>typeof x==='string' && !!x.trim(), g=d.gruppen && typeof d.gruppen==='object' ? d.gruppen : {};
  return {
    produkte:Object.entries(n.customBarcodes).map(([c,x])=>({...heil({...teilProdukt(c,x), kc100:null},100), kc100:x.kc100})).filter(x=>x.name && x.kc100>=0 && x.kc100<=950),
    mahlzeiten:n.savedMeals.filter(m=>text(m.name) && m.items.length && m.items.length<=100).map(m=>teilMahlzeit({...m, items:m.items.map(i=>heil(i,20000))})),
    plaene:n.splits.filter(s=>text(s.name) && s.days.length && s.days.length<=30).map(s=>teilPlan({...s, days:s.days.map(t=>({...t, ex:[...new Set(t.ex.filter(text).map(e=>e.trim().slice(0,80)))].slice(0,60)}))})),
    gruppe:e=>Object.hasOwn(g,e) && GROUP_ORDER.includes(g[e]) ? g[e] : null,
  };
}
const freierName = (name, da) => { let n=name, i=2; while(da.some(x=>x.toLowerCase()===n.toLowerCase())) n=name+' ('+(i++)+')'; return n; };
const teilSheet = baueSheet('teilOv','teH',
  '<h2 class="term-h" id="teH"></h2><p class="hint te-p" style="margin:0 0 8px"></p><div class="picklist te-l"></div>'
  + '<div class="row" style="margin-top:16px"><button class="ghost te-ab">Abbrechen</button><button class="te-ok"></button></div>');
teilSheet.ov.querySelector('.te-ab').onclick = teilSheet.zu;
function teilAuswahl(){
  const q=x=>teilSheet.ov.querySelector(x), an=new Set();
  const teile_=[['Pläne', db.splits.filter(s=>s.days.length).map(s=>({typ:'plaene', x:s, t:s.name, u:anzahl(s.days.length,'Tag','Tage')}))],
    ['Mahlzeiten', (db.savedMeals||[]).map(m=>({typ:'mahlzeiten', x:m, t:m.name, u:mealSetKcal(m)+' kcal'}))],
    ['Eigene Produkte', Object.keys(db.customBarcodes||{}).map(c=>({typ:'produkte', x:c, t:db.customBarcodes[c].name||'Produkt', u:nf(db.customBarcodes[c].kc100||0,0)+' kcal / 100 g'}))]];
  const alle=teile_.flatMap(x=>x[1]);
  if(!alle.length){ toast('Noch keine eigenen Pläne, Mahlzeiten oder Produkte'); return; }
  q('#teH').textContent='Was möchtest du teilen?'; q('.te-p').textContent='Tippe an, was in die Datei soll.';
  q('.te-l').innerHTML=teile_.filter(x=>x[1].length).map(([titel,l])=>'<div class="pickgrp">'+titel+'</div>'+l.map(e=>'<button class="pickitem te-z" role="checkbox" aria-checked="false" data-i="'+alle.indexOf(e)+'"><span class="te-m">'+ic('ok')+'</span><span><span class="li-t">'+esc(e.t)+'</span><span class="li-s">'+e.u+'</span></span></button>').join('')).join('');
  const ok=q('.te-ok'), stand=()=>{ ok.disabled=!an.size; ok.textContent=an.size ? 'Teilen ('+an.size+')' : 'Teilen'; };
  teilSheet.ov.querySelectorAll('.te-z').forEach(b=>b.onclick=()=>{ const e=alle[+b.dataset.i]; an.has(e)?an.delete(e):an.add(e); b.setAttribute('aria-checked', String(an.has(e))); stand(); });
  ok.onclick=()=>{ const w={produkte:[],mahlzeiten:[],plaene:[]}; for(const e of an) w[e.typ].push(e.x); teilSheet.zu(); teile(w); };
  stand(); teilSheet.auf();
}
// Zeigt, was dazukommt. Geaendert wird erst nach dem Tipp auf "Hinzufuegen".
async function teilVorschau(d){
  const t=teilPruefen(d), q=x=>teilSheet.ov.querySelector(x), kern=o=>JSON.stringify({...o, name:o.name.replace(/ \(\d+\)$/,'')}), gleich=(a,b)=>kern(a)===kern(b);   // "Plan A (2)" ist derselbe Plan
  const p=t.produkte.filter(x=>!(db.customBarcodes||{})[x.code]);
  const mAlle=t.mahlzeiten.filter(m=>!(db.savedMeals||[]).some(x=>gleich(teilMahlzeit(x),m))), platz=Math.max(0, 40-(db.savedMeals||[]).length), m=mAlle.slice(0,platz);
  const s=t.plaene.filter(x=>!db.splits.some(y=>gleich(teilPlan(y),x)));
  const gesamt=t.produkte.length+t.mahlzeiten.length+t.plaene.length, neu=p.length+m.length+s.length, da=gesamt-p.length-mAlle.length-s.length;
  if(!gesamt){ toast('In der Datei ist nichts Brauchbares'); return; }
  if(!neu){ toast(mAlle.length ? 'Kein Platz mehr: höchstens 40 gespeicherte Mahlzeiten' : 'Das hast du alles schon'); return; }
  const gr=(titel,l)=>l.length ? '<div class="pickgrp">'+titel+'</div>'+l.map(([a,b])=>'<div class="te-n"><div class="li-t">'+esc(a)+'</div><div class="li-s">'+esc(b)+'</div></div>').join('') : '';
  q('#teH').textContent='Das kommt dazu';
  q('.te-p').textContent='Deine eigenen Daten bleiben unverändert.'+(da?' '+(da===1?'Ein Eintrag ist':da+' Einträge sind')+' schon da und '+(da===1?'wird':'werden')+' ausgelassen.':'')+(mAlle.length>m.length?' '+anzahl(mAlle.length-m.length,'Mahlzeit passt','Mahlzeiten passen')+' nicht mehr hinein, höchstens 40 sind möglich.':'');
  q('.te-l').innerHTML=gr('Pläne', s.map(x=>[x.name, x.days.map(y=>y.name+': '+y.ex.join(', ')).join(' · ')]))
    + gr('Mahlzeiten', m.map(x=>[x.name, mealSetKcal(x)+' kcal']))
    + gr('Produkte', p.map(x=>[x.name+(x.brand?' ('+x.brand+')':''), nf(x.kc100,0)+' kcal, '+nf(x.pr100||0,1)+' g Protein / 100 g']));
  const ok=q('.te-ok'); ok.disabled=false; ok.textContent='Hinzufügen ('+neu+')';
  ok.onclick=async()=>{
    const alt=db; ok.disabled=true;
    db={...db, customBarcodes:{...(db.customBarcodes||{})}, savedMeals:[...(db.savedMeals||[])], splits:[...db.splits], exercises:[...db.exercises], exGroups:{...db.exGroups}};
    for(const {code,...x} of p) db.customBarcodes[code]=x;
    for(const x of m) db.savedMeals.push({id:uid(), name:freierName(x.name, db.savedMeals.map(y=>y.name)), items:x.items});
    // Welcher Plan aktiv ist, darf sich durch den Import nicht aendern
    const aktiv=aktiverPlan(); if(aktiv) db.ui={...(db.ui||{}), plan:aktiv.id};
    for(const x of s){
      for(const y of x.days) for(const e of y.ex){ ensureEx(e); const g=t.gruppe(e); if(g && !KAT_GRUPPE[e] && !Object.hasOwn(db.exGroups,e)) db.exGroups[e]=g; }
      db.splits.push({id:uid(), name:freierName(x.name, db.splits.map(y=>y.name)), days:x.days.map(y=>({id:uid(), ...y}))});
    }
    if(!await Store.save(db)){ db=alt; ok.disabled=false; return; }
    invalidateFoodIdx(); lastLocal=null;
    teilSheet.zu(); renderAll(); toast(anzahl(neu,'Eintrag','Einträge')+' hinzugefügt');
  };
  teilSheet.auf();
}
$('#teilAuswahl').onclick = teilAuswahl;
$('#teilOeffnen').onclick = ()=>$('#teilDatei').click();
$('#teilDatei').onchange = async e=>{
  const feld=e.target, f=feld.files[0]; if(!f) return;
  let d=null;
  try{ if(f.size<=3e6) d=JSON.parse(await f.text()); }catch(err){}
  feld.value='';
  if(d && d.logbuchTeil) await teilVorschau(d);
  else toast(d && Array.isArray(d.workouts) ? 'Das ist ein Backup. Nimm „Backup einspielen“.' : 'Das ist keine geteilte Logbuch-Datei');
};

/* ---------------- Einstieg: Startwerte fuers Kalorienziel ---------------- */
const PROTEIN_START = 1.8;   // g je kg, nur solange das Protein-Ziel noch auf der Vorgabe steht
const startwert = baueSheet('startwertOv','swH',
  '<h2 class="term-h" id="swH">Dein Kalorienziel</h2>'
  + '<p class="intro-p">Aus diesen Angaben schätzt die App deinen Bedarf. Alles bleibt auf deinem Gerät.</p>'
  + '<div class="sw-f"><span class="sw-l" id="swSexL">Geschlecht</span><div class="seg" id="swSex" role="group" aria-labelledby="swSexL"><button data-v="m">Männlich</button><button data-v="w">Weiblich</button></div></div>'
  + '<div class="sw-f sw-row">'
  +   '<div><label class="sw-l" for="swAge">Alter</label><input id="swAge" type="text" inputmode="numeric" autocomplete="off" placeholder="Jahre"></div>'
  +   '<div><label class="sw-l" for="swGr">Größe</label><input id="swGr" type="text" inputmode="numeric" autocomplete="off" placeholder="cm"></div>'
  +   '<div><label class="sw-l" for="swW">Gewicht</label><input id="swW" type="text" inputmode="decimal" autocomplete="off" placeholder="kg"></div>'
  + '</div>'
  + '<div class="sw-f"><span class="sw-l" id="swPhL">Was soll dein Gewicht tun?</span><div class="seg" id="swPh" role="group" aria-labelledby="swPhL"><button data-v="cut">Abnehmen</button><button data-v="maintain">Halten</button><button data-v="bulk">Aufbauen</button></div></div>'
  + '<div class="sw-erg" id="swErg" role="status"></div>'
  + '<button id="swOk" style="width:100%">Ziel speichern</button>'
  + '<button class="link" id="swZu" style="width:100%;margin-top:6px;text-align:center">Abbrechen</button>');
const swWahl = {sex:null, phase:'maintain'};
function swLesen(){
  const g=(sel,min,max)=>{ const v=num($(sel).value); return v!=null && v>=min && v<=max ? v : null; };
  const w={sex:swWahl.sex, phase:swWahl.phase, age:g('#swAge',10,100), height:g('#swGr',120,230), weight:g('#swW',30,300)};
  const fehlt=[];
  if(!w.sex) fehlt.push('Geschlecht');
  if(w.age==null) fehlt.push('Alter (10 bis 100 Jahre)');
  if(w.height==null) fehlt.push('Größe (120 bis 230 cm)');
  if(w.weight==null) fehlt.push('Gewicht (30 bis 300 kg)');
  return {w, fehlt};
}
// Baut den Datenstand mit den neuen Angaben, ohne den echten anzufassen.
function swStand(w){
  const neu={...db, sex:w.sex, age:Math.round(w.age), height:Math.round(w.height),
    nutrition:{...db.nutrition, phase:w.phase, mode:'auto'}, goals:{...db.goals}, body:db.body};
  if(latestWeight()!==w.weight){
    const alt=db.body.find(x=>x.date===TODAY);
    neu.body=[...db.body.filter(x=>x!==alt), {...(alt||{date:TODAY}), weight:w.weight}];
  }
  if(neu.goals.proteinPerKg==null && neu.goals.proteinTarget===DEFAULT_GOALS.proteinTarget) neu.goals.proteinPerKg=PROTEIN_START;
  return neu;
}
function swZeigen(){
  for(const [sel,v] of [['#swSex',swWahl.sex],['#swPh',swWahl.phase]])
    $$(sel+' button').forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.v===v)));
  const {w, fehlt}=swLesen(), erg=$('#swErg');
  if(fehlt.length){ erg.textContent='Sobald alles ausgefüllt ist, steht hier dein Ziel.'; return; }
  const echt=db; let t, p;
  try{ db=swStand(w); t=calorieTarget(); p=proteinTargetG(); } finally{ db=echt; }
  erg.innerHTML='<b>'+de(t.kcal)+' kcal pro Tag</b> dazu '+de(p)+' g Protein. '
    + (t.source==='formel' ? 'Das ist eine Schätzung. Später rechnet die App mit deinen echten Werten.' : 'Berechnet aus deinen eingetragenen Werten.')
    + (t.floored ? ' <span class="warn">Auf die Untergrenze angehoben, weniger nur mit ärztlicher Begleitung.</span>' : '')
    + (w.age<18 && w.phase==='cut' ? ' <span class="warn">Unter 18 bitte nur mit ärztlicher Begleitung abnehmen.</span>' : '');
}
function openStartwerte(){
  const txt=v=>v==null?'':String(v).replace('.',',');
  // Das Geschlecht steht ab Werk auf "m". Erst mit Alter oder Groesse gilt es als angegeben.
  swWahl.sex = (db.age!=null || db.height!=null) ? db.sex : null;
  swWahl.phase = db.nutrition.phase;
  $('#swAge').value=txt(db.age); $('#swGr').value=txt(db.height); $('#swW').value=txt(latestWeight());
  swZeigen(); startwert.auf();
}
$$('#swSex button').forEach(b=>b.onclick=()=>{ swWahl.sex=b.dataset.v; swZeigen(); });
$$('#swPh button').forEach(b=>b.onclick=()=>{ swWahl.phase=b.dataset.v; swZeigen(); });
['#swAge','#swGr','#swW'].forEach(sel=>$(sel).addEventListener('input', swZeigen));
$('#swZu').onclick = startwert.zu;
$('#swOk').onclick = async ()=>{
  const {w, fehlt}=swLesen();
  if(fehlt.length){ $('#swErg').innerHTML='<span class="warn">Bitte noch angeben: '+fehlt.join(', ')+'.</span>'; return; }
  db=swStand(w);
  const ok=await Store.save(db);
  startwert.zu(); renderAll();
  if(ok) toast('Kalorienziel: '+de(calorieTarget().kcal)+' kcal');
};

/* ---------------- Einstieg: Erste Schritte ---------------- */
// Karte oben auf der Startseite. db.ui.intro: 'an' = sichtbar, 'aus' = weggetippt.
// Fehlt der Wert, entscheidet der Datenstand: nur eine leere App zeigt die Karte.
// Wer schon Eintraege hat, sieht sie nach dem Update also nicht.
function introAn(){
  const ui = db.ui = db.ui||{};
  if(ui.intro==null && !db.workouts.length && !db.body.length && !db.splits.length) ui.intro='an';
  return ui.intro==='an';
}
// Auf iPhone und iPad hat die Homescreen-App einen eigenen Speicher.
function nurImBrowser(){
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
  return ios && !navigator.standalone;
}
function mahlzeitJetzt(){
  const h=new Date().getHours(), soll=h<11?'Frühstück':h<15?'Mittagessen':h<18?'Snack':'Abendessen';
  return db.mealTypes.includes(soll) ? soll : db.mealTypes[0];
}
function renderIntro(){
  const host=$('#introHost'); if(!host) return;
  // Ganz am Anfang nur Erste Schritte und Mahlzeiten, keine Karten voller Nullen
  $('#v-body').classList.toggle('anfang', introAn() && !db.body.some(x=>x.kcal!=null||x.weight!=null||x.water!=null));
  if(!introAn()){ host.innerHTML=''; return; }
  const schritte=[
    {k:'ziel', t:'Kalorienziel berechnen', s:'Fünf kurze Angaben', ok:calorieTarget().kcal!=null},
    {k:'training', t:'Erstes Training starten', s:'Mit fertiger Vorlage oder frei', ok:db.workouts.length>0},
    {k:'essen', t:'Erste Mahlzeit eintragen', s:'Suchen, Barcode scannen oder selbst eingeben', ok:db.body.some(x=>x.meals&&x.meals.length)},
  ];
  const alle=schritte.every(x=>x.ok);
  const haken='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const pfeil='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
  host.innerHTML='<div class="card" id="introCard">'
    + '<h2 class="intro-h">'+(alle?'Alles eingerichtet':'Erste Schritte')+'</h2>'
    + '<p class="intro-p">'+(alle
        ? 'Wiege dich regelmäßig und trag dein Essen ein. Ab '+EMP_MIN_WEIGHTS+' Wiegungen über '+EMP_MIN_SPAN_D+' Tage und '+EMP_MIN_KCAL_DAYS+' Tagen mit Kalorien rechnet die App mit deinem echten Bedarf statt mit einer Schätzung.'
        : 'Training, Essen und Gewicht an einem Ort. Such dir aus, womit du anfängst.')+'</p>'
    + (!alle && nurImBrowser() ? '<p class="intro-note">Leg die App zuerst auf den Homescreen: „Teilen“, dann „Zum Home-Bildschirm“. Einträge aus Safari werden dorthin nicht übernommen.</p>' : '')
    + (alle ? '' : '<ul class="intro-list">'+schritte.map(x=>{
        const innen='<span class="istep-m">'+haken+'</span><span class="istep-t"><b>'+x.t+'</b><span>'+(x.ok?'Erledigt':x.s)+'</span></span>';
        return '<li>'+(x.ok ? '<div class="istep fertig">'+innen+'</div>'
          : '<button class="istep" data-schritt="'+x.k+'">'+innen+'<span class="istep-p">'+pfeil+'</span></button>')+'</li>';
      }).join('')+'</ul>')
    + (alle ? '<button id="introZu" style="width:100%;margin-top:14px">Fertig</button>'
        : '<div class="intro-foot"><button class="link" id="introImp">Backup einspielen</button><button class="link" id="introZu">Ausblenden</button></div>')
    + '</div>';
  const los={ ziel:openStartwerte, training:startTraining, essen:()=>{ curMeal=mahlzeitJetzt(); openFood(); } };
  host.querySelectorAll('[data-schritt]').forEach(b=>b.onclick=()=>los[b.dataset.schritt]());
  $('#introZu').onclick=async()=>{ db.ui.intro='aus'; await Store.save(db); renderIntro(); if(!alle) toast('Wieder anzeigen: Zahnrad oben, dann Hilfe'); };
  const imp=$('#introImp'); if(imp) imp.onclick=()=>$('#impJson').click();
}
$('#introAgain').onclick=async()=>{ db.ui={...(db.ui||{}), intro:'an'}; await Store.save(db); renderIntro(); showView('body'); };

/* ---------------- Viewport / Tastatur ---------------- */
// Haelt --vvh/--vvt auf dem tatsaechlich sichtbaren Bereich, damit Bottom-Sheets
// (Produktsuche, Kalender, Ziele) bei offener Tastatur nicht darunter verschwinden.
function syncViewport(){
  const de=document.documentElement, vv=window.visualViewport;
  if(!vv){ de.style.setProperty('--vvh','100%'); de.style.setProperty('--vvt','0px'); return; }
  de.style.setProperty('--vvh', vv.height+'px');
  de.style.setProperty('--vvt', Math.max(0, vv.offsetTop||0)+'px');
}
if(window.visualViewport){
  window.visualViewport.addEventListener('resize', syncViewport);
  window.visualViewport.addEventListener('scroll', syncViewport);
}
window.addEventListener('orientationchange', function(){ setTimeout(syncViewport,200); });
try{ window.screen.orientation.addEventListener('change', function(){ setTimeout(syncViewport,120); }); }catch(e){}
syncViewport();

/* ---------------- Tageswechsel ---------------- */
function renderToday(){
  const t=$('#today'), d=new Date().toLocaleDateString('de-DE',{weekday:'short',day:'2-digit',month:'2-digit',year:'numeric'});
  t.textContent = d; t.setAttribute('aria-label','Kalender, '+d);
}
// Die App bleibt auf dem Handy oft tagelang im Speicher. Felder, die auf "heute"
// standen, ziehen mit; bewusst gewaehlte Tage und eine laufende Einheit bleiben.
function refreshToday(zurueck){
  const neu = iso(new Date()), alt = TODAY;
  if(neu===alt) return;
  const ae = root.activeElement;
  // Um Mitternacht nicht mitten in eine Eingabe platzen — erst danach nachziehen
  if(zurueck!==true && (foodOv.style.display!=='none' || (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)))) return;
  if(ae && (ae.id==='dayNote' || ae.id==='steps')) ae.blur();        // Notiz noch unter dem alten Tag sichern
  TODAY = neu;
  if($('#bdate').value===alt) $('#bdate').value = neu;
  if($('#wdate').value===alt && !editingSession && !sessionBegonnen()) $('#wdate').value = neu;
  if(calSel===alt) calSel = neu;
  renderToday();
  renderAll();
}

fensterAusstatten();

/* ---------------- Start ---------------- */
(async function init(){
  const saved = await Store.load();
  if(saved){
    const neu = normalizeDb(saved);
    db = neu.db;
    if(neu.skipped){
      keepBroken(JSON.stringify(saved));
      await Store.save(db);
      toast(neu.skipped+' beschädigte Einträge ausgelassen');
    }
  }
  if(migrateHeat()) await Store.save(db);   // alte logbuch.heat.* Schluessel einsammeln
  applyTheme();
  setupPWA();
  renderToday();
  $('#wdate').value = TODAY; $('#bdate').value = TODAY;
  renderAll();
  loadDay();
  if(restoreDraft()) toast('Laufendes Training wiederhergestellt');
  showView('body');
  document.addEventListener('visibilitychange', ()=>{ if(!document.hidden) refreshToday(true); });
  window.addEventListener('pageshow', ()=>refreshToday(true));
  setInterval(refreshToday, 30000);
})();

}
customElements.define('logbuch-app', LogbuchApp);
})();
