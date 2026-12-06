const CACHE='erkan-ingilizce-shell-v0.3.20',FILES=['./','./index.html','./style.css?v=050','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./vendor/jszip.min.js','./src/core.js?v=050','./src/db.js?v=050','./src/importers.js?v=050','./src/speech.js?v=050','./src/lessons.js?v=050','./src/app.js?v=050','./src/ocr.js?v=050','./src/ocr-frame.html','./src/ocr-structure.js?v=050','./src/consolidation.js?v=050','./src/study-ui.js?v=050','./src/card-visuals.js?v=050','./src/whisper-worker.js?v=050'];
const RELEASE='0.3.20';
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 try{
  const requests=FILES.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'}));
  const responses=await Promise.all(requests.map(req=>fetch(req)));
  if(responses.some(r=>!r.ok))throw Error('Incomplete application shell');
  const html=await responses[FILES.indexOf('./index.html')].clone().text();
  if(!html.includes('name="english-release" content="'+RELEASE+'"'))throw Error('Release not yet consistent');
  const core=await responses[FILES.indexOf('./src/core.js?v=050')].clone().text();
  if(!core.includes("VERSION='"+RELEASE+"'"))throw Error('Core release mismatch');
  await Promise.all(requests.map((req,i)=>cache.put(req,responses[i])));
  await self.skipWaiting();
 }catch(error){await caches.delete(CACHE);throw error}
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 // Delete only obsolete application-shell caches, never IndexedDB or learning records.
 const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('erkan-ingilizce-shell-')&&k!==CACHE).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 const url=new URL(req.url);
 if(url.searchParams.has('release-check')){event.respondWith(fetch(req,{cache:'no-store'}));return}
 event.respondWith((async()=>{
  try{return await fetch(req,{cache:req.mode==='navigate'?'no-store':'no-cache'})}
  catch(error){
   const cache=await caches.open(CACHE);
   return await cache.match(req)||(req.mode==='navigate'?await cache.match(new URL('./index.html',self.registration.scope)):null)||Response.error();
  }
 })());
});
