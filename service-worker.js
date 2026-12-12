const CACHE='erkan-ingilizce-shell-v0.3.111',FILES=['./','./index.html','./style.css?v=141','./manifest.webmanifest','./icon.svg','./icon.svg?v=131','./icon-premium-192.png','./icon-premium-512.png','./vendor/jszip.min.js','./src/review-copies.js?v=127','./src/review-copies.js?v=141','./src/review-art.js?v=127','./src/coach-archive.js?v=138','./src/coach-archive.js?v=127','./src/coach-quick.js?v=137','./src/coach-context.js?v=139','./src/core.js?v=141','./src/core.js?v=127','./src/db.js?v=127','./src/db.js?v=141','./src/importers.js?v=127','./src/speech.js?v=127','./src/lessons.js?v=127','./src/app.js?v=141','./src/personal-vocabulary.js?v=141','./src/business-examples.js?v=140','./src/translator-worker.js?v=127','./src/online-translation.js?v=127','./src/personal-tutor.js?v=127','./src/business-catalog.js?v=127','./src/business-expansion.js?v=127','./src/business-expansion-1.js?v=127','./src/business-expansion-2.js?v=127','./src/business-expansion-3.js?v=127','./src/business-expansion-4.js?v=127','./src/ocr.js?v=127','./src/ocr-frame.html','./src/ocr-structure.js?v=127','./src/consolidation.js?v=127','./src/study-ui.js?v=127','./src/card-visuals.js?v=127','./src/whisper-worker.js?v=127&mode=en','./src/whisper-worker.js?v=127&mode=mixed','./src/whisper-worker.js?v=127&mode=mixed-small','./src/local-chat-worker.js?v=127','./src/phoneme-worker.js?v=127','./src/phoneme-ctc.js?v=127','./src/audio-study.js?v=127'];
const RELEASE='0.3.111';
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 try{
  const requests=FILES.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'}));
  const responses=await Promise.all(requests.map(req=>fetch(req)));
  if(responses.some(r=>!r.ok))throw Error('Incomplete application shell');
  const html=await responses[FILES.indexOf('./index.html')].clone().text();
  if(!html.includes('name="english-release" content="'+RELEASE+'"'))throw Error('Release not yet consistent');
  const core=await responses[FILES.indexOf('./src/core.js?v=141')].clone().text();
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
  const cache=await caches.open(CACHE);
  // Versioned shell files are immutable within a release. Serve the matching cached version first.
  if(FILES.some(path=>path.includes('?v=')&&new URL(path,self.registration.scope).href===req.url)){const saved=await cache.match(req);if(saved)return saved}
  try{const response=await fetch(req,{cache:req.mode==='navigate'?'no-store':'no-cache'});if(response.ok)return response;const fallback=await cache.match(req)||(req.mode==='navigate'?await cache.match(new URL('./index.html',self.registration.scope)):null);return fallback||response}
  catch(error){
   return await cache.match(req)||(req.mode==='navigate'?await cache.match(new URL('./index.html',self.registration.scope)):null)||Response.error();
  }
 })());
});
