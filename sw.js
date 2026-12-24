// Cache one complete release at a time. Active games keep the current version.
const prefix='road270-'+self.registration.scope+'-';
const cacheName=prefix+'db6fb42fbb794ca2';
const files=["index.html", "game.webmanifest", "icon180.png", "icon192.png", "icon512.png", "licenses.txt", "Build/Site.loader.js", "Build/Site.data.unityweb", "Build/Site.wasm.unityweb", "Build/Site.framework.js.unityweb"];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(
    files.map(file=>new Request(file,{cache:'reload'})))));
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const key of await caches.keys())
      if(key.startsWith(prefix)&&key!==cacheName) await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  if(event.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return;
  url.search='';
  if(url.href===self.registration.scope) url.pathname+='index.html';
  event.respondWith(caches.open(cacheName).then(async cache=>
    await cache.match(url.href)||fetch(event.request)));
});
