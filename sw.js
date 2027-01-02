const CACHE='county-line-v4.3.0-35cbb7bd18ac';
const FILES=["./assets/ClusteredLighting-B2fi2Bv1.js","./assets/afro01-CE8x2xB5.bin","./assets/afro01-Hq3sCNJh.webp","./assets/afro01-base-CpWPOSih.webp","./assets/afro01-medium-DHMo_540.webp","./assets/anatomy-BBw1v2XQ.bin","./assets/bob02-2WaNzYXH.webp","./assets/bob02-Bfp8GNAZ.bin","./assets/bob02-base-ARrAaxWZ.webp","./assets/bob02-medium-DlAYGRlz.webp","./assets/brow-DWq3XiOQ.webp","./assets/county-worker-C4vDiILo.js","./assets/dist-D5eUHhHv.js","./assets/gnm-head-Drja3MRC.bin","./assets/hair-LXQmSoYu.webp","./assets/identities-B6VA2_81.bin","./assets/index--zAk_Rz5.css","./assets/index-B-03Q3yK.js","./assets/lamplists-Cxw9XSsy.js","./assets/lash-DVXVXRmq.webp","./assets/mips.worker-dkBDlr9d.js","./assets/people-Db4QfTqf.bin","./assets/ponytail01-DeKI4JCt.bin","./assets/ponytail01-base-W_SoPEdd.webp","./assets/ponytail01-ig8WM2mc.webp","./assets/ponytail01-medium-BLT3c61-.webp","./assets/portrait-dMeoOupc.bin","./assets/portrait-lod-CMzB4bwG.bin","./assets/renderer-IxPXc4ZL.js","./assets/residents-3_SBBxZx.js","./assets/shell-Csp6G2si.bin","./assets/skin-base-CXozDu4-.webp","./assets/skin-tImPglNN.webp","./credits.txt","./fonts/barlow-condensed-latin-400-normal.woff2","./fonts/barlow-condensed-latin-700-normal.woff2","./fonts/caveat-latin.woff2","./fonts/kalam-latin.woff2","./index.html","./manifest.webmanifest","./mark.svg","./materials/aerial_grass_rock.jpg","./materials/asphalt_02.jpg","./models/bale.glb","./models/barn.glb","./models/billboard.glb","./models/boxcar.glb","./models/cedar.glb","./models/church.glb","./models/corn.glb","./models/cottonwood.glb","./models/cow.glb","./models/crossing.glb","./models/deer.glb","./models/deputy.glb","./models/elevator.glb","./models/farmhouse.glb","./models/fence.glb","./models/grainbin.glb","./models/grip.glb","./models/helicopter.glb","./models/heron.glb","./models/hopper.glb","./models/hound.glb","./models/locomotive.glb","./models/mailbox.glb","./models/mainstreet.glb","./models/man.glb","./models/maple.glb","./models/patrol.glb","./models/pivot.glb","./models/pole.glb","./models/propane.glb","./models/ranch.glb","./models/silo.glb","./models/soybean.glb","./models/station.glb","./models/stopsign.glb","./models/streetlight.glb","./models/tanker.glb","./models/track.glb","./models/tractor.glb","./models/trailer.glb","./models/watertower.glb","./models/windpump.glb","./models/woman.glb","./sound/asphalt.mp3","./sound/cb-14.mp3?mix=2","./sound/cb-wait.mp3?mix=2","./sound/cinder-road.mp3","./sound/day.mp3","./sound/deer.mp3","./sound/dispatch-2.mp3?mix=2","./sound/dispatch.mp3?mix=2","./sound/foley.mp3","./sound/gravel.mp3","./sound/heron.mp3","./sound/hound.mp3","./sound/idle.mp3","./sound/kcln-1.mp3?mix=2","./sound/kcln-2.mp3?mix=2","./sound/kcln-3.mp3?mix=2","./sound/kcln-4.mp3?mix=2","./sound/kcln-5.mp3?mix=2","./sound/kcln-crossing.mp3?mix=2","./sound/kcln-jar.mp3?mix=2","./sound/kcln-mile.mp3?mix=2","./sound/kcln-mother.mp3?mix=2","./sound/kcln-witness.mp3?mix=2","./sound/night.mp3","./sound/organ.mp3","./sound/pull.mp3","./sound/rain.mp3","./sound/rotor.mp3","./sound/second-shift.mp3","./sound/thunder.mp3","./sound/wail.mp3","./sound/wiper.mp3","./sound/yelp.mp3","./title.webp"];
const scope=self.registration.scope;
const urls=new Set(FILES.map(path=>new URL(path,scope).href));
// On a weak connection an incomplete upgrade must never replace a working copy.
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  if(!FILES.length)return;
  const cache=await caches.open(CACHE);
  await cache.addAll(FILES.map(path=>new Request(new URL(path,scope),{cache:'reload'})));
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  if(!FILES.length)return;
  for(const name of await caches.keys())if(name.startsWith('county-line-v')&&name!==CACHE)await caches.delete(name);
  await self.clients.claim();
 })());
});
// Only the worker in control can confirm that this page's edition is ready.
self.addEventListener('message',event=>{
 if(event.data?.type!=='offline-check'||!urls.has(event.data.entry))return;
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  if((await cache.keys()).length===urls.size)event.source?.postMessage({type:'offline-ready'});
 })());
});
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(scope)||!FILES.length)return;
 const page=req.mode==='navigate'&&[scope,scope+'index.html'].includes(req.url.split(/[?#]/)[0]);
 if(!page&&!urls.has(req.url))return;
 // Navigation alone may fall back to HTML. Keep each hashed asset's own MIME type.
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  if(page){
   try{const live=await fetch(req);if(live.ok)return live}catch{}
   return await cache.match(scope+'index.html')||Response.error();
  }
  return await cache.match(req)||fetch(req);
 })());
});
