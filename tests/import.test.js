import test from 'node:test';import assert from 'node:assert/strict';import {createRequire} from 'node:module';const require=createRequire(import.meta.url);globalThis.JSZip=require('../vendor/jszip.min.cjs');globalThis.DOMParser=class{};const {importFiles}=await import('../src/importers.js');const state=()=>({sources:[],cards:[]});
test('TXT import and duplicate protection',async()=>{let s=state();let f=new File(['audit - denetim\nrisk - risk'],'notes.txt');let a=await importFiles([f],s,'Vocabulary');assert.equal(a.cards,2);assert.ok(s.cards.every(x=>x.status==='pending'));let b=await importFiles([f],s,'Vocabulary');assert.equal(b.duplicates,1);assert.equal(s.cards.length,2)});
test('updated WhatsApp archive only new text',async()=>{let s=state();let f=new File(['01.12.26 12:30 - A: audit - denetim'],'chat.txt');await importFiles([f],s,'Grammar',true);let g=new File(['01.12.26 12:30 - A: audit - denetim\n02.12.26 12:30 - A: stock - stok'],'chat.txt');let r=await importFiles([g],s,'Grammar',true);assert.equal(r.cards,1);assert.equal(r.duplicates,1);assert.equal(s.cards.length,2)});
test('ZIP handles multiple files and preserves unsupported originals',async()=>{let z=new JSZip();z.file('chat.txt','risk - risk');z.file('pic.png',new Uint8Array([1,2,3]));let b=await z.generateAsync({type:'uint8array'});let s=state(),r=await importFiles([new File([b],'WhatsApp.zip')],s,'Vocabulary',true);assert.equal(r.sources,2);assert.equal(r.cards,1);assert.match(s.sources.find(x=>x.kind==='image').warning,/OCR/)});
test('PDF not falsely extracted',async()=>{let s=state();let r=await importFiles([new File(['%PDF-1.4'],'doc.pdf')],s,'Grammar');assert.equal(r.cards,0);assert.equal(s.sources[0].kind,'pdf');assert.match(s.sources[0].warning,/henüz|entegre değil/)});

test('OCR image creates pending cards and preserves original',async()=>{let s=state(),f=new File(['image'],'words.png');let r=await importFiles([f],s,'Vocabulary',true,()=>{},{ocr:async()=>({text:'audit - denetim\nrisk - risk',confidence:92})});assert.equal(r.ocrDone,1);assert.equal(r.cards,2);assert.equal(s.sources[0].ocrStatus,'done');assert.ok(s.cards.every(c=>c.ocr&&c.status==='pending'));assert.equal(s.cards[0].en,'audit');assert.equal(s.cards[0].tr,'denetim');let again=await importFiles([f],s,'Vocabulary',false,()=>{},{ocr:async()=>{throw Error('duplicate should skip')}});assert.equal(again.duplicates,1)});
test('retry a previously stored screenshot without duplicating source',async()=>{let s=state(),f=new File(['image'],'retry.jpg');await importFiles([f],s,'Vocabulary');let sid=s.sources[0].id;let fail=await importFiles([f],s,'Vocabulary',false,()=>{},{ocr:async()=>{throw Error('offline')}});assert.equal(fail.ocrFailed,1);assert.equal(s.sources.length,1);assert.equal(s.sources[0].ocrStatus,'error');let ok=await importFiles([f],s,'Vocabulary',false,()=>{},{ocr:async()=>({text:'stock - stok',confidence:77})});assert.equal(ok.ocrDone,1);assert.equal(s.sources.length,1);assert.equal(s.cards[0].sourceId,sid)});
test('ZIP image OCR and TXT paths remain separate',async()=>{let z=new JSZip();z.file('chat.txt','01.12.26 12:30 - A: risk - risk');z.file('screenshot.png','image');let b=await z.generateAsync({type:'uint8array'}),s=state();let r=await importFiles([new File([b],'chat.zip')],s,'Vocabulary',true,()=>{},{ocr:async()=>({text:'audit - denetim',confidence:90})});assert.equal(r.ocrDone,1);assert.equal(r.cards,2);assert.equal(s.sources.length,2)});

test('additional WhatsApp ZIP preserves approved cards and history',async()=>{
 const s={sources:[],cards:[],attempts:[{id:'attempt1',skill:'meaning',score:100}]};
 const zip=async(text)=>{let z=new JSZip();z.file('chat.txt',text);return new File([await z.generateAsync({type:'uint8array'})],'WhatsApp.zip')};
 await importFiles([await zip('01.12.26 12:30 - A: audit - denetim')],s,'Vocabulary',true);
 s.cards[0].status='approved';s.cards[0].review={meaning:{streak:3}};
 const original=structuredClone(s.cards[0]);const history=structuredClone(s.attempts);
 const updated=await zip('01.12.26 12:30 - A: audit - denetim\n02.12.26 12:30 - A: stock - stok');
 const report=await importFiles([updated],s,'Vocabulary',true);
 assert.equal(report.cards,1);assert.equal(report.duplicates,1);
 assert.deepEqual(s.cards[0],original);assert.deepEqual(s.attempts,history);
 assert.equal(s.cards[1].status,'pending');
 const repeated=await importFiles([updated],s,'Vocabulary',true);
 assert.equal(repeated.cards,0);assert.equal(s.cards.length,2);
});
