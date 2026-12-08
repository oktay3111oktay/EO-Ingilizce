import {shuffleStudy} from './study-ui.js?v=127';
export const VERSION='0.3.101';
export const categories=['Vocabulary','Grammar','Conjunctions','Phrasal Verbs','Idioms','Reading','Writing','Listening','Speaking','Pronunciation','Business English','Retail English','Daily English','Retail','Shopping Mall Management','Internal Audit','Internal Control','Risk Management','Fraud Investigation','Corporate Governance','Finance','Technology','Artificial Intelligence','Consulting','Management','Business Meetings','Job Interviews','Professional Email Writing','Business Presentations','Negotiation'];
export const skills=['meaning','spelling','listening','speaking','grammar','reading','writing','recognition','pronunciation','target'];
export const id=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
export const norm=s=>String(s??'').normalize('NFKC').replace(/[’‘]/g,"'").toLowerCase().replace(/[^\p{L}\p{N}' ]/gu,' ').replace(/\s+/g,' ').trim();
export const hash=async bytes=>{let b=typeof bytes==='string'?new TextEncoder().encode(bytes):bytes; if(globalThis.crypto?.subtle)return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b))).map(x=>x.toString(16).padStart(2,'0')).join('');let a=2166136261;for(const v of new Uint8Array(b.buffer||b))a=Math.imul(a^v,16777619);return 'weak-'+(a>>>0).toString(16)+'-'+b.byteLength;};
export function words(s){return norm(s).split(' ').filter(Boolean)}
export function alignment(target,actual){let a=words(target),b=words(actual),m=a.length,n=b.length;if(m>500||n>500)throw Error('En fazla 500 kelimelik karşılaştırma.');let d=Array.from({length:m+1},()=>Array(n+1).fill(0));for(let i=0;i<=m;i++)d[i][0]=i;for(let j=0;j<=n;j++)d[0][j]=j;for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));let i=m,j=n,out=[];while(i||j){if(i&&j&&d[i][j]===d[i-1][j-1]+(a[i-1]===b[j-1]?0:1)){out.push({expected:a[i-1],actual:b[j-1],type:a[i-1]===b[j-1]?'correct':'wrong'});i--;j--}else if(i&&d[i][j]===d[i-1][j]+1){out.push({expected:a[--i],actual:'',type:'missing'})}else{out.push({expected:'',actual:b[--j],type:'extra'})}}return {score:m?Math.max(0,Math.round(100*(1-d[m][n]/m))):null,items:out.reverse(),errors:d[m][n]}}
export function schedule(previous,correct,now=Date.now()){let streak=correct?(previous?.streak||0)+1:0;let days=correct?[1,3,7,14,30,60,120][Math.min(streak-1,6)]:0;return {streak,due:now+(correct?days*86400000:10*60000),last:now,correct:(previous?.correct||0)+(correct?1:0),wrong:(previous?.wrong||0)+(correct?0:1)}}
export function splitChat(text,preserveBlocks=false){let out=[],current='';const stamp=/^\s*(?:\[)?\d{1,4}[./-]\d{1,2}[./-]\d{1,4}[, ]+\s*\d{1,2}:\d{2}(?::\d{2})?\s*(?:[AP]M)?\s*(?:\]\s*|[-–]\s*)/i;for(let raw of String(text).replace(/[\u200e\u200f\u202a-\u202e]/g,'').split(/\r?\n/)){if(stamp.test(raw)){if(current.trim())out.push(current.trim());current=raw.replace(stamp,'').replace(/^[^:\n]{1,80}:\s*/,'')}else if(current)current+='\n'+raw;else current=raw;}if(current.trim())out.push(current.trim());const cleaned=out.map(block=>block.split(/\n+/).map(x=>x.trim()).filter(x=>x&&!/end-to-end encrypted|uçtan uca şifre|<media omitted>|medya dahil edilmedi|^this message was deleted|^bu mesaj silindi|^you created|^grubu oluştur|^<attached:/i.test(x)).join('\n')).filter(Boolean);return preserveBlocks?cleaned:cleaned.flatMap(x=>x.split(/\n+/))}
export function candidate(line,category='Vocabulary'){let match=line.match(/^(.{1,300}?)\s*(?:\s[-–—]\s|\s*[:=]\s*|\t)\s*(.{1,600})$/u);return {original:line,en:match?match[1].trim():'',tr:match?match[2].trim():'',category,level:'',status:'pending',warning:match?'Dil ve anlam yönü doğrulanmalı.':'Çift anlam ayrıştırılamadı; manuel düzenleme gerekli.'}}
export function gradeLabel(x){return x==null?'Ölçülmedi':x>=90?'Çok iyi':x>=80?'İyi':x>=70?'Geliştirilebilir':x>=60?'Tekrar gerekli':'Öncelikli çalışma gerekli'}
export function makeQuestion(card,mode='meaning',pool=[]){
 if(!card?.en||card.status!=='approved')return null;
 const approved=pool.filter(x=>x.status==='approved');
 const forms=c=>new Set([c.en,...(c.consolidation?.headwords||[])].map(norm).filter(Boolean));
 const targetForms=forms(card);
 const overlap=x=>[...forms(x)].some(v=>targetForms.has(v));
 const uniqueOptions=(values,answer,exclude=new Set())=>{const seen=new Set([norm(answer),...exclude]),opts=[];for(const v of values){const n=norm(v);if(n&&!seen.has(n)){seen.add(n);opts.push(v)}}return shuffleStudy(opts).slice(0,3)};
 const choices=(answer,opts)=>opts.length>=2?shuffleStudy([answer,...opts]):[];
 if(mode==='definition'){
  const d=englishDefinition(card);if(!d)return null;
  const same=approved.filter(x=>norm(englishDefinition(x)?.text)===norm(d.text));
  if(same.some(x=>!overlap(x)))return null;
  const options=uniqueOptions(approved.filter(x=>!overlap(x)&&norm(englishDefinition(x)?.text)!==norm(d.text)).map(x=>x.en),card.en,targetForms);
  return {id:id(),cardId:card.id,mode,question:d.text,answer:card.en,options:choices(card.en,options),en:card.en,tr:card.tr,definition:d.text}
 }
 if(mode==='listening-en')return {id:id(),cardId:card.id,mode,question:'Listen and write the English word.',answer:card.en,options:[],en:card.en,tr:card.tr};
 if(!card.tr)return null;
 const direction=mode==='spelling',answer=direction?card.en:card.tr,question=direction?card.tr:card.en;
 const same=approved.filter(x=>norm(direction?x.tr:x.en)===norm(question));
 if(same.some(x=>direction?!overlap(x):norm(x.tr)!==norm(answer)))return null;
 const options=uniqueOptions(approved.filter(x=>!overlap(x)).map(x=>direction?x.en:x.tr),answer,direction?targetForms:new Set());
 return {id:id(),cardId:card.id,mode,question,answer,options:choices(answer,options),en:card.en,tr:card.tr}
}
export function average(rows){let scores=rows.map(x=>x.score).filter(x=>Number.isFinite(x));return scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):null}

