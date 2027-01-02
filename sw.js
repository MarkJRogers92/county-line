const CACHE='county-line-v3.1.0';
const STATIC=/\.(glb|mp3|webp|woff2|bin|jpg|jpeg|png|svg|txt)$/i;

self.addEventListener('install',event=>{
 self.skipWaiting();
 event.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./mark.svg'])).catch(()=>{}));
});

self.addEventListener('activate',event=>{
 event.waitUntil(
  caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('county-line-')&&k!==CACHE).map(k=>caches.delete(k))))
   .then(()=>self.clients.claim()).catch(()=>{})
 );
});

self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET')return;
 let url;
 try{url=new URL(req.url)}catch{return}
 if(url.origin!==self.location.origin)return;
 if(STATIC.test(url.pathname)){
  event.respondWith(
   caches.match(req).then(hit=>hit||fetch(req).then(res=>{
    if(res&&res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy)).catch(()=>{})}
    return res;
   })).catch(()=>caches.match(req))
  );
  return;
 }
 event.respondWith(
  fetch(req).then(res=>{
   if(res&&res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy)).catch(()=>{})}
   return res;
  }).catch(()=>caches.match(req).then(hit=>hit||caches.match('./index.html')))
 );
});
