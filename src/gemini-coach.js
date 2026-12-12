import {geminiCoachConfig as config} from './gemini-config.js?v=167';
export function geminiPilotActive(c=config,search=''){const mode=new URLSearchParams(search).get('gemini');return c.enabled===true&&mode!=='0'&&(!c.pilotOnly||mode==='1')}
export const geminiCoachEnabled=geminiPilotActive(config,typeof location==='undefined'?'':location.search);
export function geminiConfigured(c=config){return !!(c.enabled&&c.firebase?.apiKey&&c.firebase?.projectId&&c.firebase?.appId&&c.recaptchaSiteKey&&c.model)}
const instructions='You are a Business English teacher for Turkish speakers. Answer the exact current question, including multiword terms, directly. Prior conversation is context. Explain ambiguity rather than silently replacing terms. Use natural, accurate Turkish translations and distinct business scenarios. Never invent facts or placeholders.';
export function coachPrompt(question,mode,count){
 if(typeof question!=='string'||!question.trim()||question.length>6000||!['answer','examples'].includes(mode))throw Error('Invalid coach request.');
 if(mode==='examples'&&(!Number.isInteger(count)||count<1||count>8))throw Error('Invalid example count.');
 return instructions+'\n'+(mode==='answer'?'Return 1 to 5 sections, each with an English title, Turkish explanation, and 2 to 4 English/Turkish example pairs.':'Return exactly '+count+' new distinct bilingual examples, preserving the grammar and avoiding existing sentences.')+'\nQuestion or context:\n'+question;
}
export function parseGeminiCoach(raw,mode,count){
 const obj=JSON.parse(raw);
 const pairs=rows=>{if(!Array.isArray(rows))throw Error('Missing examples.');const seen=new Set();return rows.map(e=>{
 if(typeof e?.en!=='string'||typeof e?.tr!=='string'||!e.en.trim()||!e.tr.trim()||e.en.length>500||e.tr.length>500)throw Error('Invalid bilingual example.');
 const en=e.en.trim(),tr=e.tr.trim(),key=en.toLowerCase().replace(/[.!?]+$/,'');if(seen.has(key)||en.toLowerCase()===tr.toLowerCase())throw Error('Duplicate or untranslated example.');seen.add(key);return [en,tr];
 })};
 if(mode==='examples'){const examples=pairs(obj.examples);if(examples.length!==count)throw Error('Incorrect example count.');return {examples}}
 if(!Array.isArray(obj.sections)||!obj.sections.length||obj.sections.length>5)throw Error('Missing lesson.');
 return {sections:obj.sections.map(s=>{if(typeof s.title!=='string'||!s.title.trim()||s.title.length>150||typeof s.explanation!=='string'||!s.explanation.trim()||s.explanation.length>2000)throw Error('Incomplete explanation.');const examples=pairs(s.examples);if(examples.length<2||examples.length>8)throw Error('Incomplete examples.');return {title:s.title.trim(),explanation:s.explanation.trim(),examples}})};
}
let pending,appCheckInstance;
let consent=false;
function requireConsent(){if(consent)return;if(typeof window==='undefined')throw Error('Gemini requires a browser.');if(!window.confirm('Learning Coach sorunu ve ilgili ders bağlamını Google Gemini’ye gönderecek. Ücretsiz kullanımda veriler Google ürünlerini geliştirmek için kullanılabilir. Gizli veya kişisel bilgi yazma. Devam edilsin mi?'))throw Error('Gemini consent declined. Your question is kept.');consent=true;}
async function sdk(){
 if(!geminiConfigured())throw Error('Gemini free project and App Check are not configured.');
 return pending||=(async()=>{
 const root='https://www.gstatic.com/firebasejs/13.4.0/';
 const [app,check,ai]=await Promise.all(['firebase-app.js','firebase-app-check.js','firebase-ai.js'].map(f=>import(root+f)));
 const instance=app.getApps().find(a=>a.name==='business-english-gemini')||app.initializeApp(config.firebase,'business-english-gemini');
 appCheckInstance??=check.initializeAppCheck(instance,{provider:new check.ReCaptchaEnterpriseProvider(config.recaptchaSiteKey),isTokenAutoRefreshEnabled:true});
 await check.getToken(appCheckInstance,false);
 const backend=ai.getAI(instance,{backend:new ai.GoogleAIBackend()});
 return {ai,backend};
 })().catch(e=>{pending=null;throw e});
}
export async function geminiCoachRequest(question,mode='answer',count=0,{load=sdk}={}){
 const prompt=coachPrompt(question,mode,count);
 if(load===sdk)requireConsent();
 const {ai,backend}=await load(),S=ai.Schema;
 const pair=S.object({properties:{en:S.string(),tr:S.string()}});
 const schema=mode==='answer'?S.object({properties:{sections:S.array({items:S.object({properties:{title:S.string(),explanation:S.string(),examples:S.array({items:pair})}})})}}):S.object({properties:{examples:S.array({items:pair})}});
 const model=ai.getGenerativeModel(backend,{model:config.model,generationConfig:{responseMimeType:'application/json',responseSchema:schema,maxOutputTokens:4096,temperature:0.4}},{timeout:60000});
 const response=await model.generateContent(prompt);
 return parseGeminiCoach(response.response.text(),mode,count);
}
