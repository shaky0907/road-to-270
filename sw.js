// Cache one complete release at a time. Active games keep the current version.
const prefix='road270-'+self.registration.scope+'-';
const cacheName=prefix+'aa217e4a88297bbc';
const files={"index.html": "sha384-hr7XlK+A60WcFvjTNiiL/OpxDXdDb1fsStBju/Pk+UNc1OpqlFaHLgOekGHkALfV", "game.webmanifest": "sha384-guouXgK1h8hvYChRuqyD/ZxuJEs5QFVdTUqgSlIct9/UEtZ87XlWl9658VQBCVti", "icon180.png": "sha384-Xg0EHx9ctu/gUpzYyh25tPUJRR+3sYERmR+DAnS/Flm7QfRDH5QDPS4jes+uCaXA", "icon192.png": "sha384-aNP8idYpgJl/2cWALLV9V3Sh2X1oe9BoFvryF+5q9T0HnLsFpKzYUeDj87SOt5W9", "icon512.png": "sha384-yLvZ9TI5m1cNNaKYyV3fPWnPvYlka8EZv5V8CKevzPC1+c1EQI6/ObxkIMk7PQKA", "licenses.txt": "sha384-/15YDaryt99Mn5mC4RXwEChDHQptZ5ir5PwQyr1RD7R+dCVNocZKKgH51IkOan4T", "Build/Site.loader.js": "sha384-8r1qBKgekuiXqddvb4nO29hHemb9InSodw8zyOYMsBb7d0FOtRmOAVDBBVDqEbJU", "Build/Site.data.unityweb": "sha384-QewRLlvlMKQq7qeSEWRuOExWRfpddsRSD51z/JOlk26KSdzFqTdA3vuLJ/kCxBNz", "Build/Site.wasm.unityweb": "sha384-3juje8JSbLjj1AKhxC6p3ShqBO0pOXq1zdT8m6zhfdvFRdnhSk2mGJgdq+Ohr4D4", "Build/Site.framework.js.unityweb": "sha384-5pYQ2I12Zw/3LBrtYgskFoHddTzAFiqjIf0LPTLacfYXqggogTfBy0m0QwqeLGY6"};
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(
    Object.entries(files).map(([file,integrity])=>new Request(file,{cache:'reload',integrity,redirect:'error'})))));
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
