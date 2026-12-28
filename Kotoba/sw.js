// Service worker: guarda la app para usarla sin conexión (la IA sí necesita internet).
const CACHE = 'kotoba-v28';
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'css/styles.css',
  'js/app.js', 'js/util.js', 'js/store.js', 'js/srs.js', 'js/tts.js', 'js/ai.js', 'js/exercises.js',
  'js/runner.js', 'js/reminders.js', 'js/theme.js', 'js/speech.js', 'js/speak-ui.js', 'js/views/speak.js',
  'js/views/home.js', 'js/views/course.js', 'js/views/review.js', 'js/views/mixed.js', 'js/views/exam.js', 'js/views/ai.js', 'js/views/ai-free.js', 'js/views/guided.js', 'js/chat-script.js', 'data/ja/chats.js', 'data/en/chats.js', 'js/views/settings.js',
  'js/views/dictionary.js', 'js/views/kanji.js', 'js/views/kanji-exam.js', 'js/kanji-draw.js', 'js/stroke-check.js',
  'data/courses.js', 'data/ja/kana.js', 'data/ja/units-a.js', 'data/ja/units-b.js', 'data/ja/units-c.js', 'data/ja/units-d.js', 'data/ja/kanji-n5.js', 'data/ja/kanji-strokes.js',
  'data/ja/exam-n5.js',
  'data/ja/units-n4-a.js', 'data/ja/units-n4-b.js', 'data/ja/units-n4-c.js', 'data/ja/units-n4-d.js',
  'data/ja/kanji.js', 'data/ja/kanji-n4.js', 'data/ja/kanji-strokes-n4.js', 'data/ja/exam-n4.js',
  ...'abcdefghij'.split('').map(x => `data/ja/units-n3-${x}.js`),
  'data/ja/kanji-n3.js', 'data/ja/kanji-strokes-n3.js', 'data/ja/exam-n3.js',
  ...'abcdefghijkl'.split('').map(x => `data/ja/units-n2-${x}.js`),
  'data/ja/kanji-n2.js', 'data/ja/kanji-strokes-n2.js', 'data/ja/exam-n2.js',
  ...'abcdefghijkl'.split('').map(x => `data/ja/units-n1-${x}.js`),
  'data/ja/kanji-n1.js', 'data/ja/kanji-strokes-n1.js', 'data/ja/exam-n1.js',
  // Inglés
  'js/views/english.js', 'js/views/exam-en.js',
  'data/en/units-a1-a.js', 'data/en/units-a1-b.js', 'data/en/units-a1-c.js', 'data/en/units-a1-d.js', 'data/en/helpers.js', 'data/en/units-a2-a.js', 'data/en/units-a2-b.js', 'data/en/units-a2-c.js', 'data/en/units-a2-d.js', 'data/en/exam-a2.js', 'data/en/units-b1-a.js', 'data/en/units-b1-b.js', 'data/en/units-b1-c.js', 'data/en/units-b1-d.js', 'data/en/units-b1-e.js', 'data/en/exam-b1.js', 'data/en/units-b2-a.js', 'data/en/units-b2-b.js', 'data/en/units-b2-c.js', 'data/en/units-b2-d.js', 'data/en/units-b2-e.js', 'data/en/exam-b2.js', 'data/en/units-c1-a.js', 'data/en/units-c1-b.js',
  'data/en/units-c1-c.js', 'data/en/units-c1-d.js', 'data/en/units-c1-e.js', 'data/en/exam-c1.js', 'data/en/extras.js', 'data/en/phrasal.js', 'data/en/exam-a1.js',
  // Francés
  'js/langs.js', 'js/french.js', 'js/views/french.js', 'js/views/exam-fr.js',
  'data/fr/helpers.js', 'data/fr/units-a1-a.js', 'data/fr/units-a1-b.js', 'data/fr/units-a1-c.js', 'data/fr/units-a1-d.js', 'data/fr/units-a2-a.js', 'data/fr/units-a2-b.js', 'data/fr/units-a2-c.js', 'data/fr/units-a2-d.js', 'data/fr/exam-a2.js', 'data/fr/units-b1-a.js', 'data/fr/units-b1-b.js', 'data/fr/units-b1-c.js', 'data/fr/units-b1-d.js', 'data/fr/units-b1-e.js', 'data/fr/exam-b1.js', 'data/fr/extras.js', 'data/fr/exam-a1.js', 'data/fr/placement.js', 'data/fr/chats.js',
  // Prueba de nivel
  'js/views/placement.js', 'js/views/placement-card.js', 'data/ja/placement.js', 'data/en/placement.js',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Red primero (para recibir contenido nuevo) y caché si no hay conexión.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html')))
  );
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(list => list[0] ? list[0].focus() : self.clients.openWindow('./')));
});
