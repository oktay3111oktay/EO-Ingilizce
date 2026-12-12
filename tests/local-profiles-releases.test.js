import test from 'node:test';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {defaultProfiles,profileStateKey,profileConsentKey,profilePreferenceKey,createLocalProfile,renameLocalProfile,verifyPassword,makePassword} from '../src/local-profiles.js';
if(!globalThis.crypto)globalThis.crypto=webcrypto;
test('local profiles preserve the original data key and isolate new state and preferences',()=>{
 assert.equal(profileStateKey('local'),'app');
 assert.equal(profileConsentKey('local'),'coach-speech-consent');
 assert.equal(profilePreferenceKey('local','key'),'key');
 for(const id of ['a','b']){
  assert.notEqual(profileStateKey(id),'app');
  assert.notEqual(profileConsentKey(id),'coach-speech-consent');
  assert.notEqual(profilePreferenceKey(id,'key'),'key');
 }
 assert.notEqual(profileStateKey('a'),profileStateKey('b'));
});
test('create and rename named local profile without altering existing data identity',async()=>{
 const original=defaultProfiles(),next=await createLocalProfile(original,'Learner','example-pass-123','profile-a');
 assert.equal(original.length,1);
 assert.equal(next.length,2);
 assert.notEqual(next[1].password.hash,'example-pass-123');
 assert.equal(await verifyPassword('example-pass-123',next[1].password),true);
 assert.equal(await verifyPassword('wrong-password',next[1].password),false);
 await assert.rejects(createLocalProfile(next,' learner ','another-pass','profile-b'),/already in use/);
 const renamed=await renameLocalProfile(next,'local','Original user','owner-pass-123');
 assert.equal(renamed[0].id,'local');
 assert.equal(profileStateKey(renamed[0].id),'app');
 assert.equal(await verifyPassword('owner-pass-123',renamed[0].password),true);
 assert.deepEqual(renamed[1],next[1]);
 await assert.rejects(makePassword('short'),/8–128/);
});
test('new worker does not change pinned release until a fully downloaded version is explicitly selected',async()=>{
 const scope='https://example.test/app/',prefix='erkan-ingilizce-shell-v',control='erkan-ingilizce-release-selection-v1',handlers={},stores=new Map();
 const key=r=>typeof r==='string'?r:r.url;
 const caches={
  async has(n){return stores.has(n)},
  async keys(){return [...stores.keys()]},
  async open(n){if(!stores.has(n))stores.set(n,new Map());const map=stores.get(n);return {match:async r=>map.get(key(r))?.clone(),put:async(r,v)=>{map.set(key(r),v.clone())}}},
  async delete(n){return stores.delete(n)}
 };
 const old=await caches.open(prefix+'0.3.114'),newer=await caches.open(prefix+'0.3.115'),settings=await caches.open(control);
 for(const [cache,version] of [[old,'0.3.114'],[newer,'0.3.115']]){
  await cache.put(scope+'__release_ready__',new Response(version));await cache.put(scope+'index.html',new Response(version));
 }
 await settings.put(scope+'__selected_release__',new Response('0.3.114'));
 const script=readFileSync(new URL('../service-worker.js',import.meta.url),'utf8').replaceAll('0.3.114','0.3.115');
 vm.runInNewContext(script,{self:{registration:{scope},clients:{claim:async()=>{}},addEventListener:(k,h)=>handlers[k]=h},caches,URL,Response,Request,fetch:async()=>{throw Error('unexpected network')}});
 let promise;handlers.activate({waitUntil:p=>promise=p});await promise;
 assert.equal(await (await settings.match(scope+'__selected_release__')).text(),'0.3.114');
 const navigate=async()=>{handlers.fetch({request:{url:scope+'index.html?launch=home',method:'GET',mode:'navigate'},respondWith:p=>promise=p});return await(await promise).text()};
 assert.equal(await navigate(),'0.3.114');
 const select=async version=>{let reply;handlers.message({data:{type:'SELECT_RELEASE',version},ports:[{postMessage:v=>reply=v}],waitUntil:p=>promise=p});await promise;return reply};
 assert.equal((await select('0.3.116')).ok,false);
 assert.equal(await navigate(),'0.3.114');
 assert.equal((await select('0.3.115')).ok,true);
 assert.equal(await navigate(),'0.3.115');
 assert.equal(await caches.has(prefix+'0.3.114'),true);
});
