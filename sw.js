/* Service worker de Puck: guarda la app para usarla sin conexión.
   La versión de caché (puck-20261215175924) la sustituye build.sh en dist/sw.js por una marca de tiempo. */
const CACHE = 'puck-20261215175924';
const FONT_CACHE = 'puck-fonts-v1';   // Manrope de Google Fonts: se guarda la primera vez que carga
const ASSETS = [
  './', './index.html', './manifest.json',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-180.png',
  './icons/icon-maskable-192.png', './icons/icon-maskable-512.png'
];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

const OFFLINE_PAGE = `<!doctype html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Puck</title><style>
:root{color-scheme:dark;--bg:#050506;--text:#ececf0;--text2:#8e8e96;--accent:#34d38d}
body{margin:0;min-height:100dvh;display:grid;place-items:center;background:var(--bg);color:var(--text);
font:15px/1.45 system-ui,sans-serif;text-align:center;padding:24px}
h1{font-size:20px;margin:0 0 8px;font-weight:600}
p{color:var(--text2);margin:0 0 20px;max-width:280px}
code{font-size:12px;color:var(--text2);word-break:break-all}
button{background:var(--accent);color:#03170d;border:0;border-radius:12px;padding:13px 22px;font:600 15px system-ui}
</style></head><body><div>
<h1 id="h"></h1><p id="p"></p>
<button id="b" onclick="location.reload()"></button>
<p style="margin-top:20px"><code id="u"></code></p></div>
<script>
var M={es:['Sin conexión','Puck no pudo cargarse. Comprueba tu conexión e inténtalo de nuevo.','Reintentar'],
 en:['No connection','Puck could not load. Check your internet and try again.','Retry'],
 it:['Nessuna connessione','Puck non è riuscito a caricarsi. Controlla la connessione e riprova.','Riprova']};
var l=((navigator.languages&&navigator.languages[0])||navigator.language||'es').slice(0,2), m=M[l]||M.es;
document.documentElement.lang=l; document.getElementById('h').textContent=m[0];
document.getElementById('p').textContent=m[1]; document.getElementById('b').textContent=m[2];
document.getElementById('u').textContent=location.href;
</script></body></html>`;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== FONT_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  // tipografía: primero la copia guardada, si no hay se descarga y se guarda
  if (FONT_HOSTS.includes(url.hostname)) {
    e.respondWith(
      caches.open(FONT_CACHE).then(c => c.match(e.request).then(hit => hit ||
        fetch(e.request).then(res => {
          if (res.ok || res.type === 'opaque') c.put(e.request, res.clone()).catch(() => {});
          return res;
        })
      ))
    );
    return;
  }
  // otros orígenes (p. ej. sincronización): sin caché
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        // solo se guardan respuestas correctas del propio sitio
        if (res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() =>
        caches.match(e.request).then(hit => {
          if (hit) return hit;
          if (e.request.mode === 'navigate') {
            return caches.match('./index.html').then(shell =>
              shell || new Response(OFFLINE_PAGE, {
                status: 200,
                headers: { 'Content-Type': 'text/html; charset=utf-8' }
              })
            );
          }
          return Response.error();
        })
      )
  );
});
