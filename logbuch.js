(function(){
// Dunkle Palette, gilt fuer "Auto" und "Dunkel"
const DUNKEL = `  --bg:#1C0D25;
  --card:#311B3D;
  --field:#432A50;
  --line:#543A62;
  --grid:#4B3158;
  --spur:#311B3D;
  --wahl:#6A4E79;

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
  --salt:#F08DB8;`;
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
                --spur --wahl  Umschalter: Schiene und gewählter Knopf
                --blue       Gewicht und Wasser im Diagramm
                --sonne      Zitronengelb für das Wichtigste, Text: --auf-sonne
   Status       --teal    positiv    --ochre  Warnung
                --signal  kritisch, Rekorde, Löschen
   Makros       --mp Protein · --mf Fett · --mc Kohlenhydrate
                --fiber Ballaststoffe · --salt Salz · --vol Trainingsvolumen
   Form         --r  Kartenradius     --ri  Radius für Felder/Buttons
   Schrift      --sans Fließtext      --mono Zahlen (gleiche Schrift)

   Wichtig beim Austausch: Jeder Token, der unten im hellen :host-Block
   steht, muss dort einen Wert haben. DUNKEL überschreibt nur, was sich im
   Dunkelmodus tatsächlich ändert.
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
  --on-accent:#FFFFFF;
  --spur:#DCCDE5;
  --wahl:#FFFFFF;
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

  --r:22px;
  --ri:20px;
  --tap:44px;
  --sans:"Bricolage Grotesque",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
  --mono:var(--sans);
}

/* ---------- Dunkel: automatisch nach Systemeinstellung ---------- */
@media (prefers-color-scheme:dark){
  :host([theme="auto"]){
${DUNKEL}
  }
}

/* ---------- Dunkel: manuell erzwungen ---------- */
:host([theme="dark"]){
${DUNKEL}
}
`;
// Liest einen Token-Wert direkt aus der Palette. Gebraucht fuer Stellen, die
// kein CSS sehen: theme-color-Meta, Web-Manifest, Anti-Flash-Hintergrund.
// ===================================================================
// DESIGNS: vier zur Auswahl. 'markt' ist das Aussehen aus PALETTE_CSS und CSS,
// die anderen legen sich als zweites <style> darueber. Geladen werden nur
// Regeln und Schriften des gewaehlten Designs.
// Neuer Farb-Token? Auch hier in dunkel und hell eintragen.
// ===================================================================
const DESIGN_STANDARD = 'eisen';
const DESIGNS = {
  eisen:{name:'Eisen', satz:'Stahlgrau und Orange, kantig', wort:'Scheibe', form:'scheibe', ecke:2, knopf:2, schriften:['Albert Sans', 'Alumni Sans'],
    dunkel:'--bg:#121417;--card:#1F2328;--field:#2E343B;--line:#3A414A;--grid:#343A42;--ink:#F4F3EF;--ink-60:#B6BBC2;--ink-30:#A0A6AE;--accent:#FF7A2F;--on-accent:#1C0B00;--spur:#1F2328;--wahl:#F4F3EF;--blue:#7DB6FF;--sonne:#FF7A2F;--auf-sonne:#1C0B00;--teal:#5BD07A;--ochre:#FFC93C;--signal:#FF8089;--auf-signal:#2B0006;--mp:#5AA6FF;--mf:#FFC93C;--mc:#5BD07A;--vol:#8B95A1;--fiber:#B8D96C;--salt:#F08DB8;',
    hell:'--bg:#CFD3D7;--card:#FBFBFA;--field:#E4E7EA;--line:#B9BFC5;--grid:#D3D8DC;--ink:#15181B;--ink-60:#414850;--ink-30:#565E66;--accent:#BF3F00;--on-accent:#FFF;--spur:#BBC1C7;--wahl:#15181B;--blue:#1B5FB8;--sonne:#BF3F00;--auf-sonne:#FFF;--teal:#1B7038;--ochre:#7A5200;--signal:#B3122A;--auf-signal:#FFF;--mp:#1F6FD1;--mf:#D79A00;--mc:#2C9449;--vol:#737D88;--fiber:#5F8A1F;--salt:#B0457A;',
    heldDunkel:'--card:#1F2328;--ink:#F4F3EF;--platz:#3A414A;--neutral:#A0A6AE;--teal:#5BD07A;--ochre:#FFC93C;',
    heldHell:'--card:#FBFBFA;--ink:#15181B;--platz:#CDD2D7;--neutral:#737D88;--teal:#1B7038;--ochre:#7A5200;',
    css:`
:host{--sans:"Albert Sans",-apple-system,sans-serif;--hoch:"Alumni Sans","Albert Sans",sans-serif;--r:3px;--ri:3px}
.wrap{padding:0 8px}
header{padding-left:14px;padding-right:8px}
h1{font:800 36px/1 var(--hoch);letter-spacing:-.005em}
.card,.card.compact,.card.meals,.profcard{margin:6px 0;padding:18px 16px}
.card>h2,.cardhead>h2,.cardhead:has(>.hilfe)>h2,#waterCard h2,.mac-t,.meals-head .t{font:700 27px/1 var(--hoch);letter-spacing:.005em}
button,.pill,.chip,.dchip,.pr,.mealgrp-add,.mehrbtn,.rund,.zeile{border-radius:3px}
button{font-weight:700}
.heute h2{font:800 50px/.92 var(--hoch);letter-spacing:-.005em;margin-bottom:10px}
.heute-los{font:800 28px/1 var(--hoch);min-height:62px}
.startbtn.neben{background:var(--field);margin:6px 0;border-radius:3px;font-weight:600}
.seg,.sw-f .seg{border-radius:3px;padding:3px;gap:3px;margin-bottom:6px!important}
.seg button{border-radius:2px;font:700 21px/1 var(--hoch);letter-spacing:.01em}
.seg button[aria-pressed="true"]{background:var(--wahl);color:var(--bg);font-weight:800}
#anPeriod{margin-bottom:6px;gap:3px}#anPeriod .chip{border-radius:3px;font-weight:600}#anPeriod .chip.on{font-weight:700}
.tagwahl b{font:800 26px/1 var(--hoch)}
.held-g{font:800 148px/.72 var(--hoch);letter-spacing:-.015em;color:var(--ink);padding-top:6px}
.held-w{font-weight:600;font-size:15px;line-height:1.35}
.kiste{display:flex;gap:4px;margin:26px 0 14px;position:relative;isolation:isolate}
.kiste::before{content:"";position:absolute;z-index:-1;left:-16px;right:-16px;top:50%;height:8px;margin-top:-4px;background:var(--ink-30)}
.kiste svg{flex:1;min-width:0;height:54px;border-radius:3px}
.mak{gap:14px}.mak b{font:800 38px/.95 var(--hoch);letter-spacing:0}.mak-n{font-weight:600}
.saeule,.goal-bar,.card.compact .goal-bar,.mbar-track{height:12px;border-radius:2px}
.saeule i,.goal-bar i,.mbar-track i{border-radius:2px}
.goal-v{font:600 24px/1 var(--hoch)}.goal-v b{font-weight:800}
.li-t{font-weight:700}
.mealgrp{border-top:1px solid var(--grid);padding:5px 0}.mealgrp:first-child{border-top:0;padding:5px 0}
.mealgrp-toggle{font-weight:600;font-size:17px}.mealgrp-k{font:700 23px/1 var(--hoch)}.meals-head .k{font:700 23px/1 var(--hoch)}
.pr{background:var(--field);color:var(--ink);font-weight:700;padding:3px 8px;font-size:13px}
.leit{border-radius:0;padding:0;font:600 25px/1.08 var(--hoch);letter-spacing:.005em}.leit b{font-weight:800;color:var(--ink)}
#v-an .card>.leit{margin:0 0 18px}
.wsel-w{font:800 66px/.82 var(--hoch);letter-spacing:-.01em}
.stat .v{font:800 38px/.95 var(--hoch);letter-spacing:0}
.chart path{stroke-linejoin:miter;stroke-linecap:butt;stroke-width:4}.chart rect:not(.wgrab){rx:1px}
.legend i{border-radius:2px}
nav button{font-weight:600}nav button[aria-current="page"]{font-weight:700}nav button svg{stroke-width:2;stroke-linejoin:miter;stroke-linecap:square}
:host{--kopf:var(--hoch);--kg:800}
.foodtitle,.term-h,.intro-h,.seitent{font-size:34px;line-height:1;letter-spacing:0}
.cal-head .t{font-size:28px;letter-spacing:0}
.eb-t{font-size:23px;line-height:1.05}
.zielkopf,.atnow-l{font-size:25px;letter-spacing:0}
.pickgrp,.cart-h{font-size:21px}
.sw-erg b{font-size:42px;letter-spacing:0;line-height:1}
.dz b{font-size:23px}
.picksheet{border-radius:0}
.picksheet .seg,.card .seg,.phaseseg{background:var(--field)}
.phaseseg button[aria-pressed="true"]{color:var(--bg)}
.atwrap > .atex{font-size:44px;line-height:.95;letter-spacing:0}
.atnow{border-radius:3px}
.atnow-in input{font:800 42px/1 var(--hoch);font-size:42px!important}
.atrest-v{font:800 42px/.9 var(--hoch)}
.rb-r{font:800 26px/1 var(--hoch)}
.atdur{font:700 21px/1 var(--hoch)}
.atnow-a .at-ok,.atsave,.ds-ok{font:800 25px/1 var(--hoch)}
.ats-v{font-weight:700}
.held-g.lang{font-size:116px}.held-g.sehrlang{font-size:88px}
.w-big{font:800 74px/.8 var(--hoch);letter-spacing:-.005em}
.zielwert b{font:800 64px/.85 var(--hoch);letter-spacing:0}
.ue-g{font:700 22px/1 var(--hoch)}
.macrolegend .ml b{font:700 22px/1 var(--hoch)}
.macrolegend .ml i{border-radius:2px}
.dh-v,.mi-k{font:700 22px/1 var(--hoch)}
.mi-k{white-space:nowrap}
.impic{border-radius:3px}
.te-m,.istep-m{border-radius:3px}
.picksheet .seg{margin-bottom:14px!important}
.picksheet .seg button{font-size:19px;letter-spacing:0;padding:0 4px}
.leit,.ue-g{font-variant-numeric:normal}
.atbar,.atbar i{border-radius:2px}
@media (max-width:359px){.held-g{font-size:116px}.held-g.lang{font-size:96px}.held-g.sehrlang{font-size:72px}}
`},
  klar:{name:'Klar', satz:'Schwarz und Blau, ohne Karten', wort:'Kästchen', form:'strich', ecke:0, knopf:6, schriften:[],
    dunkel:'--bg:#000;--card:#000;--field:#1D1E21;--line:#2C2E32;--grid:#26282C;--ink:#F5F6F7;--ink-60:#A9ADB3;--ink-30:#979CA3;--accent:#5CC4FF;--on-accent:#00202F;--spur:#1D1E21;--wahl:#33363B;--blue:#5CC4FF;--sonne:#5CC4FF;--auf-sonne:#00202F;--teal:#54D69A;--ochre:#FFB84D;--signal:#FF7A70;--auf-signal:#2B0400;--mp:#5CC4FF;--mf:#FFC24D;--mc:#FF8FB8;--vol:#4B8FB8;--fiber:#8BD66B;--salt:#C9A2FF;',
    hell:'--bg:#FFF;--card:#FFF;--field:#F0F2F4;--line:#D9DDE1;--grid:#E3E6E9;--ink:#0B0D0F;--ink-60:#555B62;--ink-30:#646B73;--accent:#0069B8;--on-accent:#FFF;--spur:#F0F2F4;--wahl:#FFF;--blue:#0069B8;--sonne:#0069B8;--auf-sonne:#FFF;--teal:#0B7A4F;--ochre:#8A5300;--signal:#C4261D;--auf-signal:#FFF;--mp:#0A7FD6;--mf:#D98E00;--mc:#D94A80;--vol:#6FA9D1;--fiber:#4E8F2F;--salt:#7D4BC2;',
    heldDunkel:'--card:#000;--ink:#F5F6F7;--platz:#2F3237;--neutral:#8A9098;--teal:#54D69A;--ochre:#FFB84D;',
    heldHell:'--card:#FFF;--ink:#0B0D0F;--platz:#DDE1E5;--neutral:#6B727A;--teal:#0B7A4F;--ochre:#8A5300;',
    css:`
:host{--sans:"Instrument Sans",-apple-system,sans-serif;--r:0px;--ri:12px}
.wrap{padding:0}
header{padding-left:20px;padding-right:10px}
h1{font-weight:700;font-size:24px;letter-spacing:-.025em}
.card,.card.compact,.card.meals,.profcard{margin:0;padding:24px 20px;border-top:1px solid var(--line);border-radius:0}
.view>.card:first-child,.ansub>.card:first-child,#ringCard,#heuteCard{border-top:0}
.card>h2,.cardhead>h2,.cardhead:has(>.hilfe)>h2,#waterCard h2,.mac-t,.meals-head .t{font-weight:600;font-size:18px;letter-spacing:-.01em}
button,.dchip{font-weight:600;border-radius:12px}
.heute{padding-top:16px!important;padding-bottom:12px!important}
.heute h2{font-weight:600;font-size:32px;letter-spacing:-.03em}
.heute p{font-weight:400;font-size:16px;color:var(--ink-60)}
.heute-los{font-size:17px;min-height:54px}
.startbtn.neben{color:var(--accent);margin:0 0 6px;border-radius:0}
.seg,.sw-f .seg{background:none;border-radius:0;padding:0 20px;gap:0;border-bottom:1px solid var(--line);margin-bottom:0!important}
.seg button{border-radius:0;font-weight:500;font-size:16px;min-height:46px;position:relative}
.seg button[aria-pressed="true"]{background:none;font-weight:600;color:var(--ink)}
.seg button[aria-pressed="true"]::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:2px;background:var(--ink)}
#anPeriod{padding:0 14px;margin:0 0 4px}
#anPeriod .chip{border-radius:10px;font-weight:500;min-height:44px}#anPeriod .chip.on{font-weight:600}
.daybar{padding:0 10px;margin:0}
.tagwahl b{font-weight:600;font-size:17px}
#ringCard{padding-top:22px}
.li-s,.tmeta,.heute p,.pill,.held-w{word-spacing:.09em}
.held-g{font-weight:400;font-size:100px;letter-spacing:-.065em;line-height:.8}
.held-w{font-weight:500;font-size:15px;color:var(--ink-60)}
.kiste{display:flex;gap:3px;margin:26px 0 12px}.kiste svg{flex:1;min-width:0;height:14px;border-radius:2px}
.held-s{font-weight:400;color:var(--ink-60)}
.pill{background:none;border:1px solid var(--line);border-radius:10px;font-weight:500;padding:0 14px;min-height:44px}
.mak{gap:20px}.mak-n{font-weight:500;color:var(--ink-60);font-size:14px}.mak b{font-weight:500;font-size:26px}
.saeule,.goal-bar,.card.compact .goal-bar,.mbar-track{height:4px}
.goal-v b{font-weight:600}.li-t,.goal-t{font-weight:600}
.mealgrp{border-top:1px solid var(--grid);padding:5px 0}.mealgrp:first-child{border-top:0;padding:5px 0}
.mealgrp-toggle{font-weight:500;font-size:17px}.mealgrp-k{color:var(--ink-60)}
.mealgrp-add{background:none;color:var(--accent);margin-right:-12px}
.meals .row{margin-top:10px}button.ghost{font-weight:500}
.pr{background:none;padding:0;border-radius:0;color:var(--accent);font-weight:600}
.leit{padding:0;font-size:22px;line-height:1.3;letter-spacing:-.015em}.leit b{font-weight:600}
#v-an .card>.leit{margin:0 0 22px}
.wsel-w{font-weight:400;font-size:52px;letter-spacing:-.055em}
.stat .v{font-weight:500;font-size:28px;letter-spacing:-.035em}.stat .k{font-weight:500;color:var(--ink-60)}
.chart path{stroke-width:2.5}.chart rect:not(.wgrab){rx:2px}
nav button{font-weight:500}nav button[aria-current="page"]{color:var(--ink);font-weight:600}
.picksheet{--card:var(--sheet);border-radius:16px 16px 0 0}
:host([theme="dark"]){--sheet:#141517}
:host([theme="light"]){--sheet:#FFF}
@media (prefers-color-scheme:dark){:host([theme="auto"]){--sheet:#141517}}
@media (prefers-color-scheme:light){:host([theme="auto"]){--sheet:#FFF}}
.seitent{margin:2px 20px 18px;font-size:28px;letter-spacing:-.025em}
.zurueck{margin-left:14px}
button.planneu{width:calc(100% - 40px);margin:12px 20px;background:var(--field)}
#c-rel,#c-rel + .legend{--blue:var(--mf)}
.card .seg,.picksheet .seg{background:var(--field);padding:3px;border:0;border-radius:12px;margin-bottom:12px!important}
.card .seg button,.picksheet .seg button{border-radius:10px;font-size:15px}
.card .seg button[aria-pressed="true"],.picksheet .seg button[aria-pressed="true"]{background:var(--wahl)}
.card .seg button::after,.picksheet .seg button::after{content:none!important}
.phaseseg{padding:3px}
.atov .atsug,.atov .atset,.atov .atnow,.atov .atmehr,.atov .atnav button,.atov .atsave.ghost,.atov .at-add,.atov .atdatum input,.atov .atmenu,.atov .atbar{--card:var(--field)}
.atnow{border-radius:16px}
.atnow-in input{background:var(--bg);font-weight:500}
.atset.done{background:color-mix(in srgb,var(--teal) 16%,var(--bg))}
.held-g.lang{font-size:80px}.held-g.sehrlang{font-size:58px}
.w-big{font-weight:400;font-size:58px;letter-spacing:-.055em}
.zielwert b{font-weight:400;letter-spacing:-.05em}
.resumebar{border-radius:14px}
#v-body.anfang #introCard,#backupHost .card{border-top:0}
.goal-v .ic{vertical-align:-3px}
.aninsight b,.macrolegend .ml b,.wcard .wadd,.atnow-l{font-weight:600}
@media (max-width:359px){.held-g{font-size:84px}.held-g.lang{font-size:66px}.held-g.sehrlang{font-size:48px}}
`},
  garten:{name:'Garten', satz:'Grün und Apricot, weich', wort:'Blatt', form:'blatt', ecke:9, knopf:8, schriften:['Albert Sans'],
    dunkel:'--bg:#0E1C17;--card:#162922;--field:#223B32;--line:#31503F;--grid:#294439;--ink:#F3EDDF;--ink-60:#B9C7BA;--ink-30:#A3B3A6;--accent:#F5B58F;--on-accent:#3A1908;--spur:#162922;--wahl:#31503F;--blue:#9CC7F0;--sonne:#F5B58F;--auf-sonne:#3A1908;--teal:#8FD6A8;--ochre:#F2C46B;--signal:#FF9A8A;--auf-signal:#3A0B04;--mp:#8FD6A8;--mf:#F2C46B;--mc:#EE9C93;--vol:#7FA48C;--fiber:#C6DB7E;--salt:#D3A9DB;',
    hell:'--bg:#DFE8DD;--card:#F6FAF4;--field:#E1EADD;--line:#BFCFBD;--grid:#D3DED0;--ink:#18302A;--ink-60:#48605A;--ink-30:#526963;--accent:#1D5743;--on-accent:#FFF;--spur:#C9D8C8;--wahl:#F6FAF4;--blue:#2B62A0;--sonne:#1D5743;--auf-sonne:#FFF;--teal:#24714B;--ochre:#7D5200;--signal:#B3341F;--auf-signal:#FFF;--mp:#2F8A5B;--mf:#CF8E1B;--mc:#C75B50;--vol:#7FA58E;--fiber:#6B8A22;--salt:#8D5499;',
    heldDunkel:'--card:#24473A;--field:#35604F;--ink:#F8F0DE;--ink-60:#CFDCCB;--platz:#3B6452;--neutral:#CFDCCB;--teal:#A6E6BC;--ochre:#F2C46B;',
    heldHell:'--card:#1D5743;--field:#2E6B55;--ink:#FBF4E4;--ink-60:#CFE0D2;--platz:#3A7560;--neutral:#CFE0D2;--teal:#A6E6BC;--ochre:#F2C46B;--accent:#F8D3B8;--on-accent:#3A1908;--mp:#8FD6A8;--mf:#F2C46B;--mc:#F2A69D;',
    css:`
:host{--sans:"Albert Sans",-apple-system,sans-serif;--serif:Georgia,"Times New Roman",serif;--r:14px;--ri:12px}
.wrap{padding:0 14px}
header{padding-left:20px}
h1{font:400 27px/1 var(--serif);letter-spacing:-.015em}
.card,.card.compact,.card.meals,.profcard{margin:12px 0;padding:22px 20px}
#ringCard,#heuteCard{border-radius:44px 8px 44px 8px;padding:26px 24px}
.card>h2,.cardhead>h2,.cardhead:has(>.hilfe)>h2,#waterCard h2,.mac-t,.meals-head .t{font:400 22px/1.2 var(--serif);letter-spacing:-.01em}
button,.dchip{font-weight:600;border-radius:12px}
.heute h2{font:400 32px/1.12 var(--serif);letter-spacing:-.02em;margin-bottom:10px}
.heute p{font-weight:400;font-size:16px}.heute .heute-z{color:var(--ink-60);font-size:15px}
.heute-los{font-size:17px;min-height:56px;border-radius:24px 6px 24px 6px}
.startbtn.neben{color:var(--ink);text-decoration:underline;text-decoration-color:var(--ink-30);text-underline-offset:5px;font-weight:500}
.seg,.sw-f .seg{border-radius:14px;padding:4px}
.seg button{border-radius:11px;font-weight:500;font-size:16px}
.seg button[aria-pressed="true"]{font-weight:600}
#anPeriod .chip{border-radius:11px;font-weight:500}#anPeriod .chip.on{font-weight:600}
.tagwahl b{font:400 21px/1.1 var(--serif)}
.held-g{font-weight:300;font-size:92px;letter-spacing:-.055em;line-height:.8}
.held-w{font-weight:500;font-size:15px}
.kiste{gap:7px 6px;margin:26px 0 14px}.kiste svg{aspect-ratio:1;border-radius:92% 6% 92% 6%}
.held-s{font-weight:400;color:var(--ink-60)}
.pill{background:none;border:1px solid var(--line);border-radius:12px;font-weight:500;padding:0 14px;min-height:44px}
.mak{gap:16px}.mak-n{font-weight:500;color:var(--ink-60);font-size:14px}.mak b{font-weight:500;font-size:25px}
.saeule,.goal-bar,.card.compact .goal-bar,.mbar-track{height:7px}
.goal-v b{font-weight:600}.li-t,.goal-t{font-weight:600}
.mealgrp-toggle{font-weight:500;font-size:17px}.mealgrp-k{font-weight:500;color:var(--ink-60)}
.mealgrp-add{border-radius:50%}
button.ghost{background:none;border-color:var(--line);font-weight:500}
.pr{background:none;border:1px solid var(--line);color:var(--ink);font-weight:500;border-radius:10px 3px 10px 3px}
.leit{background:none;padding:0;font:400 21px/1.35 var(--serif);letter-spacing:-.01em;color:inherit}:host([theme]) .leit{--ink:inherit;--accent:inherit}.leit b{font:500 .96em var(--sans);color:var(--accent)}
#v-an .card>.leit{margin:0 0 20px}
.wsel-w{font-weight:300;font-size:50px;letter-spacing:-.045em}
.stat .v{font-weight:400;font-size:28px;letter-spacing:-.03em}.stat .k{font-weight:500;color:var(--ink-60)}
.chart path{stroke-width:3}.chart rect:not(.wgrab){rx:5px}
nav button{font-weight:500}nav button[aria-current="page"]{font-weight:600}nav button svg{stroke-width:1.6}
:host{--kopf:var(--serif);--kg:400}
.foodtitle,.term-h,.intro-h,.seitent{font-size:27px;letter-spacing:-.015em}
.cal-head .t{font-size:22px}
.eb-t{font-size:19px}
.zielkopf,.atnow-l{font-size:20px}
.atwrap > .atex{font-size:31px;letter-spacing:-.015em}
.picksheet{border-radius:32px 8px 0 0}
.atnow{border-radius:14px}
.atnow-in input{font-weight:500}
.wcard{border-radius:44px 8px 44px 8px;padding:26px 24px}
.w-big{font-weight:300;font-size:56px;letter-spacing:-.045em}
.held-g.lang{font-size:74px}.held-g.sehrlang{font-size:54px}
.zielwert b{font-weight:300;letter-spacing:-.045em}
.atrest-v{font-weight:500}
.card .ghost,.picksheet .ghost{background:none}
.aninsight b,.macrolegend .ml b,.atnow-a .at-ok{font-weight:600}
.leit b{white-space:nowrap}
@media (max-width:359px){.held-g{font-size:78px}.held-g.lang{font-size:62px}.held-g.sehrlang{font-size:46px}}
`},
  markt:{name:'Markt', satz:'Pflaume und Gelb, rund', wort:'Frucht', form:'frucht', ecke:11, knopf:9, schriften:['Bricolage Grotesque'], css:''},
};
// Gilt fuer alle Designs ausser Markt: Rundungen und Schriften ueber Variablen
const DESIGN_GEMEINSAM = `
:host{--kopf:var(--sans);--kg:600}
.kiste svg path{display:none}
.kiste svg circle{r:60px}
.kiste svg{overflow:hidden}
button,.pill,.chip,.dchip,.pr,.mehrbtn,.rund,.exmenu,.kopfbtn,#today,.zeile,.startbtn,.startbtn.resume,.atsug,.atset,.atrest,.atrest-a button.tiny,.atnow-in input,.atmenu,.atdatum input,.dz,.dz-bild,
input,select,textarea,.toast,.resumebar,.rb-go,.intro-note,.term-b,.missbanner,.missbox,.emptybox,.warnbox,.cal-day,.marke,.scanwrap,.mealgrp-toggle,.exgrp-toggle{border-radius:var(--ri)}
.seg,.card .seg,.picksheet .seg,.phaseseg,.sw-f .seg{border-radius:var(--ri)}
.seg button,.phaseseg button,.sw-f .seg button{border-radius:max(0px,calc(var(--ri) - 2px))}
.foodtitle,.term-h,.intro-h,.seitent,.cal-head .t,.eb-t,.zielkopf,.atex,.atnow-l,.pickgrp,.cart-h,.sw-erg b,.dz b{font-family:var(--kopf);font-weight:var(--kg)}
.dz b{font-weight:max(500,var(--kg))}
.rb-go,.resumebar .rb-go{background:var(--auf-sonne);color:var(--sonne)}
.resumebar.over .rb-go{background:var(--auf-signal);color:var(--signal)}
.atrest-a button.tiny{background:var(--auf-sonne);border-color:var(--auf-sonne);color:var(--sonne)}
.atrest.over .atrest-a button.tiny{background:var(--auf-signal);border-color:var(--auf-signal);color:var(--signal)}
.pickov{background:rgba(0,0,0,.62)}
.phaseseg button[aria-pressed="true"]{font-weight:700}
`;
function designCss(k){
  const d = DESIGNS[k]; if(!d.css) return '';
  const satz = (wirt, a, b) => wirt+'{'+a+'}'+wirt+' .held{'+b+'}';
  const paar = (modus, a, b) => satz(':host([theme="'+modus+'"])', a, b)
    + '@media (prefers-color-scheme:'+modus+'){'+satz(':host([theme="auto"])', a, b)+'}';
  return paar('dark', d.dunkel, d.heldDunkel) + paar('light', d.hell, d.heldHell) + DESIGN_GEMEINSAM + d.css;
}
function tok(name, dark, design){
  const d = DESIGNS[design];
  const block = d.css ? (dark ? d.dunkel : d.hell) : dark ? PALETTE_CSS.slice(PALETTE_CSS.lastIndexOf(":host([theme=\"dark\"])")) : PALETTE_CSS.slice(0, PALETTE_CSS.indexOf("@media"));
  const m = block.match(new RegExp("\\"+name+"\\s*:\\s*([^;]+);"));
  return m ? m[1].trim() : "#000";
}
const CSS = `
:host{display:block;min-height:100vh;background:var(--bg);color:var(--ink);font-family:var(--sans);-webkit-font-smoothing:antialiased;color-scheme:light;--hinweis:30%}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
.wrap{max-width:580px;margin:0 auto}

header .inner{max-width:580px;margin:0 auto;display:flex;justify-content:space-between;align-items:center}
.hint{color:var(--ink-60);margin:8px 0 0}
label.f{display:block;font:550 11px/1 var(--sans);margin:0 0 6px}
input,select,textarea,button{font-family:inherit;font-size:16px;color:var(--ink)}
input[type=number]{font-family:var(--mono);font-variant-numeric:tabular-nums}
.row{display:flex;gap:10px}
.row > *{flex:1;min-width:0}

button.link{background:none;border:0;padding:10px 4px}
.stats{display:grid}
.stat .k{color:var(--ink-60);letter-spacing:0;text-transform:none}
.stat .v{font-family:var(--mono);font-variant-numeric:tabular-nums}
.stat .s{font-family:var(--mono)}

.legend{display:flex;flex-wrap:wrap;margin:10px 0 0;color:var(--ink-60)}
.legend i{display:inline-block}

ul.list{list-style:none;margin:0;padding:0}
ul.list li:first-child{border-top:0}
.li-main{min-width:0;flex:1}
.li-t{font-weight:600}
.li-s{font-family:var(--mono);color:var(--ink-60);margin-top:3px;word-break:break-word}
.li-d{font-family:var(--mono);flex:none;text-align:right}
.cal-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
.cal-grid{display:grid;gap:4px;grid-template-columns:repeat(7,minmax(0,1fr))}
.cal-dow{font:550 11px/1 var(--sans);text-align:center;padding:4px 0 6px}
.cal-day{position:relative;background:var(--field);padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font-family:var(--mono);color:var(--ink);letter-spacing:0}
.cal-day.today{border-color:var(--accent)}
.cal-day.sel{background:var(--accent);color:var(--on-accent);border-color:var(--accent)}
.cal-dots{display:flex;gap:3px}
.cal-dots i{border-radius:50%;display:block}
.cal-sec{border-top:1px solid var(--grid);padding:10px 0}
.cal-sec:first-child{border-top:0;padding-top:0}
.cal-sec:last-child{padding-bottom:0}
.cal-sec-t{font-weight:600;margin-bottom:4px}
.cal-sec .li-s{margin-top:3px}

.view{display:none}.view.on{display:block}
svg.chart{display:block;width:100%;height:auto;overflow:visible}
.empty{text-align:center;padding:24px 0;font-family:var(--mono)}
.toast{position:fixed;left:50%;transform:translateX(-50%);opacity:0;pointer-events:none;transition:opacity .2s;max-width:86vw;text-align:center}
.toast.on{opacity:1}
.toast.on.mit{pointer-events:auto;display:flex;align-items:center;gap:14px}
.toast-zurueck{background:none;border:0;color:inherit;font:inherit;font-weight:800;text-decoration:underline;min-height:44px;padding:0 4px;margin:-12px 0}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}

nav .inner{display:flex;max-width:580px;margin:0 auto}

/* Auf iOS schrumpft bei offener Tastatur nur der visuelle Viewport — position:fixed
   bleibt am Layout-Viewport haengen, das Sheet landet also hinter der Tastatur.
   --vvh/--vvt werden per visualViewport-API gesetzt (siehe syncViewport). */
.pickov{position:fixed;left:0;right:0;top:var(--vvt,0px);height:var(--vvh,100%);z-index:60;display:flex;align-items:flex-end;justify-content:center}
.picksheet{background:var(--card);width:100%;max-width:580px;max-height:94%;display:flex;flex-direction:column}
.picksearch{margin-bottom:10px}
.pickchips{display:flex;flex-wrap:wrap;margin-bottom:10px}
.chip.on{border-color:var(--accent)}
.picklist{overflow-y:auto;flex:1 1 auto;min-height:64px}
/* Titel, Suchfeld und Aktionen bleiben ausserhalb des Scrollbereichs sichtbar */
#foodOv .foodtitle,#foodOv .foodhead,#foodOv .foodacts{flex:0 0 auto}
/* Lange Formulare scrollen im Fenster, nicht die Seite dahinter */
#foodOv .freeform,#foodOv .proddetail{flex:1 1 auto;min-height:0;overflow-y:auto}
.picksheet,.picklist,#foodOv .freeform,#foodOv .proddetail{overscroll-behavior:contain}
/* Essen hinzufuegen fuellt den Bildschirm: oben scheint die Seite sonst blass durch */
#foodOv .picksheet{height:100%;max-height:100%;min-height:0;border-radius:0;padding-top:calc(18px + env(safe-area-inset-top))}
.pickgrp{font:600 11px/1 var(--sans);padding:10px 0 4px}
.pickitem{display:block;width:100%;text-align:left;background:none;border:0;border-top:1px solid var(--grid);color:var(--ink);border-radius:0}
.picknew{width:100%;margin-top:10px}
.pickclose{width:100%;margin-top:6px;text-align:center}
.goal:last-child{margin-bottom:0}
.goal-top{display:flex;justify-content:space-between;align-items:baseline}
.goal-t{font-weight:600}
.goal-v{font-family:var(--mono)}
.goal-v b{color:var(--ink);font-weight:700}
.goal-bar{overflow:hidden}
.goal-bar i{display:block;height:100%;background:var(--accent);transition:width .3s}
.goal-bar i.done{background:var(--teal)}
.foodhead{display:flex;gap:8px;margin-bottom:10px}
.foodhead .picksearch{margin-bottom:0;flex:1}
.prod{border-top:1px solid var(--grid)}
.prod .li-t{font-weight:600;font-size:15px}
.prod .li-s{margin-top:2px}
.scanwrap{position:relative;width:100%;aspect-ratio:4/3;background:#000;overflow:hidden}
.scanvid{width:100%;height:100%;object-fit:cover}
.prodcalc{font-family:var(--mono);font-size:15px}
.prodcalc b{font-size:20px}
.head-right{display:flex;align-items:center}
.calov .picksheet{max-height:94%;overflow-y:auto}
.seg{display:flex;margin-bottom:10px}
.seg button{flex:1;border:0;cursor:pointer}
.lvlrow{margin-bottom:10px}
.manualrow{display:flex;gap:8px;align-items:flex-end;margin-bottom:6px}
.phaseseg{display:flex;border-radius:99px}
.phaseseg button{border:0;cursor:pointer}
.phaserow{display:flex;align-items:center;gap:10px;margin:0 0 14px}
.phaselab{font:600 11px/1 var(--sans);flex:none}
.phaserow .phaseseg{flex:1}
.tmeta{margin:10px 0 2px}
.mealgrp:first-child{border-top:0}
.mealgrp-k{font-family:var(--mono);color:var(--ink);font-weight:500;flex:none}
.mealgrp-sub{font-family:var(--mono);margin-top:3px}
.mi{display:flex;justify-content:space-between;gap:12px;border-top:1px solid var(--grid)}
.mi-main{min-width:0;flex:1}
.mi-t{font-weight:600}
.mi-amt{font-family:var(--mono);margin-top:2px}
.mi-macros{font-family:var(--mono);margin-top:3px}
.mi-side{flex:none;text-align:right}
.mi-k{font-family:var(--mono)}
.mealgrp-head{display:flex;justify-content:space-between;align-items:center;gap:10px}
.mealgrp-toggle{background:none;border:0;color:var(--ink);display:flex;align-items:center;cursor:pointer}
.mealgrp-toggle .chev{color:var(--ink-30);display:inline-block;text-align:center}
.mealgrp-right{display:flex;align-items:center;gap:12px;flex:none}
.mealgrp-add{cursor:pointer}
.mi-empty{font-size:12.5px;color:var(--ink-30);padding:9px 0}
.askinput{font-size:16px}
.exmenu{font-size:18px;line-height:1;padding:0;cursor:pointer}
.exmenu:active{background:var(--field)}
.exed-groups{margin-top:2px}
.exed-info{margin-top:10px}
.scanreticle{position:absolute;top:14%;bottom:14%;left:10%;right:10%;border:2px solid rgba(255,255,255,.5);border-radius:12px;pointer-events:none}
.scanline{position:absolute;left:-2px;right:-2px;top:50%;height:2px;background:var(--sonne);box-shadow:0 1px 8px rgba(0,0,0,.5)}
/* Hinweis, wenn zu lange kein Backup gezogen wurde */
.warnbox{color:var(--signal)!important}
/* Einheitliche Leerzustaende: sagen was fehlt UND was zu tun ist */
.emptybox{text-align:center}
.eb-s{line-height:1.45;margin-top:6px;max-width:34ch;margin-left:auto;margin-right:auto}
.card.compact .emptybox{padding:14px 12px}

.missbox{text-align:center}
.miss-t{font-weight:650;font-size:15px;margin-bottom:4px}
.miss-s{font-size:12.5px;color:var(--ink-60);line-height:1.5}
.miss-code{font-family:var(--mono);font-size:14px;color:var(--ink);margin-top:8px;letter-spacing:.04em}
.missbanner{margin:8px 0}
.wsel{display:flex;align-items:baseline;gap:10px;margin-bottom:8px;min-height:24px;flex-wrap:wrap}
.wsel-w{font-family:var(--mono)}
.wsel-d{font-family:var(--mono)}
.wchart .wgrab{cursor:ew-resize}
.foodacts{display:flex;gap:8px;margin:0 0 10px}
.foodacts button{flex:1}
.foodcart{border-top:1px solid var(--line);margin-top:10px;padding-top:10px}
.cart-h{font:600 11px/1 var(--sans);margin-bottom:8px}
.cart-i{display:flex;align-items:center;gap:10px;padding:5px 0}
.cart-t{flex:1;min-width:0;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cart-k{font-family:var(--mono);color:var(--ink-60);flex:none}
.cart-x{flex:none;padding:2px 4px}
.cart-sum{font-family:var(--mono);color:var(--ink);font-weight:500;margin-top:8px;text-align:right}
.card.compact .goal:last-child{margin-bottom:0}
.card.compact .pickgrp{padding:9px 0 5px}
.card.compact .empty{padding:10px 0}
.ff-hint{font-size:11.5px;color:var(--ink-60);margin-top:14px}
.ff-calc{font-family:var(--mono);font-size:14px;margin-top:10px;color:var(--ink-60)}
.ff-calc b{color:var(--ink);font-weight:500}
.ff-sizes{margin-top:6px}
.tellerbox{background:var(--field);border-radius:var(--ri);padding:12px;margin:10px 0}
.tellerbox button,.teller .chip{min-height:var(--tap)}
.tellerbox button{width:100%;margin-top:8px}

.ff-unit{margin-bottom:4px}
.ff-gml>label.f,.ff-piece>label.f{margin-top:8px}
ul.list li.exgrp-head{display:block;border-top:1px solid var(--grid);padding:0}
ul.list li.exgrp-head:first-child{border-top:0}
.exgrp-toggle{background:none;border:0;padding:0;width:100%;text-align:left;color:var(--ink);display:flex;align-items:center;gap:8px;cursor:pointer}
.exgrp-toggle .chev{color:var(--ink-30);font-size:11px;text-align:center;display:inline-block}
.exgrp-n{font-family:var(--mono);margin-left:auto}
.wchart{touch-action:pan-y;-webkit-user-select:none;user-select:none;cursor:ew-resize}
.profcard.flash{border-color:var(--accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 22%,transparent);transition:box-shadow .3s,border-color .3s}
.tmeta .tofix{padding:0;font-size:inherit;text-align:left;color:var(--accent);font-weight:600;text-decoration:underline;text-underline-offset:2px}
.profrow{display:flex;align-items:center;flex-wrap:wrap}
.profrow:last-of-type{margin-bottom:0}
.proflab{font:550 11px/1 var(--sans);flex:none}
.profrow .phaseseg{margin-left:auto}
.profnum{text-align:center;font-family:var(--mono)}
.profunit{font-family:var(--mono);flex:none}
.aninsight{margin-top:12px}
.aninsight b{color:var(--ink)}
.mbar:last-child{margin-bottom:0}
.mbar-top{display:flex;justify-content:space-between}
.mbar-top span:first-child{font-weight:600}
.mbar-v{font-family:var(--mono);color:var(--ink-60)}
.mbar-track{overflow:hidden}
.mbar-track i{display:block;height:100%;background:var(--vol)}
.macrolegend .ml{display:flex;align-items:center;gap:8px;margin-bottom:9px}
.macrolegend .ml:last-child{margin-bottom:0}
.macrolegend .ml span{font-family:var(--mono);margin-left:auto;font-size:14px;color:var(--ink-60);padding-left:6px}

/* ---- Körper-Dashboard (Prototyp-Layout) ---- */
.w-big{font-family:var(--mono)}
.w-big span{font-size:12px;color:var(--ink-30)}
.w-delta{font-family:var(--mono)}
.w-delta.gut{color:var(--teal)}
.w-delta.weg{color:var(--ochre)}
.w-sub{font-family:var(--mono)}
.w-spark{display:block}
.mac-head{display:flex;align-items:center;justify-content:space-between}
.mac-t{font:650 14px var(--sans)}
.pill{display:inline-flex;cursor:pointer}
.bar{margin-bottom:11px}
.bar:last-child{margin-bottom:0}
.bar-top{display:flex;justify-content:space-between}
.bar-top .k{font-weight:600}
.bar-top .v{font-family:var(--mono);color:var(--ink-60)}
.bar-top .v b{color:var(--ink);font-weight:600}
.track{overflow:hidden}
.track i{display:block;height:100%}
.more{width:100%;background:none;border:0;cursor:pointer}
.extra .bar{margin:11px 0}
.tmeta{font-family:var(--mono);margin-top:10px}
.meals-head{display:flex;align-items:center;justify-content:space-between}
.meals-head .t{font:650 15px var(--sans)}
.meals-head .k{font-family:var(--mono)}
.meals .row button,#v-data .row button{padding:12px 6px;font-size:14px}
.card.meals .list{margin:0;padding:0;list-style:none}
.mealgrp-add{display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:99px;background:var(--field);color:var(--ink);line-height:1;padding:0;flex:none}

.toast{z-index:95}

/* Karten-Ueberschriften */
.card > h2{font:650 15px/1.25 var(--sans);letter-spacing:-.01em;text-transform:none;color:var(--ink)}
.cardhead{display:flex;align-items:center;justify-content:space-between;gap:10px}
/* Daten: Uebersicht + Import */
.improw{display:flex;align-items:center;gap:12px;border-top:1px solid var(--grid)}
.improw:first-of-type{border-top:0;padding-top:2px}
.impic{flex:none;display:flex;align-items:center;justify-content:center}
.impmain{flex:1;min-width:0}
.impt{font-weight:600}
.imps{margin-top:2px}
.improw button{flex:none}

/* Ziel-Sheet */
#goalOv .picksheet{max-height:94%;overflow-y:auto}
#goalOv .phaserow{margin:2px 0 14px}
.goalmeta{font-family:var(--mono);font-size:11.5px;color:var(--ink-30);margin-top:10px}

/* Trefferflaechen: mindestens --tap (44 px, Apples Mindestmass) */
/* --- Pills, Chips, Segmente --- */
.pill{align-items:center}
.chip{display:inline-flex;align-items:center}
.pickchips{gap:8px}
.more{padding:13px 8px;min-height:var(--tap)}

/* --- Listen und Auswahl --- */
.pickitem{padding:13px 4px;min-height:52px}
.improw{padding:2px 0 0}

/* --- Mahlzeiten --- */
.mealgrp-toggle{min-height:var(--tap);padding:2px 0}
.mealgrp-toggle .chev{font-size:13px}
.mealgrp-add{font-size:21px}
.mi-side .link{display:block;margin-top:0;padding:9px 0;min-height:38px}

/* --- Warenkorb der Produktsuche --- */
button.link.cart-x{padding:10px 12px;min-height:var(--tap);font-size:15px}

/* ===================================================================
   TRAINING: Startknopf und Vollbild
   =================================================================== */
/* --- Startknopf: der wichtigste Knopf der App --- */
.startbtn{width:100%;display:flex;align-items:center;justify-content:center;padding:16px 18px;flex-direction:column;gap:0}
/* --- Aktiver Trainingsmodus: eigener Vollbildmodus --- */
.atov{
  position:fixed;left:0;right:0;top:var(--vvt,0px);height:var(--vvh,100%);
  z-index:70;background:var(--bg);display:flex;flex-direction:column;overflow-x:hidden
}
.atwrap{
  width:100%;max-width:580px;margin:0 auto;flex:1;min-height:0;
  display:flex;flex-direction:column;
  padding:calc(12px + env(safe-area-inset-top)) 16px calc(12px + env(safe-area-inset-bottom))
}
.athead{display:flex;align-items:center;justify-content:space-between;flex:none}
.atcount{font:600 11px/1 var(--sans)}
.atdur{font-family:var(--mono);font-variant-numeric:tabular-nums;margin-left:auto;margin-right:12px}
.atbar{overflow:hidden;margin:10px 0 6px;flex:none}
.atbar i{display:block;height:100%;background:var(--ink);transition:width .25s}
.atprog{font-family:var(--mono);flex:none}
.atbody{flex:1;min-height:0;overflow-y:auto;padding:12px 0 4px}

.atex{margin-bottom:6px}
.atref{font-family:var(--mono);color:var(--ink-60);line-height:1.5}
.atsug{margin-top:10px;font-family:var(--mono);color:var(--ink);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:nowrap}
.atsets{margin:14px 0 0}
.atset{display:flex;align-items:center;gap:10px;margin-bottom:7px;cursor:pointer}
.atset.done{border-color:color-mix(in srgb,var(--teal) 35%,var(--line))}
.ats-n{font-family:var(--mono);width:22px;flex:none}
.ats-v{font-family:var(--mono);flex:1}
.ats-c{color:var(--teal);font-weight:700;flex:none}

.atnow{margin-top:16px}
.atnow-l{font:600 11px/1 var(--sans);margin-bottom:10px}
.atnow-in{display:flex;gap:9px}
.atnow-in label{flex:1;display:block}
.atnow-in span{display:block;font:550 11px/1 var(--sans);margin-bottom:5px}
.atnow-in input{font-family:var(--mono);text-align:center}
.atnow-a{display:flex;gap:9px;margin-top:12px}
.atnow-a .at-warm{flex:0 0 auto}
.atnow-a .at-ok{flex:1}

.atrest{flex:none;margin-top:10px}
.atrest.over{border-color:var(--signal)}
.atrest-l{font:600 11px/1 var(--sans)}
.atrest-v{font-family:var(--mono);font-variant-numeric:tabular-nums}
.atrest-a{display:flex;justify-content:center}

.atnav{display:flex;gap:9px;margin-top:10px;flex:none}
.atsave{width:100%;margin-top:9px;flex:none;min-height:52px}

/* --- Fortsetzen-Leiste ueber der Navigation --- */
.resumebar{position:fixed;z-index:45;display:flex;align-items:center;gap:10px;max-width:560px;margin:0 auto}
.rb-dot{width:8px;height:8px;border-radius:50%;flex:none;opacity:.9}
.rb-t{flex:1;min-width:0}
.rb-r{font-family:var(--mono);font-variant-numeric:tabular-nums;flex:none}
.rb-go{flex:none;border:0;font-weight:700}
/* --- Tagebuch: Wasser, Umfaenge und Notiz kompakt in einer Karte --- */
.drow-h{display:flex;justify-content:space-between;gap:10px}
.dh-v{font-family:var(--mono)}
.dh-s{font-family:var(--mono);line-height:1.45}
.dchips{display:flex}
/* Waehrend getippt wird, ist Speichern gesperrt — sichtbar, damit der
   ausgegraute Knopf nicht wie ein Fehler wirkt. */
:host([typing="1"]) #saveW,
:host([typing="1"]) .atsave{opacity:.4;filter:grayscale(.5)}

/* ===================================================================
   EINSTIEG: Erste Schritte, Begriffe, Startwerte
   =================================================================== */
/* Kleines Zeichen, volle Trefferflaeche ueber ::after */
.hilfe{position:relative;flex:none;display:inline-flex;align-items:center;justify-content:center;
  width:20px;height:20px;min-height:0;padding:0;border:0;background:none;color:var(--ink-60);border-radius:50%}
.hilfe svg{width:18px;height:18px;display:block}
.hilfe::after{content:"";position:absolute;inset:-12px}
.stat:has(.hilfe){position:relative}
.atex .hilfe.anl{display:inline-flex;vertical-align:middle;margin-left:10px}
.exsub .li-d{display:flex;align-items:center;gap:14px}
#foodOv.sucht .foodtitle,#foodOv.sucht .foodacts,#foodOv.sucht .tellerbox{display:none!important}
/* iOS blendet den obersten Rand weich aus: die Suche beginnt darunter */
#foodOv.sucht .picksheet{padding-top:calc(26px + env(safe-area-inset-top));padding-bottom:4px}
#foodOv.sucht .prodq{border:2px solid var(--accent)}
/* Treffer als Karten, Kalorien und Eiweiss farbig */
#foodOv .pickitem.prod{background:var(--field);border:0;border-radius:var(--ri,12px);margin:0 0 6px;padding:9px 12px}
#foodOv.sucht .prodlist>button.prod:first-of-type{background:color-mix(in srgb,var(--accent) 18%,var(--field));box-shadow:inset 4px 0 0 var(--accent)}
#foodOv .prod .li-s{display:flex;align-items:center;gap:6px;margin-top:4px;white-space:nowrap;overflow:hidden}
#foodOv .prod .li-s b{flex:none;border-radius:99px;padding:1px 8px;font-weight:700}
#foodOv .prod .li-s span{overflow:hidden;text-overflow:ellipsis}
#foodOv .prod .pk{background:var(--card);color:var(--ink)}
#foodOv .prod .pp{background:color-mix(in srgb,var(--teal) 30%,transparent);color:var(--ink)}
#foodOv.sucht .prod{min-height:0}
#foodOv.sucht .prod .li-t{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#foodOv.sucht .foodclose{min-height:34px;margin:0;padding:4px}
.suchmehr{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:14px 0}
.suchmehr span{width:100%;color:var(--ink-60);font-size:14px}
.anl-b{display:flex;gap:10px;margin-top:12px}
.anl-b figure{flex:1;margin:0;background:var(--field);border-radius:var(--ri);color:var(--ink);text-align:center;font-size:13px;padding:6px}
.anl-b svg{width:100%;height:auto;display:block}
.anl-t{line-height:1.45}
#anlOv .picksheet{overflow-y:auto}
.stat .hilfe{position:absolute}
#splits .emptybox{margin-bottom:10px}

.intro-h{margin:0 0 4px}
.intro-p{line-height:1.5;color:var(--ink-60);margin:0;text-wrap:pretty}
.intro-note{margin:12px 0 0}
.intro-list{list-style:none;margin:12px 0 0;padding:0}
.intro-list li{border-top:1px solid var(--grid)}
.intro-list li:first-child{border-top:0}
.istep{display:flex;align-items:center;gap:12px;width:100%;min-height:60px;padding:10px 0;
  background:none;border:0;border-radius:var(--ri);color:var(--ink);text-align:left;font-weight:400;letter-spacing:0}
.istep-m{flex:none;border-radius:50%;border:1.5px solid var(--ink-30);display:flex;align-items:center;justify-content:center;color:transparent}
.istep-m svg{width:15px;height:15px}
.istep.fertig .istep-m{background:var(--teal);border-color:var(--teal);color:var(--card)}
.istep-t{flex:1;min-width:0}
.istep-t b{display:block;font-weight:600;line-height:1.3}
.istep-t span{display:block;line-height:1.4;color:var(--ink-60);margin-top:2px}
.istep.fertig b{color:var(--ink-60);font-weight:500}
.istep-p{flex:none;color:var(--ink-60)}
.istep-p svg{width:18px;height:18px;display:block}
.intro-foot{display:flex;justify-content:space-between;gap:12px;border-top:1px solid var(--grid);padding-top:4px;margin-top:4px}
.intro-foot button.link{min-height:var(--tap)}

/* Begriffe liegen auch ueber dem Vollbild-Training (z-index 70) */
#termOv{z-index:90}
.pickov.ueber,#notizOv{z-index:80}
.pickov.frage{z-index:90}
#kreatinCard{display:flex;justify-content:flex-end;margin-top:12px}
/* rueckt in die freie rechte Haelfte der Legende, kostet so kaum Hoehe */
#ringInhalt:has(.held-s) + #kreatinCard{margin-top:-22px}
#kreatinCard button{min-height:44px;font-size:15px;margin:0;padding:0 16px}
.pa-inhalt{overflow-y:auto;flex:1 1 auto;min-height:0;overscroll-behavior:contain;touch-action:pan-y}
.pa-inhalt>.pickitem{width:100%}
.pa-fuss{flex:none;margin-top:12px}
.pa-inhalt .pa-warum{margin:0 0 14px}
.pa-z{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:56px;border-top:1px solid var(--line)}
.pa-st{display:flex;align-items:center;gap:8px;flex:none}
.pa-st b{min-width:22px;text-align:center;font:700 19px/1 var(--sans)}
.pa-ex{flex:1;min-width:0;display:block;text-align:left;background:none;border:0;padding:8px 0;margin:0;color:var(--ink)}
.pa-ex span{display:block}
.pa-kg{width:96px;flex:none}
.pa-wz{display:flex;align-items:center;gap:10px}
.pa-inhalt{overflow-x:hidden;padding-right:6px}
.pa-inhalt .hilfe.anl{flex:none;width:44px;height:44px;margin:0;display:inline-flex;align-items:center;justify-content:center}
.pa-inhalt .hilfe.anl svg{width:26px;height:26px}
.pa-wz>.pa-w{flex:1;min-width:0;display:flex;align-items:center;gap:12px}
.pa-nr{display:inline-flex;align-items:center;justify-content:center;flex:none;width:30px;height:30px;border-radius:99px;border:2px solid var(--line);font:700 16px/1 var(--sans)}
.pa-w[aria-pressed="true"] .pa-nr{background:var(--accent);border-color:var(--accent);color:var(--bg)}
.goal-seg{display:flex;gap:4px;margin-top:8px}
.goal-seg i{flex:1;height:10px;border-radius:3px;background:var(--ink-30)}
.goal-leg{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:8px;font:500 13px/1.3 var(--sans);color:var(--ink-60)}
.goal-leg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px}
.tagart{margin-bottom:12px}
.atwrap.hx{gap:12px}
.hx-name{margin:0;text-align:center}
.hx-mitte{flex:1;min-height:0;overflow-y:auto}
.hx-zentral{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:6px}
.hx-gesamt{font:700 72px/1 var(--sans);font-variant-numeric:tabular-nums;text-align:center}
.hx-was{font:700 32px/1.15 var(--sans);margin-top:14px}
.hx-ziel{font:500 22px/1.3 var(--sans)}
.hx-station{font:500 18px/1.3 var(--sans);font-variant-numeric:tabular-nums;color:var(--ink-60)}
.hx-gross{width:100%;min-height:96px;font-size:28px;flex:none}
.hx-liste{list-style:none;margin:12px 0 0;padding:0}
.hx-liste li{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-top:1px solid var(--ink-30);font-variant-numeric:tabular-nums}
.hx-liste small{color:var(--ink-60)}
.heute{display:flex;flex-direction:column;align-items:flex-start;gap:4px;width:100%;text-align:left;padding:16px;border:0;border-radius:var(--r);background:var(--field);color:var(--ink);box-shadow:inset 4px 0 0 var(--f)}
.heute b{font:800 30px/1.1 var(--hoch,var(--sans))}
.heute-k{font:600 13px/1.3 var(--sans);color:var(--ink-60)}
.heute-los{align-self:stretch;margin-top:10px;padding:14px;border-radius:var(--ri);background:var(--sonne,var(--accent));color:var(--auf-sonne,var(--on-accent));font:800 20px/1.2 var(--sans);text-align:center}
.kacheln4{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.kachel4{display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:4px;min-height:84px;padding:12px 14px;border:0;border-radius:var(--r);background:var(--field);color:var(--ink);text-align:left;box-shadow:inset 4px 0 0 var(--f)}
.kachel4 b{font:800 24px/1.1 var(--hoch,var(--sans))}
.kachel4 span{font:500 13px/1.3 var(--sans);color:var(--ink-60)}
.karte{position:relative;flex:1;min-height:180px;overflow:hidden;border-radius:var(--r);background:var(--field);margin-top:10px}
.karte img{position:absolute;width:256px;height:256px;max-width:none}
.karte svg{position:absolute;inset:0;width:100%;height:100%}
.karte polyline{fill:none;stroke:var(--accent);stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
.karte circle{fill:var(--accent);stroke:#fff;stroke-width:3}
.karte .osm{position:absolute;right:0;bottom:0;font-size:11px;padding:2px 6px;background:#fffc;color:#222}
.lau-status:empty{display:none}
.lau-werte{display:flex;justify-content:space-around;text-align:center;flex:none;margin:6px 0}
.lau-werte b{display:block;font:700 26px/1.2 var(--sans);font-variant-numeric:tabular-nums}
.lau-werte span{font-size:13px;color:var(--ink-60)}
.lau-splits{max-height:24%;overflow-y:auto;flex:none}
#termOv .picksheet,#startwertOv .picksheet{overflow-y:auto}
#termOv .picksheet > *,#startwertOv .picksheet > *{flex-shrink:0}
.term-h{margin:0 0 8px}
.term-p{line-height:1.55;margin:0 0 10px;color:var(--ink);text-wrap:pretty}
.term-b{margin:0 0 14px}

.sw-f{margin-top:14px}
.sw-l{display:block;font:600 13px/1.3 var(--sans);color:var(--ink);margin:0 0 6px}
.sw-f .seg{margin-bottom:0}
.sw-f .seg button:focus-visible{outline-offset:-3px}
.sw-row{display:flex;gap:10px}
.sw-row > div{flex:1;min-width:0}
.sw-row input{font-family:var(--mono);text-align:center}
.sw-erg{min-height:62px;margin:16px 0 12px;line-height:1.5;color:var(--ink-60)}
.sw-erg b{display:block;color:var(--ink);letter-spacing:-.02em}
.sw-erg .warn{color:var(--signal)}

.atnow-in .atf{flex:1}
.atnow-in .atf-l span{margin:0}
.atnow-in .atf-l .hilfe::after{inset:-16px -12px -6px}
.atwrap .anfang{font:400 13px/1.5 var(--sans);color:var(--ink-60);margin-top:6px}
::placeholder{color:var(--ink-30);opacity:1}
.cardhead > h2{margin:0;font:650 15px/1.25 var(--sans);letter-spacing:-.01em}
/* Trefferflaechen */
.mealgrp-add,.wadd{width:var(--tap);height:var(--tap);min-height:var(--tap)}
.rb-go{min-height:var(--tap)}
/* Gewichtskarte: ganz antippbar, das Plus zeigt es */
.wcard{position:relative;cursor:pointer}
.wcard .lab{letter-spacing:0;text-transform:none}
.wadd{position:absolute;top:4px;right:4px;padding:0;border:0;background:none;color:var(--accent);
  display:flex;align-items:center;justify-content:center}
.wadd svg{width:22px;height:22px}
.mealgrp-offen{display:block;color:var(--ochre)!important;font-weight:600!important;text-align:left}
.mealgrp-offen[data-vortag]{color:var(--accent)!important}
.li-mehr{padding:0!important}
.li-mehr .more{margin:0}
.cal-day.sel .cal-dots i{background:var(--on-accent)!important}
/* Aktives Training */
div.atset{cursor:default}
button.atset{width:100%;color:var(--ink);text-align:left;font-weight:400;letter-spacing:0}
.atrest{text-align:left}
.atrest-z{display:flex;align-items:center;justify-content:space-between;gap:6px 10px;flex-wrap:wrap}
.atrest-v{line-height:1;margin:4px 0 0}
.atrest-a{gap:6px;flex-wrap:nowrap}
.picksheet:focus,.atwrap:focus{outline:none}
/* Kein leeres Feld bei ungerader Anzahl */
.stats > .stat:last-child:nth-child(odd){grid-column:1/-1}
/* Schmale Geraete */
.profrow .profnum{padding-left:4px;padding-right:4px;width:62px}
.cal-day{width:100%;min-width:0;aspect-ratio:auto}
.macrolegend b,.macrolegend span{white-space:nowrap}
.toast{width:max-content}
@media (max-width:359px){
  .macrolegend .ml{gap:5px}
  }

/* ===================================================================
   MARKT (12/26): das Aussehen der App
   Große runde Farbflächen, eine kräftige Schrift, Pillenknöpfe.
   Legt Form und Schriftgrößen aller Bausteine fest.
   =================================================================== */
:host{font-size:16px;line-height:1.35;font-variant-numeric:tabular-nums;
  --nav-u:max(4px,min(env(safe-area-inset-bottom),max(16px,env(safe-area-inset-bottom) - 14px)));--nav-h:calc(51px + var(--nav-u));
  padding-bottom:calc(var(--nav-h) + 16px)}
.wrap{padding:0 12px}
.ic{width:20px;height:20px;flex:none;display:inline-block;vertical-align:-4px}
/* Browser-eigene Zeichen (Datumsfeld, Rollbalken) folgen dem Modus */
:host([theme="dark"]){color-scheme:dark;--hinweis:14%}
@media (prefers-color-scheme:dark){:host([theme="auto"]){color-scheme:dark;--hinweis:14%}}
::selection{background:var(--sonne);color:var(--auf-sonne)}

/* --- Flächen mit eigener Farbwelt: Token lokal umgesetzt --- */
.held{--card:#FFD12E;--ink:#2B1236;--platz:#DDAE0C;--blatt:#2B1236;--neutral:#7A4B8E;--teal:#0E5429;--ochre:#6B3300}
@media (prefers-color-scheme:dark){
  :host([theme="auto"]) .held{--card:#4A2A5B;--ink:#FFE27A;--platz:#6B4480;--blatt:#FFE27A;--neutral:#C9A6DC;--teal:#5FD08B;--ochre:#FFB04A}
}
:host([theme="dark"]) .held{--card:#4A2A5B;--ink:#FFE27A;--platz:#6B4480;--blatt:#FFE27A;--neutral:#C9A6DC;--teal:#5FD08B;--ochre:#FFB04A}

/* --- Kopfzeile --- */
header{position:sticky;top:0;z-index:20;background:var(--bg);border:0;backdrop-filter:none;-webkit-backdrop-filter:none;padding:calc(8px + env(safe-area-inset-top)) 12px 6px 18px}
h1{margin:0;cursor:pointer;white-space:nowrap;font:800 26px/1 var(--sans);letter-spacing:-.03em}
h1::before{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--accent);margin-right:8px;vertical-align:1px;content:none}
/* --- Karten und Überschriften --- */
.card,.card.compact,.card.meals,.profcard{background:var(--card);color:var(--ink);border:0;border-radius:var(--r);box-shadow:none;padding:20px 18px;margin:10px 0}
.view > .card:first-child,.ansub > .card:first-child{margin-top:0}
.card > h2,.cardhead > h2,.cardhead:has(> .hilfe) > h2,#waterCard h2,.mac-t,.meals-head .t{font:800 20px/1.2 var(--sans);letter-spacing:-.02em;color:var(--ink)}
.card > h2,.card.compact > h2,.profcard > h2{margin:0 0 14px}
.card > h2:has(+ ul.list){margin-bottom:4px}
.cardhead,.mac-head{margin:0 0 14px}
.cardhead > button:not(.hilfe),.mac-head > button{margin-top:-11px;margin-bottom:-11px}
.cardhead:has(> button:not(.link,.hilfe)),.mac-head{margin-bottom:24px}
/* Zeilen bringen unten eigenen Abstand mit */
.card > ul.list:last-child,#wlist:has(+ [style*="none"]){margin-bottom:-10px}
.meals-head{padding:0 0 4px}
.meals-head .k{font-size:15px;color:var(--ink-60)}
#ringCard{margin-top:0}
.chev{color:var(--ink-60);display:inline-flex}
.hint{font-size:14px;line-height:1.45}
#profHint,.imps{font-size:14px;color:var(--ink-60)}
.pickgrp,.cart-h,.atnow-l,.atrest-l,.atcount,label.f,.phaselab,.proflab,.cal-dow,.atnow-in span,.pr{font-family:var(--sans);font-weight:600;font-size:14px;line-height:1.2;letter-spacing:0;text-transform:none;color:var(--ink-60)}
.pickgrp{color:var(--ink);font-weight:800;font-size:16px}
.proflab,.phaselab{color:var(--ink);font-size:16px}
.pr{display:inline-block;background:var(--field);color:var(--ink);border-radius:99px;padding:3px 10px}
/* --- Knöpfe --- */
button{cursor:pointer;border:1px solid var(--accent);background:var(--accent);color:var(--on-accent);border-radius:99px;font-weight:800;letter-spacing:0;min-height:48px;padding:12px 20px;line-height:1.2}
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
.dchips{gap:8px;flex-wrap:nowrap}
.dchip{padding:0 6px;display:inline-flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0}
.more{font:600 15px/1.2 var(--sans);color:var(--ink-60);margin-top:6px}
.exmenu{border:0;background:var(--field);border-radius:99px;width:46px;height:44px;color:var(--ink);display:inline-flex;align-items:center;justify-content:center}
#wipe{border-color:transparent!important}

/* --- Felder --- */
/* iOS zoomt beim Antippen in jedes Feld unter 16 px hinein und bleibt dort.
   !important, weil Einzelregeln kleinere Werte setzen. */
input,select,textarea{width:100%;appearance:none;font-size:16px!important;background:var(--field);border:2px solid transparent;border-radius:24px;min-height:48px;padding:11px 16px}
input:focus,select:focus,textarea:focus{outline:none;border-color:var(--blue);box-shadow:none}
.profnum{width:76px;min-height:48px;padding:8px;font-size:16px;font-weight:600}
#pAge ~ .proflab{margin-left:4px!important}
.profunit{font-size:15px;color:var(--ink-60)}

/* --- Umschalter --- */
.seg,.sw-f .seg{background:var(--spur);border:0;border-radius:99px;padding:5px;gap:2px;overflow:visible}
.card .seg,.picksheet .seg,.phaseseg,.sw-f .seg{background:var(--field);border:0;padding:4px}
.seg button,.sw-f .seg button,.phaseseg button{background:none;border-radius:99px;color:var(--ink-60);font:600 15px/1.1 var(--sans);min-height:44px;padding:0 12px}
.phaserow .phaseseg button{flex:1;font-size:15px;padding:0 6px}
.seg button[aria-pressed="true"],.phaseseg button[aria-pressed="true"]{background:var(--wahl);color:var(--ink);font-weight:800}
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
/* --- Startseite: Makros --- */
.mak{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.saeule{height:10px;border-radius:99px;background:var(--field);overflow:hidden;margin:8px 0}
.saeule i{display:block;height:100%;border-radius:99px;transition:width .45s cubic-bezier(.16,1,.3,1)}
.mak b{font-size:24px;font-weight:800;letter-spacing:-.02em;line-height:1.1}
.mak-n{font-size:13px;line-height:1.3;font-weight:600;margin-bottom:2px}
.mak-s{font-size:14px;line-height:1.3;color:var(--ink-60)}
.mak-m{color:var(--ink);font-weight:800}
.tmeta,.tbasis{font-size:13px;color:var(--ink-60);text-align:left}
.extra{border:0;margin:0;padding-top:6px}
.bar-top,.mbar-top{font-size:15px;align-items:center;margin-bottom:6px}
.track,.track.sm,.goal-bar,.card.compact .goal-bar,.mbar-track,.atbar{height:10px;border-radius:99px;background:var(--field)}
.track i,.goal-bar i,.mbar-track i,.atbar i{border-radius:99px}
/* --- Startseite: Gewicht --- */
.wcard{--blue:var(--ink)}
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
.dh-v{font-size:16px;color:var(--ink)}
.dh-s{font-size:14px;color:var(--ink-60)}

/* --- Navigation: flache Leiste, fest am unteren Rand --- */
/* Die Flaeche reicht hinter den Home-Strich. Er liegt in den unteren 13 px,
   deshalb darf der Inhalt tiefer sitzen als der volle Sicherheitsabstand. */
nav{position:fixed;left:0;right:0;bottom:0;z-index:30;background:var(--card);border-top:1px solid var(--line);padding:0 env(safe-area-inset-right) var(--nav-u) env(safe-area-inset-left)}
/* Zieht iOS die Seite ueber den Rand, bleibt darunter die Leistenfarbe */
nav::after{content:"";position:absolute;left:0;right:0;top:100%;height:100px;background:inherit}
nav button{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;background:none;border:0;border-radius:0;flex:1 1 0;min-width:0;min-height:50px;padding:6px 2px 2px;gap:3px;color:var(--ink-60);font:600 12px/1.1 var(--sans);letter-spacing:-.01em}
nav button svg{display:block;width:25px;height:25px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
nav button[aria-current="page"]{color:var(--accent);font-weight:800}
nav button[aria-current="page"] svg{fill:currentColor}
nav button:focus-visible{outline-offset:-3px}
:host([tastatur]) nav,:host([tastatur]) .resumebar{visibility:hidden}
/* Laeuft ein Training, liegt dessen Leiste ueber der Navigation: Platz am Seitenende */
main:has(~ .resumebar:not([style*="none"])){padding-bottom:68px}
.toast{background:var(--ink);color:var(--bg);font:600 15px/1.35 var(--sans);border-radius:24px;padding:13px 20px;bottom:calc(var(--nav-h) + 12px)}
.toast.oben{top:calc(12px + env(safe-area-inset-top));bottom:auto}
.resumebar{left:12px;right:12px;bottom:calc(var(--nav-h) + 8px);background:var(--sonne);color:var(--auf-sonne);border-radius:99px;padding:6px 6px 6px 18px}
.resumebar.over{background:var(--signal);color:var(--auf-signal)}
.rb-dot{background:currentColor}
.rb-t{font:600 15px/1.2 var(--sans)}
.rb-r{font-size:18px;font-weight:800}
.rb-go,.resumebar.over .rb-go{background:#2B1236;color:#FFD12E;border-radius:99px;font-size:15px;padding:0 18px}

/* --- Training --- */
.startbtn,.startbtn.resume{background:var(--sonne);border-color:var(--sonne);color:var(--auf-sonne);box-shadow:none;border-radius:var(--r);min-height:84px;font:800 24px/1.1 var(--sans);letter-spacing:-.02em}
.startbtn .sb-s{display:block;font:600 15px/1.2 var(--sans);opacity:1;margin-top:5px}
.goal{margin-bottom:16px}
.card.compact .goal{margin-bottom:14px}
.goal-top{margin-bottom:7px}
.goal-v{font-size:16px;color:var(--ink-60)}
.goal-v .ic{width:18px;height:18px;color:var(--teal)}
.stats{border-top:1px solid var(--grid);padding-top:16px;gap:16px;grid-template-columns:repeat(2,minmax(0,1fr))}
.stat .k{font:600 14px/1.2 var(--sans)}
.stat .v{font-size:26px;font-weight:800;letter-spacing:-.02em;line-height:1.1;margin-top:6px}
.stat .s{font-size:14px;line-height:1.3;color:var(--ink-60);margin-top:3px}
.atnow-a .at-warm[aria-pressed="true"]{background:var(--field);border-color:var(--ink);color:var(--ink);font-weight:800}
/* Aktives Training */
.atwrap{padding-left:12px;padding-right:12px}
.athead{padding:0 6px;gap:6px;position:relative}
.athead .link{padding-left:6px;padding-right:6px}
.atcount,.atdur{white-space:nowrap}
.atcount{color:var(--ink)}
.atdur,.atprog{font-size:14px;color:var(--ink-60)}
.atbar{background:var(--card)}
.atzeile{display:flex;justify-content:space-between;gap:10px;padding:0 6px}
.atex{font:800 32px/1.05 var(--sans);letter-spacing:-.03em;padding:0 6px}
.atref{font-size:14px;padding:0 6px}
.atwrap .anfang{font-size:15px;padding:0 6px}
.atsug{background:var(--card);border:0;border-radius:24px;font-size:15px;padding:6px 8px 6px 16px}
.atsug .link{white-space:nowrap;padding:0 10px;font-weight:800;color:var(--ink)}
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
.atnow-in .atf-l{display:flex;align-items:center;justify-content:space-between;height:17px;margin-bottom:6px}
.atnow-a .at-ok{font-size:18px;min-height:58px;padding:0 14px}
.atnow-a .at-warm{font-size:15px;padding:0 16px}
.at-add{background:var(--card)!important}
.atrest{background:var(--sonne);color:var(--auf-sonne);border:0;border-radius:24px;padding:10px 10px 10px 18px}
.atrest .atrest-l{color:inherit}
.atrest-v{font-size:30px;font-weight:800;letter-spacing:-.02em}
.atrest.over{background:var(--signal);color:var(--auf-signal)}
.atrest.over .atrest-v{color:inherit}
.atrest:not(.over){background:var(--field);color:var(--ink)}
.atov .atrest:not(.over) .atrest-a button.tiny{background:var(--card);border-color:var(--card);color:var(--accent)}
.atov .atrest .atrest-a button.tiny{padding:0 9px}
@media (max-height:700px){.atrest{padding-top:6px;padding-bottom:6px}.atrest .atrest-l{display:none}.atrest .atrest-v{font-size:22px;margin:0}}
.atrest-a button.tiny{white-space:nowrap;background:#FFF0B8;color:#2B1236;padding:0 12px;min-height:46px}
.atnav button{flex:1;background:var(--card)}
.atsave{font-size:17px}
.atsave.ghost{background:var(--card)}

/* --- Listen, Plan, Katalog --- */
ul.list li{border-top:1px solid var(--grid);display:flex;justify-content:space-between;gap:10px;align-items:flex-start;padding:13px 0;border-color:var(--grid)}
.li-t,.goal-t,.impt{font-size:16px}
.li-s{font-size:14px}
.li-d{font-size:14px;color:var(--ink-60)}
.pickitem{font-size:17px;font-weight:600;border-color:var(--grid)}
.exgrp-n{font-size:14px;color:var(--ink-60)}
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
.wsel-d{font-size:15px;color:var(--ink-60)}
.legend{font-size:14px;gap:6px 16px}
.legend i{width:14px;height:14px;border-radius:50%;margin-right:7px;vertical-align:-2px}
.intro-note,.term-b,.missbanner,.missbox,.emptybox{background:var(--field);border:0;border-radius:20px;font-size:15px;line-height:1.45;color:var(--ink);padding:14px 16px}
.aninsight{font-size:15px;line-height:1.45}
.aninsight b{font-weight:800}
.leit{background:var(--card);color:var(--ink);border-radius:16px;padding:14px 16px;font-size:17px;line-height:1.35}
.aninsight:empty{display:none}
.mbar{margin-bottom:14px}
.macrolegend .ml{font-size:15px}
.macrolegend .ml i{flex:none;width:16px;height:16px;border-radius:50%}
.macrolegend .ml b{font-family:var(--mono);font-weight:800}
.eb-t{font:800 17px/1.25 var(--sans);color:var(--ink)}
.eb-s{font-size:14px;color:var(--ink-60)}
.empty{font-size:15px;color:var(--ink-60)}

.stat .hilfe{top:26px;right:4px}

/* --- Fenster von unten --- */
.pickov{background:rgba(28,13,37,.6)}
.picksheet{border:0;border-radius:var(--r) var(--r) 0 0;padding:22px 18px calc(16px + env(safe-area-inset-bottom))}
.foodtitle,.term-h,.intro-h{font:800 24px/1.15 var(--sans);letter-spacing:-.02em;color:var(--ink);margin-bottom:12px}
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
  .stat .v{font-size:23px}
  .mak{align-items:end}
  .card,.card.compact,.card.meals,.profcard{padding:20px 16px}
  .dchips{gap:5px}
  .dchip{font-size:14px;padding:0 2px}
  .phaseseg button{padding:0 9px;font-size:14px}
  .mealgrp-toggle{font-size:17px}
  .held-g{font-size:22vw}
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
:host,.pickov,.picksheet,.picklist,.atov,.atbody{touch-action:pan-y}
/* ---- Designauswahl ---- */
.dz-gitter{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:0 0 16px}
.dz{display:block;text-align:left;padding:6px 6px 10px;background:none;border:2px solid var(--line);border-radius:16px;color:var(--ink);font-weight:400}
.dz[aria-pressed="true"]{border-color:var(--accent);background:var(--field)}
.dz-bild{display:block;border-radius:10px;overflow:hidden}
.dz-bild svg{display:block;width:100%}
.dz b{display:block;margin:9px 6px 2px;font-weight:700;font-size:17px;line-height:1.2}
.dz-s{display:block;margin:0 6px;font-size:14px;line-height:1.3;color:var(--ink-60)}
.designwahl .dz-hell{margin:0}
#designOv{z-index:80}
#designOv .picksheet{overflow-y:auto}
#designOv .picksheet > *{flex-shrink:0}
#designOv .intro-p{margin:0 0 14px}
.ds-ok{width:100%;margin-top:16px}
@media (max-width:359px){.mini{display:none}}
/* ---- Zusammengelegtes: Tag, Menue, Ziele ---- */
#today{border-radius:99px;cursor:pointer;display:inline-flex;align-items:center;white-space:nowrap;background:none;border:0;color:var(--ink);font:600 15px/1 var(--sans);letter-spacing:0;width:46px;min-width:46px;height:46px;min-height:46px;padding:0;gap:0;font-size:0;justify-content:center}
#today::before{content:"";flex:none;background:currentColor;--kal:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 5h16v15H4zM8 2.5v4M16 2.5v4M4 10h16'/%3E%3C/svg%3E");-webkit-mask:var(--kal) center/contain no-repeat;mask:var(--kal) center/contain no-repeat;width:22px;height:22px}
.kopfbtn{display:inline-flex;align-items:center;justify-content:center;flex:none;width:46px;height:46px;min-height:46px;padding:0;border:0;border-radius:99px;background:none;color:var(--ink)}
.kopfbtn svg{width:22px;height:22px}
.kopfbtn[aria-current]{background:var(--spur)}
.head-right #today,.head-right .kopfbtn{flex-direction:column;justify-content:center;gap:3px;width:auto;min-width:52px;height:52px;min-height:52px;padding:0 4px;border-radius:12px}
.head-right #today::after{content:"Kalender"}
.head-right .kopfbtn::after{content:"Einstellungen"}
.head-right #today::after,.head-right .kopfbtn::after{font:600 11px/1 var(--sans);letter-spacing:0;color:var(--ink-60)}
.seitent{font:800 24px/1.15 var(--sans);letter-spacing:-.02em;margin:2px 4px 14px}
.daybar{display:flex;align-items:center;gap:6px;margin:0 0 8px}
.daybar .rund{background:none}
.tagwahl{flex:1;min-width:0;min-height:44px;display:flex;align-items:baseline;justify-content:center;flex-wrap:wrap;gap:0 8px;align-content:center;padding:0;border:0;background:none;color:var(--ink);font:400 15px/1.2 var(--sans)}
.tagwahl b{font-weight:800;font-size:18px;letter-spacing:-.01em}
.tagwahl span{color:var(--ink-60)}
.daybar .tagheute{flex:none;padding:0 6px;color:var(--ink);text-decoration:underline;text-underline-offset:3px}
#v-body.anfang > :not(#introHost,#backupHost,.meals){display:none!important}
#waterCard .drow-h h2{margin:0}
#waterCard .goal-bar{margin-bottom:14px}
.tagwerte .profrow{margin-bottom:12px;flex-direction:column;align-items:stretch;gap:6px}
.tagwerte .profrow .phaseseg{margin-left:0}
.tagwerte .phaseseg button{flex:1;min-width:0}
#healthAuf{width:100%;margin-bottom:16px}
#healthOv .picksheet{overflow-y:auto}
#healthOv .picksheet > *{flex-shrink:0}
#healthOv ol{margin:14px 0 0;padding:0;list-style:none;display:grid;gap:16px}
#healthOv li p{margin:0 0 8px;line-height:1.45}
#healthOv a,#healthOv li button{display:flex;align-items:center;justify-content:center;width:100%;min-height:var(--tap);box-sizing:border-box}
#healthOv a{background:var(--field);color:var(--ink);border-radius:var(--ri);font-weight:600;text-decoration:none}
#healthOv textarea{width:100%;box-sizing:border-box;margin-top:10px}
.cal-auf{margin-top:14px}
.kopie{border-top:1px solid var(--grid);padding-bottom:4px}
.kopie .pickitem{border-top:0}
.kopie .pickchips{margin:0 0 10px}
#anPeriod{display:flex;flex-wrap:nowrap;gap:5px;margin:0 0 10px}
#anPeriod .chip{flex:1 1 auto;justify-content:center;text-align:center;padding:0 4px;font-size:14px;white-space:nowrap}
#anPeriod .chip{background:none;color:var(--ink-60)}
#anPeriod .chip.on{background:var(--spur);color:var(--ink);font-weight:800}
button:disabled{opacity:.4;cursor:default}
.mehrbtn{display:inline-flex;align-items:center;justify-content:center;width:46px;min-width:46px;height:46px;min-height:46px;padding:0;border:0;border-radius:99px;background:none;color:var(--ink-60)}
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
.athead .atdur{margin:0 0 0 auto}
.atmehr{background:var(--card)}
.atmenu{position:absolute;top:calc(100% + 4px);right:6px;z-index:2;background:var(--card);border:2px solid var(--line);border-radius:20px;box-shadow:0 10px 30px rgba(20,8,28,.28)}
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
.atnow-in input.fehlt{box-shadow:inset 0 0 0 3px var(--accent)}
.prod .pm{font-weight:500;color:var(--ink-60)}
.mehrvor summary{min-height:var(--tap);display:flex;align-items:center;font-weight:600;color:var(--accent);cursor:pointer}
@media (max-width:360px){.atnow-a .at-warm{font-size:14px;padding:0 10px;gap:4px}.atnow-a .at-ok{font-size:16px;padding:0 8px}.atwrap > .atex{font-size:24px}}
/* Training: Heute und Plaene */
#logSub{margin-bottom:12px}
.plantage{font-size:13px;font-weight:600;color:var(--ink-60);margin:14px 0 2px}
.heute h2{margin:0 0 8px;font-size:26px;line-height:1.12;letter-spacing:-.02em;overflow-wrap:anywhere}
.heute p{margin:0;font-weight:600;font-size:15px;line-height:1.4}
.heute .heute-z{margin:6px 0 16px;font-weight:400}
.heute-los{width:100%;min-height:58px;font-size:18px;overflow-wrap:anywhere}
.startbtn.neben{background:none;border-color:transparent;color:var(--ink);min-height:48px;padding:12px;font:600 16px/1.2 var(--sans);letter-spacing:0;margin:-4px 0}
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
button.planneu{width:100%;margin:0;background:var(--card)}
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
.atmerk{width:100%;box-sizing:border-box;margin-top:10px;min-height:var(--tap);font-size:16px}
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
const MARKUP = `<header><div class="inner">
  <h1>Logbuch</h1>
  <div class="head-right"><button class="today" id="today" aria-label="Kalender"></button><button class="kopfbtn" id="openData" aria-label="Einstellungen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="5.4" stroke-width="3.2"/><path d="M20.0 12.0L21.6 12.0M17.7 17.7L18.8 18.8M12.0 20.0L12.0 21.6M6.3 17.7L5.2 18.8M4.0 12.0L2.4 12.0M6.3 6.3L5.2 5.2M12.0 4.0L12.0 2.4M17.7 6.3L18.8 5.2" stroke-width="3.6" stroke-linecap="round"/></svg></button></div>
</div></header>

<main class="wrap">

<!-- ============ TRAINING ============ -->
<section class="view" id="v-log">

  <div class="seg" id="logSub" role="group" aria-label="Bereich"><button data-s="heute" aria-pressed="true">Heute</button><button data-s="plaene" aria-pressed="false">Pläne</button></div>

  <div id="v-heute">
  <div class="card held heute" id="heuteCard" style="display:none"></div>
  <button class="startbtn js-start" id="startTrain"></button>

  <!-- Die Eingabefelder der laufenden Einheit. Bedient werden sie nur aus dem Vollbild. -->
  <div id="unitCard" style="display:none">
    <select id="daySel" aria-label="Trainingstag"></select>
    <input type="date" id="wdate" aria-label="Datum">
    <div id="blocks"></div>
    <button id="saveW">Speichern</button>
  </div>

  <div class="card compact">
    <div class="cardhead"><h2>Wochenziele</h2><button class="link" id="goalEdit">anpassen</button></div>
    <div id="goals"></div>
  </div>

  <div class="card" id="histCard">
    <h2>Letzte Einheiten</h2>
    <ul class="list" id="wlist"></ul>
    <button class="ghost tiny" id="wlistMore" style="width:100%;margin-top:10px;display:none">Mehr anzeigen</button>
  </div>

  </div>

  <div id="v-plaene" style="display:none">
    <div id="splits"></div>
    <div id="planUnten">
      <button class="ghost planneu" id="addSplit"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Neuer Plan</button>
      <button class="ghost planneu" id="addVorlage">Vorlage wählen</button>
      <div class="card">
        <h2>Übungskatalog</h2>
        <input class="picksearch" id="exSearch" type="text" placeholder="Übung suchen…" aria-label="Übung im Katalog suchen">
        <ul class="list" id="exlist"></ul>
        <button class="ghost tiny" id="addExCat" style="width:100%;margin-top:10px"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Übung anlegen</button>
      </div>
    </div>
  </div>
</section>

<!-- ============ ESSEN ============ -->
<section class="view on" id="v-body">
  <div id="introHost"></div>
  <div id="backupHost"></div>

  <input type="date" id="bdate" aria-label="Gewählter Tag" style="display:none">
  <div class="daybar"><button class="rund" data-tag="-1" aria-label="Einen Tag zurück"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button><button class="tagwahl"><b></b><span></span></button><button class="link tagheute" data-tag="0">Heute</button><button class="rund" data-tag="1" aria-label="Einen Tag vor"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div>

  <div class="card held" id="ringCard"><div id="ringInhalt"></div><div id="kreatinCard" style="display:none"></div></div>

  <div class="card meals">
    <div class="meals-head"><span class="t" id="mealTitle">Mahlzeiten heute</span><span class="k" id="mealTotal"></span></div>
    <ul class="list" id="mealList"></ul>
    <div class="row" style="margin-top:12px"><button class="ghost tiny" id="addMealType"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Weitere Mahlzeit</button><button class="ghost tiny" id="copyDayBtn"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 9h11v11H9zM5 15H4V4h11v1"/></svg>Tag kopieren</button></div>
  </div>

  <div class="card" id="macroCard">
    <div class="mac-head"><span class="mac-t">Makros</span><button class="pill" id="phasePill"></button></div>
    <div id="macroBars"></div>
    <button class="more" id="macroMore"></button>
    <div id="macroExtra"></div>
    <div class="tmeta" id="targetMeta"></div>
  </div>

  <div class="card" id="waterCard"></div>
</section>

<!-- ============ KÖRPER ============ -->
<section class="view" id="v-koerper">
  <div class="daybar"><button class="rund" data-tag="-1" aria-label="Einen Tag zurück"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button><button class="tagwahl"><b></b><span></span></button><button class="link tagheute" data-tag="0">Heute</button><button class="rund" data-tag="1" aria-label="Einen Tag vor"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div>
  <div class="card wcard held" id="weightCard"></div>

  <div class="card tagwerte">
    <h2>Tagesform und Notiz</h2>
    <div id="formHost"></div>
    <label class="f" for="dayNote">Notiz zum Tag</label>
    <input id="dayNote" type="text" autocomplete="off" placeholder="z. B. schlecht geschlafen">
  </div>
</section>

<!-- ============ ANALYSE ============ -->
<section class="view" id="v-an">
  <div class="pickchips anperiod" id="anPeriod" role="group" aria-label="Zeitraum"></div>
  <div class="seg ansub-seg" id="anSub"><button data-s="koerper" aria-pressed="true">Körper</button><button data-s="kraft" aria-pressed="false">Fitness</button><button data-s="ernaehrung" aria-pressed="false">Ernährung</button></div>

  <div class="ansub" data-sub="koerper">
    <div class="card">
      <h2>Gewicht</h2>
      <div class="aninsight leit held" id="i-weight"></div>
      <div class="wsel" id="weightSel"></div>
      <div id="c-weight"></div>
      <p class="legende" id="weightLegende"></p>
      <div class="stats" id="bodyStats"></div>
    </div>
  </div>

  <div class="ansub" data-sub="kraft" style="display:none">
    <div class="seg ansub-seg" id="krArt"><button data-k="kraft" aria-pressed="true">Kraft</button><button data-k="ausdauer" aria-pressed="false">Ausdauer</button><button data-k="hyrox" aria-pressed="false">Hyrox</button></div>
    <div id="anHyrox" style="display:none"></div>
    <div id="krListe">
      <div class="card">
        <div class="cardhead"><h2>Deine Übungen</h2><button class="hilfe" data-term="e1rm" aria-label="Was bedeutet e1RM?"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M9.6 9.4a2.5 2.5 0 114 2c-.9.6-1.6 1.1-1.6 2.2M12 16.8v.1"></path></svg></button></div>
        <div class="aninsight leit held" id="i-kraft"></div>
        <ul class="list" id="exUebersicht"></ul>
      </div>
      <div class="card">
        <div class="cardhead"><h2>Training pro Woche</h2><button class="hilfe" data-term="volumen" aria-label="Was bedeutet Volumen?"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M9.6 9.4a2.5 2.5 0 114 2c-.9.6-1.6 1.1-1.6 2.2M12 16.8v.1"></path></svg></button></div>
        <div class="aninsight" id="i-woche"></div>
        <div id="c-vol"></div>
        <p class="legende" id="volLegende"></p>
        <div class="stats" id="consist"></div>
      </div>
      <div class="card">
        <h2>Muskelgruppen</h2>
        <p class="hint" id="muscleHint" style="margin:0 0 12px"></p>
        <div id="muscleBal"></div>
      </div>
      <div class="card">
        <h2>Schlaf und Tagesform</h2>
        <div class="aninsight" id="i-form"></div>
      </div>
      <div class="card">
        <h2>Rekorde im Zeitraum</h2>
        <ul class="list" id="prlog"></ul>
      </div>
    </div>
    <div id="krDetail" style="display:none">
      <button class="link zurueck" id="krZurueck">Alle Übungen</button>
      <div class="card">
        <div class="cardhead"><h2 id="exTitel"></h2><button class="ghost tiny" id="anExBtn" aria-label="Andere Übung wählen">Wechseln</button></div>
        <div class="aninsight leit held" id="i-str"></div>
        <div id="c-str"></div>
        <p class="legende" id="strLegende">Geschätztes Höchstgewicht (e1RM) in kg. Ein großer Punkt ist ein neuer Bestwert.</p>
        <div class="stats" id="exStats"></div>
      </div>
      <div class="card" id="exVolCard">
        <h2>Volumen</h2>
        <div id="c-exvol"></div>
        <p class="legende" id="exVolLegende"></p>
      </div>
      <div class="card" id="relCard">
        <div class="cardhead"><h2>Kraft und Gewicht</h2><button class="hilfe" data-term="relativ" aria-label="Was bedeutet relative Kraft?"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M9.6 9.4a2.5 2.5 0 114 2c-.9.6-1.6 1.1-1.6 2.2M12 16.8v.1"></path></svg></button></div>
        <div class="aninsight" id="i-rel"></div>
        <div id="c-rel"></div>
        <div class="legend"><span><i style="background:var(--accent)"></i>Kraft</span><span><i style="background:var(--blue)"></i>Körpergewicht</span><span>Veränderung in %</span></div>
      </div>
    </div>
  </div>

  <div class="ansub" data-sub="ernaehrung" style="display:none">
    <div class="card">
      <h2>Kalorien</h2>
      <div class="aninsight leit held" id="i-kcal"></div>
      <div id="c-kcaltarget"></div>
      <p class="legende" id="kcalCoverage"></p>
      <div class="stats" id="kcalStats"></div>
    </div>
    <div class="card">
      <h2>Makros</h2>
      <div id="macroSplit"></div>
    </div>
    <div class="card">
      <h2>Wasser</h2>
      <div class="aninsight" id="waterStats"></div>
      <div id="c-water"></div>
      <p class="legende" id="waterLegende"></p>
    </div>
  </div>
</section>

<!-- ============ DATEN ============ -->
<section class="view" id="v-data">
  <button class="link zurueck" id="dataZu"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg><span></span></button>
  <h2 class="seitent">Einstellungen</h2>
  <div class="card">
    <h2>Sicherung</h2>
    <p class="hint" id="backupWarn" style="margin:0 0 12px;display:none"></p>
    <p class="hint" style="margin:0 0 12px">Ein Backup enthält alle deine Daten in einer Datei, zum Beispiel für ein neues Handy.</p>
    <div class="row">
      <button id="expJson">Backup exportieren</button>
      <button class="ghost" id="impJsonBtn">Backup einspielen</button>
    </div>
    <input type="file" id="impJson" accept=".json" style="display:none">
    <button class="ghost tiny" id="expCsv" style="width:100%;margin-top:10px">Als CSV exportieren</button>
  </div>

  <div class="card">
    <h2>Teilen</h2>
    <p class="hint" style="margin:0 0 12px">Gib Produkte, Mahlzeiten und Pläne als Datei weiter. Deine Einträge und Körperwerte sind nicht dabei.</p>
    <div class="row">
      <button class="ghost" id="teilAuswahl">Auswählen</button>
      <button class="ghost" id="teilOeffnen">Datei öffnen</button>
    </div>
    <input type="file" id="teilDatei" accept=".json" style="display:none">
  </div>

  <div class="card profcard" id="profileCard">
    <h2>Profil</h2>
    <div class="profrow">
      <span class="proflab">Geschlecht</span>
      <div class="phaseseg" id="sexSeg" role="group" aria-label="Geschlecht"><button data-sex="m" aria-pressed="true">Männlich</button><button data-sex="w">Weiblich</button></div>
    </div>
    <div class="profrow">
      <span class="proflab">Alter</span>
      <input type="number" id="pAge" aria-label="Alter in Jahren" class="profnum" inputmode="numeric" min="10" max="100" step="1" placeholder="—">
      <span class="profunit">Jahre</span>
      <span class="proflab" style="margin-left:14px">Größe</span>
      <input type="number" id="pHeight" aria-label="Größe in cm" class="profnum" inputmode="numeric" min="120" max="230" step="1" placeholder="—">
      <span class="profunit">cm</span>
    </div>
    <p class="hint" id="profHint" style="margin:8px 0 0"></p>
  </div>

  <div class="card">
    <h2>Training</h2>
    <div class="profrow" style="margin-top:10px">
      <span class="proflab" style="flex:1">Pause zwischen Sätzen</span>
      <input type="number" id="restSec" aria-label="Pause zwischen Sätzen in Sekunden" class="profnum" inputmode="numeric" min="20" max="600" step="10">
      <span class="profunit">Sek.</span>
    </div>
    <p class="hint" style="margin:10px 0 0">Gilt als Vorgabe. Im Training lässt sich die laufende Pause jederzeit anpassen.</p>
  </div>

  <div class="card">
    <h2>Darstellung</h2>
    <div class="designwahl"></div>
    <p class="hint" id="themeHint" style="margin:10px 0 0"></p>
  </div>

  <div class="card">
    <h2>Hilfe</h2>
    <p class="hint" style="margin:0 0 12px">Begriffe aus der App, kurz erklärt.</p>
    <div class="pickchips" id="termChips" style="margin-bottom:14px"></div>
    <button class="ghost" id="introAgain" style="width:100%">Erste Schritte anzeigen</button>
  </div>

  <div class="card">
    <h2>Als App installieren</h2>
    <p class="hint" style="margin:0">Safari öffnen → Teilen-Symbol → „Zum Home-Bildschirm". Danach startet das Logbuch im Vollbild mit eigenem Icon und funktioniert offline.</p>
  </div>

  <div class="card">
    <h2>Zurücksetzen</h2>
    <button class="ghost" id="wipe" style="width:100%;color:var(--signal);border-color:var(--signal)">Alle Daten löschen</button>
  </div>
</section>

</main>

<nav><div class="inner"><button data-v="log"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="4" width="4.5" height="16" rx="1.8"/><rect x="15" y="4" width="4.5" height="16" rx="1.8"/><path d="M9 12h6M1.5 9v6M22.5 9v6"/></svg><span>Training</span></button><button data-v="body"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.5 6.2C12.5 3.5 14.5 2 17 2c0 2.4-1.5 4.2-3.8 4.5C18 5.5 21 8.5 21 12.8 21 17.8 17.8 22 14.8 22c-1.2 0-1.8-.6-2.8-.6s-1.6.6-2.8.6C6.2 22 3 17.8 3 12.8 3 8.3 6.4 5.3 12.5 6.2z"/></svg><span>Essen</span></button><button data-v="koerper"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="6" r="4.5"/><path d="M12 12c5 0 8.5 3.2 8.5 8 0 1.2-.8 2-2 2h-13c-1.2 0-2-.8-2-2 0-4.8 3.5-8 8.5-8z"/></svg><span>Körper</span></button><button data-v="an"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="12" width="5" height="9.5" rx="2"/><rect x="9.5" y="3" width="5" height="18.5" rx="2"/><rect x="16.5" y="8" width="5" height="13.5" rx="2"/></svg><span>Analyse</span></button></div></nav>


<div class="pickov" id="goalOv" style="display:none">
  <div class="picksheet">
    <div class="foodtitle">Ziele</div>
    <div class="zielwert" id="goalKcal"></div>
    <div class="goalmeta" id="goalMeta"></div>
    <div class="phaserow">
      <span class="phaselab">Phase</span><button class="hilfe" data-term="phase" aria-label="Was bedeutet Phase?"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M9.6 9.4a2.5 2.5 0 114 2c-.9.6-1.6 1.1-1.6 2.2M12 16.8v.1"></path></svg></button>
      <div class="phaseseg" id="phaseSeg" role="group" aria-label="Phase"><button data-phase="cut">Abnehmen</button><button data-phase="maintain" aria-pressed="true">Halten</button><button data-phase="bulk">Aufbauen</button></div>
    </div>
    <p class="hint" id="phaseHint" style="margin:0 0 14px"></p>
    <div id="nutriBars"></div>
    <div class="profrow zielprot"><span class="proflab">Protein</span><span class="zielprot-v" id="goalProt"></span><button class="ghost tiny" id="nutriEdit" aria-label="Protein-Ziel ändern">Ändern</button></div>
    <div class="phaserow">
      <span class="phaselab" id="heatLab">Wetter</span>
      <div class="phaseseg" id="heatSeg" role="group" aria-labelledby="heatLab"><button data-h="0">Normal</button><button data-h="1">Warm</button><button data-h="2">Heiß</button></div>
    </div>
    <p class="hint" style="margin:0 0 14px">Wärme erhöht dein Ziel für Wasser und Salz, nur an diesem Tag.</p>
    <div id="goalTrain">
      <div class="zielkopf">Training</div>
      <div class="profrow"><label class="proflab" for="gSess">Krafteinheiten pro Woche</label><input type="number" id="gSess" class="profnum" inputmode="numeric" min="0" max="21" step="1"></div>
      <div class="profrow"><label class="proflab" for="gAusdauer">Ausdauereinheiten pro Woche</label><input type="number" id="gAusdauer" class="profnum" inputmode="numeric" min="0" max="21" step="1"></div>
      <div class="profrow"><label class="proflab" for="gHyrox">Hyrox-Einheiten pro Woche</label><input type="number" id="gHyrox" class="profnum" inputmode="numeric" min="0" max="21" step="1"></div>
      <div class="profrow"><label class="proflab" for="gSets">Sätze pro Muskelgruppe</label><input type="number" id="gSets" class="profnum" inputmode="numeric" min="1" max="99" step="1"></div>
    </div>
    <button class="ghost pickclose" id="goalClose">Schließen</button>
  </div>
</div>

<div class="pickov" id="copyOv" style="display:none">
  <div class="picksheet">
    <div class="foodtitle">Tag kopieren</div>
    <p class="hint" id="copyHint" style="margin:0 0 10px"></p>
    <div class="picklist" id="copyList"></div>
    <button class="link copyClose" style="margin-top:6px;text-align:center;width:100%">Schließen</button>
  </div>
</div>

<div class="pickov" id="startOv" style="display:none">
  <div class="picksheet">
    <div class="foodtitle">Training starten</div>
    <p class="hint" id="startHint" style="margin:0 0 12px">Trainingstag wählen — die Übungen werden vorausgefüllt.</p>
    <div class="picklist" id="startList"></div>
    <button class="link startClose" style="margin-top:6px;text-align:center;width:100%">Abbrechen</button>
  </div>
</div>

<div class="resumebar" id="resumeBar" style="display:none">
  <span class="rb-dot"></span>
  <span class="rb-t"></span>
  <span class="rb-r"></span>
  <button class="rb-go">Fortsetzen</button>
</div>

<div class="toast" id="toast" role="status" aria-live="polite"></div>

`;
// Zeichen: runde, kraeftige Striche. Einbinden mit ic('plus').
const ICONS = {'plus': 'M12 5v14M5 12h14', 'weg': 'M6 6l12 12M18 6L6 18', 'unten': 'M6 9l6 6 6-6', 'oben': 'M6 15l6-6 6 6', 'rechts': 'M9 6l6 6-6 6', 'links': 'M15 6l-6 6 6 6', 'ok': 'M5 12.5l4.5 4.5L19 7.5', 'kopie': 'M9 9h11v11H9zM5 15H4V4h11v1', 'neu': 'M9 5L4.5 9.5 9 14M5 9.5h9a5 5 0 010 10h-3', 'stift': 'M5 19l1-4L16.5 4.5l3 3L9 18z', 'code': 'M4 6v12M8 6v12M11.5 6v12M16 6v12M20 6v12', 'mehr': 'M5.5 12h.01M12 12h.01M18.5 12h.01'};
const ic = n => '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICONS[n]+'"/></svg>';




// Bricolage Grotesque (Google Fonts, SIL Open Font License 1.1), lateinischer Teil.
// Liegt in der Datei, damit die App ohne Internet gleich aussieht. Schriften
// gelten nur, wenn sie am Dokument haengen, nicht im Shadow DOM.
const SCHRIFT = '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';
// Albert Sans (Copyright 2021 The Albert Sans Project Authors) und Alumni Sans
// (Copyright 2015 The Alumni Sans Project Authors), beide SIL Open Font License 1.1.
const SCHRIFT_ALBERT = 'd09GMgABAAAAAJ7cABMAAAABnZAAAJ5sAAEGZgAAAAAAAAAAAAAAAAAAAAAAAAAAGoM0G6NUHIMmP0hWQVKJUQZgP1NUQVSBDiciAIYuL2ARCAqB6VyBtmQwg/N0ATYCJAOKPAuFIAAEIAWMWgcgWyyAUSKbO6gttw2g2eHFqv7NC1S3hl3dNgBIf502jng2IoaNAxgL/1ll/39KUpHDpDzJzBj+IxU2XKQl2ITeWngPgkBkmQYcHe3c5uizn50a+sGSyjFcjFXEEpvsJeOKio1SqJdaoKq7FFxpNBIfNCcO3MITU0IRfQedMXZ+RL+Jr9guJTy4+Cn3/8f+8aprVbMamb2O3qu8xT+obCpfLdi0LLw7vAhwZ0cpMo9K+H9qU/7cN8MwQJKmhJql/aLiaxFdqRjD82vzEXXQBxxHXnAR/e/uXxaVBxxZ2uCc1RN0M3LFMBJ0Tp1uw+lSMWrhtLfhUoWfbFZ9DwOTRAWN011DvbsfgI8tQMc5w2ulqu7YO/MsjwiGGookpZIi7v83e2eAvLYz8NT1CslNwrLG7lJxWoff5Pw/VQnP///h2z7nplhWLJoVigZLo9i0AlrB/0cdkqFWid7wev5/T1BC6RX4rPYDGolh5TIBLENQBrefnUL+b63y/6ou7IJuHoId2lm82QOcqLwIQ5KN7zpEF2MAwHjUYZeh3Px+oEp5Ymvu1z3K/6fj0rx+P9xFpU7FAlUgRoiOJxPFf9TpV8lIdYg/EhzQesuKMwzrDSMwFtM0ccI261HRbmeKMYZ3TO1+spl9r6q7xcOmMS18YgiyS+IbSesPl14UUXYxACzasx6S1FDFD2pgXp3VqI8LdT6XLDkFs+T3qbnepeAxbYE4NaJTu8q+JCUtamvEJ2roKHAZ1OnHyw4YSLIsWTLHcRCbQtreB8RhpPnaHGzjx2EBht6/10fltEkDkOjVjOgImxEdabOHhwjXcu+LIHW1meTRqoJGz5QcYMjK1LWdU1ud5XKyU0RvSYAXP+Z/nS3uLaTreaEf4MEHJuGDh/9f+1+dM/tjclFpb60BD0V9dRqlPOb7xXz4aHKJeCOSkifRRiMHQu38fZrqFRD1k1W4mbH7pjO3Vufu0k+KWVzLKf0E/IfPj8UHG1ZWuEvtcElV021Nt9WOOMHHf8AABLRqTHHttCPRrfVzLpfebznmdsj8m2rW/i/yW58UrDdc7dqfjuP813HkfdfLISSdU3UxzvwBhEkkwQFkDQHSGoLU84jUngegdDsEd80EYiGSyhQ3R8naIDqkD3DDgFrvg8La3HQh5DKEUF1174rmqmuvLq+8Ohdde/39tV9q76IyURcXI3F8bFycZKB/4fdhN7wTR0yKwCgYj9QKV1f2rrIE5E03CHYeWA/dFQAGazTrBjbAXSAhBxRofr+W/9WlGDSRn1I0aMAReZ59b9t/h2p50OBbVtwsNyKWQziK/v1+UeSS3XFrXzLX//CeeBV/K7ZAGisEgylkTQKo/EOfTp+rJwlIzHBs3Ms6s//1kKVWZfM4rdXQS5P2Nt0/bmKDnkHIgEEGSQiQKft9C+EoAW7SPPykYIYEUeBEk45LfVLSAEzqkqZl2dMGGtLemtN+FqaTLE1n2ZQutz/daDTd5Xx60rfpFT+k191Pn/glfe5Z3/fd2GDNOYUgzTOFIC3cRlpUot4lcI4ggisadeDNQXicFt/Phd4NfwJtwcCsAJsKwj0GtwDGjiDQ2Q4Fnf8eDGGfhAq/9R/x1u/RkfceIkaKnICKoDSwsTDViwY+DBwAAs0GGOC/2UySqDZhx8qiCqSCqEQqs37a09NI5z297enK03VPO6QetUXtuXqt5zcHPu/5wvNly5eJN553hnfIredWuMcqYv3cyk0UlObfe72pG2xGrw9mY4yk8avRAqS6QYGAnBlcwSuvavWCuL136GoBcXiAI/nxvXbpUKcioTMVj8018mLdT/kTDHBYqvQ6ydnX1IYprs0tewIO+ALsuYWV/5L+jNsnjGTQRvLADmXGvO1A5qx6yRv+tOblPj1hQSH8DcH0CiIHmpTx5ilECXhIqUSLo8Bs0jgSjuv3eCU65Oq1hMxK75Q+f8gFBS75VpNfsWhHQuQ5KBFTOCRZn6FHEHutN4nkOcMbwPq3bVwazU9IBhkFFQ0dAxMLu8rttzzEwycgJKKhpaNnuB1o3a8H2gwBDIHC4Kxs7Bzc1USjeS4pJS0jKyevoKhUrbScl6pq6hqaWnr6BoZGxiamZuaWDo5Ozi6ubu4enl7ld6mEtC7/J1REmXUTIsIC0heHJghZiwl1X+iTsU87p1YiyqwHKJQ9YIMa+ASERDS0dPQMQBAYAoXBWdnYObi/7ukIJ97O8+AbVQOd5CcoJNwQQFhaIW0ACLHx97gENpkCJIWMgoqGjoGJhX0j0N6USaD3haSUtIysnLyColK1kvaFq6qpa2hq6ekbGBoZm5iamVs6ODo5u7i6uXt4epXfurD4+fnDj5PjEeDzwTy9hMffj0hKBb0NystAH/Z0lX869g9NWGsTYnufpFphQhmW4wWxWva0a/DwCQiJaGjp6BluBxrpMqDNEMAQKAzOysbOwV1NNN5NklLSMrJy8gqKStVK/+9WVTV1DU0tPX0DQyNjE1Mzc0sHRydnF1c3dw9PL9/qr45VtpMvfWWiuDQ9/4qvXXbFN74trk23/Uy67oabbrntjrvuuV/9CSh25We/eOA3D8tHSymk/itFh0JFlFktBDG0YQRjBs1hck9/+aaTRPbNuXp8QCxt/UgXT+ETEBLR0NLRMwBBYAgUBmdlY+fgbog00uauatzgwf/Sq8ufnb8AASxS3rLY25ZYaqVVVltjrXXW22CjTTbbZrsddtpltz0+NuITow446KQx40457VNnfOasc867eGsIT5OrysZZCOBXXNhTRG1yLFlB7b/opLBbN0ZVraauoamlp29gaGRsYmpmbung6OTs4urm7uHp5XucBOB/DwJobOuY6HwgQui7Z/AINTs7k7rIhZnO4nArsaLfrLXwEKHfdyvKsd89OWZ3aix5x9imn2z4GrPu6LJ9si/7jOe8FDjNjJeuGPRl89Z8fOY/7ryTZ1Y8ubb9RUNM9A3wOJvyRvnMMLDfNWo7Ync8cvLcfjFM3p3D+aYyDXzDPVPqhfKfRiyTS9E3lzyz53f9yo+dHHKaq7F+6OMofndV/+rfEq/+eonJT0Nw+DneGCJLDkpGNWwsbS4fORSRGnXpn0ivfw3c8kz6rZ24vhyU8W98E2A5W3bmM0b1fDD6o3t7MgEh9DPBnPEcMAhNA+JHOgpBm0MUCz43YAmdlTaxYuAjec8N0xcmFv3JL9o88Kh+hugwR+ybxRv+8VIQHaki2QWJERRBj5eLYnsNwiSIEJ6DVcSOPyFYtBAhcnkgYnh8gesPZmxPY1dmr7kEixEuOiIHFgr9OM+gc2Lz16+zRxTX+0CCkx/t6Xuiz0FCctxz5a8jeMVV8bzhvghpwoRpal6OBcqzbJ5nEdl4iDnvaUcxXjRzgAGzmUVfZxxlj2jtAXrlOqRHxXJiZWakLMIeqGN8vJhbYXalWU0Xo10fz9l+T0eHZAb9wugXstIKXgzAPHBYpyn0pw7bHrGvUL1KDC+7aln/eELYaafmNkDUX6e/r6+rBPz3rdVNQDoCHdYT04Chzm0Njt0sUtro/d12a4z6xrUn1ntaH6e7GMxltimE/a1nK+W+dVUQni2UueJH4ZG7SrMpEVnGLubjOge3mxqIxUheTfpuPi8ZHT7aKqGwdbtfrSb1rVwKLvbSI/h+Fde1XZYPUGGbL9aM/6jj62MOXhXL2w/4+8fJ71fx7tfwfzUxfq2i/trEelBBeagkP3SQHtnxjwoIj825jwsoTzS4J76jrr1/Ixzo+P0HpfcfRmHJ+2+WPzwWfXg8/vBa8OF1+oH8JP3wWfPDF+nHN4KPH5c+fuJ9/Dy8eS66fTe7fQ+//Si7u0vuHtK7l+2798+hH6L377Tv34UfHpiPL8OHd9Lxv9t5eA95eK/98EH68MXg8RF8fAk9vsfcvw914Kdj9XBLO7xkHd5hP70TPr2n5b0PLWfx+EA6PjLAsY6fwc8VdUcyUUp3S+tug7vgAe+d+Pk9+mlhT/uO6vSn96qnX9NWU+0Plf5I7k/U/lQhBf9fSu8fKP0L8nBcGG6rcx5ShQwoFdYVThs89HiieNvhS4YYiGsaE80qmmu6Z9kKW8VBGIWpcCU8Ap4V2SnpWPoiPcjgxJIkllQEiqgiGqUmmZUSc0lSdOBfADCBl6auA3aoTFY+qcWe2hN1RN2Pde/rB1Vj5H+I5n9EzQfRfIhH/4GV/uZvpb/5e+mfO6X/RFroQQjCIcC49rMRrPkBgRX/xQAVB5skv3leK7MevazOdNhQzzRPPb5TN7S/LBoUwhi06ddcqB6R7WXVbR2mxFemCG/OBiHny3a0ZIo4oy0a7fmyBj94SJ+F375+A5i6tD5+pX44/y0o6Gp3K4NbLOBC9xbCXjJorbFo9LYCWra+o99SZ9bgzd9Wlcvi57Laz7wYLRZrz8jBRQuOV8bHw0BgmVnmaLJCs+WoLFdECgEyTkElslwkhAQxJ8G5DxavTKl0aFkqVGpjEke/FMWqZdPTsIIw2P3FlgRJTSOS1ZltFMXKlijHISYRz6CFVCCzeUVzkQr51qmlp7NZGIFzobQLFfQqoVMtoIARanNrDWFgZ1oBgLVqStvCDX0MtOMB0/YVuz9qK9w7fOAMzIkx5Gg9Dfi1BQG4CAD9auMAJoWgw30GqtjFZgQftlugKwjAzyRLBiFPEYsPoxLSsCsSVJuOGbp8k9f5ALKYe3OiX+3jg21envoz0U3GQvVUALRpZYWD831AW8InTBDmr82AdXag3ohxGlWk2raEumFj9kz9MBKZj8S8EMSRSEbVaN5kMiYdk43BYYgYNkaK+agrxxlnmNRPlk1qe8jiSyKzApNITBomE4MJWley7+OaNR8FVP3wv3nzvaft739AufP/pQPwV7yyS7mqh3puMbYiwPa2NusCQD/cUbMpXovKIKrIQilNcVpSoSoVorbCFLS8lFIJoTkIovFJvtooWDgkFDwCIgrbAnNUdstTokKjJi1+6c5kKFGZ0ilVZnoNXAgqVn/H6u/atd/3oY8dclj/3P7v5Rcu+d41P/nZrx54HLTYSpdWwcq0sMQSSCKO6DKJwYvgBQsppmxiSc1rb2KRXjTFaF1e+T25zJACVBAwPDkJGQVt2dJkyMRCRceQTMNEx8DGGDlWNSpV82vj9J05+syywGzzLbTYBqustc4eO+yy2zLHfWrMKeecjoKzbpl0w02/ueCRCI4RwhEiOVYcJ0v0tiRLxHOKFMulWiHHRmirZVkPY5N0a+QahjeEaCuCLcjew7Uf2140O3Hsw7Qd3weEPiI2QmqUxCdkDpA7SOUItWMgR2mdYPEZvXFmZ9id5/ElnwleX8n3tSLfKHRFgcvK/KjUDxrcV+eOKtfVu6fWbQF3NftFu4c6dHmixzPdngYrnLKUI4yyxRVPsZc9Q0UlnHyvBnS2r2bcJOM+Oeh3N+SdRE0lbP/NU0sBDFGPUmaI2opkpkm9g6oz9RisR8CupewiwPSbu1rgAMCnAHdpMoYbl/sWWloYUnXGmEM414bQ4RgVChAyspFdSUXEpGQBTIRFxxyal8UwzdHvqjyOL/xpqNPsxGOMSg5kFFQSWFlCwqUblOYeYoqUGBwh2no6l2eY8eA+5ZQ92ETdUM04WY29ltPy0/e5xcBzTj5a9U1M28lFWyXF1Nnk4qPkRGAAAxCbXGOwFoBaTzkNU7jClVzZFa9S6LL4HIIDpVEbHZAujPfDvd5TA/oGCFwMFRdUjFmzQJTrEGqOiBI11hg5FRgwALG4ZmCmKlAHooYOk05AQYF6/DvsZGc73Xnx5tXPmIdZZtLrYHteJtw6uyyZAUFCa4YP6DFuCQYDEFnUNYCGypZh63DOSRuaNGtsnXNVtNNghU0AGBqkldyEBoBKxq0OQAE3GdJXjWI1spayXsl9drr2bHvYjcHEilUzloIBDEAsrhmYqQrUrkkneB066VzoJz7l0z7189fUMqoebrDBxMhPJwCjTmSoqYseXjzydVDSyMJpkrNdOr2pxWlNJ1e2L7CtSKeSfiFkaw1OK8NBrHnhafr68h4NAsD573Ynrf9jKZVUSQgdzwJOQCsKdvbV7Y0Z1tX7RI1yF3EzlHVsrm78q4Clp4ipSAGXqN4D928QKFVYentFlfmCkNOcq+W33PckYlV5ES1F5VV8zIJbN/ZgLtvx/otKUPRKGNf9q/9h3MpLIezP1W8PIF9U6e8ou76dU5akrdrdMTsad5ubJYm4MG+nlMMJ9i47/X/iBX1413jdmZy4s1NPlsb5VAkwEMyD6P7pXmMPfmQ7yhAR6CfAjTmvCj9DCl5NhbcqfyJ15uDWYZNhsflVk+ICyu3K8SCk16Yv16bIO4MVJPReXGs/4PIplI3VvYVXu9ssfEaENJ5ilrR8/65ds4hkiJAXOC6uDrFKuVJ5imPYZtKJNkn+/Ea1ZvU8TUg4SRIJf3g5Twvx8FjhTPE8xYKLyzNwL7lAFQq6oo66naQILaRjuwG7ei0e0PuC/87Jol9G8QxI6MEnXfahtjf1edJwIxC6r3C7BFsJqwEWWxALSMOOoov7DtjybHbIdi0KIiCACUWvi+LEMgb9D2UEVi8f01GncMW/OvpPFj3KxfJ5ennSOpu6HWEn7fvYZL09elYuL2LXwBE3NlEzmYDRSpTJXuAYDoYF/yVjNkHnQaJQbJ5z7DAUhvKcjLbZ0iAsBtcWTDlujdvmXJHKiUNtzonIuTzfWS7tq4KMyusQeOWT8UH/4kWGFLz7NFU9xRjeSvDFwU/K0pKbnqqytn/yKMy9tn9IiMQdQnOh3CW0HHWf8OqPCdIcwsN12wP3uibrGtdLHoTxQoPb0Vp/OE5kNRjVjB7lOO2GM74xtQ4CflxutkhDgqDN7D1UOM1hx5vyVHCIzE00cNms+SrAibMGXBW9vUagJsyaL9OvoDd9ppvn8b6f2FG8oAq4B2n+edpl+FoGwpPTv2+tLoqAwlFXlxxe7U7H2FYrCFkjUQufMegA5FAuvvbVHalTALetITDssZpqwFbgH0L7xz4d1GoGQVZ4f4Y6JisGYBpQPo5hpZMapQrzZJRUVzxw/XfyhUaAmaGNFZVPYi6K8HJMP+4l4RZq45JH5dEJtjROWHgpnRrjo+cN+3kq+GQS9i2yCy+IIr0HLBXqrVA73uglLantktjFJIwfWVblryRBXlPx1CnVGx9ghrXGbE8joK+y3GawlHg0QjoN06g7VEBgaTi9PTuP967VkqIUXHcrHM4sgV5aUpK9YCQovkPBA7eVOqR7yKkEkfPkkjMXSLsGrl+20Pf5rQmUHNxbxj7PYbWszY9E0v6urH+x5gNL2a7ufjs/3QR5DpiDd5uhgSJjMJf0fFub8bZXEMeZs9/AfBvjBeXYCrNs1Q27omV1kthT21uBxeEbwb3xlRzstWCen31ki347ylxk8qKu6TRolXM4dRQemasJiCvn1D9q93rUHjReoD5RjObr52ICQvGdjD8c+uDXLWYgyeEfYe+zuKU72T1/r+ir6bA8qokdHpgbKVQF0z80HGrqh1clSl7AidA83fbA9eFD26mtX+ue4GZpQsKTChbnzRbZhByxtbXV4WYQu50CAmAjr3tZgeLGtUjKDe6Q+e5UMlRcwCAj6Tmi72rAVuAYscgOF+Z8McMWGRyO6VKP/hM8LEfUsHksyKgLqId567YWlTUryDBtyXQFgPQyyjqbZCdSsFQ+zQ6Mn58ZSCNX8ccSekXntV+jWUhSBPo44fTYeunxIVGkOXsyRogi2aQ80wO6oE2abRmEOTOCkFrd6KSLuuX/crpMocEhXRBhWqureNgnj+FqVAyIaKWGUveqEiLj69WWqqvDRZTbBKTzJI5waLoa3fDccCNDcaCcL5QMdcxw6rL8ORxMtzxw3WgWjKcjzBUK1NM9FrtJmREkG3KBq0v6ii3a0IfeTio3rDVEOW+cfqSVrA8cj2RYnlxq0+ADbjmtdMrdVa6CPGiacsPj6O3Rc64umCUvph/pZxksJfiUHckVqoxTvMOXhx3uXt9X2VEdttYXAJWirdQZTmsVgHzt0YoOGKNXwltDsdP7rzqA+grv3iZRR9ZM/7IvbcecLFNGbzzn0SXkODYpzR/PgNfcedQmDG/znFTRTBe9fzKPGajSP8ACeuB3r+ogyKBKkAEvcxqx2XIic6amS20lKrAhvcQCAUFNRqGAmpH6PkIFNt0REp174CKyjlTJhpuHKCsEGqgv75jlr6GLPJiL9cHCp3RqjK6MfHWCdMQtoAtjDUS454tkVqHGs5fmRY3LXT0CeemIPo3glQThq9lZvJVFdr/OwZY4FFj9YC/ECOG2obr6HXDNauLBjKGdAGrCPNSDHZRWsIMSygeoBYTs0Bb9Ed9gCeaSFGwmC+GBaw6eyM+zLDDjQwG84aKU6a0HkHRN6hX1bXAxYouBgLTdmIALJxWBTXUw7w+qdFMdS/bd9apLNPsiyFthmQf620qghWIXzYt7QXLlMkgaASHWx9j6We8zqqssFGT0vCkpI4A1GjRv0A6vOx9uHmik6M1AqE+2+Fjn+J7BzvLlhXZ7LBsK1pfCrBzM2//rauzf01d+PWNuIbDdGAJH+QegvekouSTa+KdPdq1o7haeVkrp4Rj7FATpXASVoO+VRcP5Z3hCvKqcePkQs+YB42aBDuBaSWhnMdPhh1izHHx2zyyon09CTsEnjWRLsufLX57N7VmsJwm5UEnSYrFWS6R6jbFgHdqB2kl/ALko3QP+zX9QSH+x8cAttukA7fW+i8IPlzV0H7jzKgmS0ICtVBWyq9XM1fQsgA8Q3fl91kO6LoXHG6iU+NdBS02YxTemR3Dp0R+IMn3C1wnHCnyyczA9u/BHObr+tyk64VP+bkfIOYoutNC5L8BSYSo4hn1Zk1Jt4WdrrVgKiuszN2B36J/yD6PO/UfzFfv6QUM1+7vufmD5Mo345MCVOYOusfGSI0BpSMHOYXOaIXvRm/iEcQfTeldi+E/cDbcB8trC6Ay8svK8xihcK6rOTox18DDmBKcHkCbfOBImK8ejDtlpVCnIFF1GO+Ib9/ax59MuQ7uZ6tPSPoc7+4UXcpMw819Mv/L4p6mtreh5pL+zw1tthXTT/Yd1cr/lPmtdPf6BynQGKadbElaWamC8eGNBcoUiXbVwSSYRIizbgCpNf7ejr4xFdvx5/BhUiQKBUrGIlKXBwc3ctU8dvZpStEJmrV7g4NxNnUB4vZfHDaEWSKnnifG39FylxHz9N7ejlwPHG/SgLqx9/Sv98iA6cEF9ugbP3w5Nw1wP3P4n2xpKjwsdeXnA+TJQ3eEpyIMoWm02v33CZ5uCpo3NfrSpcR8PUSReKKhP67aIJoFo8IBeeR0co6j3v+4gXh9Wzk7EGIeynk/un9CNfTKcpw6EOcHw50ZvP5CrmPtZdubpCj4Zmoa22TRwCzXUo/l3UWu5XmaRdagEgr64oDNvK92gedXjZilf0rzGMBdb3dgH3a6ZsTXTY64zbzbrN4P0qQ8NVzrkA0eJtzTr3Fz8v58xmWcf4uPZhCE2e4jA6U/lcJx89banF0Bvu2h7Pm8YKAGfmDKWnDKeknxpMJ1YthdF3irypnOY7wJjpz68Mld+pXPgeW0XEZ7CQnnh+N7ta6ynmJbnHEpOQ2fEpf4l+CsfmVWVjkMVRw58X8W20Iz1eayrVNoFFvsijXrtRWZcWtp0ZvrMRB9P6vHtP/1/eQ4hnfggJWEwl1Wmys0QXk1OchM7F43aP6L7xQX9hVdYffvx4MCx/DVjO/WW3pvzwKs3hBEyXnjxJWxS7b0wnmUu5zCdHDYO2kOM2KgmE3RcPs/n55h+0F0xOiGFwqsyXALUUgdvoKxsDs/ctLOaUgyhKizK8hyBpVcLzy8sgOf3whZhJdZu6IZQ1No9gVbzHF5ZOW8AZGtvHYaHl0VtMD+v3CmOBDxFN8SfDHuVzo0ITM7TAnyDoBgfjkaF4zl9otl5QAXTqqPsBUPLBwA7IBvr2u0teLe5qWDLbk/Xb+MPulevXbvorbUbVr/DBtCCItmPJX6+SP4gP4qLPvhv0UqwdrgdZ2jVov8vmC6ArF2jwjZlDtC0Od2zX2Tps17N1k+MTwD04K0A+UcJHWd65uIffstkfDeJYFEq1QB/IfDrWSLlM98CpZ8XTHGH/EplDwaGeRQid0WBb9fVm8YM+hvIf15jHPmzr4G1e7+XNkkxLcfsQqZFZsSn/iX4uxaZ5ULj/QzMqmJx8Y5N6I8nVjtB3yOCea7eZu3X6eYX5AfFuCGrpJJoMOJcv6vVm1I1pXWDMrt5Hq+sjD/gcEARiukSzLo+eqn3I4DVhh1M/p1QV9MnXK0uQZ7EIKKLMxIZlozMdkDa+rHEdDP780rVvWNOQa/AOe5U96qdR/KSAbG7bMc2t/1ygIROm7EPfFNbFuIQ9sj8kzkFf+8I9lIv7c0jzjFtqfU8BQzDJ8372zNCDG4vqtjPZRXV0HbYvqawlP9b4wkZqQ9SEjtzWWWsXz7xQXJiFfH07qSLxpxhIpbPy5YYi43xcFr9+xexpKnarCvl4zD8OnU+XN2AhbBq3WE0CLBcPd2y/Tn13LvHegz6d8YBUicpadvhfdaOFUiRkhAmKd2cgWI7m2osdFstTGJ6P8OCef5V0TfumP2vGjKkjKUkD2ETySkTwFvkzlE78d10Ff0gZP6jNMjd2WCPc7wgxBZsyx93Zj/LkjzPAo1j465umdzZDkplILOze86gq41gkYOcsiB4DnGYAa5WkCBPohPTnA3Inzdk46r2QI2SIZmOb2OBq4adbXTBaWoEvEEJi8Db4TalaQp6pcf80shGnaVXp1tQUIhAvbDF2gdHw8IC+PTpQPb6qyATPsUXZ8BWeyeZyJ+nUJQkayYTeUjbBivkuVyDTLgnDdA0cb2XkAmfapIfIH1wlWutUL32Rv5UP/q14d/PQIxjp7yUDGJ9rnS/0ZXfH716/8/Vm2z8mx2RCQ8R2/txxlIt1mFjKWqzwbsvacMSSrp5qBCj2pftHP/HHRBxSwHjB6/BrFQbTN5lyb1LROyigNC7bKNj3L5huTvA5xaBip3OCCexpPMpHj5VmUzevUn7RDA29t0OY/JKpJR001AhVoVhWPM/kxWPywAaOXEQkFSsFhmH0AHBEQu73mxMVMMNFGdyRI7xQJEfxgltJgOHtNaAuTTLnv4vQc2RifJqWLAsH/vRNX167axXFDKU4SGQL5szL62wZk3g1WwBxw0ndGiqySrdOED9PDTsnFktWaQPDhz7rsWtnQPSVGz8H5NzqyA3z8R+fgRWzxY71BIE7HN/abEz6lis/k6Ps+euFZhHzCFkbcubzXGHaZmUJy3m958TB3aOOU/qOD4vSSjwkOKKdCedJ3TUagtUniMw9otN3cUgI15y2tzGpJudYiTFcc2NSIsE5We05rRuPiOrhO8xmVOTV04vLkXhbU4LF0Ctx1dOXd/y6kSnO7yytPBQViS+ssILk/A8ZLY6ZxH9CZWpzWNdoC055dEu5kyrMe0vMwQ1hFUpFKFccNqnFArMHfNFjZWETYHu1QJJwXk3wJaiD4sKPyjcWujNKhR8qAVNZisWqZVTNcWT4TdZvaDwdal24X/LKnhVCpLGCmdGYp0xM9fCy1UgHe9aAGojUCZAgX4+0SzeY3zlj/xjSx0BNHp5ZkLNWShcrP9ZtUA4V38ToGa2oPMTAgU9XwVBY0ThxHkjeLb8l28ei8MKbS6uSmjBrqKpSp0FkUMJZOp3Aj7MuqRFIdUNJlthVZHdbX4+nJgixeMpbJGOhjHTQflXqrE64f1C0afFkh05h+ZSKS2HcuJoOB+N7sPRg0dhHN9izLL0AuksU14ExAc4ByGXJCUtQyYNTxKb5yI3SwwjEz8gsR8LgfWPXV+NtQnHAvdXyLaP1oVioTjFsn1yHCYQyDPHyVKvpqVHs38lJGb8/ksOZrI+sa0vicA8WgWJ2EajtRNJlcPom6kpE+i0iZTUm/ran0+PxfSGMWzay8NJ8RVIWtENLPrl7qQEDv57+vY/oyncEIAk3Y6eWW81m+sUwoAWERkOEih6HY4qs1OoEPpEo0FNAmRIh6GTNDkUSE3MD7dgYYkHReVac04zyX9roKTgoUQSvl/GMTAua1FJUMDsLPSXWAus0UMJcDqevJPC0VNzTXSwelVpqcKoq1WJO+x2SWetEoYLJfWhJbpvLBrD+rwCv4VlplPcMhnFY6axLAV+gA03NavkHVabvKsZMtk69e/BqN/sTD7PzCB7JN5Cv4XnYBC1qI87daBlWiFqqeA22TBq+4pjGVkiGiUeS3w+hnstK+N4GKaC5cn5ITXlhxxGExcjnB8t8RlEUZDQ3l5e1aaxfKMLLakvkmh1tUpxp90u7qhV6QylCvHZvHy/lWWiUT0yGdVtoo/dd6zAZpvRIr1ol7dSPdChNplbIVW3w6Zqb1EacN+GZX1Ock0uorNrcSFvd3gRX/v0DDuN7VWqWF47hcGyUBluhYqeZ6GB4Z0GYxI/nkVNE6Qm0Rw9SCXaalHRa+7rziGRM8sO1zdpFd1Wk6K9EdLBDTJZfZA2GhU7mE0xwGS61ElLg9B32jVGEoKo1hGYZDWBqpGADjdAX1chqD2MsOIUyjw+nU9DP/sYiMFm68IAGoUTBWj0/S1fJlchTFa1NL05VqeMz+jzDVBCWZaLPgGS1z2K8Ojr1ku2/YGFIqFoi3s7pJNEEL9YnZh6FZ3+Ct0F6eCHsv+in9LSwuqYIrzFjlOHag9/w5W16FtGLCN6uTlwaUq3ucQ1sAVui4ZXBK1ta4pubyxWGoG1R2bo0jNfGbfmFTg5zGYwLYU1YK/t4SOMg1194WijOFEwzaSiBKmJVGc7AUiIYnx8a3TfHfiptV6xYDpdRJ7Ix2FXmrKdKXa1W6U25nsRFlA8ZX5pJuSjbqeibqNSnqFSnwHrlPOlE3zxhepknVBZvbf/2KapNmo2ZNALe/dJYvdzWv+kyfabdrSf7EtXJirqXi3s+eamwtgvDm3CkwHlpoN84nyxUNzp2/asoaTkA6+W8eri+8Pu9KxaHLVoDJf2y2FkvPPOzGI0K4xUgDrzYyCVeQMCTvRyuaXqhxZCdeqzVNQgpN5GxSn35tKme7JtgofOw0U57z+awHrFeoR5frLhyX9P/2s8f515wwpiiVxevCieTknMkiEjQhDF3PQ3A9PrkG8sIGb9Pk0ZNQdLYq8UGJL48UwqipCaRHUsPF96JxGnjRfFMyipxtRoijny77Je23nn+YKclA+TkR+mICeQyRMgovb7fGhw1Fudxz8owDqlCzV4zFS+II/bXlXKkYh9bFaFCWNB2TVOpcqU50P8oGqFnvEeOUTfZSPzJTxVVGqjzxtjAV1f9W6uTTXN/cOj0v4QOtfv21j+NrUSNdp4UQ6dkkpOjY/KD8wfpXMeeCv9Vs2tX8zPBoHMLfls7jpOx1kMfsvS6oW+PFIQ4ps8jRdAbrihVaHqcDihzjaFwRB0KAnqzvbaerqNyHZDapbLSqTTLUQmDWG4zEQw/541vxUVQjPsw4v5HTgGULYn0szvghbJWf0cZea3zABjnYsO81uxXurPW/iAaZAjG/zcMchWDdYclzVWR5b53eCW+bw9MN4tLez5uKHctpdeNIF1wafjqeYbuMMcr8Z7eP0e8LcxLeOZlb9QAqvrlLLqaAGMQKKm1gkaBboU0eJnctMP5iGzsLVMqYObVMoOu13Z1QTBdGOWZ6bwSTnTbaOxWXY60yOTMb12BottYzC94LK/uVRhyOA1R5CxRqctOmPcwvSZ6FSPVAbNBGzNZ1P/JIzSt+C4Wss7mvhXaA093AJypzzInITcYZ7qYHCSpu5dRE24wijyNZHNoel05DPt3lz6Nx4nCOSkx3sjNo6W5pBoTMiNFyorBGQdqt7yZSqjCo9Mm3lg04XD7GAinQV58WKbH07QAMgD8cSdETaozfjwdE+0kHXEAgPP2lWtGWQho8qI4fF+CvKXxfpGRC0o5BugfCodJmPfdbFYpxORc89qUqUOgbrA4bL788LtLmYti/qAgB2YwTS/0Ag7N3bqsij3hIx171L/soCmqRWWFW/p34pl1l8MUQfMEbtxWkGsRQ9kYwZtIjuSSUUxEuKozv6LPPvqb3P+Rn5DUsJm+o0YroasSdMU/KYhei7kZJ4kYquFvuyDKciD2ay1EnDrqp0ZFJT4/sYmM7297T2AQw01NjJf6mMxy004c7pNY1dBZrc33gz8FsFWXtgstAJ/xXR0tgWjPynLkJZtUR2P9UUoCVPlJSFV9tmFJHT3oydb+Qq6AQUna8qBBrsPcGl3PlJh226hMn9PzqrZQkj+JTTPo7URSRU0WiWJ2P4BeiI1dXVEaWK7s1YiG8uDJVsW/ftrqJ96d9t72xwXp+yfT4FX8NYpa8emBZvgeRvbN5q3TOnmDoIpQ/D+TanRM3sqb/7pXlL+R/9+9H/+/DOaeXFasG3KnjVm9F7+8ql723rgtRAQXmzNOWUWJMjtJILjd7dR9faq3CvBqlaWSPs/pp3M1M9STz6p+i7ADZiAvfdcuyDU8PrL9Vu+OgDuyn/7vGTAvYsn17zleep0Km06hXqelvo8pvw3yzsevU7yTObkWRaAO9TXCqlOM53F01JmVsbKVNrnWgqXbWbSXBBfAetZXFinUMIwlwVrATZOzHa66Hy+m850ioUslzs1NfJajn6qQK1Ts5ihTrVKq2GzdBqgLbWlDAjKK/hmczkf2ZQBm13jcl5zBS9si02GqM2xq+likYaOsacQmQJRh7FpqCKxmppjo//YACu6q/QHx51g+Q/nJw2ubB1RpjMaOVoK3hRkC7LJA3UCSF/N5RcpGFiPs0IHDa2q098F2mmFIq+WqdWV89g+PjEHOrUvbL+GSoC5Ik6en20xNdAUJWEmWzjs0Hu504+IpoDYj9KnqT3o9WSRxqCjq7MWG8D2PT3ymusV39Tqa/c6g55kMmaBkDF91aPWfJIIyqcItWlOkkbY2qR16QMcZcEy++0CSCM20nA2ns3jsUvcHLllJWCFW1ogeQvMx9XUnJjOu5Tqb002tOe7DPVSSUCvVzQ3K579ySfaTBSBwEjJtfIFuQYjQSAwEYgGEDQmT5nvQncv04MvWw8p7FKewBVg22wBtsDNlagc66EES75GqSpu59isHRxVsVJrzbPuVrolRoNHDEk8MoPBIxuex7GjJznqYp3bVaKH2NdtaEA8e5deoFnHx9Z0Q2QVtyEgldbrDIqm0eMFROvj+bnGX+mupUJud5kKEPIYzxSEpjPZGdK6i1VuzwX+a0ZL6cU2XHYcKuM2DZAraRlLSPhhRlYO6WLwvkYs0ShRSAwCnEppysxWojNashk0RpY5A52VlR0Fg4Nj1tljFjTxQSD9V9qxKrk9JSuijcbWQ/ojxO1/ef9QHek6HJ8my0TQTBu57fu38XdaxmZi7nBWVg7qWvCxYizRIFFK9AKuym7KuDs4W1opNjv7Py/oDkW9QA2J1Jn2VGdo7StojBIC75gv8rU292zaXRTqbtrm5AC7Nvv7nSmfln5kI1+DhLNQFUdUpDKripsphuA6OOS9dJoV8Ukmh5pxmaaxqJXmGEFBJTvsIoM6vTCwkTv3iLuoruIIi5UWZVHL7UW6BfFpDA9x909t1SjMckEhccHNq5jyl1jcy3IMLmIclgeCNHPz/lshXylHUCB2SB09NCc/Mw9bIUXMy4sZ0gDCmBV/aHIANt4q/Vb8kQ36HcTPbQQmgdXZrN+z9b2n/wj9apJrTIK4KYwzHrnIDlTVDgKOHUTL4GVAaFqitdE/wFe1VwEywhwBqNX3i5ax9pWUcPaWr4C5nnCzpHI1a5vHw9hWshIWR4BxtScCXcUrmXv5TD6XS4lwT41cJ9fK9b/Y2fsKlwFmb89X+GQMwoSw4mQuiVooIlFG8JgoC8KMpciGg4dkFCzCEmXG5H5MIYmFapdUikdYEeacZPxXPcDUy+u5gUzOQZgRVrzUJVULxSTyqVwMwhxl+WvLUPCwbGWfg8GfJpNEqkUiwx2vCZOMvAHCkJi9muKZ4p69IHY9ZtFebfrYbkCtlt4sKrrZJqskdfLKGKzv8Brn7qYujyFCvevdNDsqR3qJwz+CHHFWjGhO74H75uoRqBvBtOVXY9/vQoBr3jScO2aNOiXqOGWbtgLhmCPa/DvYNYzY2mKEbN4Suxjnh+wFDJHSpGopSV2g42Ib8ojYbKwlIZ9SaJyzRFNRPKRp71VsKwGFprlL1eUUX4Jzz8HKRF7jNmfBxpoG49G3lhyxNrfu9ORvrJZktAgL7XyujKvPr4oUmOXkcoFAqBHTTSymRydKgfTgXTdvN0GnMYjIg160+rp+0h8Qm4jXp3k2lcm6wLbAwauopMMWP5uTJ+ISYA11f9i+UzkQkc/2lfN0khLcDE8TJmKl62MdptmL9Yu3cxS0KOx29dldMVQjlmGUbLfoAUjHjXPdcw2UKFeAzymSSDjFAb4LGC1cO2zQ5muY8hT9ZiwlCZ9SZn7xXEfwkXHpMDFZ9/97CjzXptPD1xKljJj3Do48Rdstz5/DhNo6qFpikvfVSkXSl+S/xOLjBPIDxfsCrD9bN1yctz0QsLLfWle3pTg/yUpWwVp82VKXZU1ZGWTIVla6KUFTshL+iD6wrex87D+2JrGvmevUPjrlAPG/Ul5RIV8qYx+3SCrlFjOWSbm84no2yWygcjhGaiRsDskkAxh+wE1u2TWWm4Xtys7uxKZdbdNU8rDGGIRpaHqbC9JihHSblcrl2qhUm1BAs9uJYykrT7ErFRCDwY5SeaVdzgsQXY1Z5FwEDif3O/o39Dp6wZQQOhUR8Qv2l+R0BHQ6POLG4RCm/t6n1afCne6tI+J3lls7XL1QSsAp8+9LQJDPWcDZw3mHk1DyOYxgDJltpzLtQkH4F+AOGptrpVHtAiHdbqUG0+WQXH6FlhHzwES+9nptrssJO527gdMFezwhHzrsOpt9T4jbrXO5QAIvguPmLH79JRV/IGSsEY2IPt4tGZEsa//q4H8eXGf1xSJ2MclE1du0hKd2HjERaqRjebkeYYvm6O3ZeSlqOp7cl6hlqPjF5dxNbkmzBHT3nZJ9mVJyV3b3+y9O/nB67metq1eVTJunJ2+9gd8A1fxDKbeL19OD7+kN0nR38wbl4MbT2umw9jlo775wLRcrKhgOTgk+YC39+4FfKy4LtvTU3NSq+ecBGCq9ZL40eeiN9s0F/g0JZOhoWKvlZxwq8qSk8xTyaJ1Ww8/cVaRNzeDLAWGEe9m+6hegKxwvdz/6zPT4Mw9AONzv+ui8tKdzvgh2jDvifA4vpHK4fQkOwGXDTptS4bLBsMuuUDrtq3blbmexduTiD7BYoxKq450xR/ayMrYrWuywFigCK3fiR1nMUbzXmOgHXK7m9gmNNigQbKu2JxjMt3LlY4zGU+2bVPrPJVq/HLBWw2Cv3O7p5dun085PquwLy6I6FS6ltmq0rLRPoH2K6qMoPqSMVcpTfcqvk798RLVYcZt7E4BX9q8cLb/SCWKbI+lf6JCDzNcfia0e8+gW8kLQfOPcEI0Z/xqbdfgnBIJnJRZItTZ/2NVwKn2EAy+VFSI1XEI88DuwAu5joMoYlNewHA22vLUUtNnciMZ3xfoLjjJPEqw5J7vgJRDyN7sJiAnxJtfhdRukOHL2HCBc3qOTd0GT9gBBpRNd3YeQE+03w4R3Wh3EFUUeHzcaPwFbTS1L5PjlGtIY3XKsudZ//dytQg3YRzbehVegT9876mKAWObKOcvsHDzAaMDszbRdYEHcpIIaAvSL26H6jg/1ygdHwuFFMFo01NXqh6YD8aNuCvUkwbAnqyA5lG8NgQDhwO76Odv2AzT/2buwLneSq3X6zpJslYtwx7gTXubfT/DJrmAPNeHvVJ3uiSFxICri3Ph1hszys9Hsn1yU+/N7RWhxUkMsV2IcMf/Gvh57hnuN+0dcNq4xbijuKT87Xh9fE39BgEloShhMGEvMSZQm1ie+n/gyiZfUmbQ/6QdkHNKO3JOclFyd/EWKMuVGqjf1JaoB9SytNO179Fz0BvSzdEP60YzsjHWZMZnvZZmyQfapnP05n2I2Yo5h/sFWYg/jInENuL/xZfipXF/uOQKB8BmxlPiShCJZSRtJ50lTZDa5k3yPEkGBKW9TvqOWUl/SjtDdDAzjGNPOymA9Yh/l7OOiuP3cx7wyfhA/jT8kiBKMCo3CcyKF6IK4VxIqWSPVS+/J6mUv5O/L/1TMUSqUXlWE6oBqZnk15IaaoA3QA3Wculg9qN6pydH0aS5r0Vqn9oT2R+00LIfnw2fgJzq/7hN9pL5O/4uh0/DAaDKOm/JNl8wl5isWp+VTK9c6aX1hK7PdsJvtS+w/OIiO1U6+81fXVvdC92ZPjTfTG/De8wV89/KYeUvz4/Jb8/8t8BScLEwp3F3ELTpX9KA4o9hfPFR8tvi/EmHJcMlnJdOl6tJFpb+U2cr2lpPLteUjFb6KpZURlSsqj1QFqp5WR1Q3V0/75/rP1iwd/9t4pOZazR+1iFp8bU3t+3XsutN1VwPRgfzARODXwEy9vl5Q76xvrF9cf7WB2HClsa9xc+Pxxsmm0CZ2U1nTvKbtTReanjZHNROb3c0dLQOti1svth1v7+7Adyzu2N5xtuN1p60T+FxXWXdC9zs9xJ7ZPVt6jvb80svvLehd0Lu390rvkz5TX13f0r5b/fNn9c36fNZvsyNnzz/bMvvdLA0Ezlgwl+dTWqInkCMOAJYSjSBnJRCt/BbQJwS4crzwHjTQ59SPU7+zFizvw/szwJYEOBRuekStDm74ps53TeMfVCU3kQCbwJ9Ut+W8/zIkDmhHdmS/OVk0pMTzUeY2uOe62jTnGXwfZcaSbnPeXHpUQ6rx3hxb/ah+nBuWURmVg5agMz5EZPm0rA3Bp9QJ8XLQakArJcQUtPSNywoOiyG3EVRUPq0zChHSi+civZyagwPtuQqhbDYbIUgODs+aIW6vHRN443G313tP9x0JeHnJmKPQtHieprW2VvtOlA50Izdy3z5FHBCDScETvHWDxGXfvjyD1LBgUs8pBrafl1He7csP9ZKkdybp9gnfx3dnVRnQGRlxFab687bAL3ESIQT0yZZbdXI+9Vvi8jYlmaK6VzqNzD5guWzNiIZqQ8wLbJAVC8sTctffjlDZuOgqmsXxOZ59u5xO/1kkhKzGv8m1I38+Oqedm32A5/xc9OZ+VQ6KuXP/srpAcv8F5FbbLpOgN7NKNaVJ0JuRTdBWNQm6zENhX27Wm/c9vVuQxna97FO/+G5KubfrzXyLPm191dJdD4fRMBr2uVb9FiOthFLSxYL+c3Up2P5uRNuDFAlzItSi5xRMlLwj0Tdj63Me9MfLKHUZczE0LSJyaHI6XwcwNy4iUvQxnDNJbePCQb7Z+qNvgjRxpZPp4Xx+2KvHjuXiNtUZe8F2bV+TLZasVu492duXlK3OSjWWX0cfaU0fFJ5JilPw7H7wiBbtzd4RC/bdn59FJYys5pxy4fa7xh5FpudWC+pdueWC8K6OIMPT6zaDcYwQsEEYp0RIiSsT5Dt0dtBrxHEavYOzarXVG81c7ajXqm4cZnYRbooV0Q2QBIxVdXikBrg/qB/1F1QnkLyzBqL8GxI650MykYjTTX/4f9P9kSX82EwIAuY0XVyuCWWuuwRrme84GCH7YqKPbh2OGk3IfhLG0rQp5X19U8o+a3ZGs4PZdPrjHjV/0KpUqmOifX8dnlSTp9UbDWsGtL+c99hAkKHRYNtqZJIwFecU30Tnv5LQboAU3/RD089ugWC11HiZgvAebRDpLN1vbkilQsP9KahXKxPut+YfxGy9WIkyieeYvvmmPYkUhv5UBu78mXefD19OE9rQug3rOQDMNlVz//zY+XOYKsfcpwuGaROVl57vIrg40LbQIRi3AFbhr1BEhC1DmKXkVvaQjFSouVs4NBtfsPxpm/pZKO+6toPxQZn9ZllfaPMOZzC7AAKIYLgAyovcEMJlK0DkrZytzEYMHgf5V61/tHj/J0bq/jUI7y1VWqAalUqz3aTrteoIr1/3+icjYMjpv1kN3Lr1s4jCyQc4FECWZNb2IZk1vT1ZQ4z6cx2MgA70CSzKKFMadrgiUR2LOAlMIaUU5GaVSKXFwk+GYQAvW87inIH/TCMUEJG0fOvj7rg8D8PQNWy/gXiaUi1AO8gPfbSMYeeVxSmEEuch2eE0hY+tswlB6d/4/pgN5m/mKja0aXeytlwQIPpCGNzTCMqucFtXkzeiZAjsJ0d5/YRjbfcxyhYcQH1o/NA96yDCmkFVn6IoPMSZWiFSaa9p+6io+0NfaPWjYdXgKtQuA3bhCBpC00cf2kRa7sTxncWCsbN9jo/uQi40SRPfWUzdD3Y/xkd/JcVpQwbx0Zcrlsm/K43hAdpDZz12zowkvDxUK3HhenBiLS+CmR8zcUEKdIRY9Gz+LCzJM8yNTgKcy/93sh12nVnW93wKZlpVOKVEgUMiqU6z+R1k3jlRNCbhkf61Hr+tHLoTv2XO8XBYbTvYMCkBPLChzMzBiwAK2YjdyD41QpEwiyIAZcEJ8H+o0oFwDs01rnsQyQshmZLf9cR3X4hxDqZrEzL9Fmx3nwE8Amo1u6pw2R9T7OsV71phy7NUuodh/zwS5rrZ9TxX/Y6WhqfdrnvKYR5K6EPexkA3qDIJ9TNWPI5qHDN2HcwEQyQ3ssd7yi7oGylniVRCZI5+9PA0X4wu2CK4hifvWma5npsR/y2L0rLqJYlVr65h+f9v1OmUf2IE2AiesBLeyX3HsfB/q9peIwjmI1mFigETj5FEOY4KxcgnXZ3zTDrF6iEUFOjHFUGI107wD5GsbK2qGOnMAL+ZRFY+fqKQkIkXy6vc2mBtvCr/v6Mju9wNULsIspK9W7j+8PbFW1A8rdd7IaSUQsj3Hrzj4R9+6z6ejR6FS/8I/AmW40vivdbNWe+nfLTF5mK8YTxiLOjpfMoh2RvHsPJZJMPLarxgPt9wolZ2W3DcZpWbAvIbp2uTwsE1wLusIlPlAAQ6mkcdgq6qAYPrl/OGmgOH6GIini9eKnSk5H9Ycxc7rEapFqvZ7TzPKBeFYzNWX5cfTi/5tnjkXd8q8t+/5avXLjs0jRlqGrsuxqODQC2DRKwNePRVmoVb/u2Us0NuLpjipzULevQNEMSorhwfhlP+oaH+yd0fjeJ4rOl51/BWACHeGh/M7ivnteMvO861vA2AHKFO7UyV5SqV7zPoZoY8Ys850AlAYKwCWX3oTAwKZDsM1Vx6tp2Drj8ExipUCJqzDDNp2FnWAQwOp+7iQ2CsIoUG27E3uqTCnGPXyhDHc8sZTSFI7Fqp4XhuuVqlHRvFri0kQXifHbIAAhsYPGegMBYeOQM9DcARNychMGR9DBzBdtp9ZG05gm3OTPIF1R5RQ77enCSGGe+nVibwrHuXsuLMtQpm60p2HLNiWMLIjyx/mx42JNeEw7VHb86dblR2IeEWEE2FJQxN+b9niTLDvUyIvbqDuCxAXZ33KeMGkBfbFVKfcO1jZHL66Bn3zNmsjKSdsRiMKd4TNXnKvr60PDnmrS8AwBHlDLO7TPiYlJvKi7zudmF564SNuJBV2kk4tguRTehkcoT2bSjsdTmRz5cvVyZSUnV9A8JI04+jquQfKR5pyj21VWl/zdhP6qs7ptKGu+k57QCSEsl+MdNpxt9Wkb++eojgfcxYOOWTilt9FUsop34Ke9oBCaIZmMVN2dSpVcqirKoyWJ11D/sDA4gx1E8g23ACBRfLDSD5ZvKTSpbieoTwKOJIhbpxcfHoAjj5IVdQCcWKCfGW3t6+rE1cRxmYUIREjaII1ww9G8Oq+YwYq9mWMRfKxbI8EprlByo3ikfXc/2f3PJV5RhwEI01TgbBW61symZn7SiLDnUDN00sQgHqBGa2ExaWnpI2KpJR0FKnNCGM2PBfIsCyXi66SV1eRk7CVbG7MtvtSWEmABTzRTGkICYQARRVMDwvhZJ2UTWc71p+rjii/EaB4RMsslu+/RMC5pNzX5xpFx7/fenrR/7OIlxwilfM/IDFeoV/qPr/tx4lQ2A9Pub2qPjftRvp27Tsogw4VjcwNX3wJDqHLrJ2naeIjfd5tD3AhKojFDMseo2LBmfIBdbQmNujn0fj3Ofs3AiuGZZ9zFMDMHhBKflouqcNn0d5HIzZsfOQzrDUSk8Z5OLV+QZtTnj1UQB30RE6mUmX3HfVqavMk/fiGD4l2sdq7Ri41CEkUbhnKLVZoOeSPyiRGII79NTf+Krqu26I80kRuGfEepWY+0BZOE9PO/Bzd8S8tbSVlUZDNds9c9DjVdBe42E3WObVYjcitpbVZ3Vn8q/zXxQcZSp81sxOk100ygARWANylnnGZPhjskBelUaxTX+aevCTqWuRJEuzm9J+p0l3aWp792RwqSF+iOPdNO53mnSeSrPHEoIk00vUX/7kMLmrTmcQACIW3+3x7b3l5DGQwJDe9m8P/ttz1xdA8SBm6N6uiM27yepsH/IQD/Fqovyuq+B/biXuPbaEaqZaz42uQb6o5nYH4C0d0WtUbdMOv1UGyst3q31H8osttbRojmJQ1TnW2MAwCjeGHxBoYuNTRlGIp4g5M5sjz5BWgpzf1tOOFZzByXn2Sus88zrVGdJqTP5iYE0jxlZM1nluOWbdqOENQTOkdVCMPKhGaqQ2BddhbZ4ki1nDzvPbWHOIrk7bYu1S+Y0dylYu9cs0LNYOHXvcSESVFZS5aCJnczBjfUwi21V3ZmzVUv7nOE7l/Csh4mr2XhdFFGk8b3nPjKqmPLnF3F4iMY2WpPjS1ch53BhvYNtfxzRZeNWu4iF5eo4RCMXI1KBpAULXqb9/M8Opqu7MGfFMXikeybkrJzNPV3h5z1T10mwPb2L6U6j93fL1c35OXnfhJUiVnps4EqxSnUYcCWQTdBZxdMZQ2EM+4jfyf1SYQEJi2QMHRvXjNjK3/p6J5X4VrXy5es4XXt0RglMS5VE+I2uCSowdIaoLWIqbp26DIMGYBy76HDL21D3FsoQzJ7vq67yUVXHLpaSUpqXI50jTU649CmZVt/D8X/ZXTc7O5riTfn88m41bmW8FH65fjXLMVwII9/F/nVi44mn7rDSswqyU4rBEaZTeKqkDYGzh4wBxJVyG3F0QM5aDD1qF3rsQRBHtul5sYqzqqirLF4GtRe+cj2V6FqVlZcRvu7PuYBpXdhlnNkrWTlWlTTI8i9KSEhMX9CN/o98FpbjHd5kYKBpMIBChUCeYh6XViKZkWnQUwrpw7/GRrDLnO9QxdPI6oaoSDIWyCde+/ndsLZaYfEXtSeZpj/2nx/0yLfbOwRsIdTvvk56mtdFxl6UT+XrD5mSbebW68QaakAmZHDG/q696Z6AvDwF+IyhIS0BAMdw49x7zhTfzFjDAqr+5wFIEkB4OT+reKqf5PwyBRtwPPQNQv13asRh+hjPmgr5rEjm1jRe21ASLgGG/IaQ8jVVcxmXE7TVqdTh1Ad8vhNmaxqoj44h080vefNjIBQcHqlZJnsaqGHEaTAghF3EbuWZ0FX7SfBeqHm4VzejHKehcui25vgUU3FdADdI0agygJSH6ycsAQwfeHHlwa74VSyQ5OHpx3J/mwR2gG73m2mSVDk6SXO9Py4L3gcKHL+JybWfb0qK0qcDZb7E+pzB+63seDjpDXuGZQMY3qvVX3OoBKcKwSvGm1elUAz9k5HPeysS2FmOiG4Xx3bKqKrf8nE/R6E9FdKGtNjuqzgZIFECBtLCCCSFmIhQ7n8mQOGRM8lTRA6mdL9VyyV6msU0j0jxNknuMerdc0x3CZR0sNonEh2mSvGIcMSGEsmnsOohK0kAiIiGxvJSo3qWzaACG4Gjht6MXq35/PNW1IvUqb2UeNDwUhBRQnMIXp0nCUQFZ8HIvrAwMuNracwhabVWcpW4d1blb6xwCEm7t3mo6ymfLHFsGEozKlgW6KT4MS1T8zrtdd4JXqZpFc9d5YCCPWyaOzzr+BS4Ha99qtR6qFU0J277zQyACV/ofUhu8f8avHM7xT9vOWx+Ig4o/5NVHVsAH6eCeayxc4Dpqey6z9A/lw8Ngne+u7wH5MVgNPgAf1Np2Dd+H//Hq0Q1/9uY5YCdwD7xsvcwkVCEVUhUKlm5611V8a8ANcpWSB7PjeKnw4Wa29PdvOOAOwNdgR8VG9i/Pja7h8//SBDKBlza9+Gm96iFvdvrN4FG+yccFNY69+dW9DnN8AlDpWCpX96VIpJRAvWOnw2qKtrh0iTndMx02w6C53tBwmGmsGZ5Dmve1EdlkvdNy2rmYJHESBxXKxSsUGhuT83CheTjM4qZ31e3saVyW7m0JJeAsyPa5r4MoPsQAbgTWiixrtfaOozMdfc69cAOzymJgVSgJJ1eUpJt0b6BoN9yM2FXLHJ28wpZniREsNeBue/8Prq5CHUJZlWVRPPeRGpy1zkKKaswZFQ3jf628sfX69dVte9ILrNKgJIAaVMMuiyA1pOz7hD/oD6YEBNKM97J9L3wWND96KCv68UVsXtcZHqSXTdFlTsZsqcw/s90BxPWsEDNcDO39us6cQbv/LIGR/MY9G54sfRFIM2PmJd175O9LnG7rx+xH3PEMuq5CERQVY/3U5Q6I0HFC+6ryfQb3GtFvdS/KULYMeLoUNl1w/evrAuv0s6K1gDOyQrFextbj/ckmlGUHoABQeQJ+e3NQ6SlguXacg7U2ZJaiN6o3lGVXX/QpL7HR3g/OHq1tAMWznoOnAwp+u1y1uQMEUs9OF6pUftT2Pit1HxCvYMQ5s5SomIEaQKYpdzmkiYou58KYoqYNqgoVe9eHr149DCxChaKilCtAfbvv529tOJxbXxTs/uperBIVFGsT5CW2E3OrjMz+Bq/k26YSDJM/UYPJ7A04m5YERyKac1SwNPJ6REsYr9vuBpV1mNH72yApr2RRkOV6yE+2fbBWAdlVPsgNSE6vfmXkft9S4++JqZFY71OtEI6t9ym8r9wmXEFkQK6TJ24QyvW94yvYGrS+HX8lUAa+5y/W4niD+zPW2RU2it1cmuSPbT+yoz8VmDQ0RUH1r+qZFASTynrwtFN3U9PQUObA8NV1Abj10aNiysv9vb7fkL4mwIcmIxlQS0ms7MrTJ4WcLHHeAGnQR/g0RJT6qIBaTy+Urt4c+0KGeTffJGQdbODCnqCDgAaL5vmAVevR+50DjwWmjrpO6YI4Ys9YpV1aj22nZBN6KNqvujQU9vpofrbto/05IJRCtO6Czjph5pJaQRIKTdNPvcjjMCGUUvpQ+WPfo9bTmqZY098aZSvtC/MVuc0ay3kyIVIburPF4rvHvnz6x+M30udRPCG27uTjG1wjort3of/Syq5A0bmt16Po7KofR5d+3hcoOvcz+TE6Vyz30QH3L6P/242WDkRWoYil+aC0sYNj54xwszvoD6XnwlG+JaPR6lDZm/1SPFiwKT/Td/JnJYerS2xPuczEcvOwDqXczOR6k03HTTflLxfy0qwBpYfyxzNC5Mr9fvqB9xQrr5EAlpZ04ZBd/zWVBrCDSMEt7yws/Dvykig1v6EvMjL53jx0HXhFtWOLghNyIhwHcfxVIgIPN65PG8B74Rfwu3ogTKAESni6NddGFlq267HRbQyvuIvOwIHE9RnYWsguK8SXcK4Ry66t0KEznPYuGCGU2hy+9HvVkgAZEgsbPJuLqKtbRSnLn8fAbl66dWoZPhhlB91aWS323VftjoBv8hcCuO3/v4q6/a7fuqbc5siuiUXJlck2COQ1OZgw9L4P3g6wx00cglaIB5gTCzuaUOW6rUyDPJouue585SGfYhg4V4HGL/EqYNPBWjsheuu28fRGweRoOm236yX/uo5r+MLEj6ptYINb08DC+9PERwQcjLCOtFQUcqFrN/TVV6/rcXI5wPt58Lqd+0sClx+8Xw5uIFfyzZzUgGAxUnLaSsLQTQ1ofpJAlTkGZ2ToXPfDRKGOlJ8dvc8rifmeERcA0P3hwPtnn8TgbtivV6QwnevUvXOwgipIrEi5Wwm0NuEsfxMggNymN3p4dmRfvr+4v9YrVq2vja94Wg1eK1KscLlLGZm1aePI3wR+m9+4lPc6OaM+w2ZVmooBYMcwXZNiWTqUsWkXlC3DXpkUzdqhjFfX9YI9w3ZMpsgiHERDaMhy6ECmgi2nFSkWH52pDhUiH1ted1I0PjrTRuYUdB1bvo9lihguoiW05AaivoNtBmnuzGxfzP9UvdXFsu+us35ApFosyrkbA8PFLFH32BQNh7te0ewQI9n5Yu4zw3Ixq1HrdaYIDzxEx+g4kAz6waOyMpJJKdQxcjF5O1LBKQ1bQmCD6WoSDbeFiqBJ6roBVg+LOm8xp0y7Cgp5bwLNMZRyDBiICWXdIAROch418HAVTSjBTDh/EsgrRfU0E+TKZpIHhT6D5X1WRPOzD5kcVz7asjQTyw8kEZBbYZyG/qpj2Sjm0cJlnBHLC7aEgHgnu2eDSL57VdoJfBbD+z43cRHX6/9j08IqHp1G932zOis1wsouVKdhgKfICl7j0HJjWDhuCWGhDazaKunP28bRxuZm3RJqwTzKbZZKD4rngMKz6Dw6b2RrlPMBVKOsaEoK7MfhnFzkAq5RVUolBvjjcK5elizIRlWDnS9Aw4voMrps5eu18wFbdXVXUvyJcEEMPFEVW62qscT4E4FUEnhxWo+tVj16vmD4NHoWPWthlr8h1vtaBrCvryxicqF8GqbnQT4wwQL0REqWeUXMlexWN+vOwLYQ7jo9heLymuhQROU+DC7k6JUyJmAvI0QXkRKLzNuuLpUbJLHLb/hlsT9cerEvX+ZhuRIai8kpb0VTLHGeFm9zbp598268WjyF96L70f0uluUIkwY436olkIXTDBve0grcFJrhqBPdPHt/Tho67BhdplfAUovYWdXuERM1xGqecymjhg6nGV3Uzw+hQiESNgoxE4r8U1SOw4hOZ9QAMoI0zh5x9pY2QVPoF7OP8Xs/pZ+ATyaRq1PkgJaPNxqGkSFbGvO5wB6+hIWXosxcjwf1GX20CGHDfC+wTbQOc7T+OOTj93xkMXyJmA8G9hDb45JEZVRRRzykiOMI4rGWyxBczpOkRSgp6rYtTjHzZDRFm1tae81Nq/bTmDXDWCInnWDWvs5yerA2G00aKPvBXX+rMLpxsxbwewzMXIwci1OkBthIIjEl36iIDZ1ncYoYGV2mukvSNGwwDhqQ+W5JHQ5LIYZ2VZvSBnVkHvPRrORX0Wk0CTk69sWriJ1X1aZBL+9cL2rLlDQWlQGhwzCKoHhSy9vSLhWxwH4pn4lYMUObEPHokhoiUG8R458G7LXce2n2W03Js9rY80I4zp3gK6XR7Nz3fVcdfbE8QUJLovW8bVWYHy5MaBUiovDUXUGgKpd5MTl1H5OosKW66bglTNEACTORrNNecEphHK9hJJlgalJl9rKiUm4zDKYlJdF278sz3DLhYE7CZF9AqM+QWbLQ7F+6iMRAzc2NRoQijhnlgEUVa5N3dagZYYuNN/UV3sxKw6jSqVHJdqOrJERROt640+aCqtm2KyAozUV4SPQCKRLsxgQbWnbiCAMbJKliXQxqpIyRXWYeUrLoDezJEhk3bDFTEJ6V3ARkg+ysrx8ZhLjDnwmNHugyZ4AaGMUPjBoz7K7CFZ+OTUFDAHUdQgPkrwJRkQaFxNp9KUXbDrm4oBkRxZlqfyRKHtSORje6Ao54WpjvmFiozkqtbCWuIAd9Rluiu74LoTOrdLAZWTID6pxsgp2ER10fCnsdIxXSc2daVzTWd4KRBW7EUbExPNL48WV8iQjKCrfbKNm5M0cp8T/qH3XEhiVuo8GxBaLZFXlN8pZAJL3nuFgqqT37rB9L62yN2/2q31LvL2o02L39AonADINHuRXIJtlZZp4BkFyzIjOxUvd8l50d0twlZgUdtuJ3JmKdPSXHYl10N66Xjg8hq246dO+gc95IO7aRg3bV5+UqVD/hrnuFamwwhsXsr23nFfX3NqtVBCOhXHMU/Ofgbv6obbGJK5CxYYhgGQ7c3Bt3AWVZkwT93cYZUGUrasYZFgZsnBoY9qSmxZdXmroxi6LwgtN2Jk3/HDRqVGcTXbNzL0WLzYa0hsplDUrTBjUzDR7llkNWycbqYU0S5hSTfFbX+5wJVzNgzGApbTXx7+5g5JR1IYbo/RNmWmtEVIRjqGFZyv2zO/hDE8B2VdZF8SNNV3U4Il3g9igrF2KPm7DyGoDLPpJJ/JDBR27Q1TJ+MdvwSyYYc63y5ZNveV7E7+WA0gxPPxfKxzoZ44e4fJvgJQJj+YY+1QEcDYXHWivOL1PhSyz9oL6/Dbz0qVVAzYNvHuvy8/gDzPL72Q/fdr14EZTpc68Prj94Q/cSL/HOVRnYGG2XFlNOfKeca1EgZrUJTszaIr7051psTiBM+kSwdocvM9lwWH6PROxDWr7DaHzcFhH+INAfg/7TBi9a+V3lyv7gkxXByyOtoM0/Rv8HuIcfuq1TL3/n7wP8EmnbxDdIfeT7rKoWIeOM71P4rrH5HlsAuFrjL8tlAeeXbeCEGPzvMSSPxr+wWBZG/k+IYBhiBrmbgdStxEqsW4nDPgZHZyo8P8VVXd43q9Ow1jpP62piz2EYpgetcn5Sv0841/nhg+DckjTyOfshZuLzYSdx+N9gyTETnQ9vSe2oUlqdxExsgVj35geNlzzTQTSPBeEHX26gq1wcWsJBK2P911tzfDZbwgMP6AKAim37XKzPFKxLYlY2PCqfEqlIJZATP5KbeTuInIFXWOSHjWCaTs8t0OtfWBZS/yfE74jyXHuMtpoBMzPcDCaiuXCBeBRzuunpWqe6uoOH/f67yVdy/zTR8t0tQH1c4eVvybj9G1KWf/gayP6tyEi9JM0KTzdXa2iqVU8wOea/if27bkmGh/BzL4aZF1ey69PTxC0AGqKvvTU+2ir1tZfL8toL35Lhf/p0f0PIXUDgqq/9kTFdxt1/UF2QEVu2Xlw0pXRdqRfhmHpOOfuQFXalZoTjSmoT/xkyZp59grCuyftVIjpR32UwTwqoKQI6dCaUBWrFyiQ+DeGAMxVHPyoKXoswicpljlPNQRtnh02tZOqorp6YgnCK6fqmkQQiTDiLZtDcdr5qVVlKsKkKbU59r4CKlwF335zajpmJclUFDI10ufXQ35bm4iUwzABwHSUgrASZfaeawWq3armWyJgIGZ/7cpkunNWVo4OLfDXVhK4F9a9X2fEGy7lQ02gGn7Eqj5dCAveKCxk+2j7X9QW+2of16id5p01jbwlt/M+FZHTS6j8n1qXG/avzV0e5Nfzyf68GAEZTzQuVAVB7Ap3Hg0J1WuTWTbZg8Y+PqxddPXy1Lc9wNbLSjjUHr8srlwzKAuDBCA8AzPWGvNuCc9RraU+HAKDDta/VSUBacO38bfkSAAWvoivomlHozcuIwESTBSXCCk+wZQskJqEYqIBJw+tSgJh/UQyGCFuU8m6BIeGIM6nrnQm9EyoXEVdcDk4E4OBFC2tM0DIlS95xc3edwJ1eTBfaif7UrCgNUlpwXULw4SbaQFsLC2SyXBMEXJcCplKAvLAOWZpZG2AT7SEwLgGYC+tQpD7pAOBC7HpDeOgGoOFroHvQfVnPbYFfqQSMqF4pqUiN1ecGWvTznMmE0NeLquIuC6JBLFKjnDzSlCEkli4DdixgAYZhgXmMPMDyaJBIYAiweSKVic1u0TisF8yWdZBKwd0np+cSQO5ux1sboTE1ZFqYOTkqHE1LIgS9YPz7Qari0ncVW+P+uSQ5U2QN/E4sc35nOGW+6pq5eQfvjGbj3onkoH4n1vfd5EC932if1PsjwrHF++ErbXh/8O7RgNEr7fH9mHZvOKyiO6jmw4pkTc+0Y6c9HyKVdtvUZCVbvjdiIyUN+nBkxujB9G3jOlZNxIhFNFyNIbfbpHYdslIBFs62alU+4Q6HNq5elvo++SItzx1U4HqeizSZztvddSGCgXUWINpEdlm3v2M9yxVfnke1cZqEk10h9J2yZjXpMZXfI2cVmhE4z/Aux3RKmUpBUtcn0epdf0opbZwEYwQZiAA9eJJF6+4g5JOioTnUx9rERy3EflW62tgBdAgW8UQAr5MZ2CjdZvISM0SXTIR9YduMS8RJyTZdaIoAASRc0KRcLslmiYkD1Yw1RnSFlEu2Tm3JNk5YRbioxLqqZMKY5yNlVNeMFRcQ01qWTwKDOWWk85IhJ9h7CgcRiHUVbPjjPMaE8HOAXkIvGpjDoyIkFsE+GufGXGxsXC6H+DTkULc55YrVah7ZIdwRk3GQF4p2+WDIMLXmUodFebgzio113mfrD3pAI+BZv8Mp6DQc2oZee1CUmUiF2Y+qwa5jhGMMNuX3sJir3bbpOpKw3EXDPTQEp828dXV5H0Nvq3qguWzs3Vxg7jGLblXOLYGMKqVCztTGfDW7NKfpcqxngatGmFd9NLmhbzmwxqSGJIFQtH5N0p9NlfCftojVOhm2NkukaHjM50HfRV3XOsrR5n6zu7vnaTsH+0fNZTYuLsSvjpd/9Pa7zdoP7l7z8PP6YL/5f+qTYBsaK9nt8rXFGR3iDLllXZb/svTatCZo/WrgG26PoXHov+Sy0puDIa04albF/n/3C07F4nAjaGWECQKdUPj0/KBQlRZN6/yt6RPaX7zs+gh72Uj2KdSHum1HMiu8SYlcuhuMu73/EEpAVD0FS7smoMFB+CMUFwvXByemrABZ5+j266nt2kXxYLeEWXiMPIdT/p86GYxsDMtxitNGBxMwb+0oANIWu6bksuDfVxTJwfWCOqwdW1nlmmLbQSa+aHabo+DZ4W9/+Fo0uvIgUHfx8T//BkMwY7SI8AZ7HcllwLcnqBoF1rNP9spZTMZGRVTqljY0a30ojF8ffk1ZeK9IeTcZyplL3mooGhfopY1RtYOgvPOJmUr+P1ZIo02kbh0a7zYgHQwEkAugUlBd6xJJDmG8HVSyuh4McuK7EHikf6vqDo66pxUEu8uN5Sk79eZzAQD52fjGPF5LrBNQ+HR2OyEmkg/KEzusu8oOAE1nWLjZ1U4qZsPg/oIJqDEm7gRTosigfQHFMuVMGJ2nxJjBrvqnzhwaXGfoZcHr39eC6xknIx2l0I1DoPDOZfyDGSY2Plo7CPuuS/GdKzIP0dzjsRrADbSPDtTRw+18p7TTWXoNIf23U5a1zC4Ex4ZxX+xCJJlZw3txtAS59TYMs5BQhu++8357SGG0tuFK0GtVEb1hCqxEzbsWi+WRt5FFXBKay/808htTw1cHhc8BFqyyzHUsZyxwleJoFpHiJaV4b3wrcvMqr77IYTAy5ao5M1UPeDaYEOTbuxGszUTcvT1vI5I8CqRsyIbLaEgDnsGECrIvAyhvo0HZ7d1i+YxpKwuBwQHYQXa+Laxd9xdIEIrbpcw3X4jikqddF26rW4kbX3es22MwwAzz2eLW7k8Pr9RynBcVE7vi40Qoy5C8qPtuiYa6U15sE6qLBQKOY8ua0q9tE6fxUsqL/sa9M4Kg8WlZjp9APQckmOcLnGHzFCEw2mkgmaKIDO1fe4lwPf12dbXk/8nG9inkjR7X7KAiv32OET7UVwuv08KLc/AfmGELnOULiGqdApavFAeDP6+X20xZgDvosPHYBzU2yhwlyxUAnSAC0Osz6ho888SF2KUEpmaBzyjgPtUXz5DhVGGNAKOhqHeno9aJq8IDynHn+50l0GrtZApDk+vWGyLHqohgEugQ1Slonp6dNb2klg8E44tFSO6iHeWlMj2LfpioDDQ8uhY2K9xlIFwAKYZPBvH6igPflW2KgD9NrW8+Tnm0CRabkXlk2SjKBQdbr4/++dZf37nzieaQ/+3w+OxO5uw3u/9GPYOHx/3zGmwMOvT7/4dpJIDyNKAj5HrjF/Pq89Nk1pHaphi6LweDPy4Wbfc8Hh4NvkFS4DzaQhvbjBMAUVfDySTGeOqke00OM0tOwEzFhWKpPZlEgtzY0AuIjhp8OFhj5OnPhhI+DH0LDYMQSn2/J13u8dbpkXQdIefIg1W8rPHm8MON0ar/69PXXMejnR0hebgXNIZGbkndEwhBusTNqytdl1BpEx+qp6v4NRxHA4B54dwG4VAXTpE+sH40/4BF+D8NhmE/Gl1naCOyVTA+6ENHdYI7oCIj7WgoupjkoNC+3w5bPSEpbbzHQ8sHGod5wzQElwDSSRgzIBNhelnyTdMd6poU/J+aFUEcl2JAEzyRErdtk2RN1/Le/pONFOWTAn7ZXa4d6rCbocFZKmYlxv1I2V/+hMeVj/J2Oepf/exJf9x0Ts8AQVDCT9qQzNDtWPGqRZ3YgxkQpq8f7O9p/UWp0KfJHJku6EcApNN2FpcbUsi206hjCNavD59uZmYf2mehuXB9rAR/ipxwaHstAjD0Y3KOnN7Qfm02FDUoza/WmQuwpi03BDjVPRQ7jbFmYJAahZZXBMYFd4tG83IZ5ilkG2/a1pjQADaeVSubGIdrd4tJmZmc24czJbXDRCRvZGkn87sNPjhbTZkqyAhUCwiBQysAM4U5NK6tGZ0PrWDsMgU6Apw2AcosdEMA8Z5SoF1kmIPzVjsXQBAJsoxQ4RFsW9Igy/wUCvkXqcrfsP26tcEMIF27MIrAcmc8Fx1QiXLgDjcyIQA6tfeOwMgutCNqGKeY/9RMXywHX03T8hxlkRX4AxqcajfuJ4UbKv2S3CasWpMEIg8gqAMW58pv+1KfpatT7gRPBeUalgZB3TUvU21NigLm3CL5ncY31SQogOq49nTf6C5LbgwFv8pA8LhWPYq9AoFYkRTHuhDZWK+6vFY0bZGsHUfupkKCVdECLpjSVcj/YduAdk2YqCtOmR4qRqb7zcb1kD/1PVDfd2mjYFwG7UCg6Dycv1bReanGcaRt9pATtaWFR4dKdy58pFY0qZYAwVPoGrq00XHdH7JF4eQ8yXu99kPXDsrWyCwcOIH9TohCUF2LhNlyylcw6wsvTOAuo1yCkabzERe8C2ojZ2ws6iaCLiQ5yqBWXBJu+i7CbENoacP68YhuDi1uPtI5fwtMMe99vWC6fnaDxQVAh3Lpp3BDJ/Lv7F8mB3HQWsUDHNbwXOIYQcJBykExMoFLLja+RJE25MEQGUjIUBTBj29BnujHWSiWUf+Q0uYg+Uqe5Sf3m4VroEAu92qGj84OjdFxZQtTZNDCOnPxOX3abGzR52p8+YpUtAyFu6pKlNW2PQ1DzjgP/5jZ2l+byLRbeWlgJ3A8hSKAiu5Z2nPxBzV2u0vHXlot7K4ITFV1CiTBeqksRdYr3DpuULbXWH0JfxbHEap60Xr9ZQlllYfXV/vlWgthX4s0eXtju28O6NkID9aJeCm2j7T/p8CoXCNJm/BnEbA4FJeAP6+XrI8FBC+gm+j6vu5banZx0PR+tvTJJRCv5ogFpp1P1O0iIDNKFkIbwa6WHRkAw6BKBuKk7e7ScDZ4OUUtIzwM0vOo7e/ddofXk96XAvypLuzXnNHqjcUHoItl57tFK+CixfRZfaXEaBGAiD47B5LQEXEWj5uL+46VPELPnzGi8VnKFNXqNQ25fqDj5MRin1+eyenzL57HqoxhhUXy55nFbsPTk5M4LlfrdVEceAt0uvFkD1gXyldx8N65L18V9t7XGKZRwoqBNpmhRvMFpjSEoPvxrbGSgOqepSaDUBXXu03bj1fLSgXnAYLEF/hQNb/v2wQTcEAsjr1RtS/5aqcrgjAtOfZNVHF8UnmnommsEfB/SUiTy65nmOqa0ppPTMtGT0tks1/B9rPDQeoFnhv4C+IOToZd7wANnl7cITZbnry12mXRxzce8ldIs5hWM8FaiRzIMcDRAeKoXkN3XB1asYzkFEcg2zzwX6bUIdovfAN50PYXbZxyXceX2d9Iae+lg5sr4HcEmLcOuyrAef207+QOHxzy1HZkacETwwNCb/AN3H7p4B2oMfncgEg4pmOPVut3yxHhIe9vKcd6cZRbTe233ZcRTqybMgl1SMSHiewmjdUmTJOdppz/WB5sbJDrHGdCVbkeokWqW1MSrUFPZO0yotEXA/WyZyNYTM5zym1keX9FUDZVsx1SMVDKBtJiLV/HyINCJFylUT9qXAOII7F2FKo7o72fV0zhsjuF4l3XtCCNoewa77g7ssEmvIPosaB+Gt9Ce9hWz0ZhISd3do1bw5N3vavuzNRkVEExRvsixShYhVw7j4tSyiW1n0+h0o2CCYrpX3kVXrDhZYFK9nWx0Z+d33WlU3n3Uqo9LjZEf3wsetGRC2XeC1bw2uqMiSOhGowuI44uY7q6XnSk+cB4mkhU7E6hYO6/Qin37qVUWFzDCppEkxFlh3XhWRQ9Q5zVUz/kvezswAbTlpZhi67MHKNCzxBc2fF5miwpV2oqJVQc+h42D7TiJUpS6qKaECuvbvZl7nYVcWHhnGmDi5XD+eltSYKDyWTYrsYUO1A0PP+CZakQQmPzOJLkCO+wxmoVZKVypuBiJc3imoBMhoiyYonQbn1sw5hS58xovnm0MWcgQW03pFGMZVkUsbhkUA3e+eC9uNzSVx4OhVgWBQ04xUSII6QXVWW1dgnBTq8dbkx9ZveYSN1yNF7D1AUc54+sXG0cjJAPEJAeEdWbPqixKiCvYAZqf8y+SvWxM4vD0MHcOsiTfO02EVe2V8NdTbFDlF8ENAIK0Gl2Oy4IVawv+B5sOTSKVfnpOPLh0u6KjA7Ls2AZOEGLvaOjrwv0IhzPWzWYyduJiN3GwhLjkRGzOdx11TGLT1onlnx+HqOZE6zSWm1QlT2TiykBhSLPA0xm6qUO1qZ4UmWXd1mU6vC8M3Pej3cYM+89BzyiXIrsevkk7K+WMufCbpmUl64vvO+9/tZBk8cmrOx3hHkHPBru39nO9octz/A6rZTXu2qu/ewwvv92qX7qcRMFjw6W4wugOjgd4FEflVZW+nOIHFqYaDSNfk8C71xKFRF3dTPnQyN7b0cgZAB4DKslKhHZuhwHm/0aJWHVEh6a+c62w75LNhszIdUdHvomU1gYdiVJ7PbrOJmvmHDjtaWur5um0ZaLKMoMPWoAhYiHeNFFKY94X+1h5mLGjqcVMwlfPiXj92+xDnOrNDA/wUTa0yEuRbE3Uk0RsQ1URKxqo1stxEkAoQw5/f86rm+c+6n+//Q8KlTMvNQC+EhZBvufmE67WSV5Pu18yiatI8xuHqzvxWVEq2AyPkh2Ounxzqwpwq1vbGxY9dl64zvpApU8TYA2HJnFi/sxJa7I9PNpPAowPfJS7qM5rXNIx1C2m7afOGwuWJdj8to5aSviE6UV/GW9rrfbXGA+vfkQk+34TF03DVOZhzPiUu0u5tXvY0cfcHwXsi17cTrbg+dAiSEC+42bEU81dKfIMKZchGGqFvC36RXV7F7QxmHF8O6lwzQ9/CaXCy7BJ/u6hqIKjQeQekTptCkFSlXlxIEKDTQpnZTjVXoinOC9tnpJzbVWts8VHPLZ2c5+FXoJP7NpjfyffzLGW+VLG1zCxR+HVqCozIUwASuiWxzAPCM5tT8hgp2EG3RpjSBLjlzTpsL4teaTmXfb9RxZc6GcWQBeJb6gGfgmk0Jom8IjzppccaPsEMuWk/5pm9LZtubNrP1ob1D3Hb1YFLNmgL9GXoGj++DvMhjYaiscLGlrLZHOpZYACHj0mlrdPrVNzdzUk+sjEAkYSma9mJAYOEgbHOgbugvqJK8AXdrCItL0pPJuM44KyrX2fxqPynXC+cnkpmg/2h/U/JBh4M9jG01aO4ys6W+8U9YUQTDWGpIkCaEtr2qiwK0sOGuz6pi27LIHpVtB4ixa5dgoyYTSr8qsgFBPkSzJ3Bj6dUhEKR5m0cTGR8JOzzPOjEzEzOKlwDdGJ+8jxS9iZs7CYX2IjJKRmjNNAfOlNpjLFsHCH99HxfjQQNl5b4y1IzNirl4VvbXFVpo6DFtx33h41gbBDNZ26vW2nC9qehmW9ktkNe4vJRDgmNbnyCJZGPdTHIdrG3tjv3XXu2IOGBFmKAd3BwPQsJcUX1UN/FFzVT/zsVEWsW2GgiFD6bKtAOPfxW7f1lW9YZQ6pN+JHNsIsSgKSDKUQ7FxwIBgD+pF/Rw7f+h2AnPKwB7RnDpSleXw2yi1DbEogYT2vGUUKByWtLnlNorrCcPypOR31Cjgw65TgdTdRhYGPGNLMyxwFpP2E+NxM0oiD/grAsfnE+3drcIBBqXJvi6Dz01CVcGWwQN/P9IFcPYa+6oi6kVd24mqKJb7+AE+nLcxHgvERp13LOa17EWgLUCU8KrQxoskUtAvmNhdmiiYcrOOkk7BPaQFIfhLKIAUdgNUxcP1sqyFaYln3mIcpffdPuO4iexM13uDqFrRYPGDbXQDWgynCVEIZecPzIcU/Hq5ZrsDBNLP5wzAFBrLKTm8hGOCmHCaoSAJYARqTj89W30mJCxNUH2GYsuZjc8NyxrUrHgKBYT6GDki+xvqhrpnidHExfAOmeHEXMPsZ7zxJwzLWTg5wxXPh/MZ4xgGpS45FCiNm2nHEMZT5y6cBWYa8RZEyp7jsIDpcTJFxq8ubQDEi8XF61nPwUW1c1NQ+YKlMUJht2wAQih80y4kHnIVYzbwIGQJyPlIfsv+Ay/43OVAYrR/PdRAopc7GMReoXnxy7lTAZtNiO4Yhp81v3jsrBrG0fKkUjJGxmxqb3hrtzjNXQiMs0m5bBMokdOPHLSDxZVGOWJPjnG2gFijXmdeYzy7p53LEh7N+2n/LKJP1ovW+U9EA+fx3Xh3vEoda/pEAxtGATIxDZyDXetADbGvwkRf55TpgayW7jUb1wPkoO5ufd+lddmxPVUXzUO5CHzXdfHuIao8Me4q7h78zN61b4x5y27QB2Z4QmgjHmxCMX3XrnTxf1ovpNsJ4xNixYbetQnLfM5M8uMODK32IUl0b6Qaq8OfVOOY1psUXKtajjsw1Idikd5OIsdkPdKY1dbjZ/DR0dxblBcNFmFDfX4DULmEC9cU4MjDA5FOTh9gqqF1iP/PLNeHjL7ng0M8zPvmkKL+kKbNuDR6hnGgMY3pncTq+BMJk4I9Bx+kQJZmZ6+NCjsaxZH9ZWUwYI1zH4h1qdsFSJGQgKBaqKEg+k9LZpxkeYr11qq+Ci3lhETMoGFU1xAwYhessb1ROW0BzAkfg/cmnoq2sqtq31f8OHQOmSm5MIYBNaqzas0Ce+kfOQFqqLI57/R0e6g42uPqxCzdDYgLFjwJy/Yl5Ztcw+AZuAu2+9cqXjkcvsOPdpuR5rktkMbL6jsw5i75EpbQFwDKjWftmP4C2HB8uYmX5EDjtiscW9ffRSmJk7J9nH+CoUyzow2zzsEAgAXCbdMnADpjigYgezlDZ1D1kf1Q1ir3HO57AcxhXrVAcdj43n9oHd5vJi1WwoWx7WgggikS+tL+jCDCNvOvO4XTjSWDc7j1VxhVd7Pt7/Dz46mbBzLkEUir9jjv19555B0x0gZXyYoP/7/4Dn2mGnDnp9IdkVkAJfj4mjy6kRepFxkwn33jXNn2BMNBu7BMKJw5VEUcca/8yFKuQmkgcAq7DdY8dtukDsZ5egRSWdDkae+mOyDeM21vStfNd0bWsHjQaOTACyFBwCRsxmbTrHq2I0HnZ/xJv6xAZj5NwNPZ2Sn5nTxas4X3tSfWSOGTRZfiFcAUjWjhloylmI3h1Yb30IZsyGZIO6xDA5dz8qaXChAnn/ctKZB3oG71JvFuc8+Fir8oxd1O3VwKkhfq50+eU/a1Hxv023WZ2dlhvxKo/u40zvCWfbC6e9o8XljK/Bo2kSjtqKYmQM6AU+hdFZmwOhcyIXbx5iYkS4zVMyNnCWl7tNW/LwVFMGb6mAA890opHbOLeT+MjOdeTTsaUYy5Q7EKpxXXV3c2Y5o82VfcKUxuN2w1Rf+Tk53VuNBIJtYbmM5bqywRVsZQEB23vSw0komvsVqtqYNdVKA3cfRMxG3Pim2uSmb0A/fQPtrPiwf9EOisN3w7mu1soC8X/rlXoJut00KfQVJnmQwSEGSB79vEjLWxfKMijLuC1KFeyFEEiD5W6mhCZIWk7E6Z2IXC/kaKxf0TIbkYG2J9cNK4ddgwjxguVlXh+DqrGcEj493Cqz6k6mSNdSEFlFUJemg913J4t5hQlDEWMURtMZT1qc29Khbfn6ENmqfgDN8Xd868/7Hiung5U/eoGRLK/SAMfZibBwsNMmlT7aNCy3RbxMdBb3FVum7bPqp5AEZE43pNqetiszItQuWECIJOo9NG2lNXyYE0qlJXSjAP+xkpEgFqVGduSUE97GfyvhqANaqzv/TgznhuyZwFnqEoTNhq1R+lxAudCF63Gya2WlVQSfFCP5d2TdUqtlrVWOkxfBw9gZ5MY5tU0QUy0cTl2jhckjWdON8xDkXvhZiTUkYhKwteFaUUQ3orB5N4wBt735eTdbhiGXGRLx02nGT0MihKKqTstsK5OjSAnAezoOlwlSKXT3KtQwpnXoxzLmkuTsH9qRnHVeX0MQ28ge5Gd3d77+SGeag7E5/iGg+GDPodSOYXl0HDFAer2cmzmXZtSQbslIWfGo/tnaqwozt57WyNVhoWcJFlSUiBX+kzj4gl63zJ6zbFTDNqQEubp04uLhPtl5honrvuLFRMx+gyLOiq8q+j7kvkuBQQjlXypTpVP2WHH0wjUPI7kuSiWoEKSiA2Io7Z9cx9KIdgpjY5OB7rg7cCZB8Tsaw7CcdrOxeRpJS1tInQ4BtOb857IRZXrSmREOol3Z7j8jKA9FmKVTzWWlhmgZIVZRxWvNYzbECiRKsktHaw/0Lr0FCXysptF6vWTxuq0yTE2oeOfezb23wYhifn2zgZletSk9gZjI++hUjb/TGv7JmGfwume/n3SKpxJK6/bovJ5Kw5+gF4B1aBzHrJKvGuXQ9TFoFrh3EALdt22ap6McGJDO6szzn6a/dZc2e17o26oSLP6HNotIWs5lMbSGxIiYCEHxEIroeqPyezC9Y0Dkfos6pb5ejFExIK9cLTGHqJwN3iN71LkPr+BQNwzUfywT8cvngSRSck41oU2UI3GAGosOutT6p3NmdnZwIC2olGx/XVK6JBNGg7T4ptEgXJHIaBwMXa2JgFUNP0OO2UYXdnXadHrIVhEM2B8+yHfB+WVwa6DbUANWaYMOPu3Cwux9wjtFlyRbD2J/OHp6u+retdt1d62UKVVhNCPAWaKZ9x61cjm+lRjRpQo6E9+KlnVGhwVMzIqkulWiDTl8SYXL8SBOqVj1i2cuJcYoUH+DK+Q6lBzk3ojSH6KoREgejsqypzjKo6zHUHcIITqXS3S15SRPz/K9XCZdu2gteTaxvE8DZTG7JYdl/ltVgQWO60Y1m49TzDlhdJLGv/p1Ho+pCg3uFbgRg8woeDM7UvKbMMf6dSfXCNMWq5nAW8TKgK9Uv5UmkherX/h53nSjcn5yR0om7IxKI3mfpV64A4h77fTOe6I5Mip1CqEJ1XzDyHvkc7bTomrDosaoP9BAVRkKMsFlWjswoD9yQVUxnzAIUVCkCbeGf2kdVNxX3tWDinR3uAaHg4N2dckJtaMQaKphdhGBpDMP2Pdbnl+oQGXiB+8aPcdROAgHvdAOa05PzVad3aX3Is1hMkNT91I4A2J4WkQVdalcFZdWiZKJNwXa0idFYdHe4LsdDBVmUZAn2cTJGpyXCGXLasC3pjzLyqKR6zn5L6w1VRk1ia5doSgja1LU5F6eSlTQxlct4ZmoX5vIx4m26lzQ0nOj1DciR3Y+gLIAZU7LKZaVXY7ZnbUJjZ2FTY7ZnVUJjZ0lBYj+TX7Z9dHp4q4I48MAsKM7ZOPSs4TIXGSBdExsytaLAfl6Agqq+AFd66TsEl0oWpArwAbJQ4MWaqZ3xV0ex1c3Y6a+i0kT+g8YM8ufH4TJX3zxOemJpFZ7xJLPpj3zabGS1YqhK4KOOyPHaNTtSpU6arcS2dNhtnw4JFXarvu7TCotkVYwrGrhnoTDS3eqkIrwy4ZP2a0cjEc5OXioE7a2Dk/pf1QrqfMMFNWypGkPAfHDFifZARju3B8hrtwJClRAfLPUJLmFSKQvFZ7wADixYcDbDbslMsn02rv23HwdsQMU03nlGl/ZO7+5Y1ZUIHZ9XSYNGU61cEn4irgjNAyAYlqrHUUNSHsqpQJ6EbJJX1Dd6P74mbEiox3HrwAlWC2dQlTT39M1MZGH2QrJE1aicsCSdB1cz3tCmc6hnV4jPl7VRGTnj5Rbj9zohomZXUNi4bpexrGdRMpirkHPQJQ100zK680oX+akYpQZKp9lCKa0LSFpYRP8FvWkwGPhrbGMUZcjlGuaWpykOTHQykkAXkSY2h2x4k6cAlpNFPWXCex6yTAOrBOWNeh6ZKpoxjEMq4p/qAXJjnOV8NpsdhhNCioTeXNfXhTvzEsMq10pefTPqPx+ZvuvDpDG//6LEChbfdWT9b53gtAkJtXS1Tq234xY9+8M7yfNr+7yLASPv5sQ5dd7+VdvWC8O/vHfxTGQykPac9vVvfnGOpVSmnxdQB3ynnWrCURJsTs8u/L32vsIwP066IYI29LzOK1VsRTU1EP2QXvmGE0kJHI/xFYAgQ0Gojz8YvW/NLSWl78HrD8PwC5AGAeQA1vB/R5D9ZWBLZ+u5/EP4gfXSjD99PHeYjCqdNkcqD5GkPYaz4oQ+PXIMAS1qFj92HIO/SwLgFLFhXof9V4XWGP8wARQJ62QuLl0aMTplx/d17Ix5RbRnH3vbG1iZ68daq+hs7/o3t+rbvp6G2c2MnmiUs73LEdWbO4T6WZzF8ZG+aIVTLOJZXMXxkvyqiNKrFsTwaj8ttK7ds7EqlTXcmnXw0uQdqttUYE4eBkA7jxqS8krh0s1qdO6b7bJdX3NNS1ty4JVbPAwKHPVP6NCkKNxoOJ3Hd8Kl2Nm0E8f0hrZGw4Ckve83h0ZCC1InWhoo+MioOFl9YbocebgZ6kU/gFhxIhc+K45t5kfdQJc1+L/rhL/6eyT97eRNSkNMyDm8GRC3yMkBiou/av+XARwizhjv9rGhGfDOPU2A2TPzGe7TC9qVoXi6/93HgwfzF3/0p4MdkwPhz9ApsEwouO+d0LWkGiGPl6KqAD4AtqbmPY9YffdFcPLakrn0ivH+/XH36RlsVbhTOG5cFEd9aR/X30sZctmbjiqO83rEpIo/gOL7dVmorbIG+o+GhJW4I/XZbmU1TngMmhAcISeVym7iGqK4kBj6NeGuY02Aa9N2wyPgwD3KqQUruvO1AoB7RvvGVlk0EHTObA+8Bloi7LC9aG6057ubjpge8OnhPBib4IwLMm7N0dnCwBrIx/h2ct6D+zaf9cuJGhWTz/GTzJ1Uw04O5sMFZgkqoly9mhAC4Ue1CYzi3Dj+agCrVg2Mw0HNDoVujbG505CMEYteQnYupQHbO+0N4VAGXntBdF8opq1cmjQv4AOSjsF5gO1kbBJwOIkH7L52vRxdofxwuEbo3PXZCwUbQ4+qzHTk8eN4HCgxQSbfrS1CdbyNFzAWWD4kj3J6V0eXKImHVnnf6+t4ANESR0TcPt0LsQ+CRmaMxUfVnFiBLFrGDQKMWHmZMsawV67jKScah1JkWZ/popiUiAAn/yEprRwGWaR2ScvWZt+G6loNO+8zqTs677pHJp2dAB+CfOV6BSOJjI8IK62a548EPTa47axFi2TDpjm3zcjhlZ3uhq6IzyXZtLJXpkKrM1G8QSlxYcerb0MObTcyF1RULrDbSnXLOsetMKBpW7H1MhlXNwXQQ0QjhtdMSia+UxD39Q9cgZDnYJc3DGJJ2K4dGPArlealWHSXXCGY2W0Ux/P7svDU59AMxabnqeGkoYBqNYcaWIyagQ2krYIH7m901kl0lhOrWdH6dphVztxo4iu7rPSyo6N5yH35+vvGXH98DPoMYwhCWtTAfrVqLS5KCsSMVFkw680XwYiQaAHy/704PN6S6EgGjJOKLqtzyhWHUQstkh9GXe+DJhZRYS0urdV+KNMKATxuepjTzbpKmN6JPS4Jr/3XSKf+uN/y/2vqSkHfS+Rfj8XsiMo3LKNj46feGFR7gcQrsSD1lGF5fy3cIE8eqc0c+Rpk2x8flEe6hA3RkKsx/Jgy62hpaLmI0pTT0012fvaFmZS75Cki2lCNo5x0kbjSxqOFiITPQgm4HWs3RJS0TKgCDIbIhV2C56xM/Jhx6poAqnwWurtUxMUWf7rvyZK/mCsjRudD+YhnBe7K48ABV6Opz4ySGkIUYsfBNB4vUT4iOonMrKfnAp+Ha5Xth2Z10KYtisQU6rCqVCOshBhg/bIPPT9j6Ql6Xh6Zz0a8l5QdEyepPpoegA+nH0lqgZKNCyspGQ7sOV9dX88RhiNbn4IasfNhoBezitWA9Sa7DOFGxBaIEMNxjdSA3eT+auAG6dZD1Jbqr3vmlQnNzz35yXIBkBf97D7jGy78c++/if77Levnvb0pf3wscx+Ct6dTKkV7ayEjXTnYsiISJKJAzpu/6LHWswm1G0xYJKJqGgZaJpQsgJ5mLdLf1u5lularqRQjXYboQcFXUJCLOZYj0KZWh+WXlh9Js/HXW+mUbTe9yrjERZZOs0hrSrA19Dh42lsCcX59R/JPjAdGcHikkZxquIH2pr/fnm/9p+FvJ5M3kGoJxN/hJ9VaUPy8c7lM+Jpbl9+fEDs6/P+g+833LyUwTek+7lkI1MlP5jvYy8rxLqW06cCxRWzGNYYH3BxCuehC0/bLrSUEiZGdbKsZCoZFovFuwFvBqo8r9cANaZRGq1xvmR6ZOmjTw7gHJqDwPgQghAWDzzL/o6rm6Po8JIGsti57KkxtIHK0XDPd9pawO3zOS0iRySYkDC7940nMLD/93UEFLNOe9EyB8M1GpXXmu8lUicSoVYIS63RNUl+Tu/7928Uq4VvCRfDtuTrhf57KLCtxLP5OsMf/P6qOyVT0zVbgegvWHf/rPwv4Fvohr6eFZdBKd7c3UDEsrARMJ2SQUIGEyou3SlqBj8nLwbUDx0O2BbWfrklLSg3FS1+OSlIEIHUs7ABEgrTJMqtqdz/He0uz/NjJlbf1OLcbj5xcnQJfQS6XdSZC01P5WVQOaPiVRp506qJYBkafutTAvgZ7G41xSaSkIxS1NCPK4DzBGHJ4jAhuLzZ4kVT2pYODJ2PXZnx0mrRFqRxYplSjoOPId/cbi1+/378wk7uvri//Pvjwh5PXN/xY+j4ELYyylNFwTKWQUQM5ZEdB22x6+sYfoUb2Q5L9DtL94PT5nqo9bJIHnNzS17lRM0e8RYcw2J0DnQi5K545kCJeGzta5ONiUS+EtQVRnCC/K02KBdKxoXSfwxYHdovhcxdz8T3vIskajTjDn6WKroQ0ON+3O7IouhTLHa8fu89nAmq0BgdRuZnpPZlxr5EXdLThvK6uC1PPfW3cgokmRLqTRv6qp8fhyWBsO5dL+1RqQ34xg2rru6L5GjFlt8ID+PVyPOiTDg8/6B1eBTTCFj+oAgUrubg/Bf8/nf3L7TvD5TDkFGMtbY6Y7R9evOLAQE/vFl4D7P4hCkt4kyBgskpmSg4OfhG0/Ri2+Xto2IbbamNXMGUMIUsU1AVwg5lYlOVMBMtfOhbZlm9OwYyzTu77r5xdZp9/vT0ZNL6vX11lBs/FNEzRbwAIc5pWKkYv48kWjcaHXeSR/ulJV1RNeEdHqypV2YTRKM6MSAWMWjSY7p2Gr8tZNqPE2kLAaPVWn5QfHAYFgwi0AjjBH76meqAqGIZRTURsXWAilxFEXepWvXd3kaEDZuhYcWqRYO0ACEnFpNXBAOQDxR76aVq2WmVqdqE1L4ni2FuJ63/OxWYVDGL1Gvd7r4CXuzrsPdwIoPqKr8oJJuV8uxFGjCWwgTpDWijBrJoBFWtVSVT3NEBdKI5iS2V7rbZ5y3TH8txB4XGBsqfTS7ynER6Pu+x2BS8D4bct2XM97ag/9MjknRaFlgRbXJIZrAKWwCOU5xy3VBEmpCyR6vZC+31LngrvuFjCHxuBIYhzg8dhkpnbCSUOnKMzEUrg8QNieNDhJQdGyUMds8tLSxDd+/CT/zTae0VfZ0By3o60uv7KmRiRSKnjCNbbCuoA3MeCVXdNfitTtR8HJCVnb+KxWe/C/j2HxeNGqzVEloGkaS8c3kzSggLPYpC+cerpGg9daPg5Pvwr1wqP6H5LEAGUwroyz1nNf1KRf1VIr/jfS5tu72y8u4gTmjTzrZvclA9f/WGHcJ+A2vEbu2FTn4BG7P+/fT27/cFCGMBzuTt7eUOLwQCI3XfXIq/vu3CAiifwcldcPMQWcq/2Wjv+XTnh8SncKecpBm5Hc9hKUvUXsInobIUJgsAU4Huzru3siQz6zj/GHFkSuW5Doy/xVOfcLp5WEnlZnu8WGOIyS6n7kO0TG4Z6qRRHw1epstkhgsGco6BqskWXKAhbJa6U+ADz+xWr0N4JnPXgjP3raX1CgVf9UHZ8PQODuXphwfJas4SjdbrX+k1s4nnCKH+/FuNihR43va7gPr+rnrS6o5H44yax1Xsb7hXS8kxN8d3JGjPGgFFGoRl0vE8jy6GXS+11Y4+O2DypYiEhOJyGm+SaFO7B6Hv3pMvxx4s280SnOHzg9DbcA62avE1B+m2n4F+oF5jULHsENbJ4QHRaUaj2SLeH8miqJXtTojfwg3AUDGjjvBtq5Y02hwPdcW/vwGTies1T01xs4HxAgBRiN6aDAM8D8OAXEqwGWVxX4k5uymxdwOPq2/uLC5zxe1IOfZZMiuJBrKN8CwFDk9lF7ugX+0sntkmEpJupxS/sKZOljbzflo/fVTEZcBULTwlse1+cl9+Badl6nnbemT96JtKPkdNeNvE29DR08U163tAJrWl/oJOtTV9PX+AGIAnZqfqzovhXTmecLlFu7EyyiaBZ6B7kfWb9nzWQ3HVkS08ibVGqXphslobdTf/rM+r0Yumt1272oKJuZ/9SY3oEVCM2vXBi7CJ7FZ7PBiXC2o4oYvZ+IqyP3XeEk3WBlWWBgJBfGWF0ukMwkcd73Si2qiisa665NXetncKAL5dhz2o1qX1T1MEwChqsuwYLbYZa7aAoLo712cZAkBClOGpZyGJTTehfbsrEMEpVL/66k3Ru1anX9mI0vZrPbrs345gTBw8NKKAQAYVY0R+CyPPG66HZJO13V1rmKGPoEczgM26eu1A7hds2GaLFhKTbvaDtbtGOVS/RTpcuNB7U1KyKur/Mp+WEXj8oJ5fRVN1AcCZWJeebvzemxxXFCeDZZz2M7Hk39RjVJDn1aXBZP23zFQcsPuwu1C/WzABfS+ZRyfiAfz+10YoyLVs0HLjRQ8WmSGGUwwPKL8zbi5h9eFYVk2y1/Y+nt+yvaojQ4PjnpYPG7ra1Ltq0CwFKH2+6pTOwEfGhI6zMjVPWjeYPu0OKmMv8OzA32JkapRFzEFWrQD6oeQaAFLN0IGKLWVzBCOZI2urqkoRZy1gpNSv0jw3HCjFotIFyUmfdVwW+JDPWtAMDoPPytGXK4se2sXHJ7O/vKJd3xU1/qN2BFvz/RihT6NsHQNDhq5UnpEUZ4GJucx7qVjB2KnrLIOhfSvA7ztHmicW/TaHKHAP4SLZWdivsg9cwcu/3IXJfU7T3V9/PNGzG5eysYPVzcAMgNnWEPevWOnLeDruYeT1nRoBn7VpuWLx52Xb7xlqiTTyOI3xPTFlTbFEbwj6MePhA06JeitTTl0sALBLG7L0QvGV7Wbsx92SDOeNLrdYflcrOphhfRlhEbdPif2+Zr4EeQaV+IkX20R8iurgDE7hF6tC8Z5qybgZMWbPALdfmWW2m1OguS1J88We5iW45LzvxWBjoBIwuqly/EWOs/9WvOX8kVBLH8ID+VX7LH2UneDukqOrQCjmvodXqENQH/bhM4U9zhNHpVgL+kyxTDriqwKXBaOAVeKKqD0EzZ3xt6Pep+CpB1qqh6AOp+nKRX/wemXrGmMjTv6PBuKox6BhNBHwq4F6r39Ar975qD7ta01/N39M7dXeodaI9oTd0BHja9+gLfwIvn9U9gCIUag4OgYiJylJOuEeWBPKqWMeDQBCoTCE1LiebCQGecXyn/9hA5WX2axR6Yg3MnsNykkUrGzNKEkAorkz3qEsmOh58/Oj6aLXJ8cnwMgggJ7sj/rt3KEImBhOg1aX3nI+GELkS3GKJO6MMNEaodDVyy2vKKAmTiXdkQkEQknHN+lNUqvfUaMN+UYlbOhMR0krGIom/PXd/1Juae2PX5k7nunR+DAPsYEQJqyeQl621oY6TBQ3SIDj0eM1ZhIXrb9iP6DvdDpm/5k5KP8BjjMsZ0WeNZQ4CjItaawdeHlh43oRT4glsNjFTyHIzsShH5lkGZ2W3CK5NEyGjiWdD6CWYkw3z/SclzLA1hpks93FqqHzIoFC9TjAHFoY/dKqyOJJJjEkBmrCG2C6aOS8Uoq7OOx7DejDYIw4TS4+plHNbGeNQXh5PJsI9HY7oWxrGZt5hgGxG7T4hK21KWaHY4WunvOo6GRZLMxEuNhEzchM1nvzsvlXKGdYPQ/vclMH2JTbTGwSHSOWvKdcDeZXyMT0rOeobsIffzKLfyjYURHeUuu1relmSlR2Yp9i07vV+FkH2pq5XUwlVRmtcbMSwJDBuBdnbIpbvGlIsEQsIxRXRWhjx2QVUdqtoAheY7rJx1bpLyTsvIIIlhzCLQfcPgpO5CHfMyYcEQI9W7TTmuNmpwNaNx/tHYrYbbHc28hiZo52o0NqZeXerVW3U1qkABnX7DckC9WFGj1ZvlNUOiGSoewYQ4u43VkLu7eTm6YVGUYpdgQgESTCNYwVXo+3Az8fFr1O6WUYUmy/v3eP528Rb7Rx997zJ99PrFa1vfFWeN+wetjXU94MJV66M/793j/b9XzN/V4PgAZfBXDXc0cv0rLOIXENBmWKvPNO4+kwH3pVtV+2xtyQZvej3E9G+4YCbeWFKsUEMIO2qDBI2xpVqhhvRav1QOXqfbhQvKs1wFenzDjDZYDFgMFUr+avxzUycFScIdgjukwraDW/2nupnn4C3CvzfkoGLyv8Ld4MlkchU2wSjfCp5K8ePOq7xof0wwiqqg1dber1a/7D9b+ZhgFDVHDXl84v+gGrEYqHKwnoCOyYMsU4FHWnH/yUh8GEyQYzIpQKfKMJkE4BnLD2VIhmQPWpTUJPv+uh/x2gMdHjWtx2xPWFaM5tMGMG9C1r2JLx+b/hAyxD9UAZ6nImkW3WC8RH5R6d72oxqSiW+yxtrme5gBK1XNI/9n3GV/PhefbIxHRZVoCjiStsGRO6mYTiD6RWUkgAlFRjHuGGKsugQxPhXFleUSe6sOz70YviGI4hl3p8LbeHPSaTnAcxB7sMqoMHxf7em9P1NMARNkt6CerbS/DDl4DS2ohrLw2H6FSCNn1OBdlQfYxGPxOyP0IXo3k30DxDe4gIXxsVrR0OAv6u+tIWQVs4Ah6mcKxAD9NOca1RwSiibK2RvjMecoQAzoxhoXuLAk24UsWq3l7t05L8BE5jAYdJn78eQizhANIXgtQpgYkWRlMUUL/xW9idxEwOIU8Uc5DaFAtj9okOIMTskJgbOLeuU4BCrWOld4wXSYyzpUrzFTsWBuZF/yxS65cMsa7G3XRYjYRn0qMoDMEhVouCu7ot5EO0gz1A+0jcQqLJLQPnlsoXqZxFqjjKu9dOINiYpt+DF81zLHjbTtuyAFRjnWcsleY+TeU61FzJYynZAq1zyp1Gr1GMrlAkXctNCQ+3Oz8tJWT7VWRlwj78LR5bATuRQ3hmvHdDJ4isvWrU8tTUiJZHyG9+V51qfrvmHn7vLMOGIdNgEJbwiig8h1fcbCsG75OhE2f7ylDRbPR7arY/Hxf7dkA78G6GX0ZhazTTbOyktOVknUsHhRkroGJ5FFFNOmqGtLLGJmRnG2RFZZONHf7QxONqSVrK0sxvoa5dAFFL07Zqk23Y8MoM1kcMr2LnbzqofJsrIIaGFOhGxUqC0RYjHk5F0+NN2FLqn+JErCLAzrbS8GHmSY68rjohhHi0cU3F8Cc5QiMD6eqX9umjwXUbQpxNu25SHuXBhxtlJDyinnS8ENG9haGIMx3ZYrQSJWwfvb5LCxtz10U5Z2nm5iKiMySQ4h8qqMY7wqeV3UFP/C9CXkJ2GfR2xz201321/0TD+fkvTQ4+Po4eCnxBbev30AbqZMwHuzpV3l+NjlVBRZ2Ur891u78qHv9mBDD/FVZWmIyBxa4pzK8qEfOPS+21ojaiSZbMCV2DsKh3OnYn22faieWotNtJg14skmKm2dpPTPNxAa1QQ89Ivf2T47Oz09E7BlVP3iK+cGZ5MZpCuUugp2wKyWEP1X2a4AKO/br5kGqHA42YYOhHEs4LQxMOERXOGqFt2KcB07ESI/yZ6poTbnc5GOZmaMXuPhD5Tx51ta29lh8C67QeEXAD3f+GIlqG3j6K2vhaI+iGiGfnDKy20D41sMCxI+GpcLjm9KqumsyKPQOQFEALFRtviBQEgLZKTtAgHU7rJCi0m2x2yhAa9Mhq40Qsw542lZ0rqKu8wQ0CvCAoiBMJBdOK+3CVfWBfuBCh6X5yiCsW04Oi4cRnXlppQC3nFM7u0GphzH2e+7LaYJfydd7rRb1JIadluAgZO47iDM3l7YFxFQyV8SmA5TqzbY3Q4UiqbPE7CSGUhwLrPoY8ypVFM2loIdLrut6yG0bPtfmlY2eTJA9dqtjCGaMCeMqV4Ru77r31+P1NPlkYinDR0K/xYx1ybpU6/8YeKyXx2u8O4IUMB+WHU97815w7LcKLJg8qmgkfkhM0Pt2pkQQv28rj6uOwLE8CYLIj/zQl8eniJJKZ5t8JwNhyIX7Lij51dvrWGZjx9C8oEUuxyZ+Ji8EmrpfJyJWIvcDWVhYPbN+WpOWtmyzgW3Y4QANEagBgbk9Ppj22KFTYv3vacKwX1L1BallFKJ36w57osp+lz9s22ZMWdSqjiZ+biELMyQn8WdyA+T0V3YAPpwliYCKfgsRYNmyZBTa0B1z0kus4WYh67g4DIkrGHUsbe+wbpUBJWTG24ghUWMwbKhM8Gx+dub3ui4f1pIuL/eXJl2Cb4jeLzkAaNOAXwd+rfJFElxk/wthF27qn+Nid3OPtsQj3nh5fmNWWUGc4v4oUuPOQsFwRDHYIonisJExjQVm9GcUKcTRhys+6iSV7z8iI9EgI3TuipsrVHl44jRGcQILHWaEVi4uBsUBmL40wHCdoiyOagjzuOE4yDTcVaOagoKSMUIMEiV1XcMlDzXR28xERtArnlCTBkY4nzM0pTTlgY+y5attFO30MbkRi1O7Jsyzt9Fia7uLMRGDfX85vbykIii/ZzFnujjbLkJnadZesdKIPWtj3lsfSbYMDR2Y2clP7czw3kU4zmAtTw/SQzlbTE1VSejbUOAnN5KoiDJyyllWcKIRlDaCAogbQ1yOnSAaozkdS9h5WLlS8o2gyOUy2HlktoqZThDo9iivH2GwOASAQ2vuOsFCcp+0h7hdVKm9kST8+pAfo0pE/wA+clvI0yYSmuS8vD/EVHKT2dpaNxoNOxrgQadpOijhUAnG7tXNjCntCJI8b6WeyckQOLg0d7VBBpw8dmV/YwjCNAobl3/D0N0hjgFZEQJPhjQoZFabKlcARi47qyohLtcNWQ1vxTCJegb9AFZ9gsJkLwLNsU3/1s8PrjfUoBSAv6nMvlutzjPMdHrud9Bdc45xqeMnVbEwIHdzeMAGQHwUJ7e55eNIMhOZnKvEkG/GGTACLbIjRxAEBh0fWJEJGqnE/PvHvQ3/Qv3+VI6cDp6yoaIL/qV/MzBvtoKKn9mQNxHMNG7dUqiYTRiKzt8nXgFA+tdV0N107co3K+Cgfm4lv3DlO7vzOCW/EtwEZB5v2RFTQl/Qwb31e4Tncuxi16i7ZXbgsgKFBNOlPyE09MnqygZ0SIzcObVaIO3CAdXQXMnA5Zl8gnIUhqXcaTNyA3mZs7wI3psbJQVFMcootZyLeqKYzhpVHMc1dNoZdSr4nxYPDFEjDANJWWIldUhdMu7YB0u2bCvOlOcbrUw2ql0oro67A65ZZShQiSl7lLkw9GqJGIJ/v+pV5TTdubpbfNCW0aFxxelD30I2KeJjJkpulrV7H9TQ7A2fdm+Cq13lfdvAdB9vbpS+DAcf5haLcCfEDqDznwcsvQU1apl5/da74+I+wEg+1Wa72vl7gNALe3cPF8rd3FnQDSB5rcFKDI/RP82dQ1ehTSGVo0M8XeJoE+x1j41fzoS1gmzB8UtWphnxd94KB8VNzZaQjenGx9N4Vxx5lwBfZb8g/oUFkX3t6gbWPsxpQcbEU6eWbh/sK0m1WrwTXI5OHd4bXdr/+cCAekRenTvYn07euD/bfTgwrQLHtblVfOzPbXdXFWt0TzKDs7VFjjBCB8DqNppgg6hg9WsFanAit7QHN1Kdqhl4sXg62dtnSB0VrRf7zKxLsI7VlC/dAnENqVLx6wObdht7dAtl1arauBLBIfQSVIIO6rhUuG5qVcu8/2LBMuyCZJmb1OBch32drts/SQK/6mZTpa1CWHQqUv7/SS5UsxOW7ARDU/g6sYNBwZCJx42pLXqkW43/bBalqqjyeHhRVJJSlk91JMbosDzC3KHnMAoiqKooZY0bXy6yTiPuaz2LR27vvDYVfVlzJrffFUtyxLhdBMBQ4EraUvHpi0h9nP3y5jVs/n8KavVMXO6yUxP8X4VcIXx6voqHaH/MbfqffyueA1u6DAn0i3xJ4BY33ajucfqg9j9U870g639h/Vr39PEZsa+Y5ZTelB75VXWkKOHHhHmkenTyJTQ4UNoTIcW8CGkcHDzuLc9oHpj2e3id8VAB5EnV+gG/539rly7iElDKboAiSUj3R0OJF2mePdiTeinYfK1+oKMCKEXo3CKz0aTdKxhVt6VxX4LTPKXWG0rfQzFdGP3tLxhXNlUeOFM+BL4H1fK/356mt1FLf8LwpuaW16vwJSK9JVDRKruoa/6aqqPo/eD4YkJ351LKv32ptd6+e7OHNbVP3nhFhb9yufU+F1yMzFK0vR2swprsZi+jNIl+J0YE4hY62P4cfnbHoFxa/wI3tLdqsc6U7yg4vHaikxbQWF+nV9cKQPuM5EWIL1k9Z+ynYe/G6SO4GGK6pKhFEmnlf6toLqmfZXK3pAeR+/6YPj/FRJyPj2F46d3K8DW/urPxvLZW+JB+cmbj0WwJFk4wGWB/w8y45piggjWe5jsKKNwcug0ijCN0ig9RMfwZEzvQX7fn7uBdYlmy4evqPkUEQhPyzFqB32+dbt2QIsbacn74ySM9zuBYyNk2w6EwId61NSCG7RFr6rZlOd01vxgGX13u/5tDJ5IKpOIJW0NJhGXRiIQiCQiJ8Hmpuu/6VcKp2UxStPNm02GfuksQ2I3ViT+Qc3HInKaFQCz/zGgSm4xoBZ/kx7l/H89dK/KW++K+IGYzR8ppP5I7cWaXyzv4Rng9wUrz+/itywLYR/grTsIRlAERfK16V5Ze6M1cLuK75AEWpMOMBNSXcoSri4WnOlbKtc3Le7/DeAgzS98BGmn9cizmWwsf1bidDXRcHFCe4sXUWSOIdk/36szIN0YHxy8wy8hDPx23nULgCGZzefOjucHTvLyN5UiCNNKDrDEusPZX4aiCUlxMZ322J/L4ydcHGMs1FurjEkbr7t1LQtR2zBI2L9dRgB2DMEoqtkZ13mBlMbsMsJPpRnYKNCWAV8KK0tdQJMDr+4rL6Ks3upHt+pZVOsckE4tcfkJ8ANdWmWxbwmaU5r6UKSd91tJSEtHamvcGoooghXQpLQ7PRxkVF3SpknDaJEQVBw3vH79+6pgO5TJ5CutbUPXlvpMJXW9pK7EpeG7QNU26Nlf82XHMZpo4+TEpumk9Pfv7BMpTe6Ssrjk8IE1krmL5FFqPZnJMY5Je809Xo0Renzuc5wCOO55p9nBfGh/f2kljq4oHUc9O7Mh1E6PjlrasSyrpnkCrJDlmeDxaw+23FBAZtqJNnMCFcicMWWBBCaTL5JCaKmIzxQpDEQhYpFollyu1pnsEpNOLY/Vre0jVp1SwFcC4zbon/9WJeX1O3RIaZolZf/1B/8NRAcgkYDoeSp4JkfajIj1b71kY067CaEsfqmoKdfvb++DwQIrPm1dMH0H+NeZQeuRN7jbt3eZ3iYPeAvPu9aQHT7SdyR97X5ws90ObfTdylnZeTTo+h43EHiPtKBOb5WFG6E6JKnYhw1y7LReIiXBQphvQmb/7Zh/6yVNrGaBykhAdWQW+2rjZCk3w6lysduQWRp8uVNvd7mRaLDacTIVmmZrF+srN0zDkp4O1lYadcf1AOjWYwt91x+1YqQ1Ovu2QhXoW01kttIRXiXEanqe5bresquotoSF0HEv1Y6ReUwQnpBpBnAqvsc2sNmyfpw7vv5liRTdsBKq1Cs6ioQVXCiIomu1rH5y0bSq6wMGNAA9jFVzIk/q38XVKUD4gpoEt19XkoI+0eIZ0B2tMOb3VusL1x0dnNZEdXbHYvNM3d+8R7y6L87Tscf9H7SMJBiGZewi56PPuQW9vynrS03yZJfCeRcCAWc7OZRFvmvU8AKYfxhpIXqjceCIKMbM1JNqR28wlXSr1Q09hsWlmkgvfgokkKWpY9msa9MeRbAqvfhEoQGInx2FXS+4Mmuq3Mt/40PclwB4/0a1DwBfPN75f7X/87rMnQYQMAAE/96z0uvqWl33ZQSNA8HvYa1nG7B1O1GvsTtaqb1lX99Awzmv45sYVmhB5dQBLOudYOZ6Qj/Dt8r/ANG0BIzBYCNLH9YgHkB6jRhPbDm+lxKJcxw32p4KyiLwPk8sc+GdbZ31w9KHJ9qOuIYdb1sJT6vCeLxzTuB65h4yZ+Jb7XkkXUrmW3qRvMMJsPAMfLtbhq10mLAMeuEfcNcrgZ8NDC5uYggibGepHymYdTwCcU0rB72NgrpiU8H1FFghr5YuH55g4ayzyi9OnI5Ek3/gjPizSHf8gcoDVLzDdph4rql50FrBZOIExuNt3oTZ2aZzpwJcWVGgj9nrp1x0eGY8w/3zW8kTchpE5z1yF+6DaA64nAWfg+DaDRwutBYiaT7pq7GmDRjSW/pQ8Hi+khkHxJTiTN1KZgPgyBOSBqjIN6BEMquX4HULtd50GOugtbmIBYnbNXKS2txCPjRoUT0DyzdZ5v2LqLOAR3ccDalTNiPPELz0w0oftVBxnZnnFVo2taxH/jSa/8laaDmtnSo1JV6Pi7U58Jwmmmuwega4PoBLviEhaQhzsgx0MqlNBj2hTCRqqX5ay0C3n90mkcyWIt8v+hygRnGkxbnjFmz5HV/+SOMTevM3pGLrvpdD7EpEzcPWv+HNA7VJOrF8nTRHOCjx76mj5yu8IlhZ6HG1uG4bS9Wq+szNNwCX6HcHGC0e41jSZZ5ZEylhOEyBmRhFyjTJ6GaeggWzXYPl852mupakxaLDX4ZkT8NO0HCnc+Tu4oeXWJWUp2sF2vOBlOgeECnnrAZzzg+azDvTWsy9Q9fD/DsF2pB3luiFuzOqQ4z/+F8Fwn+PVqs2/TrUqxPQBYOLHTJnyd5drOlqTapQOnxrj0otOrNTTa/cquG0rbqs1h2Lgb3o8DlkMtMV21ZlKVY/Uqfee3y3KswHn2zVjFXsdMM1/ErmeT8jC4W/6N6V63SfFyvtCAdTdllAVrslPQcfWc3VNIwoVHJBASLPO9ypXpldDMMVnr5YWVnWa11v3cJf7adeGexWMkErmnOhd07fkjvRe11k1pydoZZGY5rVu7FL5pm+w7BYGG5RL0ToE4RcmIte6/SmQIuBeYtNUVRHis6BczFSAAIjQ9RElk2sseLQFiaTJq3RGl2ZX5hBISo5uZBypR4W9Zm2qzw43d5Sox7grKi5rLnXpMF5MqKo3gvsNmsmmxmASDBLuVhX+ik46Fkj1MXhuEsfrJ3f8b1vwLoStozq9Vs38xSbfVFTP9rE3w7r9AGGkvXCsMQZ1Pgg1f6BD5SEhnvHEolEbiQhqkwUTd6tLBY/SiE0R1VfDRcA';
const SCHRIFT_ALUMNI = 'd09GMgABAAAAAFEgABMAAAAArrgAAFC0AAEEnAAAAAAAAAAAAAAAAAAAAAAAAAAAGoNTG5hQHINYP0hWQVKDNQZgP1NUQVRgJxoAhjQvQhEICoGXRPdiMPlQATYCJAOMDAuGCAAEIAWKKAcgG4eaNcyzzsDtwIjvW1v1KKShpBXuSISwcQBAyktm//9JSYeMbagDzn9fmpUpjwiJMpHc4PAUKlwKqIdrOKbOxMLASLjVXjmX9zcuoYVTBEV45Rm0KGkUPKvT/UHFJkdF2+IoS7Z0lAdfTZb9C5e2PeyGSPu0dVm39uoyJfOrUyxW4Lnpb7ZZaBjUDjwouHysXpybm/aaKOs5XreP0NgnuaT/PH/que//H6kpnKUpNGRG4bRTkVKj6kHMAGh4fm7/h+iNwXYXfTcWxZIYMGBRMGDI6ME2GFEmLTbanzTxmSA+q7FeqPhCMfP72sIqin/+/97nnWuf+/6n1OGVoFRrZXjtFPoW0YCFIGLpIKG2iYf8+686PZDu0F7BIRhPEK2TiEzl9xvGdAw11E56yceI3QPehMuyiEJrcFwds2vdlbaQTiE7qhJ4SMNr/6fT+lJkEA2BNBqJvXaAjrAoueso63tXVM0iH4Q8NNfIULJJpjeoL6LA3fQ2P5m8yyQAUGVr5JmygkObfi/tsh2kl0Poru/fJve57H7TMAXt2EsSz2jm2LQaYKCnkQJ7pbfIE+aVfU+45u0rV4TKkU2rqupqnh4S2/IBUbRxuLKfkvTTeJHvTLKkmQZ4+E0zlMCNOYyutv9V2ypXf2nGIkD8+ltfoEtvSjT1HjbeUksd/9QuTyRutWW6EtXRhmU6Wbdf9rN/r0ApJFAIFfMfbaL/Sb7Af3aYi7QxpwL7Lshzx9MqraYCG8pTwnM6TPR/OvX/lu9eN5GtlgXlCRDlC+CUbehqQEwUB4AMR+t6pDLxjQQgL2ZxRH7YBluQGjzf79fqvj0N0rYlqobGECoprspFzH9ELC3e6ColqCeShmQh5B8pkUhpkb83NW3fA7jCQhG8MAJ0N5rdszCzq8hz6I9wipSdq1TFsPi7q78BoBB4EsJRAkGFBcibAUgFEEpc4M4DrlKmE08pOSYAl0A64ZxSPufY1C46V6WrMk6firZx7daXe9vbt7s5WgvD0otCOZy8ecleTSjvKK1IBuEOV6rQGIVEotAI24yQ5RcTW6ZGiiG5h3iDoaxLHCPodT1rbl9fr5K9jp5THiKNiEgIQYLjOmfPft4/Y60+tGPv3ONsmNbMUcYICQge+CRj3H/mBOHogDzbP0J6EROAo0TUHBAnBsTIiHhrjbQTgoSJQxJkIFlKkB56Ir0NQ8pVITVqkFFGIeONR2aZjcy3CFljDbLOOmSjTcguB5GjjiInnUQuuoK57jrmjgfIK2+QD0Z5+JcPKJowKA7hUJyioHjGQPFNgNK+TijhxaAkZkXJqxSlZ71R+tYPZUCDUYY2AlERuAkSLs8ARHDRJZddcR3hca4SAZzvASOiwzlCBNDfAy5DiQBOBY7iyGiDi0+GMyXalPM49AMKlEShUJuuAa6y32vob6Ksj4CJGIVU1vkq1C0Xvh1QiwAyAZrg1r2Ykgn0794+owboPztdNwXo8fBgfwHoyvdnTAESoBg8FsvIyrn3mHUA6FkNM9ZUcy21xi6HkkmxGVM0gz6yfHbMMUSPcJpqrh2rUj300lsfffWz0XYXXIw/WcomsC5eldQb0kgnI8Rq2nlADzyVhOz7mpBuez8eYk/o5pNzOhUNzpklkonRREfq+t3/aBgtOuzQ440PvvjhPzBk0bRCmTDCJQJEEkU0McQSR3wDIL4zPC1knwM+7NfrFmjwPrw0Q8BQhlFOBZVUUcMoxqefVS94YzbzWcBCFrGOjWxiF7vZw172sZ8DHOQoJ42no8kJZ1xwxQ13PDFQC38CjE3aAeBunipGriRh++ReH/bztIQk7m2G7EQBhUZHB4D8PP1GPTmo0v05ElJ5F1GaetZx4fwejHjV3Tf07G2xJpoHe4tls2sy79s5uHOlO+sJpEHwTUmBUsOjXaNhbH+5WjQ0e7gnVNdb++zaW+yJp9v2o92f7Hr3H/vd7o+lIOUza/0tb+at2LaeU7vmZUM7p4BNvfAJ87/sFzvffrf7Q5peeVm9ee7FOTO1t/bPXPLrsU4N//hnTIEZq5/aL+o9oQhs6cfzuZbS5vbWmvmfe0SsVDs/sbeCPvgH9H3rejYnzFvryt8s81qptqXAHLnhRsDaXPewGzO2X3ie73d/bf6n/QW2LWfV/vWwt5CgX7k+GpBYMq7TAIHqBc3tjuS8mKg01YZGCJ7vJIyFswRdebHK5KtUT8F666euCWJq4ES44YurCo2eJdNkdEv/AmiTTCvQHtLh+TGho6PyTyg2i1aIf2Zcm1AfmHWvfy6JGDecRgTKL040KZmsjW1Gprk2RI0TyJXQl0Es00xypaI+EojEJhwMHg08PAp4eBgMhhYpOmWHP5zGUdMfVpR/+saaUAkxxYvXukkhxnyJwTqpXp1oqFdksGHqOcTAw8PX8WaYiI8yMGEEg8FgdcxpFdZvndYN7NdFiNqXEgSboAI7piBHgSBCp2J3WBFlv6I/spwnA+juAcBukKNEgQo7gzr0n54oUkJAgggO3iDzvZYoKMdSkxOXEx1wa5/JhBle2pkCc9CbeyzS5BWGGuHP6synmJcp7nzhqo/Li4Dhs2vdNcCHCeo3f3dN/WShDhARYBB4XCCmYdLJEKPN96EgknolzKf9+YwKL0VGMVntLM0pk6QXVQpRQzS8SpqBAxtSb3oBbmlz5AN4yqC3q7rYbcb8+eRDU65lVtnhsLOuuRlsYcmy1bn0cipHNMhSK213yBlX3QgUM2kZJZRWdmV4EgWzUXjNBAp6boz8XMK54IMbJ0E8cBGTj9CuD0onO7mwAaC31T9w7kwPzoEd/42H2OmK9oyxHFaYWMYEztO2nYqqCskT1bw9LcEJecCyFO7adXwb2ch/slpNDSI01mcASvStL5v3ljOv+NJ/eSIggNlnvwGsXv8vgUwBti4E4HRQt4eYvwIyaQGfuk0HP+CDc4pnuW+7zg6nH0+7g0P52vRvmvxwAPD/q7Uxid4LfPFHQGCQkvbxodUb8XlPtiC/daIr0kEywz4FqHfDiuwfk9T32MOomN5Jd7ZG3+S+Jad8mgSadFqWvWfo2119psjNAf5/Xa5Pm0nLwVkIgdO5P+lXWjhpGm3hpXKeqwMMa/gMmm4EYE9gCRDx9OkEc3zQRgDFgxnp+y3kFasJHGB4YlO7yv9XwF1KBpgCAP00VoABh+6kUfycYKIJu/XDirqP8i8RSXrYlXS9D4OKAKijthp378T2+DpzBlmMZ9GD7cc1xX+gQwgMPL5fBQAmq80A+gZFXW7/cBgZ8Jhh1cvc8Md6N/2boc3IZkwzoZnVLGkujX5hTN8xmyoDBgsTUXJ9n/2awc3wpum3WNkmPfgKDyee35JXv+nw5Kevm6+sL/8/XoUY3SuATQL23NWsswp9M5FziQtveySqoy04sbGJstK7SMuuLGalpbnhajKzOBTIikxKhFOeJsY4HBU1e05MvAUI1lhTzbXVTgiLeAm6scr6Gcp/nvqbaqJpRmeaRwabYJZ1drngjlc+GDGeB8lIEyFhynSFl1hefepb/wY01GSTTDEGc97S5FmbWWYk3RZrwvUsftS1kOTYnOjKyzQ8JQUltziceJ6HHavimpESiClJKPB0PDlz466+2uqqx0snUcJEiBOZGrHyZcuVp49MD1UaYpjxyo1SYYGDdttnv+/eeu+Di8FFjxg5QRTbwm9y+RVW1MBSG0ymishQcjU0ZrOzkN4iWvM52MjRJgZHudjDwwFGJ7nay9c9Pu7y94Cf+4K8Eei1Rn6J8IPEJ5F+kvtG6Y9Y/4EWeaJV3miZF1rngzZJ0T6tjs+kxDq1nBCzreG5iM4gNHed66BrnXSpo3zlREguWlJREouUXoq0kqWWpKTeCiuVU4HieimoRFE99ayfvg3Sz4CGGdQIAxueBMcdS3wJqay3wUwE0GCIHke2pGQRyZW8NOMg1DEdoV4kHvGdNb3zLyWoz9vRyjxQ53sQduQ6/iiA7hGw/xSkT4Fo+i+ZYXWb46BEKZ6zKiJV7YYGhtnfq3kKe9Nsg6t2HWrNLmhv6Uc2YfXGXn1Ophi9MqoxAvnsHnqhpNRwfQ31bHKk7KJHRgmzhvVn90GpUtiuTV01h9SmXTWtdh38sKU2GfqVqtgjdUuu9DDny1FFvZHzrFEQxrtO7ILSNDm7ZTopJNCnmNojtxmu12/9KbC9f/M6j+ZGbDJrDpxxg0NjTp1DrASKsjCeUiZFaewi+MHcqcpEVThrditEtFzXNy5GGatfWH6k3dXeZFUj1lsS5dqZlN537daaC53rMHSFcw4VHvLL+rBsrUDcrPBBuK7v8snFxdLeimU5PPS+bYWxd4ykKLwR841AsdftttvBAV3cLFewLr1f0p3R29UHDYPV9c0wpHzta7cmRAq5Ydhy3cFYSEWurjutrdvjA7mxhn1eeuvvLpcPdgKqwoVg6tLTicd5VIO6yJrHe6KenxNdPH53NjslVixnoG1xQ4NDMfmRBLSjdRJYQAiRKFGwoBH4N8/nqIM2Tbu0hAuAIjWSJP+6wbaeWAy+IqUNWgyPXFfAVjIC2oaTWfVEhZ/LfE4IeKC4faiNHueg4ZFWWW9yLTUorplmmnPYLHbv4jGNXM5HKH4lRg/YS9wU04pCsKNWzc5XowfV4FunUGFpWmX9XB3S/UH3KTlAjk2/iw/OhShOeAl/j6Rpvq+1eYBWGmv0SNE2aL2Rwgwrl/WoVvhuNPrm+j5h8kJkedClO0awTVSsikC+xpNhWCJPfdIUH1YtTu9wQ7rgNXzVnIOxF7sKJUmlbWd6tk2SNx/c9KqYYpZFICdIZ5vIIiRNqnf2lUtfVPREezAirA2FNwakzcyiWZW3fLmioO/bmMv0GAfa8Mh3s9GI+bXus6npI/sDDY6Y4tvlrFqIRkHpm9GmrCIiXb/eYjnUR1PUiiF9T5e2WTHdXSs6YoiVmQi09cTJSHc8hreZ2dUt9DR3+IcAv2clc0OF8yEk4c+qYvbkDBJ97LdshrDpk+KH44H887V83uDFaa0WC/6AZcTxQ8NHirY1N/frnpdk9GTqLNsKk/+Kbs5E+OOxm5vNBwss6fdo6/6N9cb9uSDym/rB/8r668fvj/Qa3FPYr/VVSpyFTugDXfRuKJzkrCP7P2xDwT7JtGh94I9d2NQBE9r7uGTipHoWcl940RaBBU1KOb+LaaVUtIIWFLLifVl213SJv38zbEXwIYYGN4NuiDOyZ92lFeVrZljJ9sy6BiqtEkaVo5d40a/kipOHskVMeqn0vHJcw5LlMMncNkzTLpOZkYfahQDUMpUbbp/M+7VN94ug5OsUgyP+wwVVAz0d5dS/4YJqIiUAFzZI+6RCpThqva5omBl5DUaaYee42PPyS44WQeZUNA1LU2su5sPimZ3uxfcLW8zti0lVrvKfsM1Vpzd5OPCzz+kMS0Lio0+2+X9h50g7JC9U3swS9+BzfFqYAFokyDFwc1NFm9DWQ1Dmv9zaDpVqVUaR4YubOfzpsW+pjz/0x/Cyci8mgRbu5YnLkvgQpopzj4g9yp3OkYJlS5W3EmM/SkYvnrKKMOshZ6k8u6TSGZBMefeWi3X2Mvuqg+kzvGLcuytf8aV/f9705l+0zQySXyIoaN6QdyDXEvVomNjNTdBCeGe78T12aF4twOdDO66IRRhz7YxhNQm6dGVHaXn/BjoOypG2sv05ujCyA2r8cTqHDWdeHmeFdHfVfvTE0Y19ZC3LEcLlmYK2jja1BXUTF/34zn3Vy7qVn5MCGOQzMMkxHtGuaphLo2iKw7qTqEAayhOmLy7Gb6Iaem1yvVQp0/dukEIA1Gb88W1tkvcgO0Dr9lOK4w0HK8OwVmKiJ8aWQyn/DxMY2tTJ9s5Ezqjlft/FNSK+1Widt3niyKFo8dRKTB5Ja2LMULBcGor6fCbyF6qej/Y9yh4BjRz0KRphb+0gXOIG+DgB7KqBCI7DQs2+620gJ8D99ANtml2ElMk6kEhI0WNmgsr4WWVDUH9PQDTG79opZSoNQuuA2uqBqjYnDow86pXkIu8GmMufZ7xQ185WC5HraPXIoS5rIrQEUo5YXitqNAmRWYSQfQxLdqyeqHy9DdSNLd5U1h6LWECmoVmOBCJmSyOlg17mBZ+t8aSA0ZweyfAsNYQmRq1sFVmVmhnLpoM018L8uq0Ir+TrQ/FaG0sMT0Wo7ICgpK8kVBK/aEkzPJaAUZK/ESFVlSkmnm9HilwPxNEOE8Uw8tBGcmXIATAB6yvzw4H+c3VEDPByOgRks/s+HmMp6bqkMe6Z9CeKGY+qTQ2ozNg543J1RiPCR9HSuPF5WYAuGWbE4OO0rijYbtrPcHy9TwdEcf40uugZP7M0POAA4qQpEOuvZUx1n3rkE565jgnVq8pyL+j3194cnw65pgelHybnxCb5iuZL7lpQkI5UzBys7mrd4ungXmbhFSO+9M8zsp9X3M39S9El+JnpiiDgISRIZ8ET9BUmI3maW7AIjfpcxLAT3U5PE1ajHl/YAYlYOHlDoUyquDYJfQtGyXt2+42sPPJehe3Tm12a5umYr78wE9djVXH78FfrK5fsEjvRvomhSqZp8n8Wfbex7B7+zRqMTOhO0WJ6fmWm+FLL0sokNwxIQ45+XwV+wgXPZNz1UdRjUdysOFBYy8LV4V6y6O5BCTllqTRKrcJ8yiBkLodfaZFhGflSvHcydrTSzsm/A+rwR7kePtce3Pe4tT3q8AHuB1qTckK8hixMkgS43eGFShyNytCmLXz9KbBzHm0e6kkjC8a2neH8xoaYOiQws5a9jkF6QLknwTAB4v9pNFRlFclogatvK8NfEoJjY7Ipw82wTzNUqCC5eavME34f7+kTQBHrKP6i0B/oNO7hNTJy/OGh2qyUHakjX1vzMH15L87/ODdzwOZzKjakXKzck3JcwkYnuyTv5qHxzlXws0BNGZX5Z3Tc8AoqwERWqhA93aSu4WoTGz3+b66a4ni7F0XQftmK2KgapW0oAwjXRtHKumS10vIf9vEWHsb0Of2J2SireH++noysMuzJ1BBnTufBgsZjtrXrxh7KNj0ePTIGtQ1ekw74pMYQW/BUy1ha6PllXiB+j7sXFfxKa50uzSaqekVqxULRb4Ly9SVoqDesPyMqM1xpGuMqAp6Rd0KXYRxXzqYyLM5WUayuv49CnaFSSKr3uUocHngPwwZleXu0AiiArTndu+FZh1k+yNs9JwGHQpucRY6gkXWU+bf8cP4XvFp1TdLvfVr+eKxe3RQ5FdM0/YwDN3x6z691phhKq08zPC0NWxIlOqSdieyGsk+QgMVNUm5Dbvg93ZE8RGFf8QEobkQPuHcG1grrUa/WTypx913B5WRPS06pYMuTpuDQ0Rz5T0CBmJXxsbq1xcUON538+Jvio8XEmuG/KtRXkxlpi6elVeEba7CN+B2VCjPwfistQX/M89AWy2aPC6e0YU3ZrEbRjky/KA8YyK2/Rh2UGcjPh4f4TwAa/2BMCGfIvfv4drkJveIabBEIKJqERNp7fiLjEi4Z/B4kNmN5ekNi1FIzViI14Joi61yN9NETaPSJUbqbNnYCjdk5RqtymU1cnQEL5NZBXs4ZnkOGP8+3yQ3Eh7x83iOiAcitgfrth5dZll3crgWvjviT5+me0EsZ8Z0NzVkgzdbVBtqyQEN0QQXQWq/wcw7yHDK/84IP3jHnY8TXkmmjvHzeGC25jTcVCUIg80haYnJUkwmSSEzYpZHphZk05O8Q+h6S5h7mv4emasOa4qLXMc0aTC764PNtlvPL3C/O68VRc1EPinPOh88J33vLrAD2p8zTvaFnMW67zkXN3gFIc+WzyOWLyMvlkw5J9Y4O5EotsGzvCe9pdqbbOKJ7ur1LW2raUNzn7qu3Zv1W/KsW+m+zhW3dbe1Z1syupmbwa5DEiOX2INtkkiYhbl1kgomv24anmPtjVDdl/D4Gc2Gc4qaOXfDtLDbBUl4s0uJyLbZOh93xWiGAxuCukBdsIiukP3q4x9Jz8agWMFNWiu8brsBJTKrSK9ZaHJ0B+wU7j9HiJ4aH98zwCSC3/qY8KKvkoNUmueODIJ72ODJSshZvBpymxGmuqwESI5Mu46PWJWGlUiOuKVKloql/jCr8bj7m9xaKDvkdk4XxvwKGlGdkDlmBFqDPDygvVokHK7CQzNukDjvHtjD2UpLAKV+ZicqyGJgEOUEgGDuApnKieI28ucGffxMrKUYDHJdi1WsNeAmBL/4NZvwiYB073/Rz7XfRiTxzMh1UBDn0NL0rCFTW0iq38qyskpNoljmX/RRPfxwZKV2LTwJDQcyejS2KQdcjMuJEaOgJBPmR85yiZmMPaChNKzb+5WH+y1mWBqrz04oTrpqvWo1X1VeL89OmmuYa5gLkYbGN7oy7G3+3JAfOCncl3FXdBTPHJ6c7439Pc6h/z6vN+gpCElYOLdN/kvfcXa8HrX7ESy8lcbLli5GlVBIR81cFimESCbIUbOWBuPj/pnGWO2I2bU1g/ixaUa0IbO+kSshDFSBM6crJcwHv29Py8qblgVZvJOZdPlcl+/V98BoVnsagb2SLhjF18RsdGy6La3SkuR1k8V+kJ7FMJSVQ/lylVRtTTJGmhRdWEFc0Y7EzNxINhXQ5JbXSzppczJwM0yczwSnvKB2PniSPECSt3/wWBV1MpC/tqTXCSn8S+Xb34q1R+Kp8lgE4V6oy8cG+lHrf/7JhjRCxd74Ip6Zbk96qdErOjDDoX+BQwjc/qbdQQxUhr+NCwLm/Qt/cpyuDrGmka/Ctj09ZChqfLBn8K+QVWwHnVfugpG3Qmt2c2QwcI8fcdKiC/kdsCGPwb0j7Z85huyWqY9UlClw0UAQPuWhDx53U/IuMrpUpkY6joEjbsCgpsq2st/tQL7CDDlXGgioTo/xXIf3xZrKNcksobYulBGhS671NBrE/oYHO3EWl6RiMZLcisiGVtU/wjgCFQlbdpOjGWk1eXn1MzMLpWexqQ4wT1wl9NAW+JvC4JsiJVF4g/jOMzH1n/2zuPg5RW8ANX/GZ6SJdg2PfqpMsJuuw7J34a/DImRpX007+zG2h0ToYH3ndYLYou9eQ1Qvy35RnlAP/Rw0emdxUFjNjwIDDVFmnUdTqORBG/72VxlVlsM1eka0bZ7Coo1lfScFXCUfYK2H8f9HDNNaOGQwQs0TBmLGDRRuOvoOHV7KPEJ4EkwIMCCprQdvKSLOXjS3i0qzf6zHQnHQpxeWswuCyBrRMVqqNC37bf0sxO2m2AvymmJU0S3FrP2hiCf+P8Igk/IfF/0uM9LW/AObvszOyJx2LzYgFP7ZzbqZyOCk3IzuYsmDqIDjup9BiYY3mb4spOkWj3nSDIymsEKZPDgtiT2bQCjhpDpka1qqxwMUocGvqFiZePj2B34DlceHLQUF9vl1nsWjtdhC1Hv3Q/WNmY0AoHRn0Ishvm/zHUXZfhhsKIl9Fk4+ANeoZnuyBSATvR7ZHdnzuXz6nOS5bCfHz0pCQdZ+JAtKXdYdP46ekXFuC9NfPf9aDgNF2t7LAnbhwIQC/C5zKQodmzlQgX3rJBqGv/xGKOYXH78UTRPc/g8PnPIP8TgwhkHVoaHEo0rvkMlBRY0sFqamC0tg4QUlqSqkgNo+lpEyCuFhBaUpqd6vlOWyNjpUj16on16h18my2VsPONFmMaXX6VyzCFvaqSrhSjomMREvC1TLsOzz+HXY/4R0B95YYoYYF1ZdBruNRdtaBcxB/el7e6QI7ms1h5ucN5eYW8TjpdvtQYSExGcN9axTTllJpy2i0Jjq1CWzxZY4/uSt4T395eiOJv2TzDkeDelNy7qR+aMq68BACdl8VBspfRUSNCrUbdDWfro6qvpZxbXLU5NOgu9mvRlWzAOL7mfenqKYseOnyAwOO8yfnApXhu6zXro4zyhVKo0GcXgZHqfQvmPlh9DQWo4bJXA/4HHRjaGgDGl12WV1emEND50YgAmqmuvMQdgcE7cRCJ/AZfBzSQCcx0EkIugBhLoCVMr00ycTOj8bKi8nEjAIkkygxnjz18kc2NTJhcMugVKPlZkdx2yn0NAKTvLlv1/pdG7lkUsfCQXZgVYztzxgg50E7MZidEMa3yAYJOF771GyKGI8wL7ywTBc3nuQI08C6TxWCmgJmoZP7jDzrpzSHMbThLNrWt3ta/7w2cVg/DSe8Z6DExukp94S4MFxXtGdzVDWexaNrjdwBGAenMbxBHkBNo/vCLFIuSwQ/Yob9SBMRPc8Awhu1Uf0Vir46T0wL1MyXeRwI9oT9aLUYtZuErj7Aa3e8Tm/al06Xezzn2KP/p8ECmUOTorFc1qZowRG/cA02MfGBSRetwyi/wwgY2RTidp3Ki8dSaqiwLrAy5YEOTtJQMdRVIv/Abe14Sgo7kP4d6nbNwe4WENAtfBBQnWnxjpVZPsRNRTntxRIjtikSdrLoiJ0Q+qqu7faeL6v+YK8P6p+/0IkxWoKTYuLqjFhg+BF1wNunzMsr9BDxPH4MB43h8UgIhwSdIC70kJdXmbePtB6PwEFIPH4Mwo0CaT89mh4BBxw1Q+hJ73wkXQcxeDM9sjS6tL/8LVSsjmFxbzzr1qKxybSI4gi5MYrmOV0CMyG8ihh91GGF/cVHdpDmqqiluP+2XocIeQy5dMEf7eXxH/SIl1gopK5lwYpfHkqk8ugd32zvEHFEzqzwerYVCiFaaArpUlqRRNf6HI8qKcxZjsOFsFbQImzRtjC8vXh7+58HSrXUJFIHrktbpqTCJGrk+YeF/RX9YNAvzkyA9WqRixX1lR12RVFAWHOMQhYnOSKjjXe39QYKtP+Z5iRydGZSK38HortSKed3NLgd2esbfglhtdAU6dHp/eBq/fmU39oKeuI0cfV3jja9AUteGBfz295HvucIOMblU9NWgKpEi1FtAYcakFr0AlhxxhuN+nv/W6oxLSWDjqsc8hffVKuU1I7dtp//tR1iBWtCNgh/JzQsxr7nXM7DkFvYT7FrgzDgn91uC06j+2UuJNir/gdwLqy9r9TgF4K006KlvlL1k0B2M/UsR8shc6YacHprhiDaKVi51VtWupbWEuHWh0hUcin+p0viScSJsYIWIWbEsLT8I3zauXkYX0Fjmwg4mfmunBgXqGquyrZbsoFwSe6Wii2VWW/6lKChct7Awp+yW3+aO8CZO7DopzVnAHyrfNNaJ31hAdhSr+UcivMGwPbKPJG9oNItZHNaw/gj1JA7cGGYJfP4NtU7piAIq2qw6Jn7vNeAMMiVEuuS0F0piS7AeaO+rAbC147XAD81fZpU4Ur3e0KmvnbcUg2Z0eBbKW3KlcLpV6dTI5sdza+LLAcLCPctypI3fcp7KndrRfd3Evy66vRGw0MPUHdIez3lV+cxu96P4O3sGHauELmZRf6UtdiowxOeYv2kF0XAuXM0fGRb4UwtVail3QDC1+lNe1hhMRNURPkigXoofo6jjlVNwn8JW+JohpMp+G1TOkHAHOkvUsCZN83RPukcLqTyIrnWUSsijYjprn1+J4DqsdamBawp5WXFRePu4rLSCRTuktfF7rJyIHxtXdLmhmWevfGpGUxYaceGVh/gdoKzgSnpuiSpM471hkbnwF2fl8BhsxBSezhLk8SKjDaymEa51JRrNjHI1oBZXMUTSgm3NmwTmKs8tIq/Urh8FSCsEaxQCVd0PSC+opPfKVjeReyqaKpDWNPJL7vyz2RwzE+mJcA69X2LKT41xaRKua+GdRqCP7WdN8GdS6Nu4k3wNoGDfhHjZH3MfdHuiaG07zT3vgRv3P6UUOzCTEBT3QRirROawKTPeKpMTjRkPUwyJWpNRpT6Oizi1NDhAo7BEaai6e/XCGoKEMY/FGBbwdxGpOz9Z97O1WhMK9L/MHzCtgvMuOWOZv+J3GqzAsOLIFPYf7TzTDfI80QdJ1LDqGHIi614VCgZCR0nkiLouDNhLFbhMG44hjmJhcUiyDajZc3Td2hKyLRbYEoAdY6S0xq+TSzuEy/gKqdcQ/9J6MH/hQ59R+ghvANunJCDEzaTozU0kX7MGrpSOXGqcT+GolfTcjdfRUBQ67YTFhQKuYI6/js5Vk0TsNd2ro3qg/JXElEjmLgqH4IKV/GDQDTHBc7EIWQaESMjTklNStKGstoWCfUxekBqLMpPUJeHLTCm8DqM9QVJ2qiZ8VphEa4+QYWZws0/ZgOcxsdtXbiGxDjMVG7egC2yPpSV0GhK5nW9PcjWphl1aSWbmNP9GbPRrWa+cMEguYnNnRuCv4NfhruLDxlmBy0PYg3rVcwZfow5r3UuX1CEn1d6F/faRxGIZUGRj0CJH/YhhH2Axb7AQi9BertYlKltkrlJCjqqUcOR3RHDOhUjMGM3cOFp+qkZsj9c+j1zOpGT229kE9vpHQO++BXry7CHwQlb+9Kipe3F7cuKlrWDvb1tS7RL2vRtS7VL2y70JtoSwcva/vpeHmXfwV8F7+kvTm8iiVqmcezuVVvRzuO8wG8pf1UhhHHeDyautIPG71re3LwOcSpocu7/mYzdbIVL1b4xzkSn6ZRsEV2D/Xs+HJQn6MVdxEJDOOxLCPsCoLa1hNy8geGW02Xcq0zmBr+Kf0ofzUbQ1Jyb86SB0tmHG4KwoYx2f90efDnjvnoUddl22AVZ3QrOYS7pcgTmwcspqyj+8uN4ETer+FzFlP1c/nYqZ9z+RONaXrxuXebzT0nwjGv9v5DgDHAWJzTy+UahMMbTklBk2MXx33mMvU3IYgt72WGH4tisuCP/bksgeGFCT2rhAo8xZ7l4ModoySNA10KCNqIY4IP7UddymadF6tH5v4dej0EplTXMYAyz2K8YMBWPKQ3BlGIwWZiQLHDIN05D2SzjOxM4U2BKG8zEB2e9vBh0iUWL08Tbol7skXLsEbx2Ct2JZ5D3HTq188IGDll0UkMDg5vkBirLoie4eYLRLWgaJ4o3kzhFjF7Nkfz25p4HZTYLXvyFMuKDfLNO5CWZafKjrzeRRLwWDXnO8OMivpJq0DPiUtL1ugiHijHIYAzw+bv/PfnT/GOR4ldswNsa8LOBbtrqB56AKCOLaZJJTTnmZMskXRLPqWBPuMTVFZ+W0svfSWx0s4itNbGSaHpuE6ttCzktYAEnAtRk9RqyewGTmx9mxE4iJsfqqxS+1AhLQnqSTaUW2USkDDSG2gkTI5PEltgUAi551Itxhjn/7Bo+f1KE8tGa8zq/JASbIQR7PXE9n3iwVSzNRdrNBe4YdyIeTUN6+sSo7wJB7XPH/tsVLC6/VvAeFs6s6wcbonohewhGofe5GZswb0OoOxzgR98Ycxij/Y/SuATSdzBM5cSw0T8rlBHYuFMne1Bc+BKTdUhIKVLo00y2bItWw1OE3/mQqBBIYI0JBjNfKOk8biKenIBT26Ew6C8ag8WAByA8WoAj0AmoRDo/LlJ1gUWieQ/+4Usj8h+DbVxU5d1F+QjEW0LzRJBR6wf6YwJR18QM/7AzAKbF0CL3lK+CD2dyhUNhjCcykdNgnmRIizcyqEalQZZTuOd3jyRruue/VkB9GSnZMpixCCaN4tAmCldFjQ2O4G//SmKpkDWKdWJuqF+nHKzzlXs859Q6atDWEhLGfgA/bP7dK5b5gKZeulAKmie/Kkpe6KFfmFf1CsyofJVnajG25FtaNC155a9qEpUJSuB10TPrRV5sn7Yvp/CFyzNfe8h8COTUkQbOKtL1wcGEeuVicdWjInM3MHbnlQyh0gwmsHxurizXmCuzuLgu7R3jnbwyrkFmM9pktrkgaHz3iiUJ7/idrV1acB7xxMzh2Qyfcu02kyHPlvvRyMsys59RCoQJohoypUCUICwAnhOAFwUSwEKgKTkRyJgRWZsB786sOkkDLUHYsk/L0MDIBGdXkvLDUV1izPYoLVpBqBVOAzRyBv9jbQUdN1gFsh22Pshc6AjKOiJcwMzIpMpgjgesE4Des7KsLLU6Ql+oVwRMihFovWPLQ5qw1ukgJO1Bj2eL0monqMFcF24VOSocnkpk/QzwDrL4lmTXyRvQFsTHXzUNP2G8xv9ctBxifIw12uLiDGQTosn2TeDBxKTSNw2IFPwK3nnt4Git0kKeoNaDzVYdc72pntqdqVe0KhNOUiaokLgiuaBx4wcLQLXtFgqFS0qsPlOeVrlMS5gTy6Tt53MnnXIvsCnLM1hk5j4J7UFnxpEMCQK0E1mmGegSeS4EJb4yW/IFIBz2jhmqBDNVCVarErTHSmihKkGXL5nHYFEyq5PKUowrmEHTtAY7qfYC6mKpVlpltFLjCpwApcywE4gV0LIk9V5TywppY6ctimyLb/JHFHjrETOP95COIkb6oAtq8MxbACVZz/tZijSWZl2YsxC85Dalttmyfq6sZFC0dELVxKTrNJAo7ENk5fWVtK5jbkr3krZG28dkz+9SpV3z0xe3kDQQxiQLyrbuSXIyGz3eclN0aGDWRz8049au2YUyax5E0SkO8/i6cu4482ODq0NFN3p9dXeswCohbVvEaroaNSOoXk3/+It3Lf9iYkH2XcF9G2/eROYRc/D0r1ts+9j1W/9pY49/aYnirYxPOexk5sFaKMn6Bf4GorwJscT2of+3fDgmlwfPl42cSPKQtbKi4qxePYXFfI2PyoCpQgbopyVmaNlVUcQz4/c6+suaghemIjTR+MTTS9BSXbDNzfHW/fjxdqVvb5EnlPAmMj43eOQ0uc32aG4hK8ucciuslTeWZD25XvdjrLt54H2X49t2mhAchtNsTJLuwojbY+WcceJSXvJc28TOcjLyktuV2uaIU9lKmlzZ1eVqPg4Tlmc8NUl41Oc/TC4rqjwZYq69PMzX7B62yBxvqk+7D/DuzmNPopSVnct+kPoKqzQdK+JT5boW25bircdUPt7H3t6jo4iTB5/gejJbGvaOBbxYWv26zWzwTSZ8WWKUcYJqwo00+8KIs5Hn9ATRzkPCFvXjXfYw8f//zHVebIv6ezfO/q9N8TJ9Da/feptee7iudPqR2Aqqbrn9YXOb6Ef3jTxz74zaLQCAHOjmuRJCXWPOMhdh57GqslFjTaMvcbPnBeynyrmClxBGuyF6DeU3mYGur+lqZJ8aKw8vm5tgbjtdB3OJucdcgxPeVY5bBeyXBiUERheimvq1peaBgMvl5qIAzql3b/XbQEQOa7CYzO4rixnsMi+OggdrWXzfMPVsuUJUWQ5ojlb0wIzNThsXMV7RU2Hp1XPFuFSSQLmmd07XiDnrdJGYneZ5ij4lzTyFYy2PpdyqBryEMBoLvGaC1JIBTfKqLHlAJrOkbrDfOvupaq6EusacdbqYw52o7InZ5UjKz9MAm2uaQpfTjrlC096zNFofk2m471ynk97juUTyVIIpO341sLEmcs8ASpgZVGbtZ3QPhgcy1riNerUC3K0fCvkqoIMxgKitVjYjmaVlPZlmadWmRoJy1LFp+DGxiQ6XJm23WOnMl3Yok6QYHKBBa7ER3zIW5qXDEjHTVFpb2b9+6phszaYuGCsXoDuSZG6dAnc1keSF4mX6CRnQ/um3hzjhX1wffUy2EtnRpRX8obJwn8eOlfl7viq9i5cetqc01ciro48C4ql7i5vjKs0v4WP5idK8nW+uma2h8mJZLHBBaXoCXoDTZUQi83OWrWgYRnMapyZNlpX6LhQ3hvdPJZTWsc79xFrlaHxOGR1Y1MCUMdXMgFCVpZksQAOMpV3NpgF6qaX0QHOQ9kSizffcrCQt7gZrDamAfSfXX635EiwUurNKfsgOmcUPOZMV9ANlqZZCWA3wrH1P3WBjUau1ItNEwIos1GGRZZNJWf8aHQsFBLMNUUgmwGS/paaPxfLUhZOlLtBtqvuWhtOnkpkyppoZEKoSM9cqy+49mD2dBpIAmz2LCdWQ1asQTcsHkAN1MYWY6oUqNN4PzdMFAeidnxteaxjGSLynIabiqbn2IiVIka1YX8PU2O2lj77mQVLSJS6q+Mb+/09Zy6mk/o1oaZ3t7Wi3+nsIwxj+yCZ2ksc6OVM6/WfELJ2uWT+9s2sOzam5Onfn33k1344nJ+fsDuXIju5YTuLJOAWn95l/bp6H558zfD6d8cuPV/OtLtOVdU29Tl5nrwvX9VvIjXCDb7yb9Ka8bV0DaWTjoIzFuAiRpkyHCVtOuOGVf+woorAKDaaapcMpNjjHJdbsOXfPUx9Ett2pq7hpd/xqRyJIncWQPUnlOPf56txO75yuqKOx5nra26LFVCaMPu4ki5p9XbPPu/TK2+54+Od/+a97/9e+/4Mfz7AICkKGsCA6EGsRfYhLiFuIx4h/Ea8Qn7Lx3BdpQ9qRJchqZANyPnIP8gjyLHIUxQZrg3OCa4Lbg88Ef8YSlBXVglqA6kedQJ1BHWaNTwmz1emXbdO1HvZfn4y3XQ+hZf4SChqGBDpmZshNj/xjGNN9RAej6WguWonWopPRNrQdXYKuRc9B70SfRv+LHkZ/woRiKBgpJg2TjXFgyjAbMf2YvZhbmG+QJxQEYSAyVAm1QiugldB30G7oMPQD9At0C4vASrFObDl2DXYv9iL2KS4aZ8Cl4rJwDlw57i7uKW4EL8a78evwO/AD+F/wt/BP8C/w7/DjBByBRuAQxAQXYTphKWGQMES4SXhA+IvwgmgiTiI6ieXEjcR+4kHiceJPJA9SGElEiiTFkwykOtIh0gnSOdIImUpOIWeS55K/I/eR95CPkE+TB8lD5Jvk/5P/Jb8if6J4UbAUKkVKsVJyKE5KOWURZTVlI6WfspdyjXJPXU8lEeEf+AQAErzpPhIkvM6ueX6bPxievq5f1xDKp1ytlhDXo0YUNxvM89l0szZms0mv9f9ws/E3OQsIJeuHh4P67eZufSEbhp9F9B790onCAvMrBd+XBBVIOB4GpQhX/ahnpgglnbkZyO1tij2IzrLzaFj3lq2c9XUITmrjZCWr+Oi/8elHrOGquNr+dlDuCq66jx6ZmEWIEWJlIhjPBG06AUs5mgG2ORhz85viKtoK6QD0BIGOzNbDQxH3bBZ1QS+Lff1I20XXlmG8m2Tuuh2mu2VC/uefle2aiVBQFtupecEijkeMpuJfnvTPTlN6mlyJOrL8b5KEEgjJLfe2XDNQqs03O8viBi67D0mZzQLRJ8LFh3K7bhyJLu1FBJ9xmMAHi4AalRqJflj1T7pJ1jfxPXvYe3uzwWyvIlo6hxdxPsyX4jpXw0M30V3PU/rV/Z+6diPSvjVOH4v/Y6fTKXf26H8bEBcjtp2xcLT9JIfvP8DG5NHZ+T54FMHoScupOpZqKlpgP8IBaXd2ZVfx/CHMXLzGwi79jZOAHBLKK1P+Dcv09Xu6a+iMdvQsmmdjCoQkjfaYeoL4zEGT0Oc8VgbkXr8KcL2WSqROSiTtMqa7RUJyLrsxKcZLu+13bq/ecA9SSDyT3r2dJ1kGTiINKprWhndAdZS+yat7zb2r3XtAAq8WAMV0F2oRMZXJ62LzjLEXZSpATYzDAODP8OYIYn7M3Mnycd13LRZRCf8A2UEnRDuwF61Tok8177AHEa6slcxcHHrCJ7/KMgeID75xVWEu6K6mfwGgMRCiJ9v0+MPHXzVCPhMVCSZ+BZfMCQTHgDm283p1FzzJeOPYzVaBJ28b5CWmytDr5ZpwiwyraoAo+j8bpXxdsgqCST5AozJd0sivnY0D+W2BMhqe6c7p7PV48OFEQESG9B/+BP6sRmzUWpX++IofwDbjezAbuBXGaUO7e7uxLTESIWUt7PqoLQMziSJD2bz+ijhRPS3niAWMwizG59dZAYStTKK7HV7MjHVjcfbSB4ag0iyYRQFj5oUsZ5Qqbf6uwumlR/Q+nW9xwXxa2HT4y8KYSG0wBDqPlfCqH4V+cXrT3GMhqwUc1rjQGK2iyKKUPoi8wv36XyQK6ZZNhUlgpGOUt/XOjRWxDVYct/z3IMqKMRrWK9XknK/XTFz12zGgG5h52RwXNysrTEDqV28KG8g5JhwV2iIruMyAkINaxS2jwX4dHCEKaQPrlBgmuhQEIsO+P01cbKX3mXUrq9K8Wp6XcwvaCbAZDZu14NrcmmjJ8YNXYdON9F5vg45Q3EDEh0FGmRHCJVdRHMGKEGXPb5PwIiOY0qG0Z8YZ1n0HD8Z8cjlwFVnGtUDpQRnLedad8eW7rb9tZsPixtmWEkEwt8yeUYg/1hPbMi9RjePsYiApvQWsb8N/tl/VrJyvKqcZJvgcGEXtFLLTw1UegKAkD2F9e3nP6+0yfCIeMISry+PgrmDb/9ippD0So6YsVf7zCc0E/VzqsTfarfoW9Blk5FklENLJFFjRZKr6PFiqYgIjWU/QWwZJfCW/2jUHPU83jn94+UGAvwY0vndStBCsrQogtC82lhdqvBz/gCyV8LKWbYaEEDBoCA2zocZr2IHUYF87AIb+cPofviTs+ssz6Mn4cfc3SGtlsaUNPsPlu4ub4zWsIJQD8h/YbQsbDBeoLaFojP+EXX9ztg/LuYkEXgkBXxtuwX/MNfwVfUq53H22N0FDgm8d/WH18QV8ZuorAK5LUyHOIX6IIQARty/+tzk8oIiX98RwQo9O3gzdzsZs1+s9qCyD22ScNPnRqC3nsBbtDt4JdBRyNBE+WUld7195WeXNSTcyAX+mqcyxVUwlWgvbNAnWY7c/oTmOXRNJHO0X4/8YZr5s5/27mVvc4GT4CWwbzLQSrB1BMxwTUbE1+ZHesswYOoMSjoX0sfFL59AeIpkGTpbBmGhjflTpMbtVGxKnjq25GIc3S+qiLQzBzgP7FJGWJ6mfjGM5DOFoZURjPB5/2Um1mHAICMweo6+tFCXY0Csb6WWGvk28WiwXtKFsZGft3R2p6+i5SYlzIa9adkpxV8pKwYRQWuw2cvY8F6fnldIexCXW6AicvinzAHqajbGpVEpLIXwvGKUJfJ7EB9DmjMY4xJzp3uyQ+OIhTMtYzaSIEd51VUaIdLAmADCqYHP6+Bj8v+kMfQjSz5xD9c4J3ffTpoOd6QtJ7/k0KsezHFIz81vesKzkcobrUOlPlx8CFFXdBN8ROoyNKusEnvNp1sY6rZQrLV9X3oN2BXyYetSz6kfG0WRPKqzR2libWrusPAkxr06ZbFLe7ixBkvCIWSNGndZF929wYIGSmRBl71xZWGNsUSAKG8iSFr79/0Rosj7LuenUVQk4SlXF/tQxu/4NVld6heetURFMkJPaNX3zVFsvDoHJSBbSJ0Mi9Gb2p6qvYO9GSNI3/tpLFNInM21D2xdVztrQMSzwqjZRC+bAblE1Z8ChRPy/yugoAmN5710HSJg4U0ZYCI2I8W4rYyYOwSdU4xRjsPhnjK2vPIltajMWoaS4RTPbKH6GU7HHoWXe3SkjlL7Xt94Zw6ikmOGax/EtQMXUv6kUUibMyn2ZJYnISlpKJI4PJhfw9kXGHYnmwB6Dt8jreMxhDXgANg7+BoPD50fqq5M/SQ4AQeSu2X6kT1nPUunj6HxmHn1u54Ndas/XVWlrtmlfu2FoQJB+ody6ps2kgNEYB7nNRsw0zhpzePVJkjbRLmJCZLYhHhrMbRnfdhvPdCOpV5sgBGcscT2p5mSAr6srn6GYnTvdW3Zwy03mmJHWOgTLlgtiwuj0bKVjD0u51YkM9Qjy/nEOEYVQVYudFfke0MZNp4vRiD/J5qQxsJQd05xg+vzOaN+CaqyJxEIy5JQ8KgzbVhlJ61wDdXOcUwS0lEXs/KQ75oyZYEy8B+9jUQGhYhfXgrEMtjUnR3+uqxW8DOT1svWb+a6H642zGFDkdVUfkIsupsT1Kzgn0nLxzGRpNzTy37HhqqgfXnyl8xSIy63ghesTVwICl2hxnAVURle0tlDlS8zvm2dOhjDNKgQKV0PpUOyOtjDVv2H4qG5GunKzKFgqgezDWrtKUMPVTS9UFT5rlLJWOoARl8DDCtRpzn0S8axBRV1j5xYhZmJAPBFSwVuRFWZaeEFBlvBpxrO3UAoBhFMSGLo6RUiUUcIQ0jTJmy2OLvEy1i3HFsgi7jd1pQWaDvimgYq1ahTmQk/mxcLt1Svp+gpXtLwXROsL6yOQFyPayXGfGZjAyI8uQcoXkiyM+ut6XncuBYWaZjUFYGGqSSXPl2dm6JMRyJIJQV4i1SYfg3H1l1Vfvr6akW2z3iLq2TiQiNGa8U00BUv7vVfIQjMhCiIXEcEMiHyWfxK15D793wdrPfUSS5aiOKcG6eMhe/4s1/ybxm+fVyiH+80dp2injFD9iEmanDGDg7vWWSzHY4MRu4X8Ujju7hsXlDPDcmU4NX489dZ03iudWdYalsLfm3qat4ZDDv8/54RYaOcEryi0DQYPcNunTBmh2g0Soz4SpAyiQW45nDgJow4CFHGe++qr5bX3EZr0oArQUt1XLUk0ytE2qTCyldZwxryJ/6VyAtwa0XYE299Oorzgmqs58xkh01av6CbaK1EgdVmCTyKhEgis7dMi7XYxeK9VCUn+LvZ7uIZ98bcEbL58fhgwFt1gF1L0TITnHgyDSo1nMp3LvgKlYIGEv6ocaUH72nvJ7hzFXm4HixLMjhEALmZ62/YQyDi/1RC6rS23wyYeFl0yvElBrgWUZDGMpOJMi99WYlGl4+AQ9hY62NcLkvmLKXJTom66a0FwTu61xUj4aG+NXIxjvwwzB710YuFdQPj9sGzqne1SCyFvj20EKJ6JKsk8sOtkapxjRslZ4287e+TivQWQ18PIDnwTqNDWuqBFTrpBpbS2+1UcBCZRSuv5efIf7o37y73APkMBeg1XPvihgyeQ3mlWt9eMiAWdg2bC5vFYqXa+kZWCDys5V/fje2okl3nYxwzMoWLIuRbt2WBXYWyTV2wz9uBAzdPgFnxg6by4rnVVV45XmOf/BDJqTwJZnv/Ha9rRx13wOYx1E1K6U0SMMAYi6FQusGiiZzeaCygYT123uDO1HJo4AFTNUM+zKio0b3jWHepQVGfw6/J/euzkGH7gGaaZhbCjH4H48iBc7WqV3Mb355BaAnuKYiCPlNwg0LGZ+K7Ff/5d7UtntJVmPIFQOiKGiYAQsBjHbfBjSX28JxDvRM5AmUcZ47sbGz4ouc1OQa52wy+bfwhUj8FtV4yGk+M0ANtrg0wpMUrbyo4LLDVDD96yX7bzyWtbBkAyTaSd/AcikFbcrOLuOF+mswW5YT2imCz2zmfdczmxFaWdvDBizxvWWo8KRgLiLkXA0gBC9psO8FAATVmvhyGniRRGkIz90/CrBHYus23IXXeNjTmEUiYPcPtQgBuYp5DyEBoTMTm1U8FUkYymMEIKLwnJ99sgfjnVSbna7WCOqDMvNuO19f505xIbSTf1cVKOyPOLe5RB3BpYqYoOKdfG91IIZUvfS0yI2AEsCdfrARrsHAGSt1dpE7pnCo9YGD1t3qJsy3HlfeHqvRaxWb2o2qaphtXmSKRBirGIS0MwtJgOJjaBGDYynoUcg8RED8RwzKd1AJrRjUsgvK4agtXCoHM0iXjf/29iNl/5xlXP3Tysyn6zPlivD4++IPs2H5+ap8J4osB/MRdbFOLotHs+OKC1WAORpvrGX4VFD02P79Qctcdfff+91l07rvePZLX3Ai37GMpucL9lbLf0bKQocKnGYZ7Wlj3y57N8QLpL7apFO6nGoR27tpPc8fFMPg6BSVaYIij93ZHu0Wrtt25WhNsAud3+zB9Ztkf+7bzfrJ2hQmQyTzAw0V1MmWg3YOMrSUsL79ZY2cbYmcfHXXltfvZf+gmGwvjoKofbUk7M6vyTT1K/sNY3fd9L2fasfdogyaXxIGEPUiFNWCEi/jL/hrfrI2tfnpr0IVgnVr8inPQo2mQQ1Pz6mJGLO2L8av+2pB1A+t3HBJEV3MQzCSlhKKMOoaUIL9Nc+p0JgUhEEyLLyalxVI59vfF2GjfZ5ahvyxg3FJGE26wXlTwlyssgThyaJoOVhdTMicp3fId3Bzqnbrh0cpmvCpRcMJsIFrZVvchrTOE77YOSJ+Bmc4zfYr2kP1fw5SmIUvDseLD6A06dC8YoyZ0+1ZWveqWFoJnHgOFV7L8hEJqJWCEp+wQcJhQrufDTZgffgwGX362Gk307UKQQbS8qPZOyU+M0rVYViX64S8/1g5/Njhe/xEujdWPSNPVgrb2l0alhMiJEXAsbi0/Gyb1AF5jXXY1B6PVRpft77gDERSfMefh21+0rkPa6FrM0fH94Bpd4W7awxmKhFMevtjrfsU7w3x6v/8F4482CRkERwWR2Ay9PyLKhsyWoyC0yfcWk1X5UfwoBlHlY+RFIyKuaS0Rm3Ogs63WIDVPnfjSz+7Bd4CXjTIijaneEJuRg2Ep5qTKzh//dB/KqtOGLfdrG1VPandm6v7fxKMhOUNut6jLDAIPfBArrqj+htj2Sop1lrgI0JaFwFitaJEhp5LXzEscYU0ZRd/x6exlDCISZ+YmUSul8w97RMMkJiFVgzVnw1Vd3apLAJoSJDsY7UgOfAmt9au8mUZF9+vqWlepKjsr23pYfB+yMlXNPWHBj9EazjpyTZ9IvwhtxpvB9/40VPc3uYkpxZ+CsHC2laLD0KWU3IpuZUIpzZcdWEywGLkXDlzeVytgS29frQW9I+qvUC2f2fCQ+TBbiDJIhuWggE/03R0LEIIZlfWykN3chlx40WuiY6YvCWqWkUZzhjhAe+rFuFvCigvK29B5m4EMiiUmCWyBWJ1IfaYyywRWHLOY0oNne7eM2hIgmYnh1MPHToZMx3fA2rot2ztWNB0nW5a19qyTRKYEUZyvlvyYS+Q++C/GOwsPbNfB2D3Hp6/ddBRrb97Jl6GY8LLyIyO0cLvrp5UW9qsYR8Y4ue9O8urjMId29iISjdKjocViyJohhoJBD8Pa/FP1FQholit3ApeNkmf7zG8Bu5z0BhrHujASCw7GZc9EwWxR6GyUL/I0QOBLSidi7asc3Iar2OpvGhfUhCI3v9k0fvaDakcyXLgTSqZKqrrUudnhqq2g8AUnSWu+Gi2npNySClCYpl+axTpghfqt2heoj1jsc48u4X5JnsT70gaKet6+xAszEXNRJnrYy7XMW83UylMnPvC+HhSWsc1TpPqx3FInd+VFp4KOMlQTfKYux0MO4LepYT+tNvhZhPpzOiBvNMIFL/BCerJSXD5vxXQDd/tLAnEkC16ng05hh2pdFLDY5fCvh/cq2aIU0Imwu1pfth4RQChczlCexUm0irsrEqKoCFFaRAZ+WhV+M2pobo6Uwhm/bEBL3kSF4Sr4WETHcR8GUDhU8jPh2tmUTX3XKv9qMJJ6P/NOflILyp2axSu0KmsAOGtjnFv10MN/zoIFjhF6fSQFgUS0NEBLbiXKswJLCde18ZMBFP/tRuhb+F8Qk2VbCK2V8GRVvKHd9p1xDELljLJkwgydmNd6+mIh+QjNMXYMM7TRKvbEecse+JeaBiYV1xQURyKVpeK9ltAEs61kGQZChLZzZLM88taKIMFIxH660q+SxCmezR44RUmi0MZSC0bpZ8lywIjFgNidmNOgCW/DtK2BTmQcw84RHmf6w9qXOOczgZokoRqNDnxZ7g7JojrxR3md5czIWeMobr2zGuyARcGuySKHEm204rqb9+XVW2wyyC3VuYrL2hOr1cpG4udoqOc7aTCGlOEWJz59Vi/JC0IriqRIEa2U7W9lGC5kpGO16CRM8ht08ltVrJCp06JXuBKWlvYluYIH649RFHxXm7WEYva/kUtGUYlC9SHqCuGGcEjdCOMap48iIxh88cmA3RHv2HTh05Ch/cP/B/s18/8GTP58R/XyytKLEKXIVl5RVVPKl7tI8myivNGBKXT35b/NPPr81sbAwz15SQFq4C+2FZWX2SeWOZVvOd5dnZDvLtm3b2ru7jzTbta132969fT37+9fL89+6e79Xz8bv97ZOgPzQXl4ePt6BIGMyvcclHQugNMRfT2cCzPngs60kaMeZCPB+2t5d/Al8fKeOX74IaN+BvTu4YufuvfsP8vv27OvdwPfuO/bDj6IfjhWXFhWICp1F7tIyvthVnJ0uyi4WVk+fsbfp1dwslJOUD03HBU9RF2W+6GzT/lk0FpBsjrN5H6kupJmGcWF7xSzxRo6far8NuU335aUGTxIQp+zbY8+f/m/fhUcSBMxq3a3KEZlBf5gjzi6Pc5XhhIqrs4tJDe2DVKagdND0sn9QIEcXWfXZIQanljNtxeLNt7aLSSLGKJx2lgu3Qpz25xrR3p/hPL45ppQDNZ3OIq4ETTFRgtnuclU77Qn/BRatMlzd13WTRDr1gTNdWvOV2lgfWqxz6AMVCb9VHbdysNc4cebqlBaSgetVkE730MmUpeCMiWo0v1yMG7j0z+GbF7hxa8bBt2In/pjGSQc09945PQ86SNU5tJFxz4KzIeOLibcwhFVG+2n9d6QwPssR11Gv2dHBXLxfwSkw0hEN92qVC7vQ4gbPz135KXAmLOVnRRoIbUnP1xuES3sjPjvg9O9mD9KIwpcwIcLkTaLT+rREMLsMJ4B2BKAoEDE0RSzz6uoon8g1WlzWzuS2mklNl6qOvkBXBnAeZPnvg+7qH9PJbBwAXQtKhwIPgqrV6hGoIGaJpAySXyjaiPVlsCZScHfwWoH3qLVxlktqY51+35UMI8LRjiVMhRr45lFu8K7AtETLrx7M32/eh/jrP986THTLcgXho0veY9tUTEqg4NtEKNAx+HWDKLWvvcuFc+gxpdoTmFoCd134agEfBeRi7FdIaYzn2E9LN/2uQ2aoyr3OzhBgRGZpnFIYJjoxiYWEb97bnlThXUzBId5tyO6i+L9LPAuNlVju40tKewh9nHKFExAPuvYlxvgCHe2enEpo+5hiQrQaQEBMpmVC5OsQ6kZQye1LzNi/D/Y35hh6ofvcPb77T5mXEx/JPFSdeRBjN55rpQzneDUdSLOaZVpKZRWZ+GariGXVW1eUvml8aXR8XDJkBAkWBYTAREpZH9IOCORZGinKRXW1t2qCwBMA00l8SjJQOjtl5XTC9K7yoNiHB/iLhouehqaERzwFRb9PhSPDfFdbcJaTBDwnvvgPB93O+z6FYMymMDuWxAQBTLDarbmm6nLdvNc7TDwf5rt9/EeubemgLGfYn1qYwIRjDhg8XB70r9O4tlIKQ+jEXbvSmbHXWvdoBmYGJVa1F+SgpHa1gJY8Dx3yYZJx1C/P0nbBWcUpbJMTkvTHXqOj9/tN7ZjAQ4SDc9HryQqZbdqnrfce8zAV0thS5BBI8BCCFflhbMnygqUU0TdGId+Tc1Pbvva1c7UBh7013iQzr1atKEyaMoczm100pByEhRkoJHhkjyfu7T0X1AN3gBJtaIrbSNJ+GtFqUqKMGWWyU4HZnBbXXnoTsnS5UwE8Nvm5sc0+UdJa8sRwfP4vT5hg7gYZ/QdpqxRXa8DbQGQdArWzVbdGwET3scScWKleVd6L2NPVEq1CHxhxU283/6JEWIX8nZG4tQ4oFwVQJuxpHHAv+RqOsCx3JWBE4SiwxEMvJpeSN4O/EGYOl4tImoBTSjeX4Mn0bWIhXGiFy6TCPeTcYLwexJkOgUTZajAAICOW9COoe+LSJFirFZvXCCYKbX0VmqbDzdIIsl1KapYnN9KprOlqtDYlDIZbiuqNNG86jvO8ZSymovlQ4B8OC9/xt8gWflpPfdNQCgnp04ylDU1L4hL6F80VlVVEp5ZOwbZPX1aLomlbq16lxdTYbsWMMXrUs3NmRiE3nuRDR5CiwptKSB+GVKg/oRnj2q0wcS4JmTUk2TFy61vGOkBJMmZzv+QU+tAi3WUnc+fI2KYKE94pLifI4JlI1BkpKQg6+eh54G6JA73wTiMdah3KMck2ZXnfQb0na6dc34kzd6Czfn0ZfsH//9EKqtv8/mi+HD5G8TN++/nm/4MJGgEJSPodGpADPI8Z4eM8frwu3u1+DFpgDEgw1vMQI95yuuPRps2EwORtD+WnWbi5vTPVYCkkEi+Kb4+SHPsN+Wy8oMeLuUcHUgGxVu52dPb29PtnBhWp5tqEvqN+l+3fDWX9k6PRsLyp9QaksPpmOXQziZukVR/PjIzaR9LvMLAArBPTnoAJhXUfjLKAo8LwitLwFdBp+V7XKYx0k5CyKj8y3lEI+E14vp9e5Grt/nm2CDHuAcQE8PECqP3cH1Yd8HU+0OLvxot7AcCd5ywF4PmuN78xy4r8efwBiDAAQPBfn+uj0SsgvDgP3IYe7CiztXBVRfeRFw98WD88+DOZaxew+Dtm6xh14rB+MLdAqcWI2TsFUO9WZtQtNjsMgd6K4HYI9t76qrMJPYpvPSeiZRnLzAgaY8DraAd7apvBrRQwESSsG7J97KAv8UbXWrTxXZ/H48DlZA87VUytV2evaTSje6QVUqY7xUADzYApPA+zwmYI6VlHVsreZgyLx3BhPYknGKWAua/unmsQOJQpBSCp9lrEFc2SCF4QoPJEWEM0qozxFADwiCgDxWrbp1F8kW+7RYGsxf/vZ2YX1FdcWg52iKn39UIDY01JnxX5fYxNX2vi67qEVCoE5+K5Bds68Fr1rtKLGHwrGg3MXDZNnFuJbC0T+APMTcWrk3eTOK0uuDe07fZODKR6m2kulUk3q33qbSZv5uIPT8uqpWmozTe5Z7dtJMBNgjYL6isuw+9tFggsuYflzHC+WG6LQG99xvNGukcEmOV4nPrYptrBnqoFqrVZL++CEZAS/fiI8fZ93w0az4kX6BYZQJb+fPsmvhZLtitzed+GieNzPs1aw8jsyDcEiHPNvaHOapYJpx0mvGztnnF3j0MzOJblWVsoV3AZTKXynWhdZiO8xZgTFpC4uAqqdjLEdn311BlJL2WKzb3TaVwQvNIzimSs/S2c4GuX+g6Vh1EIJPQTBrSY72E82gC7Krhtyxl+bmuUiiyrRTSWt5Z06BlfE0LSB/VVxvygJL2M1Mq1Xu436bR+6xggy3D/inX9QJntdaZzmuv7iU7y0pQEjzTRuMQRHvhgbmHJFbs/rsYI6EEFxBLwTxMml2ack5/j7aXT0jUQJAZrgozKmSCngVuNfDkocCk4KOIRLyhhytgoRVDOWNWqClYZ5n9BlUazL6jhMH8HtSTl117OPI7nfghQtDMERdAcUVAMSbsWQQl0Rx9Uo+7JDmr4ncVBLfPZF7SjaPdgsp6s3Rvt/5sF/anyNqr/H4TW0Ot0h/CeIU5dWLHtOArwIiOG+n1L2jXqJvuaXsRJV3MzKJkVsXTkZelZu8tKXZQ8BdpirWlnpKS7TcFCcdGduh6WGonmaakaUAzqeio8UV50qzgWdFs9TJ3Md7fbY8b8K6WDm83wlU2bWr8B2tenRX96TdpGHEhvWtDPuR6rzhrdnMz0QiqKo9xDDZU4QT1QhEg30W3/pENpRGGm/ZAxKEXdSlmGFsTIITa5vgnumtioHywLN7WZjujMczM06nZOrqi7tTWpkTRJzNSuZ6mVjaZDJgWimV08ojSHWe2ZIB6R+TO9oWdboZDZmqKXDdm+bc8N9WeGvqs7VPM5ChIP/+FS6C/odqYvK4dbPKQ3GQ4PyG495BqbIutf+wSpqWdCP+RRMrBpVcny9oC41QM=';
// Instrument Sans (Klar) liegt schon in index.html, Georgia (Garten) auf jedem iPhone.
const SCHRIFTEN = {'Bricolage Grotesque':[SCHRIFT,'200 800'], 'Albert Sans':[SCHRIFT_ALBERT,'300 800'], 'Alumni Sans':[SCHRIFT_ALUMNI,'600 800','U+0-24,U+26-FFFF']};   // ohne %: das ist dort kaum lesbar
function ladeSchriften(namen){
  for(const n of namen){
    const x = SCHRIFTEN[n]; if(!x || x.da) continue;
    x.da = true;
    try{
      const f = new FontFace(n, 'url(data:font/woff2;base64,'+x[0]+')', {weight:x[1], style:'normal', unicodeRange:x[2]||'U+0-10FFFF'});
      document.fonts.add(f); f.load().catch(()=>{});
    }catch(e){}
  }
}
class LogbuchApp extends HTMLElement{
  connectedCallback(){
    if(this._i) return; this._i = 1;
    const root = this.attachShadow({mode:'open'});
    root.innerHTML = '<style>' + PALETTE_CSS + CSS + '</style><style id="designCss"></style>' + MARKUP;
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
  'Bauch': 'Crunches|Crunches am Kabel|Bauchmaschine|Sit-ups|Beinheben hängend|Beinheben liegend|Plank|Seitlicher Plank|Russian Twist|Ab Wheel|Mountain Climbers|Käfer (Dead Bug)|Holzhacker am Kabel'.split('|'),
  'Ausdauer': 'Laufen|Gehen|Radfahren|Rudergerät|Crosstrainer|Stairmaster|Schwimmen|Seilspringen|Hyrox'.split('|')
};
const KAT_GRUPPE = Object.fromEntries(Object.entries(KATALOG).flatMap(([g,l])=>l.map(e=>[e,g])));
const DEFAULT_MEALS = ['Frühstück','Mittagessen','Abendessen','Snack'];
const DEFAULT_GOALS = {sessions:3, ausdauer:0, hyrox:0, setsPerMuscle:10, kcalTarget:2200, proteinTarget:150, restSec:120};
// RIR = Wiederholungen in Reserve. Bewusst RIR statt RPE: leichter zu schaetzen
// und ohne Umrechnung im Kopf. 0 = nichts mehr gegangen.
const RIR_MAX = 5;
// Einheitsarten fuers Wochenziel
const TYPEN = {kraft:'Kraft', ausdauer:'Ausdauer', hyrox:'Hyrox'};
const TYP_FARBE = {kraft:'var(--accent)', ausdauer:'var(--blue)', hyrox:'var(--ochre)'};
// Messarten: kg x Wdh., nur Wdh., Sekunden, Minuten, Strecke
const ARTEN = {kg:'Gewicht', wdh:'Wiederholungen', zeit:'Zeit (Sek.)', min:'Zeit (Min.)', lauf:'Strecke'};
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
  return {exercises:[...DEFAULT_EX], workouts:[], body:[], splits:[], exGroups:{}, exArt:{}, exNotes:{},
          customBarcodes:{}, heat:{}, exRest:{}, savedMeals:[], sex:'m', age:null, height:null,
          mealTypes:[...DEFAULT_MEALS], goals:{...DEFAULT_GOALS}, foodFav:[],
          nutrition:{...DEFAULT_NUTRITION}, ui:{theme:'dark'}, lastExport:null};
}
let db = freshDb();

// Macht aus fremden oder alten Daten einen vollstaendigen, startfaehigen Zustand.
// Eine Quelle fuer Start UND Backup-Import. Eintraege, an denen das Rendern
// abstuerzen wuerde, werden ausgelassen und gezaehlt.
// Sicherheit: Zahlen und IDs landen an vielen Stellen ungefiltert im HTML. Hier
// ist die Grenze, an der sie wirklich zu Zahlen und harmlosen IDs werden.
// Freitexte (Namen, Notizen) bleiben unveraendert, die laufen ueber esc().
const NUM_SET  = ['w','r','rir','p'];
const NUM_DAY  = ['weight','steps','kcal','protein','fat','carbs','water','schlaf','form'];
const NUM_MEAL = ['kcal','protein','fat','carbs','salt','fiber','g','k100','p100','f100','c100','s100','fib100'];
const NUM_CART = ['kc','pr','ft','cb','salt','fib','g','k100','p100','f100','c100','s100','fib100'];
const NUM_PROD = ['kc100','pr100','ft100','cb100','s100','fib100','serving'];
const NUM_GOAL = ['sessions','ausdauer','hyrox','setsPerMuscle','kcalTarget','proteinTarget','proteinPerKg','restSec'];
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
  const stationen = a => (Array.isArray(a)?a:[]).filter(x=>isObj(x) && isStr(x.n)).map(x=>({n:x.n.slice(0,80), z:isStr(x.z)?x.z.slice(0,40):'', kg:toNum(x.kg), ...(x.ms!=null ? {ms:Math.max(0,toNum(x.ms)||0)} : {})}));
  const workouts = list(d.workouts, w=>isObj(w) && isDay(w.date) && isStr(w.exercise)
    && Array.isArray(w.sets) && w.sets.every(isObj)).map(w=>{
      const e = {...withId(w), sets:w.sets.map(s=>nums(s, NUM_SET))};
      if('sessionId' in e) e.sessionId = safeId(e.sessionId);
      if(e.typ!=null && !Object.hasOwn(TYPEN,e.typ)) delete e.typ;
      if(e.stationen!=null){ e.stationen = stationen(e.stationen).map(x=>({...x, ms:x.ms||0})); if(!e.stationen.length) delete e.stationen; }
      if(e.lauf!=null){
        const ok=q=>Array.isArray(q) && q.length===2 && q.every(Number.isFinite) && Math.abs(q[0])<=85 && Math.abs(q[1])<=180;
        const l=isObj(e.lauf) ? e.lauf : {};
        e.lauf={pts:(Array.isArray(l.pts)?l.pts:[]).filter(Array.isArray).map(sg=>sg.filter(ok)).filter(sg=>sg.length),
          splits:(Array.isArray(l.splits)?l.splits:[]).map(t=>Math.max(0,toNum(t)||0))};
        if(!e.lauf.pts.length) delete e.lauf;
      }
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
    if(s>=1 && s<=12) e[k]={s:Math.round(s), r:r>=1 && r<=600 ? Math.round(r) : null}; } return e; };
  const splits = list(d.splits, s=>isObj(s) && Array.isArray(s.days)).map(s=>({...withId(s),
    days: list(s.days, isObj).map(t=>({...withId(t), ex:list(t.ex||t.exercises, isStr), ...(t.ziel ? {ziel:ziele(t.ziel)} : {}),
      ...(Object.hasOwn(TYPEN,t.art) ? {art:t.art} : {art:undefined}), ...(t.stationen ? {stationen:stationen(t.stationen)} : {})}))}));
  const customBarcodes = {...obj(d.customBarcodes)};
  // Altlast: "Frei eintragen" speicherte das Klick-Ereignis als Barcode
  for(const k in customBarcodes) if(k.startsWith('[object ') || !isObj(customBarcodes[k])) delete customBarcodes[k];
    else customBarcodes[k] = nums(customBarcodes[k], NUM_PROD);
  const exGroups = {...obj(d.exGroups)};
  for(const k in exGroups) if(!GROUP_ORDER.includes(exGroups[k])) delete exGroups[k];
  const exArt = Object.fromEntries(Object.entries(obj(d.exArt)).filter(([,v])=>Object.hasOwn(ARTEN,v)));
  const nutrition = nums({...DEFAULT_NUTRITION, ...obj(d.nutrition)}, ['manualKcal']);
  if(!['maintain','cut','bulk'].includes(nutrition.phase)) nutrition.phase = DEFAULT_NUTRITION.phase;
  if(nutrition.mode!=='manual') nutrition.mode = 'auto';
  const goals = nums({...DEFAULT_GOALS, ...obj(d.goals)}, NUM_GOAL);
  for(const k in DEFAULT_GOALS) if(goals[k]==null) goals[k] = DEFAULT_GOALS[k];
  // Dunkel ist die Vorgabe. Frueher stand 'auto' ungefragt in jedem Datenstand:
  // ohne gewaehltes Design zaehlt es deshalb nicht als eigene Wahl.
  const ui = {...obj(d.ui)};
  if(!(ui.theme==='light' || ui.theme==='dark' || (ui.theme==='auto' && ui.design!=null))) ui.theme = 'dark';
  return {skipped, db:{...freshDb(),
    exercises: strs(d.exercises, DEFAULT_EX), workouts, body, splits,
    exGroups, exArt, exNotes:obj(d.exNotes), customBarcodes, heat:numMap(obj(d.heat)), exRest:numMap(obj(d.exRest)),
    savedMeals:list(d.savedMeals, m=>isObj(m) && isStr(m.name)).map(m=>({...withId(m), items:list(m.items, isObj).map(x=>nums(x, NUM_CART))})),
    sex:d.sex==='w'?'w':'m', age:toNum(d.age)||null, height:toNum(d.height)||null,
    mealTypes:strs(d.mealTypes, DEFAULT_MEALS), goals,
    foodFav:list(d.foodFav, isObj).map(f=>nums(f, NUM_PROD)), nutrition,
    ui, lastExport:isDay(d.lastExport)?d.lastExport:null}};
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
function mittag(s){ return new Date(s+'T12:00:00').getTime(); }
// Alte Eintraege haben keine sessionId
function einheitId(w){ return w.sessionId||w.id; }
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
function toast(msg, fehler, zurueck){
  if(fehler) fehlerBis = Date.now()+2200;
  else if(Date.now()<fehlerBis) return;
  const t=$('#toast'); t.textContent=msg;
  t.classList.toggle('mit', !!zurueck);
  if(zurueck){
    const b=document.createElement('button'); b.className='toast-zurueck'; b.textContent='Rückgängig';
    b.onclick=()=>{ t.classList.remove('on','mit'); zurueck(); };
    t.appendChild(b);
  }
  // In offenen Fenstern liegen unten die Hauptknoepfe: Meldung dann oben zeigen
  t.classList.toggle('oben', $$('.pickov,#trainOv').some(o=>o.style.display && o.style.display!=='none'));
  t.classList.add('on'); clearTimeout(t._x); t._x=setTimeout(()=>t.classList.remove('on','mit'), zurueck?6000:2200); }

// Aufwaermsaetze zaehlen nicht als Trainingsreiz: nicht ins Volumen, nicht in
// den e1RM und nicht gegen das Wochenziel pro Muskelgruppe. Altbestand ohne
// das Feld gilt als Arbeitssatz.
const isWork = s => !s.warm;
function workSets(w){ return (w && w.sets ? w.sets : []).filter(isWork); }
// Wie eine Uebung gezaehlt wird: kg x Wdh. (Normalfall), ohne Gewicht (wdh), nach Zeit (zeit/min,
// r = Sekunden bzw. Minuten) oder Strecke (lauf: w = km, r = Minuten, p = Puls).
// Der Name liefert nur den Vorschlag; in db.exArt steht, was davon abweicht.
const istZeit = a => a==='zeit' || a==='min';
const satzDa = (art, w, r) => r>0 || (art==='lauf' && w>0);   // bei Strecke reicht km oder Minuten
function artVon(ex){ return (db.exArt||{})[ex] || artVorschlag(ex, muscleOf(ex)); }
function setzeArt(ex, art){ if(art===artVorschlag(ex, muscleOf(ex))) delete db.exArt[ex]; else db.exArt[ex]=art; }
function artVorschlag(ex, gruppe){
  if(gruppe==='Ausdauer') return 'lauf';
  const n=String(ex).toLowerCase();
  if(/maschine|kabel|latzug/.test(n)) return 'kg';
  if(/plank|wandsitz|wall ?sit|dead ?hang|hollow|l-sit/.test(n)) return 'zeit';
  return /klimmz|chin-?up|pull-?up|liegestütz|push-?up|^dips$|sit-?ups?|^crunches$|beinheben|ab wheel|mountain climber|dead bug|hyperextension|burpee/.test(n) ? 'wdh' : 'kg';
}
// best ist je nach Art e1RM, Wiederholungen, Sekunden oder Kilometer
function sessionStats(w){
  const art = artVon(w.exercise), sets = workSets(w).filter(s=>s.w!=null && s.r!=null);
  const vol = art==='kg' || art==='wdh' ? sets.reduce((a,s)=>a+s.w*s.r,0) : 0;
  const best = sets.reduce((a,s)=>Math.max(a, art==='kg' ? e1rm(s.w,s.r) : art==='lauf' ? s.w : s.r), 0);
  const min = art==='lauf' ? sets.reduce((a,s)=>a+s.r,0) : 0;
  return {vol, best, min, n:sets.length};
}
function bestText(ex, v){
  const a=artVon(ex);
  return a==='kg' ? 'e1RM '+nf(v,1)+' kg' : a==='wdh' ? nf(v,0)+' Wdh.' : a==='zeit' ? nf(v,0)+' Sek.' : a==='min' ? nf(v,1)+' Min.' : nf(v,2)+' km';
}
// Satz bei Uebungen ohne Gewicht, nach Zeit und Ausdauer. Bei kg schreibt jede Stelle selbst.
function satzText(ex, x){
  const a=artVon(ex), w=num(x.w)||0, r=x.r===''||x.r==null ? '—' : komma(x.r);
  if(a==='lauf') return [w ? komma(x.w)+' km' : '', num(x.r)>0 ? r+' Min.' : '', x.p ? 'Puls '+x.p : ''].filter(Boolean).join(' · ') || '— Min.';
  return (w ? '+'+komma(x.w)+' kg · ' : '')+r+({zeit:' Sek.', min:' Min.'}[a] || ' Wdh.');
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
  const tag = s => mittag(s)/864e5;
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
const ALLTAG_FAKTOR = 1.5;
// Halb eingetragene Tage (nur ein Fruehstueck) druecken sonst den Bedarf. Als halb gilt ein Tag
// unter der Haelfte des ueblichen Werts, ausser er ist als vollstaendig markiert (voll).
// shortcut: ist die Mehrheit der Tage halb, faellt das nicht auf; dann waere eine feste Untergrenze noetig.
function halbeTage(kd){
  const v=kd.map(x=>x.kcal).sort((a,b)=>a-b), mitte=v.length>=5 ? v[Math.floor(v.length/2)] : 0;
  return new Set(kd.filter(x=>!x.voll && x.kcal<mitte/2));
}
function empWindow(){
  const T = mittag;
  const from = T(TODAY) - (EMP_WINDOW_D-1)*864e5;
  const rows = bodySorted().filter(x=>T(x.date)>=from && T(x.date)<=T(TODAY));
  const ws = rows.filter(x=>x.weight!=null);
  // Der heutige Tag ist noch nicht fertig gegessen und wuerde den Schnitt druecken.
  const alle = rows.filter(x=>x.kcal!=null && x.date<TODAY), halb = halbeTage(alle);
  const kd = alle.filter(x=>!halb.has(x));
  const span = ws.length>1 ? Math.round((T(ws[ws.length-1].date)-T(ws[0].date))/864e5) : 0;
  return { ws, kd, halb:[...halb], weights:ws.length, kcalDays:kd.length, spanDays:span };
}
function empiricalCoverage(){
  const w = empWindow();
  return { weights:w.weights, spanDays:w.spanDays, kcalDays:w.kcalDays, halb:w.halb.length, windowDays:EMP_WINDOW_D,
           enough: w.weights>=EMP_MIN_WEIGHTS && w.spanDays>=EMP_MIN_SPAN_D && w.kcalDays>=EMP_MIN_KCAL_DAYS };
}
function estimateMaintenance(){
  const w = empWindow();
  if(!empiricalCoverage().enough) return null;
  const slope = linSlope(w.ws.map(x=>({x:mittag(x.date)/864e5, y:x.weight})));
  if(slope==null) return null;
  const kcAvg = w.kd.reduce((a,c)=>a+c.kcal,0)/w.kd.length;
  const bal = slope*7700;   // kcal/Tag Ueber- bzw. Unterschuss (7700 kcal ~ 1 kg)
  return kcAvg - bal;
}
// Fallback, solange die Messdaten nicht reichen: Mifflin-St-Jeor (BMR) mal
// einem festen Aktivitätsfaktor. Reine Schätzung — sobald genug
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
function estimateFormula(){
  const bmr = bmrMifflin();
  return bmr==null ? null : bmr*ALLTAG_FAKTOR;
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
  ['Ausdauer', ['laufen','laufband','joggen','radfahren','fahrrad','crosstrainer','schwimm','seilspring','hyrox','stepper','stairmaster','ergometer','cardio']],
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
// Art eines Tages bzw. einer Einheit: selbst gewaehlt, sonst aus den Uebungen
const dayTyp = d => d.art || (d.ex.length && d.ex.every(e=>artVon(e)==='lauf') ? 'ausdauer' : 'kraft');
const einheitTyp = g => { const w=g.find(x=>x.typ); return w ? w.typ : g.every(x=>artVon(x.exercise)==='lauf') ? 'ausdauer' : 'kraft'; };
const tagInhalt = d => dayTyp(d)==='hyrox' ? (d.stationen||[]).map(x=>x.n) : d.ex;
const tagUmfang = d => dayTyp(d)==='hyrox' ? anzahl(tagInhalt(d).length,'Station','Stationen') : anzahl(d.ex.length,'Übung','Übungen');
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
  const t = p ? p.days.filter(d=>tagInhalt(d).length).map(d=>({d, z:tagZuletzt(d)})) : [];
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
const GROUP_ORDER = ['Brust','Rücken','Schultern','Beine','Bizeps','Trizeps','Bauch','Ausdauer','Sonstige'];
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

/* ---------------- Training: Übungsblöcke ----------------
   Unsichtbare Felder mit den Werten der laufenden Einheit. Bedient werden sie
   nur aus dem Vollbild (renderAT). */
function addSetRow(b, w='', r='', rir='', warm=false){
  const d = document.createElement('div');
  d.className='setrow';
  if(warm) d.dataset.warm='1';
  d.innerHTML = `<input type="number" step="0.5" value="${w}"><input type="number" step="1" value="${r}"><input type="number" step="1" value="${rir}">`;
  b.querySelector('.sets').appendChild(d);
}
// Saetze vom letzten Mal vorbelegen, die Anzahl kommt aus dem Plan
function fillBlock(b){
  const ex = atName(b), sets = b.querySelector('.sets'), l = lastSession(ex), z = zielVon(ex);
  sets.innerHTML='';
  if(l) for(const s of l.sets) addSetRow(b, s.w, '', '', !!s.warm);
  else { addSetRow(b); if(artVon(ex)!=='lauf') addSetRow(b); }
  if(!z) return;
  const arbeit = ()=>atRows(b).filter(x=>x.dataset.warm!=='1');
  while(arbeit().length<z.s){ const v=arbeit().pop(); addSetRow(b, v?v.querySelector('input').value:''); }
  while(arbeit().length>z.s) arbeit().pop().remove();
  if(!l && z.r) arbeit().forEach(x=>{ x.dataset.vorR=z.r; });
}
function setzeUebung(b, ex){ ensureEx(ex); b.dataset.ex = ex; }
// data: gespeicherte Saetze und Notiz statt der Vorbelegung
function addBlock(ex, data){
  const b = document.createElement('div');
  b.className='block';
  setzeUebung(b, ex);
  b.dataset.planned = ex;
  b.innerHTML = '<div class="sets"></div><input class="note">';
  if(data){
    for(const s of (data.sets&&data.sets.length?data.sets:[{}])) addSetRow(b, s.w??'', s.r??'', s.rir??s.p??'', !!s.warm);
    b.querySelector('.note').value = data.note||'';
  } else fillBlock(b);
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
  $('#blocks').innerHTML='';
  markUnsaved();
  const f = findDay($('#daySel').value);
  if(f) for(const ex of f.day.ex) addBlock(ex);
}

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
    zeigeLogSub('heute'); openAT(); renderResumeBar();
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
  return !!(el && el.tagName === 'INPUT' && (el.closest('.atnow') || el.closest('.picksheet')));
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
    const art=artVon(atName(r.closest('.block')));
    if((num(ins[0].value)!=null || art!=='kg') && satzDa(art, num(ins[0].value), num(ins[1].value))) n++;
  }
  return n;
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
    const edit = d.editingSession && db.workouts.some(w=>einheitId(w)===d.editingSession);
    editingSession = edit ? d.editingSession : null;
    editingDayName = edit ? d.editingDayName : null;
    fillDaySel();
    if(d.dayId && findDay(d.dayId)) $('#daySel').value = d.dayId;
    if(isDay(d.date)) $('#wdate').value = d.date;
    $('#blocks').innerHTML='';
    for(const x of d.blocks){
      addBlock(x.ex, {sets:x.rows, note:x.note});
      const b = $('#blocks').lastElementChild;
      b.dataset.planned = x.planned;
      atRows(b).forEach((r,i)=>{ if(x.rows[i] && x.rows[i].done) r.dataset.done='1'; if(x.rows[i] && x.rows[i].vorR) r.dataset.vorR=x.rows[i].vorR; });
    }
    return true;
  }catch(e){ $('#blocks').innerHTML=''; editingSession=null; editingDayName=null; return false; }
  finally{ draftPaused=false; markUnsaved(); }
}
function markUnsaved(){
  saveDraft();
  renderTrainProgress();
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
  const altTag = editingSession ? (db.workouts.find(w=>einheitId(w)===editingSession)||{}).dayId : null;
  const tagId = f ? f.day.id : altTag;
  const typ = f ? f.day.art : editingSession ? (db.workouts.find(w=>einheitId(w)===editingSession)||{}).typ : null;
  for(const b of $$('#blocks .block')){
    const ex = atName(b);
    const sets = [...b.querySelectorAll('.setrow')].map(r=>{
      const ins = r.querySelectorAll('input');
      const art = artVon(ex), o = {w:num(ins[0].value), r:num(ins[1].value)};
      if(o.w==null && art!=='kg') o.w = 0;
      if(o.r==null && art==='lauf') o.r = 0;
      const ri = num(ins[2] ? ins[2].value : '');
      if(art==='lauf'){ if(ri>=30 && ri<=250) o.p = Math.round(ri); }
      else if(!istZeit(art) && ri!=null && ri>=0 && ri<=RIR_MAX) o.rir = Math.round(ri);
      if(r.dataset.warm==='1') o.warm = true;
      return o;
    }).filter(s=>s.w!=null && s.r!=null && satzDa(artVon(ex), s.w, s.r));
    if(!sets.length) continue;
    const note = b.querySelector('.note').value.trim()||null;
    entries.push({id:uid(), sessionId:sid, date, exercise:ex, sets, note,
                  day: f ? f.day.name : (editingSession ? editingDayName : null), ...(tagId ? {dayId:tagId} : {}), ...(typ && typ!=='hyrox' ? {typ} : {}),
                  swapped: b.dataset.planned && b.dataset.planned!==ex ? b.dataset.planned : null});
  }
  if(!entries.length) return toast('Keine vollständigen Sätze eingetragen');
  const vorher = db.workouts;
  db.workouts = vorher.filter(w=>!editingSession || einheitId(w)!==editingSession);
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
    && (g[0].dayId && w.dayId ? w.dayId===g[0].dayId : w.day===g[0].day)) (alt[einheitId(w)]=alt[einheitId(w)]||[]).push(w);
  const letzte=Object.values(alt).sort((a,b)=>a[0].date<b[0].date?1:-1)[0];
  const va=letzte ? einheitSumme(letzte).vol : 0, d=va ? (z.vol/va-1)*100 : null, n=naechsterTag(aktiverPlan());
  const kachel=(k,v)=>'<div class="stat"><div class="k">'+k+'</div><div class="v">'+v+'</div></div>';
  const q=x=>abschluss.ov.querySelector(x);
  q('.ab-t').textContent = name+' · '+tagKurz(g[0].date);
  q('.stats').innerHTML = (dauer ? kachel('Dauer', dauerText(dauer)) : '') + kachel('Sätze', z.saetze) + (z.vol ? kachel('Volumen', nf(z.vol,0)+' kg') : '') + kachel('Rekorde', prs.length);
  q('.ab-v').textContent = d==null ? '' : Math.abs(d)<1 ? 'Gleich viel Volumen wie '+vorTagen(letzte[0].date)+'.'
    : nf(Math.abs(d),0)+' % '+(d>0?'mehr':'weniger')+' Volumen als beim letzten Mal ('+vorTagen(letzte[0].date)+').';
  q('.ab-l').innerHTML = prs.map(p=>'<li><span>'+esc(p.ex)+'</span><span class="pr">'+bestText(p.ex,p.neu)+'</span><span class="ab-alt">vorher '+nf(p.alt,1)+'</span></li>').join('');
  q('.ab-e').style.display = prs.some(p=>artVon(p.ex)==='kg') ? '' : 'none';
  q('.ab-n').textContent = n && g[0].day ? 'Als Nächstes: '+n.d.name : '';
  abschluss.auf();
}
// Zum Bearbeiten dient dasselbe Vollbild wie zum Trainieren, nur ohne Pause und
// Vorschlag. editStand haelt fest, ob sich seit dem Oeffnen etwas geaendert hat.
let editStand = null;
const blockStand = () => JSON.stringify([$('#wdate').value, ...atBlocks().map(b=>[atName(b), b.querySelector('.note').value,
  ...atRows(b).map(x=>[...x.querySelectorAll('input')].map(i=>i.value).join('/')+(x.dataset.warm||''))])]);
async function editSession(key){
  const entries = db.workouts.filter(w=>einheitId(w)===key);
  if(!entries.length) return;
  if(!await confirmDiscard('Die Bearbeitung einer alten Einheit ersetzt die aktuelle Eingabe.')) return;
  editingSession = key;
  editingDayName = entries[0].day||null;
  fillDaySel();
  $('#daySel').value = '';
  $('#wdate').value = entries[0].date;
  $('#blocks').innerHTML='';
  markUnsaved();
  for(const e of entries) addBlock(e.exercise, {sets:e.sets, note:e.note});
  atAllRows().forEach(x=>{ x.dataset.done='1'; });
  endSession();
  markUnsaved();
  editStand = blockStand();
  zeigeLogSub('heute'); showView('log');
  atEx = 0; openAT();
}

async function moveSession(key){
  const entries = db.workouts.filter(w=>einheitId(w)===key);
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
  const entries = db.workouts.filter(w=>einheitId(w)===key);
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
  const entries=db.workouts.filter(w=>einheitId(w)===key);
  for(const w of entries){ w.day=name; delete w.dayId; }
  await Store.save(db); renderAll(); toast(name?('Übernommen: '+name):'Als Freies Training gesetzt');
}
async function deleteSession(key){
  if(!await askJa('Einheit löschen?', 'Sie verschwindet auch aus Verlauf und Rekorden. Das lässt sich nicht rückgängig machen.', 'Löschen', true)) return;
  db.workouts = db.workouts.filter(w=>einheitId(w)!==key);
  await Store.save(db); renderAll(); toast('Gelöscht');
}
// Ein Menue fuer vergangene Einheiten, gleich in der Liste und im Kalender
const menuBtn = key => '<button class="mehrbtn" data-smenu="'+esc(key)+'" aria-label="Einheit bearbeiten, verschieben oder löschen">'+ic('mehr')+'</button>';
async function sessionMenu(key){
  const w = db.workouts.find(x=>einheitId(x)===key);
  if(!w) return;
  const punkte = [['Bearbeiten',editSession], ['Umbenennen',renameSession], ['Trainingstag zuordnen',assignDay], ['Datum ändern',moveSession], ['Löschen',deleteSession]].slice(w.stationen || w.lauf ? 1 : 0);   // Zeiten und Strecke liessen sich beim Bearbeiten nicht erhalten
  const i = await askChoice((w.day||'Freies Training')+' · '+fmtDate(w.date), punkte.map(p=>p[0]), punkte.length-1);
  if(i===null) return;
  await punkte[i][1](key);
  // Offen lassen, wenn die Rueckfrage verneint wurde
  if(editingSession===key) calOv.style.display='none';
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
const saetzeText = (l, ex) => l.map(x=>(x.warm?'W ':'')+(artVon(ex)==='kg' ? komma(x.w)+' × '+x.r : satzText(ex,x))).join(', ');
const uebungZeile = (w, pr) => w.stationen ? '<div class="uebung"><b>Hyrox</b><div>'+esc(hyroxText(w))+'</div></div>' : '<div class="uebung"><b>'+esc(w.exercise)+'</b>'+(pr.some(p=>p.ex===w.exercise)?' <span class="pr">Rekord</span>':'')
  + (w.swapped?'<span class="uebung-s">statt '+esc(w.swapped)+'</span>':'')
  + '<span class="uebung-s">'+saetzeText(w.sets, w.exercise)+'</span>'+(w.note?'<span class="uebung-s">„'+esc(w.note)+'“</span>':'')+(w.lauf?'<button class="link" data-strecke="'+esc(w.id)+'">Strecke ansehen</button>':'')+'</div>';
function renderWList(){
  const groups = {};
  for(const w of db.workouts){
    const k = einheitId(w);
    (groups[k] = groups[k]||[]).push(w);
  }
  const gs = Object.values(groups).sort((a,b)=>a[0].date<b[0].date?1:-1).slice(0,wlistLimit);
  $('#wlist').innerHTML = gs.length ? gs.map(g=>{
    const key=g[0].sessionId||g[0].id, auf=wlistOffen===key, pr=rekorde(g), z=einheitSumme(g);
    return `<li class="einheit">
      <button class="zeile" data-einheit="${esc(key)}" aria-expanded="${auf}">
        <span class="zeile-m"><span class="li-t">${esc(g[0].day||'Freies Training')} <span class="einheit-d">${tagKurz(g[0].date)}</span></span>
        <span class="li-s">${anzahl(g.length,'Übung','Übungen')} · ${anzahl(z.saetze,'Satz','Sätze')}${z.vol ? ' · '+nf(z.vol,0)+'\xa0kg' : ''}</span>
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

let openDay = null, planOffen = null, planListe = false;     // offener Tag, offener (nicht aktiver) Plan, Liste aller Plaene
const zeileBtn = (attr, titel, unter, marke='') => '<li><button class="zeile" '+attr+'><span class="zeile-m"><span class="li-t">'+titel+marke+'</span><span class="li-s">'+unter+'</span></span>'+ic('rechts')+'</button></li>';
const mitTage = z => z ? 'zuletzt '+vorTagen(z) : 'noch nicht trainiert';
function renderPlan(){
  const host=$('#splits'), aktiv=aktiverPlan(), f=openDay ? findDay(openDay) : null;
  if(!f) openDay=null;
  if(planOffen && !db.splits.some(s=>s.id===planOffen)) planOffen=null;
  $('#planUnten').style.display = openDay || (db.splits.length && !planListe) ? 'none' : '';
  $('#addVorlage').style.display = db.splits.length ? '' : 'none';
  if(f){ renderPlanTag(host, f.split, f.day); return; }
  const oben=()=>{ renderPlan(); window.scrollTo(0,0); };
  if(planListe && db.splits.length){
    host.innerHTML='<div class="card"><h2>Alle Pläne</h2><ul class="list">'+db.splits.map(x=>zeileBtn('data-plan="'+esc(x.id)+'"', esc(x.name),
        anzahl(x.days.length,'Trainingstag','Trainingstage')+' · '+mitTage(planZuletzt(x)), x===aktiv ? '<span class="marke">aktiv</span>' : '')).join('')+'</ul></div>';
    host.querySelectorAll('[data-plan]').forEach(b=>b.onclick=()=>{ planOffen=b.dataset.plan; planListe=false; oben(); });
    return;
  }
  const s = db.splits.find(x=>x.id===planOffen) || aktiv;
  if(!s){
    host.innerHTML='<div class="card"><div class="cardhead"><h2>Dein Plan</h2>'+hilfeBtn('split')+'</div><p class="hint" style="margin:0 0 6px">Noch kein Plan. Wähl eine Vorlage zum Loslegen. Du kannst danach alles ändern.</p>'+empfohlenKarte()+'<ul class="list">'
      + VORLAGEN.map((v,i)=>i ? zeileBtn('data-vorlage="'+i+'"', v.name, v.info) : '').join('')+'</ul></div>';
    host.querySelectorAll('[data-vorlage]').forEach(b=>b.onclick=async()=>{ await vorlageAnlegen(VORLAGEN[b.dataset.vorlage]); toast('Vorlage angelegt'); });
    return;
  }
  const n = s===aktiv ? naechsterTag(s) : null;
  host.innerHTML='<button class="link zurueck" data-a="zurueck">'+ic('links')+'Alle Pläne · neuer Plan</button>'
    + '<div class="card"><div class="cardhead"><h2>'+esc(s.name)+'</h2><button class="mehrbtn" data-a="planMenu" aria-label="Plan umbenennen, teilen oder löschen">'+ic('mehr')+'</button></div>'
    + '<p class="hint planstand">'+(s===aktiv ? 'Aktiver Plan' : 'Plan, nicht aktiv')+' · '+mitTage(planZuletzt(s))+'</p>'
    + '<h3 class="plantage">Trainingstage in diesem Plan</h3>'
    + (s.days.length ? '<ul class="list">'+s.days.map(d=>zeileBtn('data-tag="'+esc(d.id)+'"', esc(d.name),
        (dayTyp(d)==='kraft' ? '' : TYPEN[dayTyp(d)]+' · ')+(dayTyp(d)==='hyrox' ? tagUmfang(d) : d.ex.length ? d.ex.map(esc).join(' · ') : 'Noch keine Übungen'), n && n.d===d ? '<span class="marke">als Nächstes</span>' : '')).join('')+'</ul>'
      : '<p class="hint">Noch keine Trainingstage.</p>')
    + '<button class="ghost tiny" data-a="addD" style="width:100%;margin-top:12px">'+ic('plus')+'Trainingstag zu diesem Plan</button>'
    + (s===aktiv ? '' : '<button data-a="aktiv" style="width:100%;margin-top:8px">Als aktiven Plan nutzen</button>')+'</div>'
    ;
  const q=a=>host.querySelector('[data-a='+a+']');
  q('zurueck').onclick=()=>{ planOffen=null; planListe=true; oben(); };
  if(q('aktiv')) q('aktiv').onclick=async()=>{ db.ui={...(db.ui||{}), plan:s.id}; planOffen=null; await Store.save(db); renderAll(); window.scrollTo(0,0); toast('Aktiver Plan: '+s.name); };
  host.querySelectorAll('[data-tag]').forEach(b=>b.onclick=()=>{ openDay=b.dataset.tag; oben(); });
  q('addD').onclick=()=>paStart(s.id);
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
  const art=dayTyp(d);
  const artWahl='<label class="f">Art</label><div class="pickchips tagart">'+Object.keys(TYPEN).map(k=>'<button class="chip'+(k===art?' on':'')+'" aria-pressed="'+(k===art)+'" data-typ="'+k+'">'+TYPEN[k]+'</button>').join('')+'</div>';
  const artVerdrahten=()=>host.querySelectorAll('[data-typ]').forEach(b=>b.onclick=async()=>{
    d.art=b.dataset.typ;
    if(d.art==='hyrox' && !(d.stationen||[]).length) d.stationen=hyroxKomplett();
    await Store.save(db); renderAll();
  });
  if(art==='hyrox'){ renderHyroxTag(host, s, d, artWahl); artVerdrahten(); return; }
  host.innerHTML='<button class="link zurueck" data-a="zurueck">'+ic('links')+esc(s.name)+'</button>'
    + '<div class="card"><div class="cardhead"><h2>'+esc(d.name)+'</h2><button class="mehrbtn" data-a="tagMenu" aria-label="Trainingstag umbenennen oder löschen">'+ic('mehr')+'</button></div>'
    + '<p class="hint planstand">'+anzahl(d.ex.length,'Übung','Übungen')+' · '+mitTage(tagZuletzt(d))+'</p>' + artWahl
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
  host.querySelectorAll('[data-weg]').forEach(b=>b.onclick=async()=>{
    const i=+b.dataset.weg, [e]=d.ex.splice(i,1), ziel=d.ziel[e]; if(!d.ex.includes(e)) delete d.ziel[e]; await sichern();
    toast(e+' entfernt', false, ()=>{ d.ex.splice(i,0,e); if(ziel) d.ziel[e]=ziel; return sichern(); });
  });
  host.querySelectorAll('[data-ziel]').forEach(b=>b.onclick=()=>openZiel(d, d.ex[+b.dataset.ziel]));
  q('addEx').onclick=async()=>{
    const name = await pickExercise();
    if(!name) return;
    if(d.ex.includes(name)){ toast('Schon in diesem Trainingstag'); return; }
    d.ex.push(name); await sichern();
  };
  q('tagMenu').onclick=()=>tagMenu(s, d);
  artVerdrahten();
}
function renderHyroxTag(host, s, d, artWahl){
  const st = d.stationen = d.stationen||[];
  host.innerHTML='<button class="link zurueck" data-a="zurueck">'+ic('links')+esc(s.name)+'</button>'
    + '<div class="card"><div class="cardhead"><h2>'+esc(d.name)+'</h2><button class="mehrbtn" data-a="tagMenu" aria-label="Trainingstag umbenennen oder löschen">'+ic('mehr')+'</button></div>'
    + '<p class="hint planstand">'+tagUmfang(d)+' · '+mitTage(tagZuletzt(d))+'</p>' + artWahl
    + (st.length ? '<ul class="list">'+st.map((x,i)=>'<li class="uebz"><div class="uebz-m"><div class="li-t">'+esc(x.n)+'</div><button class="link" data-stz="'+i+'" aria-label="Ziel und Gewicht für '+esc(x.n)+'">'+esc(stationZiel(x)||'Ziel festlegen')+'</button></div>'
        + '<button class="rund" data-hoch="'+i+'" aria-label="'+esc(x.n)+' nach oben"'+(i?'':' disabled')+'>'+ic('oben')+'</button>'
        + '<button class="rund" data-runter="'+i+'" aria-label="'+esc(x.n)+' nach unten"'+(i<st.length-1?'':' disabled')+'>'+ic('unten')+'</button>'
        + '<button class="rund" data-weg="'+i+'" aria-label="'+esc(x.n)+' entfernen">'+ic('weg')+'</button></li>').join('')+'</ul>' : '')
    + '<button class="ghost tiny" data-a="addSt" style="width:100%;margin-top:12px">'+ic('plus')+'Station</button>'
    + (st.length ? '<button data-a="los" style="width:100%;margin-top:8px">Hyrox starten</button>' : '')+'</div>';
  const q=a=>host.querySelector('[data-a='+a+']'), sichern=async()=>{ await Store.save(db); renderAll(); };
  q('zurueck').onclick=()=>{ openDay=null; if(s!==aktiverPlan()) planOffen=s.id; renderPlan(); window.scrollTo(0,0); };
  if(q('los')) q('los').onclick=()=>hyroxStart(d);
  const tausche=(i,k)=>{ [st[i],st[k]]=[st[k],st[i]]; return sichern(); };
  host.querySelectorAll('[data-hoch]').forEach(b=>b.onclick=()=>tausche(+b.dataset.hoch, +b.dataset.hoch-1));
  host.querySelectorAll('[data-runter]').forEach(b=>b.onclick=()=>tausche(+b.dataset.runter, +b.dataset.runter+1));
  host.querySelectorAll('[data-weg]').forEach(b=>b.onclick=async()=>{
    const i=+b.dataset.weg, [x]=st.splice(i,1); await sichern();
    toast(x.n+' entfernt', false, ()=>{ st.splice(i,0,x); return sichern(); });
  });
  host.querySelectorAll('[data-stz]').forEach(b=>b.onclick=async()=>{
    const x=st[+b.dataset.stz];
    const z=await askText('Ziel für '+x.n, x.z, 'z. B. 1000 m oder 100 Wdh.');
    if(z===null) return;
    const kg=await askText('Gewicht in kg', x.kg ? komma(x.kg) : '', 'leer = ohne Gewicht', {mode:'decimal'});
    x.z=z.trim().slice(0,40);
    if(kg!==null) x.kg=num(kg)>0 ? num(kg) : null;
    await sichern();
  });
  q('addSt').onclick=async()=>{
    const namen=['Laufen', ...HYROX.map(x=>x.split('|')[0])];
    const i=await askChoice('Station hinzufügen', [...namen, 'Eigene Station …']);
    if(i===null) return;
    let n=namen[i], z=i ? (HYROX[i-1]||'').split('|')[1] : '1 km';
    if(!n){ n=((await askText('Name der Station', '', 'z. B. Kettlebell-Schwünge'))||'').trim().slice(0,80); z=''; }
    if(!n) return;
    st.push({n, z, kg:null}); await sichern();
  };
  q('tagMenu').onclick=()=>tagMenu(s, d);
}
async function tagMenu(s, d){
    const sichern=async()=>{ await Store.save(db); renderAll(); };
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
}
$('#addSplit').onclick = ()=>paStart();
let logSub='heute';
function zeigeLogSub(v){
  logSub=v;
  $$('#logSub button').forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.s===v)));
  $('#v-heute').style.display = v==='heute' ? '' : 'none';
  $('#v-plaene').style.display = v==='plaene' ? '' : 'none';
}
$$('#logSub button').forEach(b=>b.onclick=()=>{ openDay=null; planOffen=null; planListe=false; renderPlan(); zeigeLogSub(b.dataset.s); window.scrollTo(0,0); });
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
  const ab = last ? iso(new Date(mittag(last.date)-6*864e5)) : '';
  const cur = m(ws.filter(x=>x.date>=ab).map(x=>x.weight));
  const delta = weightTrend(ws);
  // Linie: gleitender 7-Tage-Schnitt, damit Tagesschwankungen nicht ablenken
  const tag = x => mittag(x.date);
  const zeig = ws.slice(-28);
  const linie = zeig.map(x=>({x:tag(x), y:m(ws.filter(y=>tag(y)<=tag(x) && tag(y)>tag(x)-6.5*864e5).map(y=>y.weight))}));
  const kopf = '<div class="cardhead"><h2>Gewicht</h2>'+hilfeBtn('gewicht')+'<button class="wadd">Wiegen</button></div>';
  $('#weightCard').innerHTML = last ? `${kopf}
    <div class="w-zeile"><div><div class="w-big">${dec1(cur)} kg</div><div class="lab">Schnitt aus 7 Tagen</div></div>
    <div class="w-delta ${delta!=null?trendArt(delta):''}">${delta!=null?(delta>=0?'+':'−')+Math.abs(delta).toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2})+' kg<br>pro Woche':'Noch kein<br>Trend'}</div></div>
    ${sparkSVG(linie)}
    <div class="w-sub">${linie.length>1?'<span>seit '+fmtDate(zeig[0].date)+'</span>':''}<span>zuletzt ${dec1(last.weight)} kg · ${fmtDate(last.date)}</span></div>`
  : `${kopf}<div class="w-sub">Trag dein erstes Gewicht ein, dann erscheint hier dein Verlauf.</div>`;
  $('#weightCard').onclick = e=>{ if(!e.target.closest('[data-term]')) wiegen(); };
}
// Schnellster Weg zum Wiegen: Tipp auf die Gewichtskarte
async function wiegen(){
  const zuletzt = bodySorted().filter(x=>x.weight!=null).pop();
  let wert='', d=$('#bdate').value||TODAY, fehler='';
  for(;;){
    const v = await askText('Gewicht eintragen', wert, 'kg', {mode:'decimal', hint:fehler || (zuletzt ? 'Zuletzt '+dec1(zuletzt.weight)+' kg am '+fmtDate(zuletzt.date) : 'In Kilogramm'), datum:d});
    if(v===null) return;
    const kg = num(v); wert=v; d=askOv.querySelector('.askdate').value||TODAY;
    if(kg==null || kg<20 || kg>400){ fehler='„'+v+'“ geht nicht. Bitte 20 bis 400 kg eingeben, z. B. 82,5.'; continue; }
    fehler='';
    if(zuletzt && Math.abs(kg-zuletzt.weight)>Math.max(10, zuletzt.weight*0.1)
      && !await askJa('Wirklich '+nf(kg,2)+' kg?', 'Zuletzt waren es '+dec1(zuletzt.weight)+' kg. Vielleicht ein Tippfehler?', 'Ja, stimmt')) continue;
    dayEntry(d,true).weight = Math.round(kg*100)/100;
    if(await Store.save(db)!==false){ renderAll(); toast(nf(kg,2)+' kg gespeichert — '+fmtDate(d)); }
    return;
  }
}
const empfohlenKarte = () => '<button class="heute" data-vorlage="0"><span class="heute-k">Empfohlen für den Start</span><b>'+VORLAGEN[0].name+'</b><span class="li-s">'+VORLAGEN[0].info+'</span><span class="heute-los">Nehmen</span></button>';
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
// Tagessumme anpassen: Mahlzeit weg abziehen, Mahlzeit dazu addieren. Nie aus den
// Mahlzeiten neu berechnen, importierte Tage haben Kalorien ohne Mahlzeiten.
function tagesSumme(e, weg, dazu){
  for(const k of ['kcal','protein','fat','carbs']){
    if(k!=='kcal' && (dazu||weg)[k]==null) continue;
    e[k] = Math.max(0, Math.round((e[k]||0) - ((weg||{})[k]||0) + ((dazu||{})[k]||0)));
  }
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
      +(()=>{
        if(items.length) return '';
        const alt=((db.body.find(x=>x.date===tagPlus(d,-1))||{}).meals||[]).filter(m=>(m.name||'Mahlzeit')===t);
        return alt.length ? '<button class="link mealgrp-offen" data-vortag="'+esc(t)+'">'+(d===TODAY?'Wie gestern':'Wie am Tag davor')+' · '+nf(alt.reduce((a,m)=>a+(m.kcal||0),0),0)+' kcal</button>' : '';
      })()
      +(collapsed?'':('<div class="mealgrp-sub">'+macroStr(gf,gc,gp,getb)+'</div>'+(items.length?rows:'<div class="mi-empty">Noch nichts eingetragen</div>')))
      +'</div>';
  }).join('');
  const _mt=$('#mealTotal'); if(_mt) _mt.textContent = meals.length ? de(Math.round(sum))+' kcal' : '—';
  $('#mealList').innerHTML = groups;
  $$('#mealList [data-vortag]').forEach(b=>b.onclick=()=>copyDayMeals(tagPlus(d,-1), b.dataset.vortag));
  $$('#mealList [data-add]').forEach(b=>b.onclick=()=>{ curMeal=b.dataset.add; openFood(); });
  $$('#mealList [data-collapse]').forEach(b=>b.onclick=()=>{ const t=b.dataset.collapse; if(openMeals.has(t)) openMeals.delete(t); else openMeals.add(t); renderMeals(); });
  $$('#mealList [data-mdel]').forEach(b=>b.onclick=async()=>{
    const m = meals.find(x=>x.id===b.dataset.mdel);
    if(!m) return;
    const sichern = tagMerken(d);
    tagesSumme(e, m, null);
    e.meals = e.meals.filter(x=>x.id!==m.id);
    ohneLeereSummen(e);
    if(await sichern()) toast('Mahlzeit entfernt', false, async()=>{
      const wieder = tagMerken(d), x = dayEntry(d,true);
      x.meals = x.meals||[]; x.meals.push(m); tagesSumme(x, null, m);
      await wieder();
    });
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
    tagesSumme(e, m, {kcal:nk, protein:np, fat:nf, carbs:nc});
    m.kcal = nk; m.protein = np; if(nf!=null) m.fat = nf; if(nc!=null) m.carbs = nc; if(nsa!=null) m.salt = nsa; if(nfi!=null) m.fiber = nfi; m.g = g;
    if(m.pname) m.text = `${m.pname} — ${g} g`;
    else if(m.text) m.text = m.text.replace(/—\s*[\d.,]+\s*g/, '— '+g+' g');
    if(await sichern()) toast('Menge geändert');
  });
}
$('#bdate').addEventListener('change', ()=>{ renderMeals(); renderNutri(); renderWater(); renderForm(); renderDayNote(); });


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
    e.meals.push(k); tagesSumme(e, null, k);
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
      + '<div class="eb-s">Tipp oben ein, was du gegessen hast, zum Beispiel „Banane“. Danach steht es hier zum schnellen Antippen.</div></div>';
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
  <div class="foodhead"><input class="picksearch prodq" aria-label="Produkt suchen" type="text" enterkeyhint="search" placeholder="Suche nach deinem Essen …"></div>
  <div class="foodacts"><button class="ghost tiny scanbtn">${ic('code')}Barcode</button><button class="ghost tiny freebtn">${ic('stift')}Selbst eintragen</button></div>
  <div class="tellerbox"><span class="tellertext">Auswärts gegessen?</span><button class="ghost tellerbtn">Teller zusammenstellen</button></div>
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
  on('.tellerbox',  name==='list');
  on('.foodacts',   name==='list', 'flex');
  on('.prodlist',   name==='list');
  on('.proddetail', name==='detail');
  on('.freeform',   name==='free');
  foodPane = name; zeigeAuswahl();
  // Inhalt der verlassenen Ansicht wegwerfen, damit nichts Altes durchblitzt
  if(name!=='free'){ const ff=foodOv.querySelector('.freeform'); if(ff) ff.innerHTML=''; }
  if(name!=='detail'){ const dt=foodOv.querySelector('.proddetail'); if(dt) dt.innerHTML=''; }
  sucheAnsicht();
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
    const m={id:uid(), name:curMeal||'Mahlzeit', text:it.text||'', kcal:Math.round(it.kc||0), protein:it.pr!=null?Math.round(it.pr):null, fat:it.ft!=null?Math.round(it.ft):null, carbs:it.cb!=null?Math.round(it.cb):null, k100:it.k100, p100:it.p100, f100:it.f100, c100:it.c100, salt:it.salt!=null?it.salt:null, fiber:it.fib!=null?it.fib:null, s100:it.s100, fib100:it.fib100, g:it.g, pname:it.pname};
    e.meals.push(m); tagesSumme(e, null, m);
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
// Teller-Baukasten: kcal je 100 g aus BLS 4.0, Gramm fuer wenig/normal/viel angenommen
const TELLER = [
  ['Beilage', [['Reis',117],['Nudeln',146],['Kartoffeln',76],['Pommes',239],['Brot',272,[50,100,150]]], [150,225,300]],
  ['Dazu', [['Hähnchen',145],['Rind',180],['Schwein',169],['Fisch',122],['Lachs',208],['Tofu',157],['Ei',151],['Seitan',199],['Halloumi',307],['Falafel',193]], [80,130,180]],
  ['Soße', [['Tomate',107],['Bolognese',182],['Sahne hell',158],['Bratensoße',76],['Kokos-Curry',191],['Joghurt',128,[30,60,90]],['Ketchup',98,[20,40,60]],['Mayo',750,[15,30,50]]], [60,120,180]],
  ['Gemüse', [['Gemüse',59]], [80,150,250]],
  ['Extra Fett (ölig, frittiert)', [['Öl',900]], [5,10,20]]
];
function showTeller(){
  showPane('free');
  const ff=foodOv.querySelector('.freeform');
  const wahl=TELLER.map(()=>new Map());   // je Zeile: Zutat -> Menge (0 wenig, 1 normal, 2 viel)
  const teile=()=>TELLER.flatMap(([,liste,gramm],r)=>[...wahl[r]].map(([i,m])=>{ const [n,kc,eigen]=liste[i]; return {n, kc:kc*(eigen||gramm)[m]/100}; }));
  const summe=()=>Math.round(teile().reduce((a,t)=>a+t.kc,0)/10)*10;
  const chip=(r,i,m,text,an)=>`<button class="chip${an?' on':''}" data-r="${r}" data-i="${i}" data-m="${m}" aria-pressed="${an}">${text}</button>`;
  function zeichne(){
    const stand=ff.scrollTop;
    ff.innerHTML=`<button class="link freeback">${ic('links')}zurück</button>
      <div class="teller"><p class="f" style="margin-top:8px"><b>Stell dir deinen Teller zusammen</b></p>${TELLER.map(([titel,liste],r)=>`
        <label class="f" style="margin-top:10px">${titel}</label>
        <div class="pickchips" role="group" aria-label="${titel}">${liste.map(([n],i)=>chip(r,i,'',n,wahl[r].has(i))).join('')}</div>${[...wahl[r]].map(([i,m])=>`
        <div class="pickchips" role="group" aria-label="Menge ${liste[i][0]}" style="align-items:center"><span class="f" style="min-width:86px;margin:0">${liste[i][0]}</span>${['wenig','normal','viel'].map((t,k)=>chip(r,i,k,t,m===k)).join('')}</div>`).join('')}`).join('')}
        <p class="ff-calc" role="status"><b>${nf(summe(),0)} kcal</b> geschätzt</p>
        <p class="hint">Grob geschätzt, die Portionsgewichte sind angenommen. Werte: Max Rubner-Institut (2025), Bundeslebensmittelschlüssel 4.0, CC BY 4.0.</p>
      </div>
      <div style="margin-top:16px">${eintragKnoepfe('ff-add')}</div>`;
    ff.querySelector('.freeback').onclick=showList;
    ff.querySelectorAll('.teller .chip').forEach(c=>c.onclick=()=>{
      const w=wahl[+c.dataset.r], i=+c.dataset.i;
      if(c.dataset.m!=='') w.set(i, +c.dataset.m); else if(w.has(i)) w.delete(i); else w.set(i, 1);
      zeichne();
    });
    const nimm=()=>{
      const t=teile();
      if(!t.length){ toast('Tippe erst an, was auf dem Teller liegt'); return false; }
      const name=t.map(x=>x.n).join(', ')+' (geschätzt)';
      addToCart({pname:name, text:name, kc:summe(), pr:null});
      return true;
    };
    ff.querySelector('.ff-add').onclick=()=>{ if(nimm()){ showList(); toast('In der Auswahl'); } };
    ff.querySelector('.direkt').onclick=()=>{ if(nimm()) commitCart(); };
    ff.scrollTop=stand;
  }
  zeichne();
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
      if(kg>20000){ toast('Höchstens 20.000 kcal. Vielleicht ein Tippfehler?'); return false; }
      if(kg==null || kg<0){ toast('Bitte die Kalorien angeben, z. B. 900'); return false; }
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
foodOv.querySelector('.tellerbtn').onclick=showTeller;
foodOv.querySelector('.prodq').addEventListener('input', e=>{ foodOv.querySelector('.tellertext').textContent = e.target.value.trim() ? 'Nicht gefunden, was du suchst?' : 'Auswärts gegessen?'; });
{ const _amt=$('#addMealType'); if(_amt) _amt.onclick=async()=>{ const nm=await askText('Name der neuen Mahlzeit', '', 'z. B. Pre-Workout'); if(!nm||!nm.trim()) return; const name=nm.trim(); if(!db.mealTypes.includes(name)) db.mealTypes.push(name); await Store.save(db); renderMeals(); }; }
function openFood(){
  cartId=cartKey(curMeal||'Mahlzeit'); foodCart=foodCarts[cartId]||[];
  invalidateFoodIdx(); lastLocal=null; curQuery='';
  foodOv.querySelector('.prodq').value=''; onlineAlt=[]; foodOv.classList.remove('sucht');
  foodOv.querySelector('.tellertext').textContent='Auswärts gegessen?';
  const tt=foodOv.querySelector('#foodTitle'); if(tt) tt.textContent=(curMeal||'Mahlzeit')+' · hinzufügen';
  showList();
  renderCart();
  foodOv.style.display='flex';
  setTimeout(()=>{ const q=foodOv.querySelector('.prodq'); if(q) q.focus(); },60);
}
let searchAbort=null, curQuery='', lastLocal=null;
function prodRow(p, i){
  const sub='<b class="pk">'+nf(p.kc100,0)+' kcal</b><b class="pp">'+nf(p.pr100||0,1)+' g Eiweiß</b><span>'+[p.qty, 'je 100 g'].filter(Boolean).map(esc).join(' · ')+'</span>';
  return `<button class="pickitem prod" data-i="${i}"><div class="li-t">${esc(p.name)}${p.brand?' <small class="pm">· '+esc(p.brand)+'</small>':''}</div><div class="li-s">${sub}</div></button>`;
}
// Rendert mehrere Ergebnisgruppen (eigene Historie, Grundnahrungsmittel, Datenbank)
// in eine gemeinsame Liste und verdrahtet die Klicks über einen flachen Index.
function renderGroups(groups, list, foot, leer){
  const flat=[];
  let html='';
  for(const g of groups){
    if(!g || !g.items || !g.items.length) continue;
    if(g.title) html+='<div class="pickgrp">'+esc(g.title)+'</div>';
    html+=g.items.map(p=>prodRow(p, flat.push(p)-1)).join('');
  }
  if(!html && (leer || !foot)) html='<div class="emptybox"><div class="eb-t">Nichts gefunden</div><div class="eb-s">'+(leer||'Probier einen anderen Begriff, scann den Barcode oder trag es selbst ein.')+'</div></div>';
  // Fussnote unter den Treffern (Suchstatus), bewusst kein Leerzustand
  if(foot) html='<div class="empty searchfoot">'+foot+'</div>'+html;
  if(foodOv.querySelector('.prodq').value.trim()) html+='<div class="suchmehr"><span>Nicht dabei?</span>'
    + [['freebtn','Selbst eintragen'],['tellerbtn','Teller zusammenstellen'],['scanbtn','Barcode']].map(([k,t])=>'<button class="ghost tiny" data-zu="'+k+'">'+t+'</button>').join('')+'</div>';
  list.innerHTML=html;
  list.querySelectorAll('.prod').forEach(b=>b.onclick=()=>showProdDetail(flat[+b.dataset.i]));
}
function localGroups(q){
  if(!lastLocal || lastLocal.q!==q) lastLocal={q, mine:searchLocal(q), base:searchBase(q)};
  return [{items:lastLocal.mine},{items:lastLocal.base}];     // eine Liste, ohne Ueberschriften
}
let sucheUhr=null;
// Alle Quellen in einer Rangfolge: was am besten zum Suchtext passt, steht oben.
// Eigene Produkte bekommen nur einen kleinen Vorsprung, ein genauer Name gewinnt immer.
function mische(q, online){
  const g=localGroups(q), mine=g[0].items, base=g[1].items;
  const kand=[...mine.map(p=>[p,32]), ...base.map(p=>[p,p._prio?31:30]),
    ...online.map(p=>[p,(p.brand?0:12)+(p.serving>0?2:0)+(p.lang==='de'?15:0)])];
  const da=new Set();
  return kand.map(([p,plus],i)=>{ const s=scoreName(p.name, p.brand, p._alias||'', q); return {p, s:s ? s+plus : -i}; })
    .sort((a,b)=>b.s-a.s).map(x=>x.p)
    .filter(p=>{ const k=fold(p.name)+'|'+Math.round(p.kc100); return !da.has(k) && !!da.add(k); });   // gleicher Name, gleiche kcal: einmal reicht
}
// Vom selben Namen stehen hoechstens drei oben, die uebrigen ruecken ans Ende (nichts faellt weg)
function entstapeln(liste){
  const n={}, oben=[], unten=[];
  for(const p of liste){ const k=fold(p.name); n[k]=(n[k]||0)+1; (n[k]>3 ? unten : oben).push(p); }
  return oben.concat(unten);
}
let onlineAlt=[];     // letzte Datenbank-Treffer: passende davon bleiben beim Weitertippen stehen
function zeigeTreffer(q, online, foot){ renderGroups([{items:entstapeln(mische(q, online))}], foodOv.querySelector('.prodlist'), foot); }
function sucheAnsicht(){
  const an=!!foodOv.querySelector('.prodq').value.trim() && foodOv.querySelector('.foodhead').style.display!=='none';
  foodOv.classList.toggle('sucht', an);
}
async function runSearch(q){
  clearTimeout(sucheUhr);
  const list=foodOv.querySelector('.prodlist');
  if(searchAbort) searchAbort.abort();
  searchAbort=new AbortController();
  curQuery=q;
  const gs=localGroups(q), alt=onlineAlt.filter(p=>scoreName(p.name, p.brand, '', q)>0);
  zeigeTreffer(q, alt, 'Suche läuft …');
  try{
    const res=await offSearch(q, searchAbort.signal);
    if(curQuery!==q) return; // veraltet
    const known=gs[0].items.concat(gs[1].items);
    onlineAlt=rankOff(res, q, known);
    zeigeTreffer(q, onlineAlt, '');
  }catch(e){
    if(e.name==='AbortError' || curQuery!==q) return;
    zeigeTreffer(q, alt, (e.status===429 ? 'Zu viele Anfragen an die Datenbank — bitte kurz warten.'
      : e.status ? 'Die Datenbank antwortet gerade nicht richtig ('+e.status+').'
      : 'Keine Verbindung zur Datenbank.')+' Du kannst das Produkt unten selbst eintragen.'+onlineBtn('Nochmal versuchen'));
  }
}
function onlineBtn(text){ return '<button class="ghost tiny onlinego" style="width:100%;margin-top:8px">'+text+'</button>'; }
foodOv.querySelector('.prodlist').addEventListener('click', e=>{
  if(e.target.closest('.onlinego')) searchNow();
  const zu=e.target.closest('[data-zu]'); if(zu) foodOv.querySelector('.'+zu.dataset.zu).click();
});
function searchNow(){ const q=foodOv.querySelector('.prodq').value.trim(); if(q.length>=2) runSearch(q); }
function onQueryInput(){
  const q=foodOv.querySelector('.prodq').value.trim();
  if(searchAbort) searchAbort.abort();
  clearTimeout(sucheUhr);
  const list=foodOv.querySelector('.prodlist');
  sucheAnsicht();
  if(q.length<2){ curQuery=''; showFavs(); return; }
  // Eigene Treffer sofort. Open Food Facts erst nach einer Tipp-Pause: die Datenbank
  // sperrt Apps, die bei jedem Buchstaben anfragen.
  curQuery=q;
  const alt=onlineAlt.filter(p=>scoreName(p.name, p.brand, '', q)>0);
  if(q.length<3){ zeigeTreffer(q, [], ''); return; }
  zeigeTreffer(q, alt, 'Suche läuft …');
  sucheUhr=setTimeout(()=>{ if(foodOv.style.display!=='none' && foodOv.querySelector('.prodq').value.trim()===q) runSearch(q); }, 500);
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
function barcodeHinweis(code, titel, text, knoepfe){   // knoepfe: [Klasse, Text, Aktion]
  showPane('free');
  const ff=foodOv.querySelector('.freeform');
  ff.innerHTML='<button class="link missback">'+ic('links')+'zurück</button><div class="missbox"><div class="miss-t">'+titel+'</div><div class="miss-s">'+text+'</div><div class="miss-code">'+esc(code)+'</div></div>'
    + knoepfe.map(([k,t],i)=>'<button class="'+(i?'ghost ':'')+k+'" style="width:100%;margin-top:'+(i?8:14)+'px">'+t+'</button>').join('');
  ff.querySelector('.missback').onclick=showList;
  for(const [k,,f] of knoepfe) ff.querySelector('.'+k).onclick=f;
}
function showBarcodeMiss(code){
  barcodeHinweis(code, 'Kein Produkt gefunden', 'Zu diesem Barcode gibt es keinen Eintrag in der Datenbank (auch nicht bei Open Food Facts).'
    +(pruefziffer(code)?'':' Die letzte Ziffer passt nicht zu den anderen, vielleicht ist es ein Tippfehler.'),
    [['missnew','Selbst eintragen und merken',()=>showFree(code)], ['missscan','Erneut scannen',openScan]]);
}
// Kein Netz ist etwas anderes als "gibt es nicht" — sonst legt man Produkte
// von Hand an, die laengst in der Datenbank stehen.
function showBarcodeOffline(code){
  barcodeHinweis(code, 'Keine Verbindung', 'Die Produktdatenbank ist gerade nicht erreichbar. Ob es das Produkt gibt, ist deshalb noch offen.',
    [['missretry','Nochmal versuchen',()=>handleCode(code)], ['missnew','Selbst eintragen und merken',()=>showFree(code)]]);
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
function atName(b){ return b ? b.dataset.ex : ''; }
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
  const art = artVon(ex);
  if(art==='lauf') return null;
  if(art!=='kg'){
    const top = ws.reduce((a,s)=>s.r>a.r?s:a), r = top.r + (art==='zeit'?5:1);
    return { von: top.w, w: top.w, r, text: 'Vorschlag: '+komma(r)+({zeit:' Sek.', min:' Min.'}[art]||' Wdh.') };
  }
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
  const alt = l ? l.sets.filter(x=>!!x.warm===warm && x.r!=null) : [];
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
      <button class="link atclose">${ic('weg')}Später weiter</button>
      <span class="atdur" title="Dauer der Einheit"></span>
      <button class="mehrbtn atmehr" aria-label="Mehr zu dieser Einheit" aria-expanded="false">${ic('mehr')}</button>
      <div class="atmenu" style="display:none">
        <button class="link" data-at="tausch"></button>
        <button class="link" data-at="notiz">Notiz und Hinweis</button>
        <button class="link" data-at="art"></button>
        <button class="link" data-at="pause">Pause für diese Übung</button>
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
function closeAT(){ trainOv.style.display='none'; renderResumeBar(); }

function renderAT(){
  const bs = atBlocks();
  if(!bs.length){ stopRest(); closeAT(); return; }
  atEx = Math.max(0, Math.min(atEx, bs.length-1));
  const b = bs[atEx];
  const ex = atName(b);
  const rows = atRows(b);
  const art = artVon(ex);
  const gesamt = atAllRows().length, fertig = atDoneCount();

  trainOv.querySelector('.atex').innerHTML = esc(ex)+anlBtn(ex);
  trainOv.querySelector('.atcount').textContent = 'Übung ' + (atEx+1) + ' von ' + bs.length;
  trainOv.querySelector('.atprev').disabled = atEx===0;
  trainOv.querySelector('.atnext').disabled = atEx===bs.length-1;
  trainOv.querySelector('.atbar i').style.width = gesamt ? Math.round(fertig/gesamt*100)+'%' : '0%';
  const edit = !!editingSession;
  trainOv.querySelector('.atclose').innerHTML = ic('weg')+(edit ? 'Schließen' : 'Später weiter');
  trainOv.querySelector('.atprog').textContent = edit ? 'Einheit bearbeiten' : fertig + ' von ' + gesamt + ' Sätzen erledigt';
  trainOv.querySelector('.atbar').style.display = trainOv.querySelector('.atdur').style.display = edit ? 'none' : '';
  // Hervorgehoben wird Speichern erst, wenn alle Saetze erledigt sind
  trainOv.querySelector('.atsave').classList.toggle('ghost', !edit && fertig < gesamt);
  trainOv.querySelector('.atsave').textContent = edit ? 'Änderungen speichern' : 'Einheit speichern';
  trainOv.querySelector('.atcancel').textContent = edit ? 'Änderungen verwerfen' : 'Training verwerfen';
  trainOv.querySelector('[data-at=tausch]').textContent = edit ? 'Übung ändern' : 'Übung tauschen';
  trainOv.querySelector('[data-at=art]').textContent = 'Gemessen in: '+ARTEN[art];
  $('#atDatum').value = $('#wdate').value;
  $('.atdatum').style.display = edit || atDatumOffen || $('#wdate').value!==TODAY ? '' : 'none';

  // Beim Bearbeiten zaehlt nur, was vor dieser Einheit war
  const l = edit ? db.workouts.filter(w=>w.exercise===ex && w.date<$('#wdate').value && einheitId(w)!==editingSession).sort((a,b)=>a.date<b.date?1:-1)[0] || null : lastSession(ex);
  const ph = edit ? null : progressHint(ex);
  const ziel = edit ? null : zielVon(ex), notiz = b.querySelector('.note').value.trim(), hinweis = (db.exNotes[ex]||'').trim();
  const refText = (ziel ? 'Ziel: '+(ziel.r ? ziel.s+' × '+ziel.r : anzahl(ziel.s,'Satz','Sätze'))+'. ' : '') + (edit && !l ? '' : l
    ? 'Letztes Mal ('+fmtDate(l.date)+'): ' + l.sets.map(x=>(x.warm?'W ':'')+(art==='kg' ? komma(x.w)+'×'+x.r : satzText(ex,x))).join(' · ')
    : 'Erste Einheit für diese Übung.');

  // Erledigte und offene Sätze der aktuellen Übung. Der gerade offene steht nur in der Eingabekarte.
  const offen = rows.findIndex(r => r.dataset.done !== '1');
  const zeilen = rows.map((r,i)=>{
    const v = r.querySelectorAll('input');
    const done = r.dataset.done === '1';
    const warm = r.dataset.warm === '1';
    // Nur erledigte Saetze reagieren auf Antippen, nur sie sind ein Knopf
    const tag = done ? 'button' : 'div';
    const vor = done ? {} : atVorgabe(rows, i, l);
    const werte = {w:v[0].value||vor.w, r:v[1].value||vor.r, p:art==='lauf' && v[2] ? v[2].value : ''};
    return '<'+tag+' class="atset'+(done?' done':'')+(warm?' warm':'')+'" data-i="'+i+'"'
      + (done ? ' aria-label="'+(warm?'Aufwärmsatz':'Satz '+(i+1))+': '+esc(art==='kg' ? komma(v[0].value)+' kg, '+v[1].value+' Wiederholungen' : satzText(ex,werte))+', erledigt. Antippen, um ihn wieder zu öffnen"' : '')+'>'
      + '<span class="ats-n">'+(warm?'W':(i+1))+'</span>'
      + '<span class="ats-v">'+(art==='kg' ? (komma(werte.w)||'—')+' kg × '+(werte.r||'—')
        + (v[2] && v[2].value!=='' ? ' · RIR '+v[2].value : '') : esc(satzText(ex,werte)))+'</span>'
      + '<span class="ats-c">'+(done?ic('ok'):'')+'</span></'+tag+'>';
  });
  const davor = zeilen.filter((z,i)=>offen<0 || i<offen).join('');
  const danach = offen<0 ? '' : zeilen.slice(offen+1).join('');
  const akt = offen >= 0 ? rows[offen] : null;
  const av = akt ? akt.querySelectorAll('input') : null;
  const vor = akt ? atVorgabe(rows, offen, l) : null;
  const [f1, f2] = {kg:['kg','Wdh.'], wdh:['Zusatz kg','Wdh.'], zeit:['Zusatz kg','Sek.'], min:['Zusatz kg','Min.'], lauf:['km','Min.']}[art];
  const kgWert = akt ? av[0].value||vor.w : '', drittes = akt && av[2] ? av[2].value : '';

  const merkFeld='<input class="atmerk" type="text" autocomplete="off" aria-label="Notiz zur Übung, bleibt fürs nächste Mal" placeholder="Notiz zur Übung (bleibt fürs nächste Mal)" value="'+esc(hinweis)+'">';
  trainOv.querySelector('.atbody').innerHTML =
      '<div class="atref">'+esc(refText)+'</div>'
    + (hinweis ? merkFeld : '')
    + (notiz ? '<div class="atnotiz"><b>Notiz:</b> '+esc(notiz)+'</div>' : '')
    + (!edit && l && l.note ? '<div class="atnotiz"><b>Letztes Mal notiert:</b> '+esc(l.note)+'</div>' : '')
    + (!edit && !l && art==='kg' && neuling() ? '<div class="anfang">Nimm ein Gewicht, mit dem du 8 bis 12 saubere Wiederholungen schaffst.</div>' : '')
    + (ph ? '<div class="atsug">'+esc(ph.text)+'<button class="link atsug-use">übernehmen</button></div>' : '')
    + '<div class="atsets">'+davor+'</div>'
    + (akt
        ? '<div class="atnow">'
          + '<div class="atnow-l">Satz '+(offen+1)+(akt.dataset.warm==='1'?' · Aufwärmen':'')+'<button class="rund at-weg" aria-label="Diesen Satz entfernen">'+ic('weg')+'</button></div>'
          + '<div class="atnow-in">'
          +   '<label><span>'+f1+'</span><input class="at-w" type="number" step="'+(art==='lauf'?'0.01':'0.5')+'" inputmode="decimal" value="'+(art!=='kg' && !+kgWert ? '' : kgWert)+'"></label>'
          +   '<label><span>'+f2+'</span><input class="at-r" type="number" step="1" inputmode="numeric" value="'+(art==='lauf' && !+(av[1].value||vor.r) ? '' : av[1].value||vor.r)+'"></label>'
          +   (istZeit(art) ? '<input class="at-rir" type="hidden">'
              : art==='lauf' ? '<label><span>Puls</span><input class="at-rir" type="number" step="1" inputmode="numeric" value="'+drittes+'"></label>'
              : '<div class="atf"><div class="atf-l"><span aria-hidden="true">RIR</span>'+hilfeBtn('rir')+'</div><input class="at-rir" aria-label="RIR, Wiederholungen in Reserve" type="number" step="1" min="0" max="'+RIR_MAX+'" inputmode="numeric" value="'+((av[2]&&av[2].value)||'')+'"></div>')
          + '</div>'
          + '<div class="atnow-a">'
          +   '<button class="ghost at-warm" aria-pressed="'+(akt.dataset.warm==='1')+'">'+(akt.dataset.warm==='1'?ic('ok'):'')+'Aufwärmsatz</button>'
          +   '<button class="at-ok">'+ic('ok')+'Satz fertig</button>'
          + '</div></div>'
        : edit || !rows.length ? '<p class="hint atfertig">'+(rows.length ? 'Tippe auf einen Satz, um ihn zu ändern.' : 'Noch kein Satz.')+'</p>'
        : '<div class="emptybox"><div class="eb-t">'+(fertig===gesamt ? 'Alle Sätze geschafft' : 'Übung abgeschlossen')+'</div><div class="eb-s">'+(fertig===gesamt ? 'Speichere die Einheit, dann siehst du dein Ergebnis.' : 'Weiter zur nächsten Übung.')+'</div></div>')
    + (danach ? '<div class="atsets"><p class="hint atdanach">Danach'+(!edit && l ? ', wie letztes Mal' : '')+'</p>'+danach+'</div>' : '')
    + '<button class="ghost tiny at-add" style="width:100%;margin-top:10px">'+ic('plus')+'Satz</button>'
    + (hinweis ? '' : merkFeld);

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
  q('.atmerk').oninput = async e=>{
    const t=e.target.value;
    if(t.trim()) db.exNotes[ex]=t; else delete db.exNotes[ex];
    await Store.save(db);
  };
  if(akt){
    q('.at-weg').onclick = ()=>{
      const eltern=akt.parentNode, danach=akt.nextSibling;
      akt.remove(); markUnsaved(); renderAT();
      toast('Satz entfernt', false, ()=>{ if(eltern.isConnected){ eltern.insertBefore(akt, danach); markUnsaved(); renderAT(); } });
    };
    q('.at-warm').onclick = ()=>{
      if(akt.dataset.warm==='1') delete akt.dataset.warm; else akt.dataset.warm='1';
      markUnsaved(); renderAT();
    };
    q('.at-ok').onclick = async ()=>{
      const w=num(q('.at-w').value), r=num(q('.at-r').value), ri=num(q('.at-rir').value);
      if((w==null && art==='kg') || !satzDa(art, w, r)){
        const leer=[q('.at-w'), q('.at-r')].filter(i=>i.value==='');
        leer.forEach(i=>{ i.classList.add('fehlt'); i.addEventListener('input', ()=>i.classList.remove('fehlt'), {once:true}); });
        if(leer[0]) leer[0].focus();
        toast({kg:'Gewicht und Wiederholungen', wdh:'Wiederholungen', zeit:'Sekunden', min:'Minuten', lauf:'Kilometer oder Minuten'}[art]+' eintragen'); return; }
      // Tippfehler wie 800 statt 80: nachfragen, wenn es weit ueber allem Bisherigen liegt
      if(art==='kg'){
        const bisher=Math.max(0, ...db.workouts.filter(x=>x.exercise===ex).flatMap(x=>x.sets.map(y=>+y.w||0)),
          ...rows.filter(x=>x.dataset.done==='1').map(x=>num(x.querySelector('input').value)||0));
        if((bisher ? w>bisher*1.5 && w-bisher>=20 : w>300)
          && !await askJa('Wirklich '+nf(w,2)+' kg?', bisher ? 'Bisher waren es höchstens '+nf(bisher,2)+' kg.' : 'Das ist sehr viel. Vielleicht ein Tippfehler?', 'Ja, stimmt')) return;
      }
      if((art==='kg' || art==='wdh') && r>100 && !await askJa('Wirklich '+nf(r,0)+' Wiederholungen?', 'Das ist sehr viel. Vielleicht ein Tippfehler?', 'Ja, stimmt')) return;
      // Anderes Gewicht als vorbelegt: gilt auch fuer die offenen Saetze, die gleich schwer geplant waren
      const vorW=num(av[0].value);
      if(!edit && art!=='lauf' && vorW!=null && w!=null && w!==vorW) rows.forEach(x=>{
        const f=x.querySelector('input');
        if(x!==akt && x.dataset.done!=='1' && x.dataset.warm===akt.dataset.warm && num(f.value)===vorW) f.value=q('.at-w').value;
      });
      av[0].value = q('.at-w').value || (art==='kg' ? '' : '0');
      av[1].value = q('.at-r').value || (art==='lauf' ? '0' : '');
      const [min3, max3] = art==='lauf' ? [30,250] : [0,RIR_MAX];
      if(av[2]) av[2].value = (ri!=null && ri>=min3 && ri<=max3) ? String(Math.round(ri)) : '';
      akt.dataset.done = '1';
      if(edit){ markUnsaved(); renderAT(); return; }
      markSet(); markUnsaved();
      if(akt.dataset.warm !== '1' && art!=='lauf') startRest(ex);   // nach Aufwärmsätzen keine volle Pause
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
    const v = rows[rows.length-1];
    addSetRow(b, v ? v.querySelector('input').value : '');
    markUnsaved(); renderAT();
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
    setzeUebung(b, n);
    if(editingSession) b.dataset.planned=''; else fillBlock(b);   // beim Bearbeiten bleiben die Saetze
    await Store.save(db);
  },
  async neu(){
    const n=await pickExercise(); if(!n) return;
    addBlock(n); atEx=atBlocks().length-1;
    await Store.save(db);
  },
  async weg(b){
    if(atBlocks().length===1){ toast('Die letzte Übung kannst du nicht entfernen'); return; }
    if(atRows(b).some(x=>x.dataset.done==='1') && !await askJa('Übung entfernen?', '„'+atName(b)+'“ wird mit allen Sätzen aus dieser Einheit entfernt.', 'Entfernen', true)) return;
    b.remove();
  },
  datum(){ atDatumOffen=true; },
  async pause(b){
    const ex=atName(b), v=await askText('Pause nach „'+ex+'“', String(restTargetFor(ex)), 'Sekunden', {mode:'numeric', hint:'20 bis 600 Sekunden. Leer lassen nimmt wieder die normale Pause.'});
    if(v===null) return;
    const sek=Math.round(num(v));
    db.exRest=db.exRest||{};
    if(!v.trim()) delete db.exRest[ex];
    else if(sek>=20 && sek<=600) db.exRest[ex]=sek;
    else { toast('Bitte 20 bis 600 Sekunden angeben'); return; }
    await Store.save(db);
  },
  async art(b){
    const ex=atName(b), wahl=Object.keys(ARTEN);
    const i=await askChoice('„'+ex+'“ messen in', ['Gewicht (kg × Wdh.)','Wiederholungen','Zeit in Sekunden','Zeit in Minuten','Strecke (km, Minuten)']);
    if(i===null || wahl[i]===artVon(ex)) return;
    if(!await darfUmstellen(ex, atRows(b).some(x=>x.dataset.done==='1'))) return;
    setzeArt(ex, wahl[i]); await Store.save(db); renderAll();
  },
  notiz(b){
    const q=x=>notizSheet.ov.querySelector(x);
    q('.nz-h').textContent=atName(b); q('#nzNotiz').value=b.querySelector('.note').value; q('#nzHinweis').value=db.exNotes[atName(b)]||'';
    q('.nz-ok').onclick=async()=>{
      const h=q('#nzHinweis').value.trim(), ex=atName(b);
      b.querySelector('.note').value=q('#nzNotiz').value.trim();
      if(h) db.exNotes[ex]=h; else delete db.exNotes[ex];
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
/* Seitlich wischen wechselt die Uebung: der Inhalt folgt dem Finger, gleitet hinaus und
   die Nachbaruebung von der anderen Seite herein. Kopf und Knoepfe bleiben stehen. */
{
  let g=null, lauf=[];
  const teile=()=>['.atzeile','.atex','.atbody'].map(s=>trainOv.querySelector(s));
  const schiebe=x=>teile().forEach(el=>el.style.transform=x?'translate3d('+x+'px,0,0)':'');
  const gleite=(von,bis,dauer)=>teile().map(el=>el.animate([{transform:'translate3d('+von+'px,0,0)'},{transform:'translate3d('+bis+'px,0,0)'}],
    {duration:matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : dauer, easing:'cubic-bezier(.2,.75,.25,1)', fill:'forwards'}));
  const raeume=()=>{ lauf.forEach(l=>{ l.onfinish=null; l.cancel(); }); lauf=[]; schiebe(0); };
  function lasseLos(abbruch){
    if(!g) return;
    const {fest, x, spur, breite}=g; g=null;
    if(!fest) return;
    const jetzt=performance.now(), p=spur.filter(q=>jetzt-q.t<100), a=p[0], b=p[p.length-1];
    const tempo = p.length>1 && b.t>a.t ? (b.x-a.x)/(b.t-a.t) : 0;    // Pixel je Millisekunde
    const dir = x<0 ? 1 : -1, vorwaerts=-tempo*dir, knopf=trainOv.querySelector(dir>0 ? '.atnext' : '.atprev');
    const wechsel = !abbruch && !knopf.disabled && (vorwaerts>.3 ? Math.abs(x)>12 : vorwaerts>-.3 && Math.abs(x)>Math.min(110, breite*.3));
    schiebe(0);
    if(!wechsel){ lauf=gleite(x, 0, 220); lauf[0].onfinish=raeume; return; }
    lauf=gleite(x, -dir*breite, 160);
    lauf[0].onfinish=()=>{ raeume(); knopf.click(); lauf=gleite(dir*breite, 0, 240); lauf[0].onfinish=raeume; };
  }
  trainOv.addEventListener('touchstart', e=>{
    if(g){ lasseLos(true); return; }
    const t=e.composedPath()[0], p=e.touches[0];
    if(e.touches.length>1 || p.clientX<24 || p.clientX>innerWidth-24) return;
    if(t===root.activeElement && t.matches('input,textarea,select')) return;
    if(t.closest('.atmenu,.athead,.atrest')) return;
    raeume();
    g={x0:p.clientX, y0:p.clientY, x:0, spur:[], breite:trainOv.querySelector('.atwrap').offsetWidth};
  }, {passive:true});
  trainOv.addEventListener('touchmove', e=>{
    if(!g) return;
    const p=e.touches[0];
    if(!g.fest){
      const dx=p.clientX-g.x0, dy=p.clientY-g.y0;
      if(Math.hypot(dx,dy)<8) return;
      if(Math.abs(dx)<1.3*Math.abs(dy)){ g=null; return; }     // senkrecht: normal scrollen
      g.fest=true; g.x0=p.clientX;
    }
    if(e.cancelable) e.preventDefault();
    const dx=p.clientX-g.x0, frei=!trainOv.querySelector(dx<0 ? '.atnext' : '.atprev').disabled;
    g.x = frei ? dx : dx*.22;                                  // am Ende nur zaeh nachgeben
    g.spur.push({t:performance.now(), x:p.clientX});
    schiebe(g.x);
  }, {passive:false});
  trainOv.addEventListener('touchend', ()=>lasseLos(false));
  trainOv.addEventListener('touchcancel', ()=>lasseLos(true));
}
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
  $('#wdate').value = TODAY;
  fillDaySel();
  endSession();
  markUnsaved(); renderTrainProgress(); renderResumeBar();
  if(!still) toast(warEdit ? 'Änderungen verworfen' : 'Training verworfen');
  return true;
}

let hx = null;   // laufendes Hyrox-Training
let lauf = null;   // laufender GPS-Lauf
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
    + '<p>'+(dayTyp(n.d)==='hyrox' ? 'Hyrox · '+tagUmfang(n.d) : n.d.ex.map(esc).join(' · '))+'</p>'
    + '<p class="heute-z">'+(heute ? esc(n.vorher.d.name)+' hast du heute schon trainiert.' : n.z ? 'Zuletzt '+vorTagen(n.z) : 'Noch nicht trainiert')+'</p>'
    + '<button class="heute-los">'+esc(n.d.name)+' starten</button>';
  el.querySelector('.heute-los').onclick=()=>startWithDay(n.d.id);
}
/* --- Einstieg --- */
// Beim Start zuerst den Trainingstag waehlen lassen — vorher landete man bei
// "Freies Training" sofort im Uebungspicker, ohne die Wahl gehabt zu haben.
// Erst "Heute dran" und die Art, dann was genau
const KACHELN = {kraft:['Kraft','Deine Krafttage'], ausdauer:['Cardio','Lauf, Rad und Co.'], hyrox:['Hyrox','Komplett, halb, eigene'], frei:['Frei','Übungen einzeln']};
function openStartPicker(art){
  const ov=$('#startOv'); if(!ov) return;
  const aktiv=aktiverPlan(), list=$('#startList');
  const plaene=[...(aktiv ? [aktiv] : []), ...db.splits.filter(s=>s!==aktiv)];
  const knopf=(attr,t,u='',marke='')=>'<button class="pickitem" '+attr+'><div class="li-t">'+t+marke+'</div>'+(u?'<div class="li-s">'+u+'</div>':'')+'</button>';
  const tage=k=>plaene.map(p=>{
    const l=p.days.filter(d=>dayTyp(d)===k);
    return l.length ? '<div class="pickgrp">'+esc(p.name)+'</div>'+l.map(d=>knopf('data-day="'+esc(d.id)+'"', esc(d.name), tagUmfang(d)+' · '+mitTage(tagZuletzt(d)))).join('') : '';
  }).join('');
  let html='', hint='';
  if(art){
    html='<button class="link zurueck" data-kachel="">'+ic('links')+'Zurück</button>';
    if(art==='kraft') html+=tage(art) || '<p class="hint">Noch kein Krafttag. Lege einen unter „Pläne“ an.</p>';
    else if(art==='ausdauer') html+=knopf('data-day="__lauf__"','Lauf starten','GPS, Karte und Kilometerzeiten')
      + tage(art) + '<div class="pickgrp">Von Hand eintragen</div>'+PA_AUSDAUER.filter(n=>n!=='Laufen').map(n=>knopf('data-hand="'+n+'"', n)).join('');
    else html+=knopf('data-schnell="16"','Hyrox komplett','8 × 1 km Laufen und 8 Stationen')+knopf('data-schnell="8"','Hyrox halb','4 × 1 km Laufen und die ersten 4 Stationen')+tage(art);
  } else {
    const n=aktiv ? naechsterTag(aktiv) : null;
    // Ganz am Anfang gibt es noch keinen Plan: die Vorlagen anbieten
    if(!allDays().length){
      hint='Noch kein Plan? Nimm eine Vorlage. Sie liegt danach unter „Pläne“ und lässt sich ändern.';
      const mehr=VORLAGEN.map((v,i)=>i && v.name!=='Hyrox' ? knopf('data-vorlage="'+i+'"', v.name, v.info) : '');
      html=empfohlenKarte()
        +'<details class="mehrvor"><summary>Andere Vorlagen</summary>'+mehr.join('')+'</details>';
    }
    if(n) html+='<button class="heute" data-day="'+esc(n.d.id)+'" style="--f:'+TYP_FARBE[dayTyp(n.d)]+'"><span class="heute-k">Heute dran</span><b>'+esc(n.d.name)+'</b><span class="li-s">'+esc(aktiv.name)+' · '+tagUmfang(n.d)+'</span><span class="heute-los">Starten</span></button>'
      + '<p class="hint" style="margin:14px 0 8px">Heute lieber was anderes?</p>';
    html+='<div class="kacheln4">'+Object.entries(KACHELN).filter(([k])=>k!=='kraft' || allDays().some(x=>dayTyp(x.day)==='kraft')).map(([k,[t,u]])=>'<button class="kachel4" '+(k==='frei' ? 'data-day="__free__"' : 'data-kachel="'+k+'"')+' style="--f:'+(TYP_FARBE[k]||'var(--ink-30)')+'"><b>'+t+'</b><span>'+u+'</span></button>').join('')+'</div>';
  }
  $('#startHint').textContent=art ? KACHELN[art][0] : hint;
  $('#startHint').style.display=art||hint ? '' : 'none';
  list.innerHTML=html;
  ov.querySelector('.picksheet').scrollTop=0;
  list.querySelectorAll('[data-kachel]').forEach(b=>b.onclick=()=>openStartPicker(b.dataset.kachel));
  list.querySelectorAll('[data-vorlage]').forEach(b=>b.onclick=async()=>{ await vorlageAnlegen(VORLAGEN[b.dataset.vorlage]); openStartPicker(); });
  list.querySelectorAll('[data-hand]').forEach(b=>b.onclick=()=>{ ov.style.display='none'; return laufHand(b.dataset.hand); });
  list.querySelectorAll('[data-schnell]').forEach(b=>b.onclick=()=>{
    ov.style.display='none';
    hyroxStart({name:b.textContent.startsWith('Hyrox halb') ? 'Hyrox halb' : 'Hyrox komplett', stationen:hyroxKomplett().slice(0, +b.dataset.schnell)});
  });
  list.querySelectorAll('[data-day]').forEach(b=>b.onclick=async()=>{
    ov.style.display='none';
    if(b.dataset.day==='__free__') await startFree();
    else if(b.dataset.day==='__lauf__') await startLauf();
    else await startWithDay(b.dataset.day);
  });
  ov.style.display='flex';
}
const startLauf = () => laufStart();
async function laufHand(name='Laufen'){
  $('#daySel').value = '';
  loadDay();
  addBlock(name); await Store.save(db);
  openAT();
}
async function startWithDay(dayId){
  const f=findDay(dayId);
  if(f && dayTyp(f.day)==='hyrox'){ hyroxStart(f.day); return; }
  if(f && f.day.ex.length===1 && f.day.ex[0]==='Laufen'){ laufStart(dayId); return; }
  tagTraining(dayId);
}
function tagTraining(dayId){
  $('#daySel').value = dayId;
  loadDay();
  if(!atBlocks().length){ toast('Dieser Trainingstag hat noch keine Übungen'); return; }
  openAT();
}
async function startFree(){
  $('#daySel').value = '';
  loadDay();
  const n = await pickExercise();
  if(!n) return;
  addBlock(n); await Store.save(db);
  openAT();
}
async function startTraining(){
  const nb = $$('nav button').find(b=>b.dataset.v==='log');
  if(nb) nb.click();
  zeigeLogSub('heute');
  // Laeuft schon etwas, wird nicht gefragt, sondern fortgesetzt.
  if(atBlocks().length){ openAT(); return; }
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
  if(hx && hx.start && !hx.pause && !document.hidden) return true;
  if(lauf && lauf.start && !lauf.pause && !document.hidden) return true;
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
// Ein Kaestchen je geplanter Einheit, in der Farbe ihrer Art. Mehr als geplant zaehlt nicht doppelt.
function wochenBalken(typen, ziel){
  const arten=Object.keys(TYPEN), n=k=>typen.filter(t=>t===k).length;
  const soll=arten.reduce((a,k)=>a+ziel[k],0), ist=arten.reduce((a,k)=>a+Math.min(n(k),ziel[k]),0);
  const voll=arten.flatMap(k=>Array(Math.min(n(k),ziel[k])).fill('<i style="background:'+TYP_FARBE[k]+'"></i>'));
  return '<div class="goal"><div class="goal-top"><div class="goal-t">Einheiten</div><div class="goal-v"><b>'+ist+'</b> / '+soll+(soll && ist>=soll?' '+ic('ok'):'')+'</div></div>'
    + '<div class="goal-seg" aria-hidden="true">'+voll.join('')+'<i></i>'.repeat(Math.max(0,soll-ist))+'</div>'
    + '<div class="goal-leg">'+arten.map(k=>'<span><i style="background:'+TYP_FARBE[k]+'"></i>'+TYPEN[k]+' '+n(k)+(ziel[k]?'/'+ziel[k]:'')+'</span>').join('')+'</div></div>';
}
function renderGoals(){
  const host = $('#goals');
  if(!host) return;
  const g = db.goals || DEFAULT_GOALS;
  const T = mittag;
  const _nd=new Date(); const _dow=(_nd.getDay()+6)%7;
  const _mon=new Date(_nd.getFullYear(),_nd.getMonth(),_nd.getDate()-_dow,0,0,0,0).getTime();
  const _sun=_mon+7*864e5;
  const inWeek = d => { const t=T(d); return t>=_mon && t<_sun; };
  // Einheiten (eindeutige Session-IDs mit Datum in den letzten 7 Tagen)
  const einheiten = {};
  for(const w of db.workouts){ if(inWeek(w.date)) (einheiten[einheitId(w)] = einheiten[einheitId(w)]||[]).push(w); }
  // Sätze pro Muskelgruppe in den letzten 7 Tagen
  const byG = {};
  for(const w of db.workouts){ if(inWeek(w.date)){ const grp = muscleOf(w.exercise); byG[grp] = (byG[grp]||0) + workSets(w).length; } }
  let html = wochenBalken(Object.values(einheiten).map(einheitTyp), {kraft:g.sessions, ausdauer:g.ausdauer||0, hyrox:g.hyrox||0});
  const da = GROUP_ORDER.filter(x=>byG[x] && x!=='Ausdauer'), voll = da.filter(x=>byG[x]>=g.setsPerMuscle).length;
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
  g+='<path d="'+smoothPath(co)+'" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>';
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
    cur.innerHTML='<line x1="'+cx+'" y1="'+r.PT+'" x2="'+cx+'" y2="'+(r.H-r.PB)+'" stroke="var(--ink-30)" stroke-width="1.5"/><circle cx="'+cx+'" cy="'+r.py[sel].toFixed(1)+'" r="8" fill="var(--ink)" stroke="var(--card)" stroke-width="3"/>';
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
  return '<svg class="mini" viewBox="0 0 '+w+' '+h+'" aria-hidden="true"><path d="'+smoothPath(pts.map(q=>[p+(q.x-x0)/dx*(w-2*p), h/2-(q.y-mitte)/sp*(h-2*p)]))+'" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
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
  const gegessen=b.filter(x=>x.date<TODAY && x.kcal!=null && frisch(x)), halb=halbeTage(gegessen);
  const kcAvg=mittel(gegessen.filter(x=>!halb.has(x)).map(x=>x.kcal));   // ohne den unfertigen heutigen Tag und halbe Tage
  // Derselbe Wert wie beim Kalorienziel; nur ohne genug aktuelle Messungen zaehlt der gewaehlte Zeitraum
  const maint=estimateMaintenance() ?? ((slope!=null && kcAvg!=null) ? kcAvg-slope*7700 : null);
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

  anLeer('koerper', [
    {id:'#c-weight', name:'Gewicht', wo:'koerper', da:wiegungen.length>0},
  ], db.body.some(x=>x.weight!=null),
  'Wiege dich ein paar Mal, dann siehst du hier deinen Verlauf.', 'Gewicht eintragen',
  ()=>{ showView('koerper'); const wb=$('.wadd'); if(wb) wb.click(); });
}

// Je Uebung zugeordnet: die Runde Rad nach dem Krafttraining steht unter Ausdauer
const analyseArt = w => w.stationen ? 'hyrox' : artVon(w.exercise)==='lauf' ? 'ausdauer' : 'kraft';
function anHyrox(inWin){
  const alle=db.workouts.filter(w=>w.stationen).sort((a,c)=>a.date<c.date?-1:a.date>c.date?1:0), laeufe=alle.filter(w=>inWin(w.date));
  const host=$('#anHyrox');
  if(!laeufe.length){
    host.innerHTML='<div class="card"><h2>'+(alle.length?'Nichts in diesem Zeitraum':'Noch kein Hyrox')+'</h2><p class="hint" style="margin:0">'+(alle.length?'Davor gibt es aber Durchgänge.':'Die Vorlage „Hyrox“ findest du unter „Training“ bei den Plänen.')+'</p></div>';
    return;
  }
  // Verglichen wird nur, was wie der letzte vollstaendige Durchgang aufgebaut ist
  const ganze=laeufe.filter(w=>!w.abbruch), letzter=ganze[ganze.length-1];
  const gleiche=letzter ? ganze.filter(w=>hyroxArt(w.stationen)===hyroxArt(letzter.stationen)) : [];
  host.innerHTML=(letzter ? '<div class="card"><h2>Gesamtzeit</h2>'
      + chart([{pts:gleiche.map(w=>({x:mittag(w.date), date:w.date, y:round(gesamtMs(w.stationen)/60000,2)})), color:'var(--ochre)', w:3.5, dots:3}], {name:'Gesamtzeit in Minuten'})
      + '<p class="legende">Minuten, nur Durchgänge mit denselben Stationen wie zuletzt.</p><div class="stats">'
      + kachel('Bestzeit', uhr(Math.min(...gleiche.map(w=>gesamtMs(w.stationen)))), 'im Zeitraum') + kachel('Zuletzt', uhr(gesamtMs(letzter.stationen)), fmtDate(letzter.date)) + '</div></div>'
      + '<div class="card"><h2>Stationen</h2><ol class="hx-liste">' + letzter.stationen.map((s,k)=>'<li><span>'+esc(s.n)+' <small>'+esc(stationZiel(s))+'</small></span><span>'+uhr(s.ms)+' <small>Best '+uhr(Math.min(...gleiche.map(w=>w.stationen[k].ms)))+'</small></span></li>').join('') + '</ol></div>' : '')
    + '<div class="card"><h2>Durchgänge</h2><ol class="hx-liste">' + [...laeufe].reverse().map(w=>'<li><span>'+esc(w.day||'Hyrox')+' <small>'+fmtDate(w.date)+'</small></span><span>'+uhr(gesamtMs(w.stationen))+(w.abbruch?' <small>abgebrochen</small>':'')+'</span></li>').join('') + '</ol></div>';
}
function anKraft(b, inWin, win){
  const hyrox=krArt==='hyrox', ausdauer=krArt==='ausdauer';
  $('#anHyrox').style.display=hyrox?'':'none';
  if(hyrox){
    $('#krListe').style.display=$('#krDetail').style.display='none';
    const leer=$('#v-an [data-sub=kraft] .anleer'); if(leer) leer.style.display='none';
    anHyrox(inWin); return;
  }
  const meine=db.workouts.filter(w=>analyseArt(w)===krArt);
  const T=mittag, wo=meine.filter(w=>inWin(w.date)).sort((a,c)=>a.date<c.date?-1:1);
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
    return '<li><button class="zeile" data-uebung="'+esc(ex)+'"><span class="zeile-m"><span class="li-t">'+esc(ex)+'</span><span class="li-s">'+(z.best>0 ? bestText(ex,z.best) : z.min ? nf(z.min,0)+' Min.' : 'ohne Gewicht')+'</span></span>'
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
  const tage=[...new Map(wo.map(w=>[einheitId(w), w.date])).values()].sort(), nSess=tage.length, verschieden=[...new Set(tage)];
  if(nSess){
    const erste=tage[0], letzte=tage[nSess-1], spanne=(T(letzte)-T(erste))/864e5+1;
    const vor=vorTagen(letzte), pausen=trainingPauses(win.from, win.to), pt=pausen.reduce((a,c)=>a+c.days,0);
    $('#i-woche').innerHTML=(spanne>=14 ? 'Im Schnitt <b>'+nf(nSess/(spanne/7),1)+' Einheiten pro Woche</b>, die letzte '+vor+'.' : '<b>'+anzahl(nSess,'Einheit','Einheiten')+'</b> im Zeitraum, die letzte '+vor+'.')
      + (pausen.length ? ' '+(pausen.length===1?'Eine Pause':pausen.length+' Pausen')+' mit '+(pausen.length===1?'':'zusammen ')+pt+' Tagen '+(pausen.length===1?'zählt':'zählen')+' dabei mit.' : '');
    const woche=new Map();
    for(const d=new Date(montagVon(erste)+'T12:00:00'), bis=T(montagVon(letzte)); d.getTime()<=bis+36e5; d.setDate(d.getDate()+7)) woche.set(iso(d),0);   // auch Wochen ohne Training
    const mass=ausdauer?'min':'vol', was=ausdauer?'Dauer pro Woche in Minuten':'Volumen pro Woche in kg';
    for(const w of wo){ const m=montagVon(w.date); woche.set(m,(woche.get(m)||0)+sessionStats(w)[mass]); }
    const wp=[...woche].map(([date,y])=>({date,y})), kw=wp.length>60?'monat':'woche';
    $('#c-vol').innerHTML=chart([{pts:buendel(wp,kw), color:'var(--vol)', type:'bar'}],{zero:true,h:150,name:was});
    $('#volLegende').textContent=was+(kw==='monat'?', im Schnitt je Monat':'');
    let pause=0; for(let i=1;i<verschieden.length;i++) pause=Math.max(pause,Math.round((T(verschieden[i])-T(verschieden[i-1]))/864e5));
    $('#consist').innerHTML=kachel(ausdauer?'Dauer ø':'Volumen ø', nf(mittel(wp.map(p=>p.y)),0), ausdauer?'Minuten pro Woche':'kg pro Woche')+kachel('Längster Abstand', pause||'–', pause===1?'Tag zwischen Einheiten':'Tage zwischen Einheiten');
  }

  // ---- Saetze pro Muskelgruppe und Woche ----
  const je={}; for(const w of wo){ const g=muscleOf(w.exercise); je[g]=(je[g]||0)+sessionStats(w).n; }
  const ziel=db.goals.setsPerMuscle||10;
  delete je.Ausdauer;
  if(nSess){
    const von=Math.max(win.from||0, T(tage[0])), wochen=Math.max(1,(Date.now()-von)/6048e5), max=Math.max(ziel,...Object.values(je).map(v=>v/wochen));
    $('#muscleHint').textContent='Arbeitssätze pro Woche im Schnitt. Dein Ziel sind '+ziel+' je Muskelgruppe.';
    $('#muscleBal').innerHTML=GROUP_ORDER.filter(g=>je[g]).map(g=>{ const v=je[g]/wochen;
      return '<div class="mbar"><div class="mbar-top"><span>'+g+'</span><span class="mbar-v">'+nf(v,1)+(nf(v,1)==='1'?' Satz':' Sätze')+'</span></div><div class="mbar-track"><i style="width:'+Math.round(v/max*100)+'%"></i></div></div>'; }).join('');
  }

  // ---- Schlaf und Tagesform neben der Kraft ----
  const fv=formVergleich(wo);
  $('#i-form').innerHTML = fv.length
    ? fv.map(x=>(x.k==='schlaf'?'Nach gutem Schlaf':'Bei guter Tagesform')+' warst du <b>'+(Math.abs(x.diff)<1 ? 'gleich stark' : nf(Math.abs(x.diff),1)+' % '+(x.diff>0?'stärker':'schwächer'))+'</b> als an schlechten Tagen.').join('<br>')
    : 'Tippe unter „Körper“ Schlaf und Tagesform an. Ab je drei Trainingstagen mit guten (4–5) und schlechten (1–2) Werten siehst du hier den Unterschied.';

  // ---- Rekorde ----
  const bestBy={}, prLog=[];
  for(const w of [...meine].sort((a,c)=>a.date<c.date?-1:1)){ const e=sessionStats(w).best; if(e>(bestBy[w.exercise]||0)+1e-9){ if(inWin(w.date)) prLog.push({date:w.date,ex:w.exercise,e}); bestBy[w.exercise]=e; } }
  prLog.reverse();
  $('#prlog').innerHTML = prLog.length ? (prAlle?prLog:prLog.slice(0,5)).map(p=>`<li><div class="li-main"><div class="li-t">${esc(p.ex)}</div><div class="li-s">${bestText(p.ex,p.e)}</div></div><div class="li-d">${fmtDate(p.date)}</div></li>`).join('')
    + (prLog.length>5 ? '<li class="li-mehr"><button class="more" aria-expanded="'+prAlle+'">'+(prAlle?'Weniger anzeigen':'Alle '+prLog.length+' anzeigen')+'</button></li>' : '')
    : '<div class="emptybox"><div class="eb-t">Keine neuen Rekorde</div><div class="eb-s">Ein Rekord entsteht, wenn du bei einer Übung deinen bisherigen Bestwert übertriffst.</div></div>';
  { const mb=$('#prlog .more'); if(mb) mb.onclick=()=>{ prAlle=!prAlle; renderAnalysis(); }; }

  anLeer('kraft', ['#exUebersicht','#c-vol','#muscleBal','#i-form','#prlog'].map(id=>({id, da:nSess>0})), meine.length>0,
    ausdauer ? 'Nach deinem ersten Lauf oder deiner ersten Radfahrt siehst du hier Strecke, Dauer und Rekorde.' : 'Nach deinem ersten Training siehst du hier Kraft, Volumen und Rekorde.',
    ausdauer ? 'Lauf starten' : 'Training starten', ausdauer ? async()=>{ showView('log'); zeigeLogSub('heute'); if(!atBlocks().length) await startLauf(); else openAT(); } : startTraining);
  // Muskelgruppen, Kraftvergleich und die Volumen-Erklaerung gibt es nur bei Kraft
  if(ausdauer) for(const id of ['#muscleBal','#i-form']) $(id).closest('.card').style.display='none';
  $('#v-an [data-term=volumen]').style.display=ausdauer?'none':'';
}

function anUebung(ex, p, b){
  const T=mittag, art=artVon(ex), plus=kraftPlus(p), mitKg=p.some(x=>x.best>0), k=korn(p.map(x=>x.date));
  const was={kg:'Geschätztes Höchstgewicht (e1RM) in kg', wdh:'Meiste Wiederholungen in einem Satz', zeit:'Längste Zeit in Sekunden', min:'Längste Zeit in Minuten', lauf:'Längste Strecke in km'}[art];
  $('#exTitel').textContent=ex||'Keine Übung';
  $('#i-str').innerHTML = !p.length ? 'Im gewählten Zeitraum gibt es keine Einheit mit dieser Übung.'
    : !mitKg ? 'Für diese Übung ist noch kein vergleichbarer Wert eingetragen.'
    : plus==null ? (p.length===1?'Erst eine Einheit':'Erst zwei Einheiten')+' im Zeitraum. Ab drei siehst du hier, ob du stärker wirst.'
    : (plus>1?(art==='lauf'?'Du schaffst mehr: ':'Du wirst stärker: '):plus<-1?'Dein Bestwert geht zurück: ':'Dein Bestwert ist gehalten: ')+'<b>'+nfs(plus,1)+' %</b> über '+p.length+' Einheiten.'+(plus<-1?' Achte auf Erholung und Volumen.':'');
  let best=0;
  const e1=buendel(p.map(x=>({date:x.date,y:x.best})),k,'max').map(x=>{ const pr=x.y>best+1e-9; best=Math.max(best,x.y); return {...x,pr}; });
  // Bei vielen Punkten nur den Bestwert markieren, sonst verdecken die Markierungen die Kurve
  const viele=e1.length>14, top=e1.findIndex(x=>x.y===best);
  if(viele) e1.forEach((x,i)=>{ x.pr=i===top; });
  $('#strLegende').textContent=was+(k==='tag'?'':k==='woche'?', bester Wert je Woche':', bester Wert je Monat')+'. '+(viele?'Der große Punkt ist dein Bestwert.':'Ein großer Punkt ist ein neuer Bestwert.');
  $('#c-str').innerHTML = mitKg ? chart([{pts:e1, color:'var(--ink)', w:3.5, dots:e1.length<=14?3:0, prs:true}], {name:was}) : '';
  $('#strLegende').style.display=mitKg?'':'none';
  $('#exStats').innerHTML = mitKg ? (art==='kg' ? kachel('Bestes e1RM', nf(best,1), 'kg im Zeitraum') : kachel('Bestwert', bestText(ex,best), 'im Zeitraum'))+kachel('Einheiten', p.length, 'zuletzt '+vorTagen(p[p.length-1].date)) : '';
  // Volumen: eigenes Diagramm statt zweiter Achse. Ausdauer zeigt dort die Dauer.
  const mass = art==='lauf' ? 'min' : 'vol', einheit = art==='lauf' ? 'Dauer pro Einheit in Minuten' : 'Volumen pro Einheit in kg';
  const mitVol = p.some(x=>x[mass]>0);
  $('#exVolCard').style.display=mitVol?'':'none';
  $('#exVolCard h2').textContent = art==='lauf' ? 'Dauer' : 'Volumen';
  $('#c-exvol').innerHTML = mitVol ? chart([{pts:buendel(p.map(x=>({date:x.date,y:x[mass]})),k), color:'var(--vol)', type:'bar'}],{zero:true,h:150,name:einheit}) : '';
  $('#exVolLegende').textContent=einheit+(k==='tag'?'':', '+kornWort(k));

  // Kraft und Koerpergewicht
  const gewogen=b.filter(x=>x.weight!=null).map(x=>({t:T(x.date), w:x.weight}));
  const bwAt=d=>{   // naechstgelegene Wiegung, hoechstens 5 Tage entfernt
    const t=T(d); let g0=null, bd=Infinity;
    for(const g of gewogen){ const a=Math.abs(g.t-t); if(a<bd){ bd=a; g0=g; } }
    return g0 && bd<=5*864e5 ? g0.w : null;
  };
  const rel=mitKg && art==='kg' ? p.map(x=>({date:x.date, e:x.best, w:bwAt(x.date)})).filter(x=>x.w!=null && x.e>0) : [];
  $('#relCard').style.display=rel.length>=2?'':'none';
  if(rel.length<2) return;
  const A=rel[0], L=rel[rel.length-1], dW=(L.w/A.w-1)*100, dE=(L.e/A.e-1)*100, dR=((L.e/L.w)/(A.e/A.w)-1)*100;
  $('#i-rel').innerHTML='<b>'+kraftLesart(dW,dE,rel.length,(T(L.date)-T(A.date))/864e5)+'.</b> Pro Kilo Körpergewicht bist du '+(Math.abs(dR)<1 ? 'gleich stark geblieben.' : nf(Math.abs(dR),1)+' % '+(dR>0?'stärker':'schwächer')+' geworden.');
  $('#c-rel').innerHTML=chart([
    {pts:buendel(rel.map(x=>({date:x.date,y:(x.w/A.w-1)*100})),k), color:'var(--blue)', w:3.5},
    {pts:buendel(rel.map(x=>({date:x.date,y:(x.e/A.e-1)*100})),k), color:'var(--accent)', w:3.5},
  ], {name:'Veränderung von Kraft und Körpergewicht in Prozent'});
}

function anErnaehrung(b, win){
  const T=mittag, kt=calorieTarget().kcal || db.goals.kcalTarget || null;
  const roh=b.filter(x=>x.kcal!=null), halb=halbeTage(roh.filter(x=>x.date<TODAY));
  const alle=roh.map(x=>({date:x.date,y:x.kcal})), fertig=roh.filter(x=>x.date<TODAY && !halb.has(x)).map(x=>({date:x.date,y:x.kcal})), k=korn(alle.map(x=>x.date));
  // Der heutige Tag ist noch nicht zu Ende und zaehlt deshalb nicht als verfehlt
  let drin=0, drueber=0, drunter=0;
  if(kt) for(const x of fertig){ const d=x.y-kt; if(Math.abs(d)<=kt*0.07) drin++; else if(d>0) drueber++; else drunter++; }
  const abstand = fertig.length ? Math.round(mittel(fertig.map(x=>x.y))-kt) : 0;
  $('#i-kcal').innerHTML = !kt ? 'Leg ein Kalorienziel fest, dann siehst du hier, wie oft du es triffst.'
    : !fertig.length ? 'Ab morgen siehst du hier, wie oft du dein Ziel triffst.'
    : drin<fertig.length/2 && Math.abs(abstand)>kt*0.07 ? 'Im Schnitt liegst du <b>'+nf(Math.abs(abstand),0)+' kcal '+(abstand<0?'unter':'über')+'</b> deinem Ziel von '+nf(kt,0)+' kcal.'
    : 'Du triffst dein Ziel von '+nf(kt,0)+' kcal an <b>'+Math.round(drin/fertig.length*100)+' % der Tage</b>. Bis zu 7 % daneben zählt als Treffer.';
  const bk=buendel(alle,k);
  $('#c-kcaltarget').innerHTML = alle.length ? chart([{pts:bk, color:'var(--vol)', type:'bar'}].concat(kt&&bk.length>1?[{pts:[bk[0],bk[bk.length-1]].map(p=>({x:p.x,y:kt})), color:'var(--ink)', w:3, dash:true}]:[]), {zero:true, name:'Kalorien, '+kornWort(k)}) : '';
  const seit=win.from!=null ? win.from : alle.length ? T(alle[0].date) : 0, moeglich=Math.max(alle.length, Math.round((T(TODAY)-seit)/864e5)+(win.from!=null?0:1));
  $('#kcalCoverage').textContent=(kornWort(k)+(kt&&bk.length>1?', gepunktet dein Ziel':''))+'. Eingetragen an '+alle.length+' von '+anzahl(moeglich,'Tag','Tagen')+'.'
    + (halb.size ? ' '+anzahl(halb.size,'halb eingetragener Tag zählt','halb eingetragene Tage zählen')+' beim Ziel nicht mit.' : '');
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
  for(const w of db.workouts) (n[w.exercise]=n[w.exercise]||new Set()).add(einheitId(w));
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
          +'<div class="li-d">'+anlBtn(e)+'<button class="exmenu" data-exmenu="'+esc(e)+'" aria-label="'+esc(e)+' bearbeiten">'+ic('mehr')+'</button></div></li>';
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
    const tage = db.lastExport ? daysAgo(db.lastExport) : null;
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
  const erster=[...db.workouts, ...db.body].map(x=>x.date).filter(Boolean).sort()[0];
  let spaeter=null; try{ spaeter=localStorage.getItem(BACKUP_KEY); }catch(e){}
  const faellig = erster && (db.lastExport ? daysAgo(db.lastExport)>=30 : daysAgo(erster)>=7);
  if(!faellig || (spaeter && daysAgo(spaeter)<7)){ host.innerHTML=''; return; }
  host.innerHTML='<div class="card backupkarte"><p>'+(db.lastExport
      ? 'Dein letztes Backup ist '+daysAgo(db.lastExport)+' Tage alt.' : 'Du hast noch kein Backup. Alle Daten liegen nur auf diesem Gerät.')+'</p>'
    + '<div class="row"><button class="ghost tiny" id="backupSpaeter">Später</button><button class="tiny" id="backupJetzt">Jetzt sichern</button></div></div>';
  $('#backupJetzt').onclick=()=>$('#expJson').click();
  $('#backupSpaeter').onclick=()=>{ try{ localStorage.setItem(BACKUP_KEY, TODAY); }catch(e){} host.innerHTML=''; };
}

/* ---------------- Sicherung ---------------- */
function dl(name, text, type='application/json'){
  const b = new Blob([text],{type}); const u = URL.createObjectURL(b);
  const a = document.createElement('a'); a.href=u; a.download=name; a.click(); URL.revokeObjectURL(u);
}
// Das Teilen-Menue meldet einen Abbruch, ein Download nicht. Deshalb wird dort nachgefragt.
async function sichere(name, text){
  const f = new File([text], name, {type:'application/json'});
  if(navigator.canShare && navigator.canShare({files:[f]})){
    try{ await navigator.share({files:[f]}); return true; }
    catch(e){ if(e && e.name==='AbortError') return false; }
  }
  dl(name, text);
  return askJa('Backup gespeichert?', 'Schau nach, ob „'+name+'“ in deinen Dateien liegt. Nur damit bekommst du deine Daten zurück.', 'Ja, gespeichert');
}
$('#expJson').onclick = async ()=>{
  const text = JSON.stringify({...db, lastExport:TODAY},null,1);
  if(!await sichere(`logbuch-${TODAY}.json`, text)){ toast('Backup nicht gesichert'); return; }
  db.lastExport = TODAY;                 // fuer die Erinnerung auf der Daten-Seite
  await Store.save(db); renderDataStats(); toast('Backup gesichert');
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
    // Backup von frueher ohne Design: Aussehen bleibt, wie es gerade ist
    if(!db.ui.design) db.ui = {...db.ui, theme:alt.ui.theme, design:alt.ui.design};
    // Erst anzeigen, dann speichern: scheitert die Anzeige, bleibt der alte Stand.
    try{ applyTheme(); renderAll(); renderAnalysis(); }
    catch(err){ db = alt; applyTheme(); renderAll(); throw err; }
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
           + MS.map(k=>'umfang_'+k+'_cm').join(';') + ';notiz;schlaf;tagesform;kreatin'];
  for(const w of [...db.workouts].sort((x,y)=>x.date<y.date?-1:1)){
    const st = sessionStats(w);
    const rirs = w.sets.filter(x=>x.rir!=null).map(x=>x.rir);
    a.push([w.date,'training',w.day||'',c(w.exercise),
            w.sets.map(x=>(x.warm?'W':'')+x.w+'x'+x.r+(x.rir!=null?'@'+x.rir:'')).join(' '),
            round(st.vol,0),round(st.best,1),'','','','','','','','','','',
            rirs.length?round(rirs.reduce((p,q)=>p+q,0)/rirs.length,1):'',
            w.sets.filter(x=>x.warm).length,
            ...MS.map(()=>''), c(w.note),'','',''].join(';'));
  }
  for(const b of bodySorted()){
    a.push([b.date,'koerper','','','','','',b.weight??'',b.steps??'',b.kcal??'',b.protein??'',
            b.fat??'',b.carbs??'','','','',b.water??'','','',
            ...MS.map(k=>(b.meas&&b.meas[k]!=null)?b.meas[k]:''), c(b.note), b.schlaf??'', b.form??'', b.kreatin?'ja':''].join(';'));
    for(const m of (b.meals||[])){
      a.push([b.date,'mahlzeit',c(m.name),c(m.pname||m.text),'','','','','',m.kcal??'',m.protein??'',
              m.fat??'',m.carbs??'',m.salt??'',m.fiber??'',m.g??'','','','',
              ...MS.map(()=>''), '','','',''].join(';'));
    }
  }
  dl(`logbuch-${TODAY}.csv`, a.join('\n'), 'text/csv');
};
$('#wipe').onclick = async ()=>{
  if(!await askJa('Alles löschen?', 'Alle Trainings-, Plan- und Körperdaten werden gelöscht. Ohne Backup sind sie endgültig weg.', 'Alles löschen', true)) return;
  db = {...freshDb(), ui:{theme:db.ui.theme, design:db.ui.design}};   // das Aussehen gehoert nicht zu den Daten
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
  $('#gSess').value=db.goals.sessions; $('#gAusdauer').value=db.goals.ausdauer; $('#gHyrox').value=db.goals.hyrox; $('#gSets').value=db.goals.setsPerMuscle;
  ov.style.display='flex';
  ov.querySelector('.picksheet').scrollTop=0;
  if(training===true) $('#goalTrain').scrollIntoView({block:'end'});
}
for(const [id,k,min,max] of [['#gSess','sessions',0,21],['#gAusdauer','ausdauer',0,21],['#gHyrox','hyrox',0,21],['#gSets','setsPerMuscle',1,99]]) $(id).addEventListener('change', async e=>{
  const n=num(e.target.value), v=Math.round(n);
  if(n==null || v<min || v>max){ e.target.value=db.goals[k]; toast('Zahl von '+min+' bis '+max+' angeben'); return; }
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
    for(const w of e.ws){ const k = einheitId(w); (groups[k]=groups[k]||[]).push(w); }
    for(const g of Object.values(groups)){
      const key = g[0].sessionId||g[0].id;
      const byGroup = {};
      for(const w of g){ const grp = muscleOf(w.exercise); byGroup[grp] = (byGroup[grp]||0) + w.sets.length; }
      const grpStr = Object.entries(byGroup).map(([k,v])=>`${k} ${v} ${v===1?'Satz':'Sätze'}`).join(' · ');
      html += `<div class="cal-sec"><div class="cal-kopf"><div class="cal-sec-t">Training — ${g[0].day?esc(g[0].day):'Freies Training'}</div>${menuBtn(key)}</div>`
        + `<div class="li-s" style="color:var(--ink-60)">${grpStr}</div>`
        + g.map(w=>{
            if(w.stationen) return `<div class="li-s">${esc(hyroxText(w))}</div>`;
            if(w.lauf) return `<div class="li-s">Laufen: ${esc(saetzeText(w.sets, w.exercise))} <button class="link" data-strecke="${esc(w.id)}">Strecke ansehen</button></div>`;
            const st = sessionStats(w);
            return `<div class="li-s">${esc(w.exercise)}${w.swapped?` <span style="color:var(--ochre)">(statt ${esc(w.swapped)})</span>`:''}: ${artVon(w.exercise)==='kg' ? w.sets.map(x=>`${komma(x.w)}×${x.r}`).join(' ')+' — e1RM '+nf(st.best,1) : saetzeText(w.sets, w.exercise)}${w.note?` — „${esc(w.note)}“`:''}</div>`;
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
      b.kreatin ? 'Kreatin' : null,
      b.schlaf ? 'Schlaf '+b.schlaf+'/5' : null,
      b.form ? 'Form '+b.form+'/5' : null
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
let anSubActive='koerper', krArt='kraft';
$$('#krArt button').forEach(b=>b.onclick=()=>{ krArt=b.dataset.k; anDetail=false; anExAlle=false; prAlle=false; $$('#krArt button').forEach(x=>x.setAttribute('aria-pressed', String(x===b))); renderAnalysis(); });
{ const seg=$('#anSub'); if(seg) seg.querySelectorAll('button').forEach(b=>b.onclick=()=>{ anSubActive=b.dataset.s; seg.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed', String(x.dataset.s===anSubActive))); $$('#v-an .ansub').forEach(v=>v.style.display = v.dataset.sub===anSubActive?'block':'none'); window.scrollTo(0,0); }); }
{ const _wm=$('#wlistMore'); if(_wm) _wm.onclick=()=>{ wlistLimit = wlistLimit>=new Set(db.workouts.map(w=>einheitId(w))).size ? 5 : wlistLimit+10; renderWList(); }; }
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
const jaOv=document.createElement('div'); jaOv.className='pickov ueber frage'; jaOv.style.display='none';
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
const choiceOv=document.createElement('div'); choiceOv.className='pickov ueber'; choiceOv.style.display='none';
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
// Alte Zahlen werden nach dem Umstellen anders gelesen, deshalb vorher fragen
async function darfUmstellen(ex, begonnen){
  if(!begonnen && !db.workouts.some(w=>w.exercise===ex)) return true;
  return askJa('Messart ändern?', 'Bisherige Einträge zu „'+ex+'“ werden danach anders gelesen, zum Beispiel Wiederholungen als Sekunden. Gelöscht wird nichts.', 'Ändern');
}
function applyExerciseRename(oldName, name){
  if(!name || name===oldName) return false;
  const art = artVon(oldName);   // vor dem Umzug merken, der neue Name koennte etwas anderes vorschlagen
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
  delete db.exArt[oldName]; if(!merged) setzeArt(name, art);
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
  <label class="f" style="margin-top:12px">Gemessen in</label>
  <div class="pickchips exed-arten"></div>
  <div class="pickchips exed-zeit" style="margin-top:8px"></div>
  <p class="hint exed-info"></p>
  <button class="exed-save" style="width:100%;margin-top:14px">Speichern</button>
  <button class="link warn exed-del" style="width:100%;margin-top:10px;text-align:center">Übung löschen</button>
  <button class="link exed-close" style="width:100%;margin-top:2px;text-align:center">Abbrechen</button>
</div>`;
root.appendChild(exEdOv);
let _exEdName=null,_exEdGrp=null,_exEdRes=null,_exEdFest=false;   // _exEdFest: Gruppe selbst gewaehlt, nicht mehr raten
let _exEdArt='kg', _exEdArtFest=false;   // selbst gewaehlt, nicht mehr vorschlagen
function _exEdRaten(){ if(!_exEdArtFest) _exEdArt=artVorschlag(exEdOv.querySelector('.exed-name').value, _exEdGrp); _exEdRenderArten(); }
function _exEdRenderArten(){
  const chip=(a,text,an)=>'<button class="chip'+(an?' on':'')+'" aria-pressed="'+an+'" data-art="'+a+'">'+text+'</button>';
  exEdOv.querySelector('.exed-arten').innerHTML=chip('kg','Gewicht',_exEdArt==='kg')+chip('wdh','Wiederholungen',_exEdArt==='wdh')
    +chip(_exEdArt==='min'?'min':'zeit','Zeit',istZeit(_exEdArt))+chip('lauf','Strecke',_exEdArt==='lauf');
  exEdOv.querySelector('.exed-zeit').innerHTML=istZeit(_exEdArt) ? chip('zeit','Sekunden',_exEdArt==='zeit')+chip('min','Minuten',_exEdArt==='min') : '';
  exEdOv.querySelectorAll('[data-art]').forEach(c=>c.onclick=()=>{ _exEdArt=c.dataset.art; _exEdArtFest=true; _exEdRenderArten(); });
}
function _exEdRenderGroups(){
  exEdOv.querySelector('.exed-groups').innerHTML=GROUP_ORDER.map(g=>'<button class="chip'+(g===_exEdGrp?' on':'')+'" data-g="'+esc(g)+'">'+esc(g)+'</button>').join('');
  exEdOv.querySelectorAll('.exed-groups .chip').forEach(c=>c.onclick=()=>{ _exEdGrp=c.dataset.g; _exEdFest=true; _exEdRenderGroups(); _exEdRaten(); });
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
  _exEdArtFest=!neu && db.exArt[name]!=null; _exEdArt=neu ? artVorschlag(vorschlag, _exEdGrp) : artVon(name); _exEdRenderArten();
  const used=db.workouts.filter(w=>w.exercise===name).length;
  exEdOv.querySelector('.exed-info').textContent = neu ? 'Die Muskelgruppe schlägt die App nach dem Namen vor. Du kannst sie ändern.' : used ? 'Umbenennen gilt auch für alle bisherigen Einheiten.' : KAT_GRUPPE[name] ? 'Diese Übung gehört zum mitgelieferten Katalog.' : 'Diese Übung wurde noch nicht benutzt.';
  exEdOv.querySelector('.exed-del').style.display = neu || used || KAT_GRUPPE[name] ? 'none':'block';
  exEdOv.style.display='flex';
  setTimeout(()=>{ try{ exEdOv.querySelector('.exed-name').focus(); }catch(e){} },60);
}
exEdOv.querySelector('.exed-close').onclick=()=>_exEdClose();
exEdOv.querySelector('.exed-name').addEventListener('input', e=>{ if(!_exEdFest){ _exEdGrp=muscleGuess(e.target.value); _exEdRenderGroups(); } if(_exEdName==null) _exEdRaten(); });
exEdOv.addEventListener('click',e=>{ if(e.target===exEdOv) _exEdClose(); });
exEdOv.querySelector('.exed-save').onclick=async()=>{
  const old=_exEdName, nm=(exEdOv.querySelector('.exed-name').value||'').trim();
  if(!old){
    if(!nm){ toast('Bitte einen Namen eingeben'); return; }
    const da=alleUebungen().find(e=>e.toLowerCase()===nm.toLowerCase());
    ensureEx(da||nm);
    if(!da){ db.exGroups[nm]=_exEdGrp||'Sonstige'; setzeArt(nm, _exEdArt); }
    await Store.save(db); renderExList();
    _exEdClose(da||nm);
    toast(da ? da+' gibt es schon' : 'Übung angelegt');
    return;
  }
  if(_exEdArt!==artVon(old) && !await darfUmstellen(old)) return;
  let merged=false, final=old;
  if(nm && nm!==old){ merged=applyExerciseRename(old,nm); final=nm; }
  if(_exEdGrp) db.exGroups[final]=_exEdGrp;
  if(!merged) setzeArt(final, _exEdArt);
  await Store.save(db); renderAll(); _exEdClose();
  toast(merged? ('Zusammengeführt mit '+final) : 'Gespeichert');
};
exEdOv.querySelector('.exed-del').onclick=async()=>{
  const name=_exEdName; if(!name) return;
  db.exercises=db.exercises.filter(e=>e!==name);
  delete db.exGroups[name]; delete db.exArt[name]; if(db.exNotes) delete db.exNotes[name];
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
  renderWater(); renderForm(); renderDayNote(); renderIntro();
  renderTrainProgress();
}

/* ---------------- PWA & Tagesziele ---------------- */
const ICON180='data:image/png;base64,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';
const ICON512='data:image/png;base64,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';
function setupPWA(){
  const head=document.head;
  const has=sel=>head.querySelector(sel);
  const meta=(n,c)=>{ if(!has('meta[name="'+n+'"]')){ const m=document.createElement('meta'); m.name=n; m.content=c; head.appendChild(m); } };
  const link=(rel,href)=>{ const l=document.createElement('link'); l.rel=rel; l.href=href; head.appendChild(l); };
  meta('theme-color', seitenfarbe());
  // Kein Zoomen, weder per Doppeltipp noch mit zwei Fingern. Safari ueberhoert
  // user-scalable=no teilweise, deshalb zusaetzlich touch-action und gesturestart.
  meta('viewport', '');
  head.querySelector('meta[name=viewport]').content = 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover';
  document.documentElement.style.touchAction = 'pan-x pan-y';
  document.addEventListener('gesturestart', e=>e.preventDefault(), {passive:false});
  meta('apple-mobile-web-app-capable','yes');
  meta('apple-mobile-web-app-status-bar-style','black-translucent');
  meta('apple-mobile-web-app-title','Logbuch');
  if(!has('link[rel="apple-touch-icon"]')) link('apple-touch-icon', ICON180);
  if(!has('link[rel="icon"][href^="data:image/png"]')) link('icon', ICON512);
  try{
    const manifest={name:'Logbuch',short_name:'Logbuch',start_url:'.',scope:'.',display:'standalone',background_color:seitenfarbe(),theme_color:seitenfarbe(),icons:[{src:ICON512,sizes:'512x512',type:'image/png',purpose:'any maskable'},{src:ICON180,sizes:'180x180',type:'image/png'}]};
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
  const nimmt=(db.body||[]).some(b=>b.kreatin);
  host.innerHTML =
      '<div class="drow-h"><h2>Wasser</h2>'
    +   '<span class="dh-v">'+dec1(ml/1000)+' / '+dec1(t/1000)+' l</span></div>'
    + '<div class="goal-bar"><i class="'+(ml>=t?'done':'')+'" style="width:'+pct+'%;background:var(--blue)"></i></div>'
    + '<div class="dchips">'
    +   [250,500,750].map(v=>'<button class="dchip" data-w="'+v+'">+'+v+'</button>').join('')
    +   '<button class="dchip" data-w="-250"'+(ml?'':' disabled')+'>−250</button>'
    + '</div>'
    + (e.kreatin || !nimmt ? '<button class="ghost tiny" id="kreatin" aria-pressed="'+!!e.kreatin+'" style="width:100%;margin-top:10px">'+(e.kreatin ? ic('ok')+'Kreatin genommen' : 'Kreatin abhaken')+'</button>' : '');
  const oben=$('#kreatinCard');
  oben.style.display = nimmt && !e.kreatin ? '' : 'none';
  oben.innerHTML = nimmt && !e.kreatin ? '<button id="kreatin" aria-pressed="false">Kreatin abhaken</button>' : '';
  host.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>addWater(+b.dataset.w));
  $('#kreatin').onclick=async()=>{ const t=dayEntry(d,true); if(t.kreatin) delete t.kreatin; else t.kreatin=true; await Store.save(db); renderWater(); renderDataStats(); };
}

/* ---------------- Schlaf und Tagesform ---------------- */
const FORM_FELDER = [['schlaf','Schlaf'],['form','Tagesform']];
function renderForm(){
  const host=$('#formHost'); if(!host) return;
  const d=$('#bdate').value||TODAY, e=dayEntry(d)||{};
  host.innerHTML = FORM_FELDER.map(([k,l])=>'<div class="profrow"><span class="proflab" style="flex:1">'+l+'</span><div class="phaseseg" role="group" aria-label="'+l+', 1 schlecht bis 5 sehr gut">'
    + [1,2,3,4,5].map(v=>'<button data-k="'+k+'" data-v="'+v+'" aria-pressed="'+(e[k]===v)+'">'+v+'</button>').join('')+'</div></div>').join('')
    + '<p class="hint" style="margin:0 0 12px">1 schlecht, 5 sehr gut</p>';
  host.querySelectorAll('button').forEach(b=>b.onclick=async()=>{
    const t=dayEntry(d,true), k=b.dataset.k, v=+b.dataset.v;
    if(t[k]===v) delete t[k]; else t[k]=v;
    await Store.save(db); renderForm(); renderDataStats();
  });
}
// Bestwert jeder Einheit im Verhaeltnis zum eigenen Schnitt der Uebung, getrennt nach guten und schlechten Tagen
function formVergleich(wo){
  const jeUeb=new Map(), tage=new Map(db.body.map(x=>[x.date,x]));
  for(const w of wo){ const v=sessionStats(w).best; if(v>0){ if(!jeUeb.has(w.exercise)) jeUeb.set(w.exercise,[]); jeUeb.get(w.exercise).push({date:w.date, v}); } }
  const rel=[];
  for(const p of jeUeb.values()) if(p.length>1){ const m=mittel(p.map(x=>x.v)); for(const x of p) rel.push({date:x.date, r:x.v/m}); }
  return FORM_FELDER.map(([k,l])=>{
    const je=(ok)=>{ const m=new Map(); for(const x of rel){ const v=(tage.get(x.date)||{})[k]; if(v!=null && ok(v)){ if(!m.has(x.date)) m.set(x.date,[]); m.get(x.date).push(x.r); } } return [...m.values()].map(mittel); };
    const gut=je(v=>v>=4), schlecht=je(v=>v<=2);
    return gut.length>=3 && schlecht.length>=3 ? {k, l, diff:(mittel(gut)/mittel(schlecht)-1)*100} : null;
  }).filter(Boolean);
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
  const T=mittag;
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

/* ---------------- Aussehen: Design und Hell / Dunkel ---------------- */
const THEMES = ['auto','light','dark'];
function currentTheme(){ const t=(db.ui||{}).theme; return THEMES.includes(t) ? t : 'dark'; }
function currentDesign(){ const d=(db.ui||{}).design; return Object.hasOwn(DESIGNS, d) ? d : DESIGN_STANDARD; }
function resolvedDark(){
  const t=currentTheme();
  if(t==='dark') return true;
  if(t==='light') return false;
  try{ return matchMedia('(prefers-color-scheme:dark)').matches; }catch(e){ return false; }
}
function seitenfarbe(){ return tok('--bg', resolvedDark(), currentDesign()); }
// Kleines Bild eines Designs: Karte, Kalorien-Zeichen und Knopf in dessen Farben
function designBild(k){
  const d=DESIGNS[k], f=n=>tok(n, resolvedDark(), k), flach=d.form==='strich';
  const zeichen=['--mp','--mp','--mf','--mc','--mc','--line','--line'].map((n,i)=>{
    const x=20+i*15, c=f(n);
    return d.form==='frucht' ? '<circle cx="'+(x+5)+'" cy="37" r="5.5" fill="'+c+'"/>'
      : d.form==='blatt' ? '<path d="M'+x+' 43V38a6 6 0 0 1 6-6h5v5a6 6 0 0 1-6 6z" fill="'+c+'"/>'
      : d.form==='scheibe' ? '<rect x="'+x+'" y="28" width="11" height="18" rx="1.5" fill="'+c+'"/>'
      : '<rect x="'+x+'" y="35" width="12" height="5" rx="1" fill="'+c+'"/>';
  }).join('');
  return '<svg viewBox="0 0 140 84" aria-hidden="true"><rect width="140" height="84" fill="'+f('--bg')+'"/>'
    + (flach ? '<path d="M0 54.5h140" stroke="'+f('--line')+'"/>' : '<rect x="9" y="9" width="122" height="66" rx="'+d.ecke+'" fill="'+f('--card')+'"/>')
    + '<rect x="20" y="17" width="34" height="7" rx="1.5" fill="'+f('--ink')+'"/>' + zeichen
    + '<rect x="20" y="'+(flach?62:53)+'" width="101" height="14" rx="'+Math.min(7,d.knopf)+'" fill="'+f('--accent')+'"/></svg>';
}
const HELLIGKEIT = '<div class="profrow dz-hell"><span class="proflab" style="flex:1">Helligkeit</span>'
  + '<div class="phaseseg" role="group" aria-label="Helligkeit"><button data-t="dark">Dunkel</button><button data-t="light">Hell</button><button data-t="auto">Auto</button></div></div>';
// Beide Auswahlen (erster Start und Einstellungen) auf den Stand bringen
function renderAussehen(){
  const k=currentDesign(), t=currentTheme();
  $$('.designwahl').forEach(host=>{
    if(!host.children.length) host.innerHTML='<div class="dz-gitter" role="group" aria-label="Design">'
      + Object.keys(DESIGNS).map(n=>'<button class="dz" data-design="'+n+'"><span class="dz-bild"></span><b>'+DESIGNS[n].name+'</b><span class="dz-s">'+DESIGNS[n].satz+'</span></button>').join('')
      + '</div>'+HELLIGKEIT;
    host.querySelectorAll('[data-design]').forEach(b=>{ b.setAttribute('aria-pressed', String(b.dataset.design===k)); b.firstChild.innerHTML=designBild(b.dataset.design); });
    host.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.t===t)));
  });
  $('#themeHint').textContent = t==='auto'
    ? 'Folgt der Systemeinstellung, aktuell '+(resolvedDark()?'dunkel':'hell')+'.'
    : 'Immer '+(t==='dark'?'dunkel':'hell')+', unabhängig vom System.';
}
function applyTheme(){
  const k=currentDesign(), stil=$('#designCss');
  root.host.setAttribute('theme', currentTheme());
  if(stil.dataset.k!==k){ stil.dataset.k=k; stil.textContent=designCss(k); ladeSchriften(DESIGNS[k].schriften); }
  // Seitenhintergrund hinter der Komponente mitziehen, sonst blitzt bei
  // erzwungenem Hell auf einem dunklen System der alte Ton durch.
  const farbe=seitenfarbe();
  document.documentElement.style.background = farbe;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', farbe);
  renderAussehen();
}
// Das Design wird immer mitgespeichert: dann gilt auch 'auto' als eigene Wahl.
async function setAussehen(neu){
  db.ui={...(db.ui||{}), design:currentDesign(), ...neu};
  applyTheme(); renderNutri();
  await Store.save(db);
}
root.addEventListener('click', e=>{
  const b=e.target.closest('.designwahl [data-design], .designwahl [data-t]'); if(!b) return;
  setAussehen(b.dataset.design ? {design:b.dataset.design} : {theme:b.dataset.t});
});
try{ matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>{ if(currentTheme()==='auto') applyTheme(); }); }catch(e){}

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
    hint.textContent = 'Kalorienziel wird aus deinen Messdaten berechnet ('+anzahl(cov.weights,'Wiegung','Wiegungen')+', '+anzahl(cov.kcalDays,'Essenstag','Essenstage')+'). Alter & Größe dienen nur noch als Reserve.';
  } else {
    const miss = missingProfileFields();
    hint.textContent = miss.length
      ? 'Noch zu wenig Messdaten fürs Kalorienziel. Trag '+miss.join(' & ')+' ein, dann schätzt die App vorläufig per Formel.'
      : 'Kalorienziel ist aktuell eine Formel-Schätzung (Mifflin-St-Jeor). Ab '+EMP_MIN_WEIGHTS+' Wiegungen über '+EMP_MIN_SPAN_D+' Tage und '+EMP_MIN_KCAL_DAYS+' Tagen mit Essen rechnet die App mit deinen echten Daten.';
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
  updatePhaseSeg(n.phase);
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
    metaStr=phaseLabel+(tg.info.maint?' · '+(est?'Bedarf geschätzt':'Erhalt')+' ~'+nf(tg.info.maint,0):'')+(dl?' · '+nfs(dl,0)+' kcal':'');
    // Woraus die Zahl stammt — macht aus einem Wert, dem man glauben muss, einen,
    // den man einordnen kann.
    const cv=tg.info.cov;
    if(cv) metaStr += '<br><span class="tbasis">Basis: '+anzahl(cv.weights,'Wiegung','Wiegungen')+' · '+anzahl(cv.kcalDays,'Essenstag','Essenstage')+' aus '+cv.windowDays+' Tagen'+(cv.halb ? ' · '+anzahl(cv.halb,'halber Tag','halbe Tage')+' ausgelassen' : '')+'</span>';
    else if(est) metaStr += '<br><span class="tbasis">Aus deinem Profil geschätzt. Mit mehr Wiegungen und eingetragenem Essen wird es genauer.</span>';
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
        +'</div><div class="held-s">1 '+DESIGNS[currentDesign()].wort+' = '+je+' kcal '+hilfeBtn('kalorien')+'</div>';
    }
    $('#ringInhalt').innerHTML='<div class="held-z"><span class="held-g'+(gross.length>5?' sehrlang':gross.length>4?' lang':'')+'">'+gross+'</span><span class="held-w">'+wort+'<br>'+(kt!=null?de(kc)+' von '+de(kt):'noch kein Ziel')+'</span></div>'+kiste;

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
      return '<div><div class="mak-n">'+label+'</div><b>'+de(cur)+' g</b><div class="saeule"><i style="width:'+(cur>0?Math.max(8,pct):0)+'%;background:'+farbe+'"></i></div>'
        +'<div class="mak-s">von '+(ziel?de(ziel):'—')+' g'+(mehr>0?'<br><span class="mak-m">'+de(mehr)+' g drüber</span>':'')+'</div></div>';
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
      pill.textContent = 'Ziel: ' + phaseLabel + (lvlLab?' · '+lvlLab:'');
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
      const halb = empWindow().halb.some(x=>x.date===d);
      if(halb) metaStr += '<br><span class="tbasis">Wenig eingetragen, zählt nicht fürs Kalorienziel.</span> <button class="link" id="tagVoll">Tag war vollständig</button>';
      else if(e.voll) metaStr += '<br><button class="link" id="tagVoll">Tag doch nicht vollständig</button>';
      meta.innerHTML=metaStr;
      const tv=meta.querySelector('#tagVoll');
      if(tv) tv.onclick=async()=>{ const t=dayEntry(d,true); if(t.voll) delete t.voll; else t.voll=true; await Store.save(db); renderAll(); };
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
  kalorien:{ kurz:'Kalorienanzeige', titel:'Deine Kalorien heute',
    text:'Die große Zahl ist, was du heute noch essen kannst. Jedes Zeichen in der Reihe darunter steht für eine feste Menge, gefüllte sind schon gegessen.',
    bsp:'Steht dort 1 = 100 kcal und sind 5 gefüllt, hast du rund 500 kcal gegessen.' },
  makros:{ kurz:'Makros', titel:'Makros: Eiweiß, Fett, Kohlenhydrate',
    text:'Die drei Nährstoffe, aus denen deine Kalorien kommen. Für den Muskelaufbau zählt vor allem Eiweiß.',
    bsp:'Wenn du nur auf eines achten willst: erreiche dein Eiweißziel.' },
  gewicht:{ kurz:'Gewichtsschnitt', titel:'Gewicht: Schnitt aus 7 Tagen',
    text:'Dein Gewicht schwankt von Tag zu Tag, meist durch Wasser. Deshalb zeigt die große Zahl den Durchschnitt der letzten 7 Tage.',
    bsp:'Wieg dich am besten morgens, nach dem Aufstehen.' },
  relativ:{ kurz:'Relative Kraft', titel:'Relative Kraft',
    text:'Deine Kraft im Verhältnis zu deinem Körpergewicht, also e1RM geteilt durch Körpergewicht.',
    bsp:'Alle Linien starten bei 100. Steht eine später bei 110, ist der Wert um 10 % gestiegen.' },
};
function hilfeBtn(key){
  return '<button class="hilfe" data-term="'+key+'" aria-label="Was bedeutet '+BEGRIFFE[key].kurz+'?">'
    + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 114 2c-.9.6-1.6 1.1-1.6 2.2M12 16.8v.1"/></svg></button>';
}
// Wer erst wenige Einheiten hat, bekommt zusaetzliche Hinweise beim Loggen.
function neuling(){ return new Set(db.workouts.map(w=>einheitId(w))).size < 3; }

// Bottom-Sheet: der Fokus geht danach dorthin zurueck, wo er herkam.
// Escape und Tab behandelt fensterAusstatten fuer alle Fenster.
function baueSheet(id, titelId, html){
  const ov=document.createElement('div');
  ov.className='pickov'; ov.id=id; ov.style.display='none';
  ov.innerHTML='<div class="picksheet" role="dialog" aria-modal="true" aria-labelledby="'+titelId+'" tabindex="-1" style="outline:none">'+html+'</div>';
  root.appendChild(ov);
  let zurueck=null;
  const zu=()=>{ ov.style.display='none'; const z=zurueck; zurueck=null; if(z && z.isConnected) z.focus({preventScroll:true}); };
  const auf=()=>{ zurueck=root.activeElement; ov.style.display='flex'; const p=ov.querySelector('.picksheet'); p.scrollTop=0; p.focus({preventScroll:true}); };
  ov.addEventListener('click', e=>{ if(e.target===ov) zu(); });
  return {ov, auf, zu};
}
// Alle uebrigen Fenster: Rolle und Name fuer die Vorlesefunktion, Escape schliesst,
// Tab bleibt im Fenster, danach geht der Fokus zurueck auf den ausloesenden Knopf.
function fensterAusstatten(){
  // Nach unten ziehen schliesst ein Fenster, wie ein Tipp daneben. Sonst bewegt ein Wischen
  // nur, was im Fenster scrollen kann, nie die Seite dahinter.
  let z=null, fertig=null;     // laufende Geste, noch laufendes Einrasten
  const ende = loslassen => {
    if(!z) return;
    const {ov, sheet, dy, spur}=z; z=null;
    if(!dy){ sheet.style.transform=''; return; }
    const jetzt=performance.now(), p=spur.filter(q=>jetzt-q.t<100), a=p[0], b=p[p.length-1];
    const tempo = p.length>1 && b.t>a.t ? (b.y-a.y)/(b.t-a.t) : 0;    // Pixel je Millisekunde
    const zu = loslassen && (tempo>.3 ? dy>12 : tempo>-.3 && dy>110);
    const ziel = zu ? sheet.offsetHeight : 0;
    const dauer = matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : Math.max(200, Math.min(380, Math.abs(ziel-dy)/Math.max(Math.abs(tempo),.8)*1.7));
    const art = {duration:dauer, easing:'cubic-bezier(.2,.75,.25,1)'};
    sheet.style.transform='translateY('+ziel+'px)';
    const lauf=[sheet.animate([{transform:'translateY('+dy+'px)'},{transform:'translateY('+ziel+'px)'}], art)];
    if(zu) lauf.push(ov.animate([{backgroundColor:'transparent'}], {...art, fill:'forwards'}));
    fertig = ()=>{
      fertig=null; lauf[0].onfinish=null;
      if(zu) ov.click();
      lauf.forEach(l=>l.cancel()); sheet.style.transform='';
    };
    lauf[0].onfinish=fertig;
  };
  root.addEventListener('touchstart', e=>{
    ende(false); if(fertig) fertig();
    const pfad=e.composedPath(), ov=pfad.find(x=>x.classList && x.classList.contains('pickov'));
    if(!ov || e.touches.length>1 || pfad[0].matches('input,textarea,select')) return;
    const scroller=pfad.slice(0, pfad.indexOf(ov)).filter(x=>x.scrollHeight>x.clientHeight+1 && /auto|scroll/.test(getComputedStyle(x).overflowY));
    z={ov, sheet:ov.firstElementChild, x0:e.touches[0].clientX, y0:e.touches[0].clientY, dy:0, zieht:null, scroller, spur:[]};
  }, {passive:true});
  root.addEventListener('touchmove', e=>{
    if(!z) return;
    const dx=e.touches[0].clientX-z.x0, dy=e.touches[0].clientY-z.y0;
    if(z.zieht===null){
      if(Math.hypot(dx,dy)<8) return;
      if(Math.abs(dx)>Math.abs(dy)){ z=null; return; }
      z.zieht = dy>0 && z.scroller.every(x=>x.scrollTop<=0);
    }
    if((z.zieht || !z.scroller.length) && e.cancelable) e.preventDefault();
    if(z.zieht){ z.dy=Math.max(0,dy-8); z.spur.push({t:performance.now(), y:e.touches[0].clientY}); z.sheet.style.transform='translateY('+z.dy+'px)'; }
  }, {passive:false});
  root.addEventListener('touchend', ()=>ende(true));
  root.addEventListener('touchcancel', ()=>ende(false));
  const ebene = o => +getComputedStyle(o).zIndex || 0;
  const offen = () => [...$$('.pickov'), trainOv].filter(o=>o.style.display!=='none')
    .sort((a,b)=>ebene(b)-ebene(a) || (a.compareDocumentPosition(b)&4 ? 1 : -1))[0];
  let nr=0;
  for(const ov of [...$$('.pickov'), trainOv]){
    const sheet = ov.firstElementChild;
    if(!sheet || sheet.getAttribute('role')==='dialog') continue;
    sheet.setAttribute('role','dialog'); sheet.setAttribute('aria-modal','true'); sheet.tabIndex=-1;
    const titel = ov===trainOv ? null : sheet.querySelector('.foodtitle,#calTitle');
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
// Einmal beim ersten Start. Jeder Weg aus dem Fenster uebernimmt, was gerade zu sehen ist.
const designSheet = baueSheet('designOv','dsH',
  '<h2 class="term-h" id="dsH">Wähle dein Design</h2><p class="intro-p">Ändern kannst du es jederzeit in den Einstellungen unter Darstellung.</p><div class="designwahl"></div><button class="ds-ok">Übernehmen</button>');
designSheet.ov.querySelector('.ds-ok').onclick = ()=>designSheet.ov.click();
designSheet.ov.addEventListener('click', e=>{ if(e.target===designSheet.ov) setAussehen({}); });
const abschluss = baueSheet('abschlussOv','abH',
  '<h2 class="term-h" id="abH">Training geschafft</h2><p class="ab-t"></p><div class="stats"></div><p class="ab-v"></p><ul class="ab-l"></ul><p class="ab-e hint">e1RM ist dein geschätztes Höchstgewicht für eine einzige Wiederholung.</p><p class="ab-n"></p><button class="ab-ok" style="width:100%">Fertig</button>');
abschluss.ov.querySelector('.ab-ok').onclick = abschluss.zu;
const notizSheet = baueSheet('notizOv','nzH',
  '<h2 class="term-h nz-h" id="nzH"></h2>'
  + '<label class="f" for="nzNotiz">Notiz zu dieser Einheit</label><input id="nzNotiz" type="text" autocomplete="off" placeholder="z. B. Schulter zwickt">'
  + '<label class="f" for="nzHinweis" style="margin-top:14px">Notiz zur Übung, jedes Mal sichtbar</label><input id="nzHinweis" type="text" autocomplete="off" placeholder="z. B. Kabelhöhe 4">'
  + '<div class="row" style="margin-top:16px"><button class="ghost nz-ab">Abbrechen</button><button class="nz-ok">Speichern</button></div>');
notizSheet.ov.querySelector('.nz-ab').onclick = notizSheet.zu;
const zielSheet = baueSheet('zielOv','zlH',
  '<h2 class="term-h" id="zlH"></h2><p class="hint" style="margin:0 0 12px">So viele Arbeitssätze stehen beim Start bereit. Aufwärmsätze zählen nicht mit.</p>'
  + '<div class="row"><div><label class="f" for="zlS">Sätze</label><input id="zlS" type="number" inputmode="numeric" min="1" max="12"></div>'
  + '<div><label class="f" for="zlR">Wiederholungen</label><input id="zlR" type="number" inputmode="numeric" min="1" max="100"></div></div>'
  + '<div class="row" style="margin-top:16px"><button class="ghost zl-weg"></button><button class="zl-ok">Speichern</button></div>');
function openZiel(d, ex){
  const q=x=>zielSheet.ov.querySelector(x), z=d.ziel[ex];
  const art=artVon(ex), zeit=istZeit(art), max=zeit?600:100, einheit={zeit:'Sekunden', min:'Minuten'}[art]||'Wiederholungen';
  q('#zlH').textContent=ex; q('#zlS').value=z?z.s:3; q('#zlR').value=z?(z.r||''):(art==='zeit'?30:10);
  q('#zlR').max=max; q('[for=zlR]').textContent = einheit;
  q('.zl-weg').textContent = z ? 'Entfernen' : 'Abbrechen';
  q('.zl-weg').onclick=async()=>{ zielSheet.zu(); if(z){ delete d.ziel[ex]; await Store.save(db); renderAll(); } };
  q('.zl-ok').onclick=async()=>{
    const a=num(q('#zlS').value), w=num(q('#zlR').value);
    if(!(a>=1 && a<=12)){ toast('1 bis 12 Sätze angeben'); return; }
    if(w!=null && !(w>=1 && w<=max)){ toast('1 bis '+max+' '+einheit+' angeben'); return; }
    d.ziel[ex]={s:Math.round(a), r:w==null?null:Math.round(w)};
    zielSheet.zu(); await Store.save(db); renderAll();
  };
  zielSheet.auf();
}
$('.mac-t').insertAdjacentHTML('afterend', hilfeBtn('makros'));
$('#termChips').innerHTML = Object.keys(BEGRIFFE).map(k=>'<button class="chip" data-term="'+k+'">'+BEGRIFFE[k].kurz+'</button>').join('');

/* ---------------- Uebungsanleitungen ---------------- */
// [Bild in vendor/uebungen.js (~ = aehnliche Variante, leer = keins), kurzer Hinweis]
const ANLEITUNG = {
  'Bankdrücken':['bench-press','Schulterblätter zusammen, Füße fest am Boden. Stange zur unteren Brust senken, dann hochdrücken.'],
  'Bankdrücken KH':['dumbbell-bench-press','Hanteln neben die Brust senken, Ellbogen leicht nach innen, dann hochdrücken.'],
  'Bankdrücken Multipresse':['smith-machine-bench-press','Bank so stellen, dass die Stange über der unteren Brust läuft. Langsam senken, hochdrücken.'],
  'Negativbankdrücken':['decline-bench-press','Kopf liegt tiefer. Stange zur unteren Brust senken und hochdrücken.'],
  'Schrägbankdrücken':['incline-bench-press','Bank leicht schräg. Stange zur oberen Brust senken, dann hochdrücken.'],
  'Schrägbankdrücken KH':['incline-dumbbell-press','Bank leicht schräg. Hanteln neben die obere Brust senken, dann hochdrücken.'],
  'Schrägbankdrücken Multipresse':['~incline-bench-press','Bank leicht schräg, Stange zur oberen Brust senken und hochdrücken.'],
  'Brustpresse Maschine':['machine-chest-press','Griffe auf Brusthöhe, Rücken an die Lehne. Nach vorn drücken, langsam zurück.'],
  'Schrägbrustpresse Maschine':['~machine-chest-press','Rücken an die Lehne, schräg nach vorn oben drücken, langsam zurück.'],
  'Butterfly Maschine':['pec-deck','Arme leicht gebeugt vor der Brust zusammenführen, langsam öffnen.'],
  'Fliegende KH':['dumbbell-fly','Arme leicht gebeugt weit öffnen, bis die Brust dehnt, dann zusammenführen.'],
  'Fliegende am Kabel':['cable-fly','Kleiner Schritt nach vorn, Arme leicht gebeugt vor der Brust zusammenführen.'],
  'Liegestütze':['push-up','Körper gerade wie ein Brett. Brust bis kurz über den Boden, dann hochdrücken.'],
  'Kreuzheben':['deadlift','Stange nah am Schienbein, Rücken gerade. Aus den Beinen hochkommen, Hüfte strecken.'],
  'Rudern vorgebeugt':['barbell-row','Oberkörper vorgebeugt, Rücken gerade. Stange zum Bauch ziehen.'],
  'Rudern KH einarmig':['one-arm-dumbbell-row','Auf der Bank abstützen, Rücken gerade. Hantel zur Hüfte ziehen.'],
  'Rudern am Kabel':['seated-row','Aufrecht sitzen, Griff zum Bauch ziehen, Schulterblätter zusammen.'],
  'Rudern Maschine':['machine-row','Brust ans Polster, Griffe zu dir ziehen, langsam zurück.'],
  'T-Bar-Rudern':['t-bar-row','Rücken gerade, Griff zum Oberbauch ziehen.'],
  'Rudern mit Brustauflage':['chest-supported-row','Brust liegt auf der Bank. Ellbogen nach hinten ziehen, ohne Schwung.'],
  'Latzug':['lat-pulldown','Stange zur oberen Brust ziehen, Ellbogen nach unten. Langsam hoch.'],
  'Latzug eng':['close-grip-lat-pulldown','Enger Griff, zur Brust ziehen, langsam hoch.'],
  'Latzug neutral':['~close-grip-lat-pulldown','Handflächen zeigen zueinander. Zur Brust ziehen, langsam hoch.'],
  'Latzug einarmig':['~lat-pulldown','Mit einer Hand ziehen, Ellbogen zur Hüfte. Oberkörper ruhig halten.'],
  'Klimmzüge':['pull-up','Aus dem Hang hochziehen, bis das Kinn über der Stange ist. Langsam runter.'],
  'Klimmzüge eng (Untergriff)':['chin-up','Handflächen zu dir, eng greifen, Kinn über die Stange ziehen.'],
  'Klimmzüge mit Unterstützung':['assisted-pull-up','Das Gegengewicht hilft: mehr Gewicht macht es leichter. Kinn über die Stange.'],
  'Überzüge am Kabel':['straight-arm-pulldown','Arme fast gestreckt, Stange im Bogen zu den Oberschenkeln ziehen.'],
  'Überzüge KH':['','Rücklings auf der Bank, Hantel mit leicht gebeugten Armen hinter den Kopf senken und zurückführen.'],
  'Hyperextensions':['back-extension','Hüfte am Polster. Oberkörper senken und bis zur geraden Linie heben, nicht weiter.'],
  'Shrugs KH':['~shrug','Schultern gerade nach oben ziehen, kurz halten, senken. Nicht kreisen.'],
  'Shrugs LH':['shrug','Stange vor dem Körper, Schultern gerade nach oben ziehen.'],
  'Schulterdrücken LH':['overhead-press','Bauch und Po anspannen. Stange über den Kopf drücken, ohne Hohlkreuz.'],
  'Schulterdrücken KH':['seated-dumbbell-press','Hanteln neben den Ohren starten, gerade nach oben drücken.'],
  'Schulterdrücken Maschine':['machine-shoulder-press','Rücken an die Lehne, Griffe nach oben drücken, langsam runter.'],
  'Arnold Press':['arnold-press','Start mit Handflächen zu dir, beim Hochdrücken nach vorn drehen.'],
  'Seitheben KH':['lateral-raise','Arme leicht gebeugt seitlich bis Schulterhöhe heben, ohne Schwung.'],
  'Seitheben am Kabel':['cable-lateral-raise','Kabel von unten, Arm seitlich bis Schulterhöhe heben.'],
  'Seitheben Maschine':['machine-lateral-raise','Polster an die Arme, seitlich bis Schulterhöhe heben.'],
  'Frontheben KH':['front-raise','Hanteln vor dem Körper bis Schulterhöhe heben, langsam senken.'],
  'Reverse Fly KH':['rear-delt-fly','Vorgebeugt, Arme leicht gebeugt nach außen heben.'],
  'Reverse Butterfly Maschine':['reverse-pec-deck','Brust ans Polster, Arme nach hinten außen öffnen.'],
  'Face Pulls':['face-pull','Seil auf Gesichtshöhe zu dir ziehen, Ellbogen hoch.'],
  'Aufrechtes Rudern':['upright-row','Stange nah am Körper hochziehen, Ellbogen führen, nur bis Brusthöhe.'],
  'Kniebeuge':['squat','Stange auf dem oberen Rücken. Hüfte nach hinten unten, Knie in Richtung Zehen, Rücken gerade.'],
  'Frontkniebeuge':['front-squat','Stange vorn auf den Schultern, Ellbogen hoch, aufrecht in die Hocke.'],
  'Kniebeuge Multipresse':['smith-machine-squat','Füße etwas vor der Stange, kontrolliert in die Hocke und hoch.'],
  'Goblet Squat':['goblet-squat','Hantel vor der Brust halten, tief in die Hocke, Fersen bleiben unten.'],
  'Hackenschmidt-Kniebeuge':['hack-squat','Rücken ans Polster, Füße schulterbreit, tief beugen und hochdrücken.'],
  'Bulgarische Kniebeuge':['bulgarian-split-squat','Hinterer Fuß auf der Bank, vorderes Bein beugen und strecken.'],
  'Beinpresse':['leg-press','Füße schulterbreit. Kontrolliert beugen, Po bleibt unten, Knie nicht durchdrücken.'],
  'Beinstrecker':['leg-extension','Knie an der Drehachse, Beine strecken, langsam senken.'],
  'Beinbeuger liegend':['lying-leg-curl','Polster an den Fersen, zum Po ziehen, Hüfte bleibt unten.'],
  'Beinbeuger sitzend':['seated-leg-curl','Fersen unter den Sitz ziehen, langsam zurück.'],
  'Rumänisches Kreuzheben':['romanian-deadlift','Knie leicht gebeugt, Po nach hinten, Rücken gerade, bis hinten die Oberschenkel dehnen.'],
  'Rumänisches Kreuzheben KH':['dumbbell-romanian-deadlift','Hanteln nah am Bein, Po nach hinten, Rücken gerade.'],
  'Sumo-Kreuzheben':['sumo-deadlift','Breiter Stand, Griff zwischen den Beinen, Brust hoch, Hüfte strecken.'],
  'Ausfallschritte KH':['~forward-lunge','Großer Schritt, hinteres Knie bis kurz über den Boden, zurück.'],
  'Ausfallschritte gehend':['walking-lunge','Schritt für Schritt vorwärts, hinteres Knie bis kurz über den Boden.'],
  'Step-ups':['step-up','Ganzen Fuß auf die Kiste, aus diesem Bein hochdrücken.'],
  'Hip Thrust':['hip-thrust','Schulterblätter auf der Bank, Hüfte heben, oben Po anspannen.'],
  'Glute Bridge':['glute-bridge','Rücklings am Boden, Füße aufgestellt, Hüfte heben.'],
  'Kickbacks am Kabel (Gesäß)':['cable-kickback','Bein gestreckt nach hinten führen, Oberkörper ruhig.'],
  'Abduktoren Maschine':['hip-abduction-machine','Knie gegen die Polster nach außen drücken, langsam zurück.'],
  'Adduktoren Maschine':['hip-adduction-machine','Beine gegen die Polster zusammendrücken, langsam öffnen.'],
  'Wadenheben stehend':['standing-calf-raise','Fersen tief senken, dann ganz auf die Zehen.'],
  'Wadenheben sitzend':['seated-calf-raise','Polster auf den Knien, Fersen senken und hochdrücken.'],
  'Wadenheben Beinpresse':['leg-press-calf-raise','Nur die Fußballen auf der Platte, Fersen senken und wegdrücken.'],
  'Bizepscurls LH':['~ez-bar-curl','Ellbogen am Körper, Stange hochbeugen, ohne Schwung.'],
  'Bizepscurls SZ':['ez-bar-curl','Ellbogen am Körper, SZ-Stange hochbeugen, langsam senken.'],
  'Bizepscurls KH':['bicep-curl','Ellbogen am Körper, Handflächen nach oben drehen und beugen.'],
  'Bizepscurls am Kabel':['cable-curl','Ellbogen am Körper, Griff nach oben ziehen.'],
  'Hammercurls':['hammer-curl','Handflächen zeigen zueinander, Hanteln hochbeugen.'],
  'Schrägbankcurls KH':['incline-dumbbell-curl','Auf der Schrägbank, Arme hängen lassen, beugen ohne die Ellbogen zu heben.'],
  'Konzentrationscurls':['concentration-curl','Sitzend, Ellbogen innen am Oberschenkel, langsam beugen.'],
  'Preachercurls SZ':['preacher-curl','Oberarme liegen auf dem Polster, beugen und fast ganz strecken.'],
  'Bizepsmaschine':['~preacher-curl','Oberarme aufs Polster, Griffe zu dir beugen.'],
  'Trizepsdrücken Kabel':['tricep-pushdown','Ellbogen am Körper, Stange nach unten drücken, bis die Arme gestreckt sind.'],
  'Trizepsdrücken Seil':['rope-tricep-pushdown','Ellbogen am Körper, Seil nach unten drücken und unten auseinanderziehen.'],
  'Trizepsdrücken über Kopf am Kabel':['overhead-tricep-extension','Ellbogen zeigen nach vorn oben, Arme über Kopf strecken.'],
  'Trizepsdrücken über Kopf KH':['dumbbell-overhead-tricep-extension','Hantel hinter den Kopf senken, nur die Unterarme bewegen.'],
  'French Press SZ':['~overhead-tricep-extension','SZ-Stange über Kopf, hinter den Kopf senken und strecken.'],
  'Skull Crusher':['skull-crusher','Liegend, Stange zur Stirn senken, Ellbogen bleiben oben.'],
  'Enges Bankdrücken':['close-grip-bench-press','Schulterbreit greifen, Ellbogen nah am Körper drücken.'],
  'Dips':['dip','Auf den Holmen abstützen, Ellbogen bis etwa 90 Grad beugen, hochdrücken.'],
  'Dips Maschine':['~assisted-dip','Aufrecht, Ellbogen nach hinten, nach unten drücken.'],
  'Trizeps-Kickbacks KH':['tricep-kickback','Vorgebeugt, Oberarm am Körper, Unterarm nach hinten strecken.'],
  'Crunches':['crunch','Nur die Schultern vom Boden rollen, unterer Rücken bleibt liegen.'],
  'Crunches am Kabel':['cable-crunch','Kniend, mit dem Bauch einrollen, nicht aus der Hüfte.'],
  'Bauchmaschine':['','Langsam einrollen, dabei ausatmen, kontrolliert zurück.'],
  'Sit-ups':['~decline-sit-up','Oberkörper ganz aufrichten, ohne am Kopf zu ziehen.'],
  'Beinheben hängend':['hanging-leg-raise','Im Hang die Beine heben, Becken mitrollen, nicht schwingen.'],
  'Beinheben liegend':['lying-leg-raise','Unterer Rücken am Boden, Beine heben und langsam senken.'],
  'Plank':['plank','Auf den Unterarmen, Körper gerade, Bauch und Po fest.'],
  'Seitlicher Plank':['side-plank','Auf einem Unterarm seitlich, Hüfte hoch halten.'],
  'Russian Twist':['russian-twist','Leicht zurücklehnen, Oberkörper von Seite zu Seite drehen.'],
  'Ab Wheel':['~ab-wheel','Kniend nach vorn rollen, nur so weit der Rücken nicht durchhängt.'],
  'Mountain Climbers':['mountain-climber','Liegestützhaltung, Knie abwechselnd zur Brust ziehen.'],
  'Käfer (Dead Bug)':['dead-bug','Rücken am Boden, Gegenarm und Gegenbein langsam strecken.'],
  'Holzhacker am Kabel':['cable-woodchop','Arme fast gestreckt, schräg vor dem Körper ziehen, aus dem Rumpf drehen.'],
};
const anlBtn = name => ANLEITUNG[name]
  ? '<button class="hilfe anl" data-anl="'+esc(name)+'" aria-label="Ausführung: '+esc(name)+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 114 2c-.9.6-1.6 1.1-1.6 2.2M12 16.8v.1"/></svg></button>' : '';
const anlSheet = baueSheet('anlOv', 'anlTitel', '<div class="foodtitle" id="anlTitel"></div><div class="anl-b"></div><p class="anl-t"></p><p class="hint anl-q"></p><button class="link anl-zu" style="width:100%">Schließen</button>');
anlSheet.ov.classList.add('ueber');
anlSheet.ov.querySelector('.anl-zu').onclick = anlSheet.zu;
async function zeigeAnleitung(name){
  const [bild, text] = ANLEITUNG[name], q = x => anlSheet.ov.querySelector(x), g = bild.replace('~','');
  q('#anlTitel').textContent = name; q('.anl-t').textContent = text;
  q('.anl-b').innerHTML = ''; q('.anl-q').textContent = g ? '' : 'Für diese Übung gibt es noch kein Bild.';
  anlSheet.auf();
  if(!g) return;
  try{
    const paar = (await loadLib('UEBUNGSBILDER','vendor/uebungen.js'))[g];
    if(q('#anlTitel').textContent!==name) return;    // inzwischen eine andere geoeffnet
    q('.anl-b').innerHTML = paar.map((d,i)=>'<figure><svg viewBox="0 0 512 512" role="img" aria-label="Stellung '+(i+1)+'"><path fill="currentColor" fill-rule="evenodd" d="'+d+'"/></svg></figure>').join('');
    q('.anl-q').textContent = 'Zwischen diesen beiden Stellungen bewegst du dich. ' + (bild[0]==='~' ? 'Die Bilder zeigen eine ähnliche Variante. ' : '') + 'Zeichnungen: Bryl Lim / Everkinetic, CC BY-SA 4.0';
  }catch(e){ q('.anl-q').textContent = 'Bilder konnten nicht geladen werden. Mit Internet noch einmal versuchen.'; }
}
root.addEventListener('click', e=>{ const b=e.composedPath().find(x=>x.dataset && x.dataset.anl); if(b) zeigeAnleitung(b.dataset.anl); });

/* ---------------- Hyrox: Stationen nacheinander mit laufender Uhr ----------------
   Der Lauf liegt in localStorage, damit er Neuladen und gesperrtes Handy uebersteht.
   Gezaehlt wird aus Zeitstempeln, nicht aus Takten. */
const HX_KEY = 'logbuch.hyrox';
const HYROX = ['SkiErg|1000 m','Schlitten schieben|50 m','Schlitten ziehen|50 m','Burpee-Weitsprünge|80 m','Rudern|1000 m','Farmers Carry|200 m','Sandsack-Ausfallschritte|100 m','Wall Balls|100 Wdh.'];
const hyroxKomplett = () => HYROX.flatMap(x=>{ const [n,z]=x.split('|'); return [{n:'Laufen', z:'1 km', kg:null}, {n, z, kg:null}]; });
const uhr = ms => { const s=Math.max(0,Math.round(ms/1000)), h=Math.floor(s/3600), m=Math.floor(s/60)%60; return (h ? h+':'+String(m).padStart(2,'0') : m)+':'+String(s%60).padStart(2,'0'); };
const stationZiel = x => [x.z, x.kg ? komma(x.kg)+' kg' : ''].filter(Boolean).join(' · ');
const gesamtMs = st => st.reduce((a,x)=>a+x.ms,0);
const hyroxText = w => 'Gesamt '+uhr(gesamtMs(w.stationen))+(w.abbruch?' (abgebrochen)':'')+' · '+w.stationen.map(x=>x.n+' '+uhr(x.ms)).join(', ');
// Vergleichbar ist nur, was dieselben Stationen mit denselben Zielen und Gewichten hatte
const hyroxArt = st => JSON.stringify(st.map(x=>[x.n, x.z, x.kg||0]));

const hxOv = document.createElement('div');
hxOv.id = 'hxOv'; hxOv.className = 'atov'; hxOv.style.display = 'none';
root.appendChild(hxOv);
let hxTakt = null, hxTipp = 0;
const hxMerken = () => { try{ hx ? localStorage.setItem(HX_KEY, JSON.stringify(hx)) : localStorage.removeItem(HX_KEY); }catch(e){} };
const hxFertig = () => hx.marks.length===hx.stationen.length;
const hxZeit = () => !hx.start ? 0 : hxFertig() ? hx.marks[hx.marks.length-1] : (hx.pause||Date.now())-hx.start-hx.aus;
const hxDauern = () => hx.marks.map((m,i)=>({...hx.stationen[i], ms:m-(hx.marks[i-1]||0)}));

function hyroxStart(d){
  if(hx){ hxZeigen(); return; }
  if(!(d.stationen||[]).length){ toast('Dieser Tag hat noch keine Stationen'); return; }
  hx = {name:d.name, dayId:d.id, stationen:d.stationen.map(x=>({...x})), start:null, pause:null, aus:0, marks:[]};
  hxMerken(); hxZeigen();
}
function hxZu(){
  hx=null; hxMerken(); hxOv.style.display='none';
  clearInterval(hxTakt); hxTakt=null; syncWake(); renderAll();
}
function hxUhren(){
  if(!hx) return;
  const t=hxZeit(), g=hxOv.querySelector('.hx-gesamt'), s=hxOv.querySelector('.hx-station');
  if(g) g.textContent=uhr(t);
  if(s) s.textContent='diese Station '+uhr(t-(hx.marks[hx.marks.length-1]||0));
  syncWake();
}
function hxZeigen(){
  const i=hx.marks.length, x=hx.stationen[i], n=hx.stationen.length;
  let html='<div class="atwrap hx"><h2 class="hx-name">'+esc(hx.name)+'</h2>';
  if(!hx.start){
    html+='<div class="hx-mitte"><p class="hint">'+anzahl(n,'Station','Stationen')+'. Die Uhr läuft ab dem Start. Nach jeder Station auf „Geschafft“ tippen.</p><ol class="hx-liste">'
      + hx.stationen.map(s=>'<li><span>'+esc(s.n)+'</span><span>'+esc(stationZiel(s))+'</span></li>').join('')+'</ol></div>'
      + '<button class="hx-gross" data-hx="los">Start</button><button class="ghost" data-hx="weg">Abbrechen</button>';
  } else if(x){
    const dann=hx.stationen[i+1];
    html+='<div class="hx-mitte hx-zentral"><div class="hx-gesamt" role="timer"></div><div class="hint">Station '+(i+1)+' von '+n+'</div>'
      + '<div class="hx-was">'+esc(x.n)+'</div><div class="hx-ziel">'+esc(stationZiel(x))+'</div><div class="hx-station"></div>'
      + '<div class="hint">'+(hx.pause ? 'Pause. Die Uhr steht.' : dann ? 'Danach: '+esc(dann.n) : 'Letzte Station')+'</div></div>'
      + '<button class="hx-gross" data-hx="ok"'+(hx.pause?' disabled':'')+'>Geschafft</button>'
      + '<div class="row"><button class="ghost" data-hx="zurueck"'+(i?'':' disabled')+'>Zurück</button><button class="ghost" data-hx="pause">'+(hx.pause?'Weiter':'Pause')+'</button><button class="ghost" data-hx="ende">Beenden</button></div>';
  } else {
    const gleiche=db.workouts.filter(w=>w.stationen && !w.abbruch && hyroxArt(w.stationen)===hyroxArt(hx.stationen)).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0);
    const zuletzt=gleiche[gleiche.length-1], best=gleiche.length ? Math.min(...gleiche.map(w=>gesamtMs(w.stationen))) : null;
    const diff=(neu,alt)=>(neu<alt?'−':'+')+uhr(Math.abs(neu-alt));
    const gesamt=hxZeit();
    html+='<div class="hx-mitte"><div class="hx-gesamt">'+uhr(gesamt)+'</div><p class="hint hx-vergleich">'
      + (zuletzt ? diff(gesamt, gesamtMs(zuletzt.stationen))+' zum letzten Mal · '+(gesamt<best ? 'neue Bestzeit' : 'Bestzeit '+uhr(best)) : 'Dein erster Durchgang mit diesen Stationen.')+'</p><ol class="hx-liste">'
      + hxDauern().map((s,k)=>'<li><span>'+esc(s.n)+' <small>'+esc(stationZiel(s))+'</small></span><span>'+uhr(s.ms)+(zuletzt?' <small>'+diff(s.ms, zuletzt.stationen[k].ms)+'</small>':'')+'</span></li>').join('')+'</ol></div>'
      + '<button class="hx-gross" data-hx="speichern">Speichern</button><div class="row"><button class="ghost" data-hx="zurueck">Zurück</button><button class="ghost" data-hx="ende">Beenden</button></div>';
  }
  hxOv.innerHTML=html+'</div>';
  hxOv.querySelectorAll('[data-hx]').forEach(b=>b.onclick=()=>hxAktion[b.dataset.hx]());
  hxOv.style.display='flex';
  if(!hxTakt) hxTakt=setInterval(hxUhren, 250);
  hxUhren();
}
async function hxSpeichern(abbruch){
  const stationen=hxDauern(), id=uid();
  ensureEx('Hyrox');
  const w={id, sessionId:id, date:iso(new Date(hx.start)), exercise:'Hyrox', typ:'hyrox', day:hx.name, ...(findDay(hx.dayId) ? {dayId:hx.dayId} : {}),
    sets:[{w:0, r:Math.max(0.1, round(gesamtMs(stationen)/60000, 2))}], stationen, ...(abbruch ? {abbruch:true} : {}), note:null, swapped:null};
  db.workouts.push(w);
  if(!await Store.save(db)){ db.workouts=db.workouts.filter(x=>x!==w); toast('Nicht gespeichert. Die Zeiten bleiben hier stehen.', true); return; }
  hxZu(); toast('Hyrox gespeichert: '+uhr(gesamtMs(stationen)));
}
const hxAktion = {
  los(){ hx.start=Date.now(); hxMerken(); hxZeigen(); },
  weg(){ hxZu(); },
  ok(){
    if(Date.now()-hxTipp<800 || hx.pause) return;   // nasse Finger tippen doppelt
    hxTipp=Date.now(); hx.marks.push(hxZeit()); hxMerken(); hxZeigen();
  },
  zurueck(){ hx.marks.pop(); hxTipp=0; hxMerken(); hxZeigen(); },
  pause(){
    if(hx.pause){ hx.aus+=Date.now()-hx.pause; hx.pause=null; } else hx.pause=Date.now();
    hxMerken(); hxZeigen();
  },
  speichern(){ return hxSpeichern(false); },
  async ende(){
    const da=hx.marks.length, wahl=da ? [hxFertig()?'Speichern':'Geschaffte Stationen speichern','Verwerfen'] : ['Verwerfen'];
    const i=await askChoice('Training beenden?', wahl, wahl.length-1);
    if(i===null || !hx) return;
    if(wahl[i]==='Verwerfen') hxZu(); else await hxSpeichern(!hxFertig());
  },
};
// Nach Neuladen weiterlaufen lassen
function hxWiederher(){
  try{
    const s=JSON.parse(localStorage.getItem(HX_KEY));
    if(s && Array.isArray(s.stationen) && s.stationen.length && Array.isArray(s.marks)){ hx=s; hxZeigen(); }
  }catch(e){}
}

/* ---------------- Lauf mit GPS und Karte ----------------
   Misst nur, solange die App offen und der Bildschirm an ist (Grenze des Browsers).
   Der laufende Lauf liegt in localStorage. Die Kartenbilder kommen von OpenStreetMap. */
const LAUF_KEY = 'logbuch.lauf';
const lauOv = document.createElement('div');
lauOv.id = 'lauOv'; lauOv.className = 'atov'; lauOv.style.display = 'none';
root.appendChild(lauOv);
let lauTakt = null, lauWatch = null, lauHier = null;
const lauMerken = () => { try{ lauf && lauf.start ? localStorage.setItem(LAUF_KEY, JSON.stringify(lauf)) : localStorage.removeItem(LAUF_KEY); }catch(e){} };
const lauZeit = () => !lauf.start ? 0 : (lauf.pause||Date.now())-lauf.start-lauf.aus;
const pace = (ms, m) => m>50 ? uhr(ms/(m/1000)) : '–:––';
const kmText = m => komma((m/1000).toFixed(2))+' km';
function meter(a, b){
  const r=Math.PI/180, x=(b[1]-a[1])*r*Math.cos((a[0]+b[0])/2*r), y=(b[0]-a[0])*r;
  return Math.hypot(x,y)*6371000;
}
// Kachelkarte ohne Bibliothek. Vorhandene Bilder bleiben stehen, damit nichts flackert.
function karte(el, segs, hier){
  const punkte=segs.flat(), mitte = hier || punkte[punkte.length-1];
  if(!mitte) return;
  const B=el.clientWidth||340, H=el.clientHeight||240;
  const xy=([lat,lon], z)=>{ const g=256*2**z; return [(lon+180)/360*g, (1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2*g]; };
  const rahmen=z=>{ const p=punkte.map(q=>xy(q,z)), xs=p.map(q=>q[0]), ys=p.map(q=>q[1]); return [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]; };
  let z=16, cx, cy;
  if(hier || punkte.length<2) [cx,cy]=xy(mitte,z);
  else {
    for(z=17; z>2; z--){ const [a,b,d,e]=rahmen(z); if(b-a<=B-40 && e-d<=H-40) break; }
    const [a,b,d,e]=rahmen(z); cx=(a+b)/2; cy=(d+e)/2;
  }
  const x0=cx-B/2, y0=cy-H/2, da=new Set();
  if(!el.firstChild) el.innerHTML='<div class="kacheln"></div><svg aria-hidden="true"></svg><a class="osm" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>';
  const k=el.querySelector('.kacheln');
  for(let tx=Math.floor(x0/256); tx*256<x0+B; tx++) for(let ty=Math.floor(y0/256); ty*256<y0+H; ty++){
    const n=2**z, id=z+'/'+((tx%n)+n)%n+'/'+ty;
    da.add(id);
    let img=k.querySelector('[data-k="'+id+'"]');
    if(!img){ img=document.createElement('img'); img.alt=''; img.dataset.k=id; img.onerror=()=>{ img.style.visibility='hidden'; }; img.src='https://tile.openstreetmap.org/'+id+'.png'; k.appendChild(img); }
    img.style.left=(tx*256-x0)+'px'; img.style.top=(ty*256-y0)+'px';
  }
  k.querySelectorAll('img').forEach(i=>{ if(!da.has(i.dataset.k)) i.remove(); });
  const linie=segs.map(sg=>'<polyline points="'+sg.map(q=>{ const [x,y]=xy(q,z); return (x-x0).toFixed(1)+','+(y-y0).toFixed(1); }).join(' ')+'"/>').join('');
  const punkt=hier ? (()=>{ const [x,y]=xy(hier,z); return '<circle cx="'+(x-x0).toFixed(1)+'" cy="'+(y-y0).toFixed(1)+'" r="8"/>'; })() : '';
  el.querySelector('svg').innerHTML=linie+punkt;
}
const splitListe = splits => splits.length ? '<ol class="hx-liste">'+splits.map((t,i)=>'<li><span>Kilometer '+(i+1)+'</span><span>'+uhr(t)+' /km</span></li>').reverse().join('')+'</ol>' : '';

function lauGps(pos){
  if(!lauf) return;
  const {latitude:lat, longitude:lon, accuracy}=pos.coords;
  if(accuracy>30){ lauStatus('GPS noch ungenau ('+Math.round(accuracy)+' m)'); return; }
  lauHier={p:[+lat.toFixed(5), +lon.toFixed(5)], ts:pos.timestamp};
  lauStatus('');
  if(lauf.start && !lauf.pause) lauPunkt(lauHier.p, pos.timestamp);
  lauKarte();
}
function lauPunkt(p, ts){
  const e=Math.max(0, ts-lauf.start-lauf.aus), alt=lauf.letzter;
  if(alt){
    const d=meter(alt.p, p);
    if(d<8 || d/Math.max(1,(ts-alt.ts)/1000)>12) return;   // Zittern im Stand und Spruenge
    const m0=lauf.m; lauf.m+=d;
    while(lauf.m>=(lauf.splits.length+1)*1000){
      const bei=alt.e+(e-alt.e)*((lauf.splits.length+1)*1000-m0)/d;
      lauf.splits.push(Math.round(bei-lauf.kmAb)); lauf.kmAb=bei;
    }
  }
  if(!alt) lauf.pts.push([]);
  lauf.pts[lauf.pts.length-1].push(p);
  lauf.letzter={p, ts, e};
  lauMerken(); lauZahlen();
}
const lauStatus = t => { const el=lauOv.querySelector('.lau-status'); if(el) el.textContent=t; };
function lauKarte(){
  const el=lauOv.querySelector('.karte');
  if(el && lauf) karte(el, lauf.pts, lauHier && lauHier.p);
}
function lauZahlen(){
  if(!lauf) return;
  const t=lauZeit(), set=(k,v)=>{ const el=lauOv.querySelector(k); if(el && el.innerHTML!==v) el.innerHTML=v; };
  set('.lau-zeit', uhr(t)); set('.lau-km', kmText(lauf.m)); set('.lau-pace', pace(t, lauf.m)+' /km');
  set('.lau-splits', splitListe(lauf.splits));
  syncWake();
}
function lauOrten(){
  if(!navigator.geolocation){ lauStatus('Dieses Gerät liefert keinen Standort.'); return; }
  if(lauWatch!=null) navigator.geolocation.clearWatch(lauWatch);
  lauWatch=navigator.geolocation.watchPosition(lauGps,
    e=>lauStatus(e.code===1 ? 'Standort nicht erlaubt. Erlaube ihn in den Einstellungen oder trag den Lauf von Hand ein.' : 'Kein GPS-Signal'),
    {enableHighAccuracy:true, maximumAge:0, timeout:20000});
}
function laufStart(dayId){
  if(!lauf){
    const f=dayId ? findDay(dayId) : null;
    lauf={name:f ? f.day.name : 'Lauf', dayId:f ? dayId : null, start:null, pause:null, aus:0, m:0, kmAb:0, splits:[], pts:[], letzter:null};
    lauHier=null;
  }
  lauZeigen(); lauOrten();
}
function lauZeigen(){
  const laeuft=!!lauf.start;
  lauOv.innerHTML='<div class="atwrap hx"><h2 class="hx-name">'+esc(lauf.name)+'</h2><div class="karte"></div>'
    + '<p class="hint lau-status" role="status">'+(lauHier ? '' : 'GPS wird gesucht …')+'</p>'
    + (laeuft ? '<div class="lau-zeit hx-gesamt" role="timer"></div><div class="lau-werte"><div><b class="lau-km"></b><span>Strecke</span></div><div><b class="lau-pace"></b><span>Ø Pace</span></div></div>'
        + '<div class="lau-splits"></div>'
        + (lauf.pause ? '<p class="hint" style="text-align:center">Pause. Die Uhr steht.</p>' : '')
        + '<div class="row"><button class="ghost" data-lauf="pause">'+(lauf.pause?'Weiter':'Pause')+'</button><button data-lauf="ende">Beenden</button></div>'
      : '<p class="hint">Lass die App offen und den Bildschirm an, sonst fehlt ein Stück der Strecke. Die Karte kommt von OpenStreetMap.</p>'
        + '<button class="hx-gross" data-lauf="los">Start</button><div class="row"><button class="ghost" data-lauf="hand">Von Hand eintragen</button><button class="ghost" data-lauf="weg">Abbrechen</button></div>')
    + '</div>';
  lauOv.querySelectorAll('[data-lauf]').forEach(b=>b.onclick=()=>lauAktion[b.dataset.lauf]());
  lauOv.style.display='flex';
  if(!lauTakt) lauTakt=setInterval(lauZahlen, 500);
  lauZahlen(); lauKarte();
}
function lauZu(){
  lauf=null; lauMerken(); lauOv.style.display='none'; lauOv.innerHTML='';
  clearInterval(lauTakt); lauTakt=null;
  if(lauWatch!=null && navigator.geolocation){ navigator.geolocation.clearWatch(lauWatch); lauWatch=null; }
  syncWake(); renderAll();
}
async function lauSpeichern(){
  const id=uid(), ms=lauZeit(), strecke=lauf.m;
  ensureEx('Laufen');
  const w={id, sessionId:id, date:iso(new Date(lauf.start)), exercise:'Laufen', typ:'ausdauer', day:lauf.name,
    ...(lauf.dayId && findDay(lauf.dayId) ? {dayId:lauf.dayId} : {}),
    sets:[{w:round(strecke/1000,2), r:Math.max(0.01, round(ms/60000,2))}], lauf:{pts:lauf.pts, splits:lauf.splits}, note:null, swapped:null};
  db.workouts.push(w);
  if(!await Store.save(db)){ db.workouts=db.workouts.filter(x=>x!==w); toast('Nicht gespeichert. Der Lauf bleibt hier stehen.', true); return; }
  lauZu(); laufAnsehen(id);
}
// Gespeicherter Lauf: ganze Strecke und Kilometerzeiten
function laufAnsehen(id){
  const w=db.workouts.find(x=>x.id===id);
  if(!w || !w.lauf || lauf) return;
  const ms=w.sets[0].r*60000, strecke=w.sets[0].w*1000;
  lauOv.innerHTML='<div class="atwrap hx"><h2 class="hx-name">'+esc(w.day||'Lauf')+'</h2><p class="hint" style="text-align:center;margin:0">'+fmtDate(w.date)+'</p><div class="karte"></div>'
    + '<div class="hx-gesamt">'+uhr(ms)+'</div><div class="lau-werte"><div><b>'+kmText(strecke)+'</b><span>Strecke</span></div><div><b>'+pace(ms,strecke)+' /km</b><span>Ø Pace</span></div></div>'
    + '<div class="lau-splits">'+splitListe(w.lauf.splits)+'</div><button data-lauf="fertig">Fertig</button></div>';
  lauOv.querySelector('[data-lauf=fertig]').onclick=()=>{ lauOv.style.display='none'; lauOv.innerHTML=''; };
  lauOv.style.display='flex';
  karte(lauOv.querySelector('.karte'), w.lauf.pts);
}
const lauAktion = {
  los(){
    lauf.start=Date.now();
    if(lauHier && lauf.start-lauHier.ts<15000) lauPunkt(lauHier.p, lauf.start);
    lauMerken(); lauZeigen();
  },
  weg(){ lauZu(); },
  hand(){
    const id=lauf.dayId; lauZu();
    if(id) return tagTraining(id);
    return laufHand();
  },
  pause(){
    if(lauf.pause){ lauf.aus+=Date.now()-lauf.pause; lauf.pause=null; lauf.letzter=null; } else lauf.pause=Date.now();
    lauMerken(); lauZeigen();
  },
  async ende(){
    const wahl=lauf.m>=10 ? ['Speichern','Verwerfen'] : ['Verwerfen'];
    const i=await askChoice('Lauf beenden?', wahl, wahl.length-1);
    if(i===null || !lauf) return;
    if(wahl[i]==='Verwerfen') lauZu(); else await lauSpeichern();
  },
};
root.addEventListener('click', e=>{ const b=e.composedPath().find(x=>x.dataset && x.dataset.strecke); if(b) laufAnsehen(b.dataset.strecke); });
document.addEventListener('visibilitychange', ()=>{ if(!document.hidden && lauf) lauOrten(); });   // iOS legt das GPS im Hintergrund still
// Nach Neuladen weiterlaufen lassen
function lauWiederher(){
  try{
    const s=JSON.parse(localStorage.getItem(LAUF_KEY));
    if(s && s.start && Array.isArray(s.pts) && Array.isArray(s.splits)){ lauf=s; lauZeigen(); lauOrten(); }
  }catch(e){}
}

/* ---------------- Plan-Assistent: fuehrt Schritt fuer Schritt zu Plan oder Trainingstag ----------------
   pa haelt den Entwurf. Er bleibt, wenn das Fenster zufaellig zugeht; erst "Abbrechen" oder Speichern verwirft ihn. */
const PA_GRUPPEN = {
  'Brust':['Bankdrücken','Schrägbankdrücken KH','Butterfly Maschine','Brustpresse Maschine','Fliegende am Kabel'],
  'Rücken':['Latzug','Rudern am Kabel','Rudern mit Brustauflage','Latzug neutral','Rudern vorgebeugt'],
  'Schultern':['Schulterdrücken KH','Seitheben KH','Reverse Butterfly Maschine','Face Pulls','Schulterdrücken Maschine'],
  'Beine':['Kniebeuge','Rumänisches Kreuzheben','Beinstrecker','Beinbeuger sitzend','Wadenheben stehend','Beinpresse','Hip Thrust'],
  'Bizeps':['Bizepscurls SZ','Hammercurls','Bizepscurls KH','Preachercurls SZ'],
  'Trizeps':['Trizepsdrücken Seil','Trizepsdrücken über Kopf am Kabel','Trizepsdrücken Kabel','French Press SZ'],
  'Bauch':['Crunches am Kabel','Beinheben hängend','Plank','Bauchmaschine'],
};
const PA_AUSDAUER = ['Laufen','Radfahren','Rudergerät','Schwimmen','Crosstrainer','Gehen'];
const PA_MIT_GEWICHT = ['Schlitten schieben','Schlitten ziehen','Farmers Carry','Sandsack-Ausfallschritte','Wall Balls'];
let pa = null;
const paTag = name => ({name, n:{}, ex:[], wahl:{}});
const paGewaehlt = t => Object.keys(PA_GRUPPEN).filter(g=>t.n[g]>0);
const paAlle = g => [...new Set([...PA_GRUPPEN[g], ...KATALOG[g], ...db.exercises.filter(n=>muscleOf(n)===g)])];
const paSheet = baueSheet('paOv','paH', '<h2 class="term-h" id="paH"></h2><div class="pa-inhalt"></div><div class="row pa-fuss"></div>');
function paStart(plan){
  if(!pa || pa.plan!==(plan||null)) pa = {plan:plan||null, weg:[{s:plan?'typ':'tage', i:0}], days:plan?[paTag('')]:[], i:0, name:''};
  paZeigen(); paSheet.auf();
}
// Jeder Schritt merkt sich seinen Tag, damit "Zurueck" auch ueber Tagesgrenzen stimmt
const paGeh = s => { pa.weg.push({s, i:pa.i}); paZeigen(); paSheet.ov.querySelector('.pa-inhalt').scrollTop=0; };
// Ein Tag ist fertig: naechster Tag, sonst speichern (Trainingstag) oder Plan benennen
function paTagFertig(){
  if(pa.i<pa.days.length-1){ pa.i++; paGeh('typ'); }
  else if(pa.plan) paSpeichern();
  else paGeh('fertig');
}
function paZeigen(){
  const s=pa.weg[pa.weg.length-1].s, q=x=>paSheet.ov.querySelector(x), el=q('.pa-inhalt');
  const wahl=(wert,t,u='')=>'<button class="pickitem" data-pa="'+esc(wert)+'"><div class="li-t">'+esc(t)+'</div>'+(u?'<div class="li-s">'+esc(u)+'</div>':'')+'</button>';
  const chip=(wert,an)=>'<button class="chip'+(an?' on':'')+'" aria-pressed="'+an+'" data-pa="'+esc(wert)+'">'+esc(wert)+'</button>';
  const zaehler=(k,v,label)=>'<span class="pa-st"><button class="rund" data-minus="'+esc(k)+'" aria-label="'+esc(label)+' weniger">−</button><b>'+v+'</b><button class="rund" data-plus="'+esc(k)+'" aria-label="'+esc(label)+' mehr">+</button></span>';
  const t=pa.days[pa.i];
  const tagVon = pa.days.length>1 ? 'Tag '+(pa.i+1)+' von '+pa.days.length+': ' : '';
  const letzter = pa.plan && pa.i===pa.days.length-1;
  let titel='', html='', weiter=null;
  if(s==='tage'){
    titel='Wie viele Trainingstage?';
    html='<p class="hint">Pro Woche. Für jeden Tag wählst du gleich die Art.</p>'+[1,2,3,4,5,6].map(n=>wahl(n, n===1 ? '1 Tag' : n+' Tage')).join('');
  } else if(s==='typ'){
    titel=tagVon+'Was für ein Training?';
    html=wahl('kraft','Krafttraining','Muskelgruppen und Übungen')+wahl('ausdauer','Ausdauer','Laufen, Rad und Co.')+wahl('hyrox','Hyrox','Stationen in fester Reihenfolge');
  } else if(s==='gruppen'){
    titel=tagVon+'Wie viele Übungen?';
    html='<label class="f" for="paTagName">Name des Tags</label><input id="paTagName" type="text" autocomplete="off" placeholder="z. B. Push oder Oberkörper" value="'+esc(t.name)+'">'
      + Object.keys(PA_GRUPPEN).map(g=>'<div class="pa-z"><span>'+g+'</span>'+zaehler(g, t.n[g]||0, g)+'</div>').join('');
    weiter=paGewaehlt(t).length ? ()=>{
      for(const g in t.wahl) t.wahl[g]=t.wahl[g].slice(0, t.n[g]||0);
      paGeh('waehlen:'+paGewaehlt(t)[0]);
    } : false;
  } else if(s.startsWith('waehlen:')){
    const g=s.slice(8), soll=t.n[g], an=t.wahl[g]=t.wahl[g]||[], reihe=paGewaehlt(t), naechste=reihe[reihe.indexOf(g)+1];
    titel=(t.name.trim() ? t.name.trim()+': ' : '')+g;
    html='<p class="hint">'+an.length+' von '+soll+' gewählt. Die Zahl zeigt die Reihenfolge im Training.</p>'
      + paAlle(g).map(n=>{ const nr=an.indexOf(n)+1; return '<div class="pa-wz"><button class="pickitem pa-w" aria-pressed="'+!!nr+'" data-pa="'+esc(n)+'"><b class="pa-nr">'+(nr||'')+'</b><span>'+esc(n)+'</span></button>'+anlBtn(n)+'</div>'; }).join('');
    weiter=an.length===soll ? ()=>{
      if(naechste){ paGeh('waehlen:'+naechste); return; }
      const alt=t.ex;
      t.ex=reihe.flatMap(k=>t.wahl[k].map(name=>({g:k, name, s:(alt.find(x=>x.name===name)||{}).s||2})));
      paGeh('uebungen');
    } : false;
  } else if(s==='uebungen'){
    titel=(t.name.trim() ? t.name.trim()+': ' : '')+'Passt das?';
    html='<p class="hint">Tippe auf eine Übung, um sie zu tauschen. Rechts stehen die Sätze.</p>'
      + t.ex.map((x,i)=>'<div class="pa-z"><button class="pa-ex" data-ex="'+i+'"><span class="li-t">'+esc(x.name)+'</span><span class="li-s">'+x.g+' · tauschen</span></button>'+anlBtn(x.name)+zaehler(i, x.s, 'Sätze für '+x.name)+'</div>').join('');
    weiter=paTagFertig;
  } else if(s==='ausdauer'){
    titel=tagVon+'Was trainierst du?';
    html='<div class="pickchips">'+PA_AUSDAUER.map(n=>chip(n, t.akt===n)).join('')+'</div>';
    weiter=t.akt ? paTagFertig : false;
  } else if(s==='hyrox'){
    titel=tagVon+'Welches Hyrox?';
    html=wahl('komplett','Komplett','8 × 1 km Laufen und 8 Stationen')+wahl('halb','Halb','4 × 1 km Laufen und die ersten 4 Stationen')+wahl('selbst','Selbst zusammenstellen','Du wählst die Stationen');
  } else if(s==='stationen'){
    titel='Welche Stationen?';
    html='<div class="pickchips">'+HYROX.map(x=>x.split('|')[0]).map(n=>chip(n, t.st.includes(n))).join('')+'</div>'
      + '<button class="chip'+(t.lauf?' on':'')+'" aria-pressed="'+t.lauf+'" data-pa="lauf">Vor jeder Station 1 km laufen</button>';
    weiter=t.st.length ? ()=>{
      const st=HYROX.map(x=>x.split('|')).filter(([n])=>t.st.includes(n)).flatMap(([n,z])=>[...(t.lauf?[{n:'Laufen', z:'1 km', kg:null}]:[]), {n, z, kg:null}]);
      t.hxName='Hyrox'; t.stationen=st; paGeh('gewichte');
    } : false;
  } else if(s==='gewichte'){
    titel='Mit welchem Gewicht?';
    const st=t.stationen, namen=[...new Set(st.map(x=>x.n))].filter(n=>PA_MIT_GEWICHT.includes(n));
    html='<p class="hint">In kg. Leer lassen geht auch.</p>'+(namen.length ? namen.map(n=>'<div class="pa-z"><span>'+n+'</span><input class="pa-kg" type="number" inputmode="decimal" min="0" step="0.5" data-kg="'+esc(n)+'" aria-label="Gewicht für '+esc(n)+'" value="'+(st.find(x=>x.n===n).kg??'')+'"></div>').join('') : '<p class="hint">Deine Stationen brauchen kein Gewicht.</p>');
    weiter=paTagFertig;
  } else {
    titel='Fertig';
    html='<label class="f" for="paName">Name des Plans</label><input id="paName" type="text" autocomplete="off" placeholder="Mein Plan" value="'+esc(pa.name)+'">'
      + pa.days.map(d=>{ const x=paBau(d); return '<div class="te-n"><div class="li-t">'+esc(x.name)+'</div><div class="li-s">'+esc(x.art==='hyrox' ? x.stationen.map(y=>y.n).join(', ') : x.art ? x.ex[0] : x.ex.join(', '))+'</div></div>'; }).join('');
    weiter=paSpeichern;
  }
  const warum = weiter!==false ? '' : s==='gruppen' ? 'Wähl mit „+“ mindestens eine Übung, dann geht es weiter.'
    : s.startsWith('waehlen:') ? 'Wähl genau so viele Übungen, dann geht es weiter.'
    : s==='ausdauer' ? 'Wähl eine Sportart, dann geht es weiter.' : s==='stationen' ? 'Wähl mindestens eine Station, dann geht es weiter.' : '';
  q('#paH').textContent=titel; el.innerHTML=(warum ? '<p class="hint pa-warum">'+warum+'</p>' : '')+html;
  const erster=pa.weg.length<2;
  q('.pa-fuss').innerHTML=(erster ? '' : '<button class="ghost" data-f="zurueck">Zurück</button>') + '<button class="ghost" data-f="ab">Abbrechen</button>'
    + (weiter===null ? '' : '<button data-f="weiter"'+(weiter?'':' disabled')+'>'+(s==='fertig' || (letzter && ['uebungen','ausdauer','gewichte'].includes(s)) ? 'Speichern' : 'Weiter')+'</button>');
  q('[data-f=ab]').onclick=()=>{ pa=null; paSheet.zu(); };
  if(!erster) q('[data-f=zurueck]').onclick=()=>{ pa.weg.pop(); pa.i=pa.weg[pa.weg.length-1].i; paZeigen(); };
  if(weiter) q('[data-f=weiter]').onclick=weiter;
  el.querySelectorAll('[data-pa]').forEach(b=>b.onclick=()=>paWahl(s, b.dataset.pa));
  if(q('#paTagName')) q('#paTagName').oninput=e=>{ t.name=e.target.value; };
  if(q('#paName')) q('#paName').oninput=e=>{ pa.name=e.target.value; };
  el.querySelectorAll('[data-kg]').forEach(i=>i.oninput=()=>{ const v=num(i.value); for(const x of t.stationen) if(x.n===i.dataset.kg) x.kg=v>0 ? v : null; });
  const stufe=(k,d)=>{
    if(s==='gruppen') t.n[k]=Math.max(0, Math.min(6, (t.n[k]||0)+d));
    else t.ex[k].s=Math.max(1, Math.min(12, t.ex[k].s+d));
    paZeigen();
  };
  el.querySelectorAll('[data-minus]').forEach(b=>b.onclick=()=>stufe(b.dataset.minus,-1));
  el.querySelectorAll('[data-plus]').forEach(b=>b.onclick=()=>stufe(b.dataset.plus,1));
  el.querySelectorAll('[data-ex]').forEach(b=>b.onclick=async()=>{
    const x=t.ex[+b.dataset.ex];
    const frei=paAlle(x.g).filter(n=>!t.ex.some(y=>y.name===n));
    const i=await askChoice(x.name+' tauschen gegen', frei);
    if(i===null || !pa) return;
    if(t.wahl[x.g]) t.wahl[x.g]=t.wahl[x.g].map(n=>n===x.name ? frei[i] : n);
    x.name=frei[i]; paZeigen();
  });
}
function paWahl(s, w){
  const t=pa.days[pa.i];
  if(s==='tage'){
    // Schon Eingestelltes bleibt, wenn man nur zurueckgeblaettert hat
    pa.days=Array.from({length:+w}, (_,i)=>pa.days[i]||paTag('Tag '+(i+1)));
    pa.i=0; paGeh('typ');
  } else if(s==='typ'){
    t.art = w==='kraft' ? undefined : w;
    if(w==='hyrox'){ t.st=t.st||[]; t.lauf=t.lauf!==false; }
    paGeh(w==='kraft' ? 'gruppen' : w);
  } else if(s.startsWith('waehlen:')){
    const g=s.slice(8), an=t.wahl[g];
    if(an.includes(w)) an.splice(an.indexOf(w),1);
    else if(an.length<t.n[g]) an.push(w);
    else return toast('Schon '+t.n[g]+' gewählt. Tippe eine an, um sie abzuwählen.');
    paZeigen();
  } else if(s==='ausdauer'){
    t.akt=w; paZeigen();
  } else if(s==='hyrox'){
    if(w==='selbst') return paGeh('stationen');
    t.hxName = w==='halb' ? 'Hyrox halb' : 'Hyrox komplett';
    t.stationen=hyroxKomplett().slice(0, w==='halb'?8:16);
    paGeh('gewichte');
  } else if(s==='stationen'){
    if(w==='lauf') t.lauf=!t.lauf; else t.st = t.st.includes(w) ? t.st.filter(n=>n!==w) : [...t.st, w];
    paZeigen();
  }
}
// Aus dem Entwurf eines Tags wird, was gespeichert und in der Uebersicht gezeigt wird
function paBau(d){
  if(d.art==='hyrox') return {name:d.hxName, art:'hyrox', ex:[], stationen:d.stationen};
  if(d.art==='ausdauer') return {name:d.akt, art:'ausdauer', ex:[d.akt]};
  return {name:(d.name||'').trim().slice(0,80)||'Tag', ex:d.ex.map(x=>x.name)};
}
async function paSpeichern(){
  if(!pa) return;
  const tage=pa.days.map(d=>{
    const x=paBau(d);
    if(x.art==='hyrox') return {id:uid(), ...x, ziel:{}, stationen:x.stationen.map(y=>({...y}))};
    x.ex.forEach(n=>ensureEx(n));
    return {id:uid(), ...x, ziel:x.art ? {} : Object.fromEntries(d.ex.map(y=>[y.name,{s:y.s, r:null}]))};
  });
  const entwurf=pa, plan=pa.plan ? db.splits.find(x=>x.id===pa.plan) : null;
  const neu=plan || {id:uid(), name:freierName((pa.name||'').trim().slice(0,80)||'Mein Plan', db.splits.map(x=>x.name)), days:[]};
  const vorher=neu.days.slice();
  pa=null;   // ein Doppeltipp legt sonst zweimal an
  neu.days.push(...tage);
  if(!plan) db.splits.push(neu);
  if(!await Store.save(db)){ neu.days=vorher; if(!plan) db.splits=db.splits.filter(x=>x!==neu); pa=entwurf; toast('Nicht gespeichert. Dein Entwurf bleibt.', true); return; }
  paSheet.zu();
  planListe=false;
  if(plan) openDay=tage[0].id; else { openDay=null; planOffen=neu.id; }
  renderAll(); window.scrollTo(0,0); toast(plan ? 'Trainingstag angelegt' : 'Plan angelegt');
}

/* ---------------- Einstieg: Trainingsvorlagen ---------------- */
// Nur Uebungen aus dem mitgelieferten Katalog. Jede bekommt 2 Saetze als Ziel,
// je grosser Muskelgruppe hoechstens 8 Saetze am Tag. Wird als normaler Split angelegt.
const TAGE = {
  push:  ['Bankdrücken','Schrägbankdrücken KH','Butterfly Maschine','Schulterdrücken KH','Seitheben KH','Trizepsdrücken Seil','Trizepsdrücken über Kopf am Kabel'],
  pull:  ['Latzug','Rudern am Kabel','Rudern mit Brustauflage','Bizepscurls SZ','Hammercurls'],
  beine: ['Kniebeuge','Rumänisches Kreuzheben','Beinstrecker','Wadenheben stehend'],
  ober:  ['Schrägbankdrücken','Brustpresse Maschine','Latzug neutral','Rudern Maschine','Schulterdrücken Maschine','Bizepscurls KH','Trizepsdrücken Kabel'],
  unter: ['Hackenschmidt-Kniebeuge','Beinbeuger sitzend','Hip Thrust','Wadenheben sitzend','Crunches am Kabel'],
  brust: ['Bankdrücken','Schrägbankdrücken KH','Butterfly Maschine','Trizepsdrücken Seil'],
  ruecken: ['Latzug','Rudern vorgebeugt','Rudern am Kabel','Bizepscurls SZ'],
  schultern: ['Schulterdrücken KH','Seitheben KH','Reverse Butterfly Maschine'],
  arme:  ['Bizepscurls SZ','Trizepsdrücken Seil','Hammercurls','French Press SZ'],
};
const VORLAGEN = [
  {name:'Ganzkörper', info:'2 Tage im Wechsel', days:[
    ['Ganzkörper A', ['Beinpresse','Bankdrücken','Latzug']],
    ['Ganzkörper B', ['Kniebeuge','Schulterdrücken KH','Rudern vorgebeugt']]]},
  {name:'Push Pull Beine', info:'3er-Split', days:[['Push', TAGE.push], ['Pull', TAGE.pull], ['Beine', TAGE.beine]]},
  {name:'5er-Split', info:'Push, Pull, Beine, Oberkörper, Unterkörper', days:[['Push', TAGE.push], ['Pull', TAGE.pull], ['Beine', TAGE.beine], ['Oberkörper', TAGE.ober], ['Unterkörper', TAGE.unter]]},
  {name:'Muskelgruppen', info:'5 Tage: Brust, Rücken, Beine, Schultern, Arme', days:[['Brust und Trizeps', TAGE.brust], ['Rücken und Bizeps', TAGE.ruecken], ['Beine', TAGE.beine], ['Schultern', TAGE.schultern], ['Arme', TAGE.arme]]},
  {name:'Hyrox', info:'8 × 1 km Laufen und 8 Stationen', days:[['Hyrox komplett', 'hyrox']]},
];
async function vorlageAnlegen(v){
  const s={id:uid(), name:freierName(v.name, db.splits.map(x=>x.name)), days:v.days.map(([name,ex])=>ex==='hyrox' ? {id:uid(), name, art:'hyrox', ex:[], ziel:{}, stationen:hyroxKomplett()}
    : {id:uid(), name, ex:[...ex], ziel:Object.fromEntries(ex.map(e=>[e,{s:2, r:null}]))})};
  s.days.forEach(d=>d.ex.forEach(ensureEx));
  db.splits.push(s);
  await Store.save(db); renderAll();
  return s;
}
$('#addVorlage').onclick = async()=>{
  const i = await askChoice('Vorlage wählen', VORLAGEN.map(v=>v.name+' · '+v.info));
  if(i==null) return;
  planOffen=(await vorlageAnlegen(VORLAGEN[i])).id; planListe=false; renderPlan(); window.scrollTo(0,0); toast('Vorlage angelegt');
};

/* ---------------- Teilen ----------------
   Produkte, Mahlzeiten und Plaene als Datei, ohne Server. Hinein kommt nur, was
   hier ausdruecklich genannt ist: keine Einheiten, Koerperwerte, Notizen oder IDs.
   Beim Empfaenger kommt alles dazu, nie wird etwas ersetzt. */
const nurFelder = (o, zahlen, texte) => { const e={}; for(const k of texte) if(o[k]) e[k]=String(o[k]).slice(0,120); for(const k of zahlen) if(o[k]!=null) e[k]=o[k]; return e; };
const teilProdukt = (code, c) => ({code, ...nurFelder(c, ['kc100','pr100','ft100','cb100','s100','fib100'], ['name','brand'])});
const teilMahlzeit = m => ({name:String(m.name).slice(0,80), items:(m.items||[]).map(i=>nurFelder(i, NUM_CART, ['pname','text']))});
const teilPlan = s => ({name:String(s.name||'Plan').slice(0,80), days:s.days.map(d=>{
  const z={}; for(const e of d.ex) if(d.ziel && Object.hasOwn(d.ziel,e)) z[e]={s:d.ziel[e].s, r:d.ziel[e].r};
  return {name:String(d.name||'Tag').slice(0,80), ex:[...d.ex], ziel:z, ...(d.art ? {art:d.art} : {}), ...(d.stationen ? {stationen:d.stationen.map(x=>({n:x.n, z:x.z, kg:x.kg}))} : {})}; })});
async function teile({produkte=[], mahlzeiten=[], plaene=[]}){
  const gruppen={};
  for(const s of plaene) for(const d of s.days) for(const e of d.ex) if(!KAT_GRUPPE[e]) gruppen[e]=muscleOf(e);
  const messen={};
  for(const s of plaene) for(const d of s.days) for(const e of d.ex) if(db.exArt[e]) messen[e]=db.exArt[e];
  const inhalt={logbuchTeil:1, produkte:produkte.map(c=>teilProdukt(c, db.customBarcodes[c])), mahlzeiten:mahlzeiten.map(teilMahlzeit), plaene:plaene.map(teilPlan), gruppen, messen};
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
  const mm=d.messen && typeof d.messen==='object' ? d.messen : {};
  return {
    art:e=>Object.hasOwn(mm,e) && Object.hasOwn(ARTEN,mm[e]) ? mm[e] : null,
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
  q('.te-l').innerHTML=gr('Pläne', s.map(x=>[x.name, x.days.map(y=>y.name+': '+(y.art==='hyrox' ? tagUmfang(y) : y.ex.join(', '))).join(' · ')]))
    + gr('Mahlzeiten', m.map(x=>[x.name, mealSetKcal(x)+' kcal']))
    + gr('Produkte', p.map(x=>[x.name+(x.brand?' ('+x.brand+')':''), nf(x.kc100,0)+' kcal, '+nf(x.pr100||0,1)+' g Protein / 100 g']));
  const ok=q('.te-ok'); ok.disabled=false; ok.textContent='Hinzufügen ('+neu+')';
  ok.onclick=async()=>{
    const alt=db; ok.disabled=true;
    db={...db, customBarcodes:{...(db.customBarcodes||{})}, savedMeals:[...(db.savedMeals||[])], splits:[...db.splits], exercises:[...db.exercises], exGroups:{...db.exGroups}, exArt:{...db.exArt}};
    for(const {code,...x} of p) db.customBarcodes[code]=x;
    for(const x of m) db.savedMeals.push({id:uid(), name:freierName(x.name, db.savedMeals.map(y=>y.name)), items:x.items});
    // Welcher Plan aktiv ist, darf sich durch den Import nicht aendern
    const aktiv=aktiverPlan(); if(aktiv) db.ui={...(db.ui||{}), plan:aktiv.id};
    for(const x of s){
      for(const y of x.days) for(const e of y.ex){
        const a=t.art(e), neueUeb=!db.exercises.includes(e) && !db.workouts.some(w=>w.exercise===e);   // eigene Wahl bleibt
        ensureEx(e); const g=t.gruppe(e); if(g && !KAT_GRUPPE[e] && !Object.hasOwn(db.exGroups,e)) db.exGroups[e]=g;
        if(a && neueUeb) db.exArt[e]=a; }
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
  // Offene Tastatur: die Leiste wuerde sonst ueber ihr mitten im Bild haengen
  root.host.toggleAttribute('tastatur', /^(INPUT|TEXTAREA|SELECT)$/.test(root.activeElement?.tagName||'') && de.clientHeight-vv.height*vv.scale>150);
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
  if(ae && ae.id==='dayNote') ae.blur();        // Notiz noch unter dem alten Tag sichern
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
  const laeuft = restoreDraft();
  if(laeuft) toast('Laufendes Training wiederhergestellt');
  showView('body');
  hxWiederher(); lauWiederher();
  if(!db.ui.design && !laeuft && !hx && !lauf) designSheet.auf();   // nie mitten im Training fragen
  document.addEventListener('visibilitychange', ()=>{ if(!document.hidden) refreshToday(true); });
  window.addEventListener('pageshow', ()=>refreshToday(true));
  setInterval(refreshToday, 30000);
})();

}
customElements.define('logbuch-app', LogbuchApp);
})();
