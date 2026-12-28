// Service worker. vite.config.ts inserisce versione ed elenco dei file durante la build.
const CACHE = 'commedia-__VERSIONE__'
const FILES = __FILE__

// Tutto o niente: se manca un file la versione nuova non si installa e resta quella vecchia, completa.
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))))
})

// Si toccano solo le cache di questa app: su auticad.github.io ce ne sono altre.
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((k) => Promise.all(k.filter((x) => x.startsWith('commedia-') && x !== CACHE).map((x) => caches.delete(x))))
    .then(() => self.clients.claim()))
})

self.addEventListener('message', (e) => {
  if (e.data === 'aggiorna') self.skipWaiting()
})

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (e.request.method !== 'GET' || !url.href.startsWith(self.registration.scope)) return
  // le risposte del server non si conservano mai: consumi e accesso devono essere quelli veri
  if (url.pathname.includes('/api/')) return
  const chiave = e.request.mode === 'navigate' ? new URL('index.html', self.registration.scope).href : url.href
  e.respondWith(caches.open(CACHE).then((c) => c.match(chiave)).then((r) => r ?? fetch(e.request)))
})