const localDefinitions=Object.freeze({"encompass":"To include or cover a range of things.","remedy":"To correct or improve a problem or an undesirable situation.","irresponsible":"Not showing proper care for the consequences of your actions.","irregular":"Not following the usual pattern, rule or schedule.","immeasurable":"Too great to be measured.","able to":"Having the ability or opportunity to do something.","get to":"To have the opportunity or permission to do something.","test the water":"To find out how people react to an idea or how a situation works before committing to it.","test the waters":"To find out how people react to an idea or how a situation works before committing to it.","convenient":"Suitable for your needs and making something easy to do.","intriguing":"Very interesting because it is unusual or makes you want to know more.","catch up with":"To talk to someone you have not seen for some time and exchange news about your lives.","entail":"To involve something as a necessary part or consequence.","mitigate":"To make something harmful or unpleasant less severe.","nevertheless":"Despite what has just been mentioned.","reluctant":"Unwilling or hesitant to do something.","eventually":"In the end, especially after a period of time.","audit":"An official or systematic examination of records, processes or accounts.","risk":"The possibility that something harmful or undesirable may happen.","require":"To need something or make it necessary.","involve":"To include something as a part of an activity or situation."});
export function englishDefinition(c){const custom=String(c?.definition||'').trim();if(custom)return {text:custom,source:c.definitionSource||'Kullanıcı girişi'};const key=norm(c?.en);return Object.prototype.hasOwnProperty.call(localDefinitions,key)?{text:localDefinitions[key],source:'Yerleşik ek tanım — orijinal kaynaktan değil; anlamı kontrol edin.'}:null}
export function canApprove(c){return !!(String(c?.en||'').trim()&&(String(c?.tr||'').trim()||englishDefinition(c)||c?.examples?.some(x=>String(x.en||'').trim())||String(c?.example||'').trim()))}
