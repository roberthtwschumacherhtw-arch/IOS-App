// Logbuch Service Worker – App offline verfügbar machen
const CACHE = 'logbuch-v3';
const APP = './';                       // eine Kopie der App, egal mit welcher Adresse geoeffnet
const EXTRA = ['vendor/zxing.min.js', 'vendor/uebungen.js'];  // Scanner, Uebungsbilder; die grosse Excel-Bibliothek erst bei Benutzung
const WARTEN_MS = 3000;                 // danach startet bei schwachem Netz die gespeicherte Kopie

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.add(new Request(APP, { cache: 'reload' }));
    // Fehlt ein Extra, soll die App trotzdem offline starten koennen
    await Promise.all(EXTRA.map(u => c.add(u).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('logbuch-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // externe (Open Food Facts) nicht abfangen

  if (req.mode === 'navigate') { e.respondWith(netzZuerst(e, APP)); return; }
  e.respondWith(kopieZuerst(e, req));
});

// Nur gueltige Antworten speichern: eine Fehlerseite darf die gute Kopie nie ersetzen.
async function holen(req, key, init) {
  const net = await fetch(req, init);
  if (net.ok) {
    const c = await caches.open(CACHE);
    await c.put(key, net.clone()).catch(() => {});   // z. B. Speicher voll
  }
  return net;
}

// App: neueste Fassung, aber bei Fehler oder langsamem Netz die gespeicherte.
// Der Abruf laeuft im Hintergrund weiter, die neue Fassung kommt beim naechsten Start.
async function netzZuerst(e, key) {
  // Am Browser-Zwischenspeicher vorbei nachfragen: GitHub erlaubt ihm sonst 10 Minuten alte Fassungen
  const netz = holen(e.request, key, { cache: 'no-cache' });
  e.waitUntil(netz.catch(() => {}));
  const kopie = await (await caches.open(CACHE)).match(key);
  if (!kopie) return netz;
  const zuLangsam = new Promise(r => setTimeout(() => r(null), WARTEN_MS));
  try {
    const net = await Promise.race([netz, zuLangsam]);
    return net && net.ok ? net : kopie;
  } catch (_) {
    return kopie;
  }
}

// Bibliotheken: sofort aus der Kopie, sie aendern sich nur mit einer neuen Cache-Version.
async function kopieZuerst(e, req) {
  const kopie = await (await caches.open(CACHE)).match(req);
  return kopie || holen(req, req);
}
