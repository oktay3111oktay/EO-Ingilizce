const CACHE='erkan-ingilizce-shell-v0.3.143',FILES=['./','./index.html','./style.css?v=161','./manifest.webmanifest','./icon.svg','./icon.svg?v=131','./icon-premium-192.png','./icon-premium-512.png','./vendor/jszip.min.js','./src/review-copies.js?v=127','./src/review-copies.js?v=141','./src/review-art.js?v=127','./src/coach-archive.js?v=138','./src/coach-archive.js?v=127','./src/coach-quick.js?v=137','./src/coach-context.js?v=172','./src/core.js?v=173','./src/core.js?v=127','./src/db.js?v=127','./src/db.js?v=141','./src/db.js?v=144','./src/db.js?v=160','./src/db.js?v=162','./src/db.js?v=163','./src/db.js?v=172','./src/local-profiles.js?v=144','./src/profile-ui.js?v=172','./src/invite-install.js?v=145','./src/cloud-service.js?v=144','./src/firebase-config.js?v=144','./src/importers.js?v=127','./src/speech.js?v=127','./src/lessons.js?v=127','./src/app.js?v=173','./src/gemini-coach.js?v=167','./src/gemini-config.js?v=167','./src/coach-lexical.js?v=172','./src/word-relations.js?v=159','./src/personal-vocabulary.js?v=151','./src/personal-vocabulary.js?v=160','./src/personal-vocabulary.js?v=162','./src/personal-vocabulary.js?v=163','./src/personal-vocabulary.js?v=164','./src/business-examples.js?v=140','./src/translator-worker.js?v=127','./src/online-translation.js?v=127','./src/personal-tutor.js?v=127','./src/business-catalog.js?v=127','./src/business-catalog.js?v=173','./src/catalog-reviewed-examples.js?v=173','./src/business-expansion.js?v=173','./src/business-expansion-1.js?v=128','./src/business-expansion-2.js?v=127','./src/business-expansion-3.js?v=127','./src/business-expansion-4.js?v=127','./src/ocr.js?v=127','./src/ocr-frame.html','./src/ocr-structure.js?v=127','./src/consolidation.js?v=127','./src/study-ui.js?v=127','./src/card-visuals.js?v=127','./src/whisper-worker.js?v=127&mode=en','./src/whisper-worker.js?v=127&mode=mixed','./src/whisper-worker.js?v=127&mode=mixed-small','./src/local-chat-worker.js?v=159','./src/phoneme-worker.js?v=127','./src/phoneme-ctc.js?v=127','./src/audio-study.js?v=127'];
const RELEASE='0.3.143';
// The selected release is independent of the service worker's latest version.
// Install newer shells in the background, but never switch the user's selected
// shell without explicit approval. The first release using this protocol is 0.3.114.
const PREFIX='erkan-ingilizce-shell-v',CONTROL='erkan-ingilizce-release-selection-v1';
const scoped=path=>new URL(path,self.registration.scope).href;
const PIN=scoped('./__selected_release__'),READY=scoped('./__release_ready__');
const validVersion=v=>typeof v==='string'&&/^\d+\.\d+\.\d+$/.test(v);
async function readPin(){const cache=await caches.open(CONTROL),r=await cache.match(PIN);const v=r?await r.text():null;return validVersion(v)?v:null}
async function writePin(v){const cache=await caches.open(CONTROL);await cache.put(PIN,new Response(v))}
async function readyCache(v){if(!validVersion(v)||!await caches.has(PREFIX+v))return null;const cache=await caches.open(PREFIX+v);return await cache.match(READY)?cache:null}
async function selectedRelease(){return await readPin()||RELEASE}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 try{
  const requests=FILES.map(path=>new Request(scoped(path),{cache:'reload'}));
  const responses=await Promise.all(requests.map(req=>fetch(req)));
  if(responses.some(r=>!r.ok))throw Error('Incomplete application shell');
  const html=await responses[FILES.indexOf('./index.html')].clone().text();
  if(!html.includes('name="english-release" content="'+RELEASE+'"'))throw Error('Release not yet consistent');
  const core=await responses[FILES.indexOf('./src/core.js?v=173')].clone().text();
  if(!core.includes("VERSION='"+RELEASE+"'"))throw Error('Core release mismatch');
  await Promise.all(requests.map((req,i)=>cache.put(req,responses[i])));
  await cache.put(READY,new Response(RELEASE));
  await self.skipWaiting();
 }catch(error){await caches.delete(CACHE);throw error}
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 // A newly installed worker may serve an older, selected shell.
 // Retain complete shells and never clear IndexedDB.
 if(!await readPin())await writePin(RELEASE);
 await self.clients.claim();
})()));
self.addEventListener('message',event=>{
 if(event.data?.type!=='SELECT_RELEASE'||!event.ports[0])return;
 event.waitUntil((async()=>{
  const port=event.ports[0],version=event.data.version;
  try{
   if(!await readyCache(version))throw Error('This release is not fully downloaded yet. Please check again.');
   await writePin(version);port.postMessage({ok:true,version});
  }catch(error){port.postMessage({ok:false,error:String(error.message||error)})}
 })());
});
function unavailablePage(){
 return new Response('<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1"><h1>Saved application version unavailable</h1><p>The selected application files were removed from browser storage. Learning records have not been cleared by this update mechanism.</p><p><a href="./index.html?release-recover=1">Open the latest downloaded version</a></p>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8'}});
}
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 const url=new URL(req.url);
 if(url.searchParams.has('release-check')){event.respondWith(fetch(req,{cache:'no-store'}));return}
 event.respondWith((async()=>{
  if(req.mode==='navigate'&&url.searchParams.get('release-recover')==='1'&&await readyCache(RELEASE))await writePin(RELEASE);
  const pin=await selectedRelease(),cache=await readyCache(pin);
  if(req.mode==='navigate'){
   if(!cache)return unavailablePage();
   return await cache.match(scoped('./index.html'))||unavailablePage();
  }
  if(cache){const saved=await cache.match(req);if(saved)return saved}
  // Existing tabs can still request files that have a unique versioned URL.
  if(url.searchParams.has('v')){
   for(const key of await caches.keys()){
    if(!key.startsWith(PREFIX)||key===PREFIX+pin)continue;
    const other=await readyCache(key.slice(PREFIX.length)),saved=other&&await other.match(req);
    if(saved)return saved;
   }
  }
  try{return await fetch(req,{cache:'no-cache'})}catch{return Response.error()}
 })());
});
