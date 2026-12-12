import test from 'node:test';
import assert from 'node:assert/strict';
import {coachPrompt,geminiCoachRequest,geminiConfigured,geminiPilotActive,parseGeminiCoach} from '../src/gemini-coach.js';
test('Gemini is default with or without query; local is explicit only',()=>{assert.equal(geminiConfigured(),true);assert.equal(geminiPilotActive(undefined,''),true);assert.equal(geminiPilotActive(undefined,'?gemini=1'),true);assert.equal(geminiPilotActive(undefined,'?gemini=0'),false);assert.equal(geminiPilotActive({enabled:false,pilotOnly:false},'?gemini=1'),false)});
test('mock Gemini request preserves two multi-word audit terms and yields bilingual cards',async()=>{
 const question='"Engagement plan" ve "audit scope" arasındaki fark nedir?';
 const reply={sections:[{title:'Engagement plan vs audit scope',explanation:'Plan çalışmanın nasıl yürütüleceğini, kapsam ise sınırlarını belirler.',examples:[{en:'The engagement plan sets the timing.',tr:'Görev planı zamanlamayı belirler.'},{en:'The audit scope defines the boundaries.',tr:'Denetim kapsamı sınırları belirler.'}]}]};
 const Schema={object:x=>x,array:x=>x,string:()=>({type:'string'})};
 const response=await geminiCoachRequest(question,'answer',0,{load:async()=>({backend:{},ai:{Schema,getGenerativeModel:(_,opts)=>({generateContent:async prompt=>{assert.ok(prompt.includes(question));assert.equal(opts.generationConfig.responseMimeType,'application/json');return {response:{text:()=>JSON.stringify(reply)}}}})}})});
 assert.equal(response.sections[0].examples.length,2);
 assert.equal(response.sections[0].examples[1][0],reply.sections[0].examples[1].en);
});
test('reject malformed, duplicate, untranslated or insufficient examples',()=>{
 const pair={en:'We review invoices.',tr:'Faturaları inceliyoruz.'};
 assert.throws(()=>parseGeminiCoach(JSON.stringify({examples:[pair,pair]}),'examples',2));
 assert.throws(()=>parseGeminiCoach(JSON.stringify({examples:[pair]}),'examples',2));
 assert.throws(()=>parseGeminiCoach(JSON.stringify({examples:[{en:pair.en,tr:pair.en}]}),'examples',1));
 assert.throws(()=>coachPrompt('test','examples',99));
});
test('more examples returns requested bilingual pairs',()=>{
 assert.deepEqual(parseGeminiCoach('{"examples":[{"en":"We checked the ledger.","tr":"Defteri kontrol ettik."}]}','examples',1).examples,[['We checked the ledger.','Defteri kontrol ettik.']]);
});
