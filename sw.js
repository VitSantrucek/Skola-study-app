// Offline support for the installed web app. test.mjs checks that FILES covers everything the page needs.
// Bump the version when anything in assets/ changes; those files are served from the cache first.
const CACHE = 'pocket-1';
const FONTS = ['AMS-Regular', 'Caligraphic-Bold', 'Caligraphic-Regular', 'Fraktur-Bold', 'Fraktur-Regular', 'Main-Bold',
  'Main-BoldItalic', 'Main-Italic', 'Main-Regular', 'Math-BoldItalic', 'Math-Italic', 'SansSerif-Bold', 'SansSerif-Italic',
  'SansSerif-Regular', 'Script-Regular', 'Size1-Regular', 'Size2-Regular', 'Size3-Regular', 'Size4-Regular', 'Typewriter-Regular'];
const FILES = ['./', 'app.js', 'check.js', 'firebase-config.js', 'gas.js', 'icons.js', 'progress.js', 'style.css',
  'manifest.webmanifest', 'content/fyzika.js', 'content/chemie.js',
  'assets/logo.svg', 'assets/horizon.webp', 'assets/icon-180.png', 'assets/icon-192.png', 'assets/icon-512.png',
  'assets/fonts/fonts.css', 'assets/fonts/manrope-latin-wght-normal.woff2', 'assets/fonts/manrope-latin-ext-wght-normal.woff2',
  'assets/fonts/source-serif-4-latin-wght-normal.woff2', 'assets/fonts/source-serif-4-latin-ext-wght-normal.woff2',
  'assets/katex/katex.min.css', 'assets/katex/katex.min.js', 'assets/katex/auto-render.min.js',
  ...FONTS.map(name => `assets/katex/fonts/KaTeX_${name}.woff2`)];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
});
self.addEventListener('activate', e => e.waitUntil((async () => {
  // Only our own caches: other GitHub Pages projects share this origin.
  for (const key of await caches.keys()) if (key.startsWith('pocket-') && key !== CACHE) await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = () => cache.match(e.request, { ignoreSearch: true });
    if (url.pathname.includes('/assets/')) return await saved() || fetch(e.request);
    // Code and lessons come from the network, so a new version shows up right away. Offline uses the last one.
    try {
      const response = await fetch(e.request);
      if (response.ok) await cache.put(e.request, response.clone());
      return response;
    } catch (error) {
      const copy = await saved();
      if (copy) return copy;
      throw error;
    }
  })());
});
