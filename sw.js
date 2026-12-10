// Seslioku servis çalışanı: çevrimdışı çalışma ve "Paylaş → Seslioku" desteği.
// Yeni sürüm yayımlarken CACHE adını artır.
const CACHE = 'seslioku-v5.3.1';
const SHARE = 'seslioku-share';
const SHELL = [
  './', 'index.html', 'manifest.webmanifest', 'favicon.ico',
  'icons/favicon-32.png', 'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== SHARE && k.startsWith('seslioku-')).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Başka uygulamadan paylaşılan metin ya da dosya: önbelleğe konur, sayfa ?shared=1 ile açılır.
async function handleShare(req) {
  try {
    const fd = await req.formData();
    const c = await caches.open(SHARE);
    for (const k of await c.keys()) await c.delete(k);
    await c.put('shared-meta', new Response(JSON.stringify({
      title: String(fd.get('title') || ''), text: String(fd.get('text') || ''), url: String(fd.get('url') || '')
    }), { headers: { 'Content-Type': 'application/json' } }));
    const files = fd.getAll('files').filter(f => f && typeof f === 'object' && f.size);
    for (let i = 0; i < Math.min(files.length, 5); i++) {
      await c.put(`shared-file-${i}`, new Response(files[i], {
        headers: { 'Content-Type': files[i].type || 'application/octet-stream', 'X-File-Name': encodeURIComponent(files[i].name || `dosya-${i + 1}`) }
      }));
    }
  } catch (_) {}
  return Response.redirect('./?shared=1', 303);
}

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method === 'POST' && url.origin === location.origin && url.pathname.endsWith('/share-target')) {
    e.respondWith(handleShare(req));
    return;
  }
  if (req.method !== 'GET') return;

  // Sayfanın kendisi: önce ağ (güncellemeler hemen gelsin), yoksa önbellek.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put('index.html', copy));
      return r;
    }).catch(() => caches.match('index.html').then(r => r || caches.match('./'))));
    return;
  }

  // Aynı kaynaktaki dosyalar ve PDF okuyucusu (cdnjs): önbellekten ver, arkada tazele.
  const sameOrigin = url.origin === location.origin;
  const pdfjs = url.hostname === 'cdnjs.cloudflare.com' && url.pathname.includes('/pdf.js/');
  if (!sameOrigin && !pdfjs) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(req);
    const net = fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
