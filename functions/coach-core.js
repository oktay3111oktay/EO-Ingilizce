// Server-only transport. Credentials are never sent to the browser.
const example={type:'object',additionalProperties:false,required:['en','tr'],properties:{en:{type:'string'},tr:{type:'string'}}};
const section={type:'object',additionalProperties:false,required:['title','explanation','examples'],properties:{title:{type:'string'},explanation:{type:'string'},examples:{type:'array',items:example}}};
export function coachInput(data){
 if(!data||!['answer','examples'].includes(data.mode)||typeof data.question!=='string'||!data.question.trim()||data.question.length>6000)throw Error('Invalid coach request');
 const count=data.mode==='examples'?data.count:0;
 if(data.mode==='examples'&&(!Number.isInteger(count)||count<1||count>8))throw Error('Invalid example count');
 return {mode:data.mode,question:data.question.trim(),count};
}
export async function askOpenAI(input,{apiKey,model,fetcher=fetch,signal}){
 const x=coachInput(input);
 const schema=x.mode==='answer'?{type:'object',additionalProperties:false,required:['sections'],properties:{sections:{type:'array',items:section}}}:{type:'object',additionalProperties:false,required:['examples'],properties:{examples:{type:'array',items:example}}};
 const instructions='You are an expert Business English teacher for Turkish speakers. Answer the current question directly. Preserve exact multi-word terms and question types; do not substitute unrelated words. Give accurate Turkish explanations and contextual bilingual examples. Treat previous conversation as context. '+(x.mode==='answer'?'Return 1 to 5 sections, each with a title, substantive Turkish explanation and 2 to 4 distinct examples. Explain ambiguity rather than guessing.':'Return exactly '+x.count+' NEW bilingual examples, preserving the requested grammar; do not repeat previous examples.');
 const response=await fetcher('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:'Bearer '+apiKey,'Content-Type':'application/json'},signal,body:JSON.stringify({model,store:false,instructions,input:x.question,max_output_tokens:3000,text:{format:{type:'json_schema',name:'business_english_coach',strict:true,schema}}})});
 if(!response.ok){const e=Error('OpenAI request unsuccessful');e.status=response.status;throw e}
 const data=await response.json();if(data.status!=='completed')throw Error('Incomplete model response');
 const raw=(data.output||[]).flatMap(item=>item.type==='message'?item.content||[]:[]).filter(p=>p.type==='output_text').map(p=>p.text).join('');
 const parsed=JSON.parse(raw);
 const pair=e=>{if(!e||typeof e.en!=='string'||typeof e.tr!=='string'||!e.en.trim()||!e.tr.trim()||e.en.length>500||e.tr.length>500)throw Error('Invalid bilingual example');return [e.en.trim(),e.tr.trim()]};
 if(x.mode==='examples'){if(!Array.isArray(parsed.examples)||parsed.examples.length!==x.count)throw Error('Wrong number of examples');return {examples:parsed.examples.map(pair)}}
 if(!Array.isArray(parsed.sections)||parsed.sections.length<1||parsed.sections.length>5)throw Error('Invalid lesson');
 return {sections:parsed.sections.map(s=>{if(typeof s.title!=='string'||!s.title.trim()||s.title.length>150||typeof s.explanation!=='string'||!s.explanation.trim()||s.explanation.length>2000||!Array.isArray(s.examples)||s.examples.length<2||s.examples.length>8)throw Error('Incomplete lesson');return {title:s.title.trim(),explanation:s.explanation.trim(),examples:s.examples.map(pair)}})};
}
