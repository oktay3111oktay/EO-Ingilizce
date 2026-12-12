import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {reviewedRelations,parseRelations} from '../src/word-relations.js';
const worker=await readFile(new URL('../src/local-chat-worker.js',import.meta.url),'utf8');
test('worker emits the correct request id on generation for coach and reply',async()=>{
 const messages=[];const self={postMessage:m=>messages.push(m)};
 const mock={env:{backends:{onnx:{wasm:{}}}},pipeline:async()=>async()=>[{generated_text:'SYN: inspection ||| teftiş\\nANT: NONE'}]};
 const source=worker.replace("await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1')",'mock');
 new Function('self','mock','navigator',source)(self,mock,{gpu:null});
 for(const [type,id] of [['coach',41],['reply',42]]){
 await self.onmessage({data:{id,type,forceCPU:true,messages:[{role:'system',content:'Test'},{role:'user',content:'Audit'}]}});
 assert.ok(messages.some(m=>m.id===id&&m.stage==='generate'));
 assert.ok(messages.some(m=>m.id===id&&m.type==='result'));
 assert.ok(!messages.some(m=>m.id===id&&m.type==='error'));
 }
});
test('chain of custody reviewed contextual equivalents and no artificial antonym',()=>{
 const r=reviewedRelations('Chain of custody');assert.equal(r.synonyms.length,2);assert.deepEqual(r.antonyms,[]);assert.equal(r.noAntonym,true);
});
test('unknown term requires actual suggestions and validates generated results',()=>{
 assert.equal(reviewedRelations('unknown test term'),null);const r=parseRelations('SYN: inspection ||| teftiş\\nANT: NONE','audit');assert.equal(r.synonyms[0][0],'inspection');assert.equal(r.noAntonym,true);
});
