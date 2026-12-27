/* Отдаёт страницу из телефона, поэтому длинный ответ в адресе не уходит на сервер */
const V='proverka-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.add(new Request('./',{cache:'reload'}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(caches.open(V).then(c=>c.match('./')).then(r=>r||fetch('./')))});
