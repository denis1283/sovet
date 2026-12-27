/* Страница и шрифты лежат в телефоне. Есть сеть: берём свежую страницу, нет сети: сохранённую. */
const V='sovet-49e8bd0a71',FILES=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^(sovet|proverka)-/.test(x)&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(V),old=await c.match('./');
    const net=fetch('./',{cache:'no-cache'}).then(x=>{if(!x.ok)throw 0;return x});if(!old)return net;
    return Promise.race([net,new Promise(k=>setTimeout(()=>k(old),2500))]).catch(()=>old)})());return}
  e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true})).then(x=>x||fetch(r)))});
