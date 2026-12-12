import test from 'node:test';
import assert from 'node:assert/strict';
import {coachInput,askOpenAI} from '../functions/coach-core.js';
test('OpenAI transport preserves exact question and returns structured bilingual examples',async()=>{
 const q='"Engagement plan" ve "audit scope" arasındaki fark nedir?';
 const reply={sections:[{title:'Engagement plan vs audit scope',explanation:'Plan çalışmanın nasıl yürütüleceğini, kapsam ise sınırlarını belirler.',examples:[{en:'The engagement plan sets the timing.',tr:'Görev planı zamanlamayı belirler.'},{en:'The audit scope defines the boundaries.',tr:'Denetim kapsamı sınırları belirler.'}]}]};
 const result=await askOpenAI({mode:'answer',question:q},{apiKey:'mock-value',model:'mock-model',fetcher:async(url,opts)=>{assert.equal(url,'https://api.openai.com/v1/responses');const body=JSON.parse(opts.body);assert.equal(body.input,q);assert.equal(body.store,false);assert.equal(body.text.format.strict,true);return {ok:true,json:async()=>({status:'completed',output:[{type:'message',content:[{type:'output_text',text:JSON.stringify(reply)}]}]})}}});
 assert.equal(result.sections[0].examples.length,2);assert.equal(result.sections[0].examples[0][0],reply.sections[0].examples[0].en);
});
test('invalid input and incomplete replies fail closed',async()=>{assert.throws(()=>coachInput({mode:'examples',question:'test',count:99}));await assert.rejects(askOpenAI({mode:'answer',question:'test'},{apiKey:'mock-value',model:'mock-model',fetcher:async()=>({ok:true,json:async()=>({status:'incomplete'})})}));});
