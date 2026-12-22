// Guarda o app no aparelho para funcionar sem internet (laboratório e casa).
const CACHE = 'trilha-v14';
const FILES = ['./', './index.html', './manifest.webmanifest', './icone.svg', './icone-180.png', './icone-192.png', './icone-512.png', './conteudo/desenhos.js', './conteudo/ano1.js', './conteudo/ano2.js', './conteudo/ano3.js', './conteudo/ano4.js', './conteudo/ano5.js', './conteudo/extra1.js', './conteudo/extra2.js', './conteudo/extra3.js', './conteudo/extra4.js', './conteudo/extra5.js'];
// Português e Ciências: figuras, padrões de questão e conteúdo de cada ano
FILES.push('./conteudo/tracos.js', './conteudo/figuras.js', './conteudo/materiais.js', './conteudo/cenas.js', './conteudo/ciencias.js', './conteudo/comum.js', './conteudo/letras.js', './conteudo/por1.js', './conteudo/por2.js', './conteudo/por3.js', './conteudo/por4.js', './conteudo/por5.js', './conteudo/cie1.js', './conteudo/cie2.js', './conteudo/cie3.js', './conteudo/cie4.js', './conteudo/cie5.js');
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
