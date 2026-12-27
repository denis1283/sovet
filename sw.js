/* Сначала свежая страница из сети, без сети берём сохранённую */
const V='proverka-2';
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.add(new Request('./',{cache:'reload'}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const old=(await caches.keys()).filter(k=>k.startsWith('proverka-')&&k!==V);
  await Promise.all(old.map(k=>caches.delete(k)));await self.clients.claim();
  /* Прежняя версия показывала сохранённую страницу: один раз обновляем открытые вкладки */
  if(old.length)for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{});
})()));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch('./',{cache:'no-cache'}).catch(()=>caches.match('./')))});
