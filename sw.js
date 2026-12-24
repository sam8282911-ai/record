// 설교기록노트: 앱 파일을 기기에 받아 두어 인터넷이 없어도 열리게 합니다.
// 설교 기록과 PDF는 이 파일과 상관없이 쓰시는 기기 안(저장소 sermon-record)에 따로 저장됩니다.
// 앱을 고쳐서 다시 올릴 때는 아래 VERSION도 하나 올려서(v1 → v2) 함께 올리세요.
// 그러면 모든 기기에 '새 버전이 준비되었습니다' 알림이 뜹니다.
const VERSION = 'v6';
const PREFIX = 'record-';
const APP = PREFIX + 'app-' + VERSION, FONTS = PREFIX + 'fonts';
const FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'privacy.html',
  // 화면을 이루는 그림
  ...'linen light frame paper leather patch ribbon ribbon-end seal cross bible'.split(' ').map(n => 'img/' + n + '.webp'),
  'lib/pdf.min.js', 'lib/pdf.worker.min.js', 'lib/jszip.min.js', 'server/sermon-backup.php.txt',
  // 오래된 한글 PDF를 읽는 표
  ...'Adobe-Korea1-0 Adobe-Korea1-1 Adobe-Korea1-2 Adobe-Korea1-UCS2 KSC-EUC-H KSC-EUC-V KSC-H KSC-Johab-H KSC-Johab-V KSC-V KSCms-UHC-H KSCms-UHC-HW-H KSCms-UHC-HW-V KSCms-UHC-V KSCpc-EUC-H KSCpc-EUC-V UniKS-UCS2-H UniKS-UCS2-V UniKS-UTF16-H UniKS-UTF16-V UniKS-UTF32-H UniKS-UTF32-V UniKS-UTF8-H UniKS-UTF8-V'.split(' ').map(n => 'lib/cmaps/' + n + '.bcmap')];

self.addEventListener('install', e => {
  // 브라우저가 예전에 받아 둔 파일이 아니라 서버의 새 파일을 받습니다. 하나라도 못 받으면 새 버전으로 바꾸지 않습니다.
  e.waitUntil(caches.open(APP).then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' })))));
});

self.addEventListener('activate', e => {
  // 이 앱의 예전 파일만 지웁니다. 같은 깃허브 주소를 쓰는 다른 앱의 파일은 건드리지 않습니다.
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== APP && k !== FONTS).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('message', e => {
  if (e.data === 'skipWaiting') self.skipWaiting();
});

// 같은 주소의 다른 앱이나 브라우저가 받아 둔 파일을 지웠으면, 인터넷이 될 때 빠진 것만 다시 받아 둡니다.
let healing = null;
function heal() {
  return healing = healing || (async () => {
    const c = await caches.open(APP), have = new Set((await c.keys()).map(r => r.url));
    for (const u of FILES) { const url = new URL(u, self.location).href; if (!have.has(url)) await c.add(new Request(url, { cache: 'no-cache' })); }
  })().catch(() => {}).finally(() => { healing = null; });
}

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  if (url.origin === self.location.origin) {
    if (!url.href.startsWith(self.registration.scope)) return;
    // 앱을 멈추고 여는 스위치(status.json)는 기기에 남겨 두지 않고 늘 서버의 것을 봅니다.
    if (/\/status\.json$/.test(url.pathname)) return;
    e.respondWith((async () => {
      const c = await caches.open(APP), home = req.mode === 'navigate' && !/\/privacy\.html$/.test(url.pathname);
      const hit = await c.match(home ? './' : req, { ignoreSearch: true });
      if (hit) return hit;
      const r = await fetch(req);
      // 목록에 없는 파일도 한 번 받으면 남겨 둡니다.
      if (r.ok && r.type === 'basic' && !req.headers.has('range')) c.put(home ? './' : req, r.clone());
      return r;
    })());
    if (req.mode === 'navigate') e.waitUntil(heal());
  } else if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    // 글꼴은 한 번 받으면 기기에 두고 씁니다.
    e.respondWith(caches.open(FONTS).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      const r = await fetch(req);
      if (r.ok || r.type === 'opaque') c.put(req, r.clone());
      return r;
    }));
  }
});
