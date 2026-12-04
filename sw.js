// Cambia este número cada vez que actualices la app (v1, v2, v3...)
const VERSION="wb27-v3";
const FILES=["./","index.html","manifest.json","icon-180.png","icon-192.png","icon-512.png","audio/hi-eye.mp3","audio/hi-museum.mp3","audio/hi-palace.mp3","audio/hi-tower.mp3","audio/hi-westminster.mp3","audio/say-eye.mp3","audio/say-museum.mp3","audio/say-palace.mp3","audio/say-tower.mp3","audio/say-westminster.mp3"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
function timeout(ms){return new Promise((_,rej)=>setTimeout(()=>rej("t"),ms))}
self.addEventListener("fetch",e=>{
 const r=e.request;if(r.method!=="GET")return;
 const isPage=r.mode==="navigate"||r.destination==="document";
 if(isPage){
  // Primero lo más nuevo: con conexión carga la versión actual; sin conexión (o lenta) abre la guardada
  e.respondWith(Promise.race([fetch(r,{cache:"no-store"}),timeout(3500)]).then(res=>{const cp=res.clone();caches.open(VERSION).then(c=>c.put("index.html",cp));return res}).catch(()=>caches.match("index.html").then(x=>x||caches.match("./"))));
  return;
 }
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(x=>x||fetch(r).then(res=>{const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp));return res})));
});
