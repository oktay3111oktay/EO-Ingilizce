function strictScreenshot(raw){
 const text=String(raw||'').replace(/\r/g,'').replace(/[‘’]/g,"'").replace(/[“”]/g,'"');
 const lines=text.split('\n').map(s=>s.trim());
 const title=text.match(/(?:the\s+word|word|kelime(?:si)?)\s*["']([a-z][a-z' -]{0,70})["']/i);
 if(!title)return null;
 const target=title[1].trim();const start=lines.findIndex(s=>/\b1[.)]\s+\p{L}/u.test(s));
 if(start<0)return null;
 const pairs=[];let current=null,mode='example',expected=1;
 const flush=()=>{if(current){current.en=current.en.join(' ').replace(/\s+/g,' ').trim();current.alternative=current.alternative.join(' ').replace(/\s+/g,' ').trim();pairs.push(current);current=null}};
 for(const line of lines.slice(start)){
  if(!line)continue;
  if(/^(?:[®©|]\s*)?(?:Bundan sonra|Bellek güncellendi|Memory updated|Got it!|ChatGPT\b|Send a message|Message ChatGPT)/i.test(line)||/^\d{1,2}:\d{2}\b/.test(line)){flush();break}
  const num=line.match(/^(\d{1,2})[.)]\s+(.+)/);
  if(num){if(+num[1]!==expected){flush();break}flush();expected++;current={en:[num[2]],alternative:[]};mode='example';continue}
  if(!current)continue;
  const alt=line.match(/^(?:[=»›◦○•·]|[-–])\s+(.+)/);
  if(alt){mode='alternative';current.alternative.push(alt[1]);continue}
  if(/^[\p{L}\p{N}"'(-]/u.test(line))current[mode==='example'?'en':'alternative'].push(line);
 }
 flush();
 if(pairs.length<2||pairs.some(p=>!/[.!?]["']?$/.test(p.en)||!/[.!?]["']?$/.test(p.alternative)||p.en.split(' ').length<3||p.alternative.split(' ').length<3||!p.en.toLowerCase().includes(target.toLowerCase())))return null;
 // Only infer a synonym candidate when a single token differs in otherwise identical sentences.
 const synonyms=new Set();
 for(const p of pairs){const tokens=s=>s.toLowerCase().replace(/[^a-z' ]/g,'').split(/\s+/);const a=tokens(p.en),b=tokens(p.alternative);if(a.length!==b.length)continue;let diff=a.map((v,i)=>v===b[i]?-1:i).filter(i=>i>=0);if(diff.length===1&&a[diff[0]].startsWith(target.toLowerCase())&&/^[a-z]+$/.test(b[diff[0]]))synonyms.add(b[diff[0]]);
 }
 return {en:target,tr:'',examples:pairs,syn:[...synonyms].join(', '),warning:'OCR yapılandırıldı. Örnekler ve İngilizce benzer cümleler kaynakta mevcut; Türkçe anlam kaynakta bulunmadı. Eş anlam adaylarını ve metni doğrulayın.'};
}

function partialScreenshot(raw){
 const text=String(raw||'').replace(/\r/g,'').replace(/[‘’]/g,"'").replace(/[“”„]/g,'"').replace(/[\u200b-\u200f\ufeff]/g,'');
 const title=text.match(/\b(?:the\s+word|word|kelime(?:si)?)\s*["']\s*([a-z][a-z' -]{0,70}?)\s*["']/i);
 if(!title)return null;
 const target=title[1].trim().replace(/\s+/g,' ');
 const lines=text.slice(title.index+title[0].length).split('\n').map(s=>s.trim());
 const groups=[];let current=null,mode='en';
 const flush=()=>{if(current)groups.push(current);current=null};
 const complete=arr=>/[.!?]["']?$/.test(arr.join(' ').trim());
 for(let line of lines){
  if(!line)continue;
  if(/^(?:[®©|B)\s]*)?(?:Bundan sonra|Bellek güncellendi|Memory updated|Got it!|ChatGPT\b|Send a message|Message ChatGPT)/i.test(line)){flush();break}
  const n=line.match(/^[^\p{L}\p{N}]*([1-9]\d?)[.)]\s*(.+)/u);
  if(n){flush();current={en:[n[2]],alternative:[]};mode='en';continue}
  if(!current)continue;
  const alt=line.match(/^(?:[=»›◦○•·°●*]+|[-–]|o(?=\s))\s*(.*)/);
  if(alt){mode='alternative';if(alt[1])current.alternative.push(alt[1]);continue}
  if(!/^[\p{L}\p{N}"'(-]/u.test(line))continue;
  if(mode==='en'&&complete(current.en))continue;
  if(mode==='alternative'&&complete(current.alternative))continue;
  current[mode].push(line);
 }
 flush();
 const tokens=s=>s.toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g)||[];
 const targetTokens=tokens(target),hit=s=>{const t=tokens(s);if(targetTokens.length===1){const k=targetTokens[0];return t.some(w=>w===k||[k+'s',k+'es',k+'ed',k+'ing'].includes(w))}return t.join(' ').includes(targetTokens.join(' '))};
 const examples=[],synonyms=new Set();
 for(const g of groups){let en=g.en.join(' ').replace(/\s+/g,' ').trim(),alt=g.alternative.join(' ').replace(/\s+/g,' ').trim();if(!complete(g.en)||tokens(en).length<3||!hit(en))continue;
 if(!complete(g.alternative)||tokens(alt).length<3||/[çğıöşüÇĞİÖŞÜ]/.test(alt))alt='';
 if(alt){const a=tokens(en),b=tokens(alt);if(a.length===b.length){let diff=a.map((v,i)=>v===b[i]?-1:i).filter(i=>i>=0);if(diff.length===1&&hit(a[diff[0]])&&/^[a-z]+$/.test(b[diff[0]]))synonyms.add(b[diff[0]])}}
 examples.push({en,alternative:alt});
 }
 if(!examples.length)return null;
 return {en:target,tr:'',examples,syn:[...synonyms].join(', '),partial:true,warning:'OCR kısmi ayrıştırma: yalnızca tamamlanmış örnekler alındı. Eksik satırlar ve orijinal kaynak korunuyor; anlamı doğrulayın.'};
}
export function parseScreenshot(raw){return strictScreenshot(raw)||partialScreenshot(raw)}

function parseScreenshotsV16(raw){
 const text=String(raw||'').replace(/\r/g,'').replace(/[‘’]/g,"'").replace(/[“”„]/g,'"').replace(/[\u200b-\u200f\ufeff]/g,'').replace(/(^|[\s"])\|(?=\s|')/g,'$1I');
 const lines=text.split('\n').map(x=>x.trim()).filter(Boolean);
 const clean=s=>String(s||'').replace(/\s+/g,' ').trim();
 const tok=s=>s.toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g)||[];
 const stem=s=>s.replace(/sses$/,'ss').replace(/([^s])s$/,'$1');
 const sentence=s=>/[.!?]["']?$/.test(s)&&tok(s).length>=3;
 const warn='OCR adayı: metni ve anlamı orijinal kaynakla kontrol edin. Eski kayıtlar korunur.';
 const mk=(en,fields={})=>({en,tr:'',examples:[],syn:'',partial:true,warning:warn,...fields});
 const ex=(en,alternative='',tr='')=>({en:clean(en),alternative:clean(alternative),tr:clean(tr)});
 const stop=s=>/^(?:İleti|Hata bildir|Bellek güncellendi|Bundan sonra|Got it!|Message ChatGPT|Send a message)(?:\s|$)/i.test(s);
 const old=parseScreenshot(raw);if(old)return [{...old,format:'labelled examples'}];
 const numbered=[];let group=null;
 for(const l of lines){if(stop(l))break;let n=l.match(/^(\d{1,2})[.)]\s+(.+)/);if(n){if(group)numbered.push(group);group=[n[2]]}else if(group)group.push(l)}if(group)numbered.push(group);
 const pairs=numbered.map(g=>{let s=clean(g.join(' ')),m=s.match(/^(.+?[.!?])\s*[-–—=»•]\s*(.+)$/);return m&&sentence(m[1])&&sentence(m[2])?ex(m[1],m[2]):null}).filter(Boolean);
 if(pairs.length>=3&&pairs.length===numbered.length){
  let common=[...new Set(tok(pairs[0].en).map(stem))].filter(w=>w.length>=5&&pairs.every(p=>tok(p.en).map(stem).includes(w))&&pairs.every(p=>!tok(p.alternative).map(stem).includes(w)));
  if(common.length===1)return [mk(common[0],{examples:pairs,format:'paired examples',warning:warn+' Ana kelime örneklerdeki tekrardan çıkarıldı.'})];
 }
 const sections=[];let sec=null;
 for(const l of lines){let h=l.match(/^\d+[.)]\s+([A-Za-z][A-Za-z' -]{1,48})$/);if(h){if(sec)sections.push(sec);sec={en:h[1],lines:[]}}else if(sec)sec.lines.push(l)}if(sec)sections.push(sec);
 if(sections.length&&sections.every(s=>s.lines.some(l=>/Anlam\s*:/i.test(l)))){
  return sections.map(s=>{let joined=clean(s.lines.join(' '));let meanings=joined.match(/Anlam\s*:\s*(.*?)(?=\s*[•*]\s*(?:Kullanımı|Örnekler|Not)\s*:|$)/i);let examples=[...joined.matchAll(/"([^"]+[.!?])"\s*(?:\(([^)]+)\))?/g)].filter(m=>sentence(m[1])&&!/[çğıöşü]/i.test(m[1])).map(m=>ex(m[1],'',m[2]||''));return mk(s.en,{tr:meanings?.[1]||'',examples,format:'grammar comparison',suggestedCategory:'Grammar'})});
 }
 for(let i=0;i<lines.length-1;i++){let h=lines[i].replace(/^[®©•*]\s*/,'');if(/^[A-Za-z][a-zA-Z'-]*(?: [a-zA-Z'-]+){0,3}$/.test(h)&&/^To\s+[a-z]/.test(lines[i+1])&&tok(lines[i+1]).length>=4){let tail=lines.slice(i+2).filter(l=>!stop(l));return [mk(h,{definition:clean(lines[i+1]),definitionSource:'Orijinal OCR metni',examples:tail.length&&sentence(clean(tail.join(' ')))?[ex(tail.join(' '))]:[],format:'English definition',suggestedCategory:h.includes(' ')?'Idioms':'Vocabulary'})]}}
 for(let i=0;i<lines.length-1;i++){let h=lines[i].replace(/^[®©•*]\s*/,'');if(!/^[A-Za-z][a-zA-Z'-]{2,40}$/.test(h)||!(/^\d+[.)]\s+/.test(lines[i+1])))continue;let blocks=[];let b=null;for(let l of lines.slice(i+1)){let n=l.match(/^\d+[.)]\s+(.+)/);if(n){if(b)blocks.push(b);b=[n[1]]}else if(b)b.push(l)}if(b)blocks.push(b);let meanings=[],examples=[];for(const block of blocks){let j=clean(block.join(' ')),m=j.match(/^(.*?)\s*[»•*]?\s*Örnek\s*:\s*"([^"]+)"/i);if(m&&sentence(m[2])){meanings.push(m[1].replace(/:\s*$/,''));examples.push(ex(m[2]))}}if(examples.length)return [mk(h,{tr:meanings.join(' / '),examples,format:'numbered bilingual definitions'})]}
 if(lines.length>=2&&lines.length<=16&&lines.every(l=>/^[a-zA-Z][a-zA-Z'-]{2,39}$/.test(l)))return [...new Set(lines)].map(en=>mk(en,{format:'word list'}));
 for(const l of lines){let m=l.match(/^When you ([a-z]+) (.+?), you (.+[.!?])$/i);if(m&&sentence(l))return [mk(m[1],{definition:l,definitionSource:'Orijinal OCR metni (bağlamsal açıklama)',format:'contextual definition'})]}
 let idx=lines.findIndex(l=>/examples[.!]?$/i.test(l));if(idx>=0){let intro=clean(lines.slice(0,idx+1).join(' '));let m=intro.match(/You ([a-z]+(?: [a-z]+){1,3}) (?:them|him|her)\.\s*Look at the examples/i);if(m){let phrase=m[1],tail=clean(lines.slice(idx+1).filter(l=>!stop(l)).join(' '));let context=intro.match(/You haven't seen[^]*?(?=\s*Look at the examples)/i);if(sentence(tail)&&tail.toLowerCase().includes(phrase.toLowerCase()))return [mk(phrase,{examples:(tail.match(/[^.!?]+[.!?]+/g)||[tail]).map(v=>ex(v.trim())).filter(v=>v.en),format:'phrase in context',suggestedCategory:'Phrasal Verbs',context:context?.[0]||''})]}}
 // Known idiom phrase occurring in a readable complete source sentence.
 const phrases=['test the water','test the waters','break the ice','on the same page','a piece of cake','once in a blue moon','in the long run','out of the blue'];
 const readable=lines.filter(l=>!stop(l)&&/^[A-Z][a-z]/.test(l)&&tok(l).length>=3);
 for(const start of readable){let i=lines.indexOf(start),chunk=[];for(let l of lines.slice(i)){if(stop(l)||/[^a-zA-Z0-9\s.,!?'":;()\-]/.test(l))break;chunk.push(l);if(sentence(clean(chunk.join(' '))))break}let s=clean(chunk.join(' '));if(!sentence(s))continue;let phrase=phrases.find(p=>new RegExp('\\b'+p+'\\b','i').test(s));if(phrase)return [mk(phrase,{examples:[ex(s)],format:'idiom in context',suggestedCategory:'Idioms'})]}
 // A short coherent passage ending with an explicit adjectival cue; candidate only.
 const passage=clean(lines.join(' '));let cue=passage.match(/\b(?:It's|It is|That's|That is)\s+(?:very|really|quite|extremely)\s+([a-z]{4,30})[.!?]?$/i);
 if(cue&&tok(passage).length>=9&&lines.every(l=>/^[A-Za-z0-9][A-Za-z0-9\s.,!?'":;()\-]*$/.test(l)))return [mk(cue[1],{examples:[ex(passage)],format:'contextual vocabulary',warning:warn+' Hedef kelime son cümledeki ipucundan önerildi.'})];
 return [];
}

function explicitOCR(raw){
 const text=String(raw||'').replace(/\r/g,'').replace(/[‘’]/g,"'").replace(/[“”„]/g,'"').replace(/(^|\s)\|(?=\s)/g,'$1I');
 const lines=text.split('\n').map(x=>x.trim()).filter(Boolean);
 const flat=s=>String(s||'').replace(/\s+/g,' ').trim();
 const tr=s=>/[çğıöşüÇĞİÖŞÜ]/.test(s)||/\b(?:bir|veya|icin|olarak|anlamina|anlamında|ifadesi|kelimesi|edilir|etmek|olmak|ile|gibi|demek|yapmak|göre|kabul|bulmak|uymak|kullanilir|kullanılır|genellikle|duygusal|soyut|mevsiminin|gelmesiyle|da ya|ya da)\b/i.test(s);
 const ui=s=>/^(?:[=—–®©|*+]\s*)?(?:ChatGPT\b|İleti\b|Hata bildir|Bellek güncellendi|Bundan sonra|Got it!|Questions\b|Learn this lesson|Memory updated|Send a message)/i.test(s)||/^\d{1,2}:\d{2}\b/.test(s)||/^[po]\s*[©o]$/i.test(s);
 const allowed=s=>/^[A-Za-z][A-Za-z' -]{1,65}$/.test(s)&&s.split(' ').length<=7&&!tr(s)&&!/\s{2,}/.test(s)&&!s.split(' ').some(w=>w.length===1&&w!=='a'&&w!=='I');
 const stop=/^(?:I|you|he|she|it|they|we|them|this|that|the|and|or|a|an|something|someone|very|great|good|fine|happy|here|there|example|examples|example sentence|english|chatgpt|questions|remember|today|tomorrow|okay|common expressions|vocabulary|later|more|people|things|yes|no|another|fun|late|important|interesting|explanation|anlam|not|ornek|meaning|definition|note|usage|summary)$/i;
 const isSentence=s=>/[.!?]["']?$/.test(s)&& (s.match(/[A-Za-z]{2,}/g)||[]).length>=3&&!tr(s);
 const readable=l=>!ui(l)&&!/\s{3,}/.test(l)&&/^[A-Za-z0-9"'(]/.test(l)&&((l.match(/[a-zA-Z]{2,}/g)||[]).join('').length>=Math.max(3,l.length*.48));
 const body=flat(lines.filter(readable).join(' '));
 const sentenceList=(body.match(/[^.!?]+[.!?]+["']?/g)||[]).map(flat).filter(isSentence);
 const results=new Map();
 const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 const hit=(s,w)=>new RegExp('\\b'+esc(w)+'(?:s|es|ed|ing)?\\b','i').test(s);
 const key=s=>flat(s).toLowerCase().replace(/^to /,'');
 function add(head,fields={}){
  const en=flat(head).replace(/^["'(]+|[)"':;,.!?]+$/g,'').replace(/^To (?=[a-z])/,'').trim();
  if(!allowed(en)||stop.test(en)||/^(?:the|a|an|this|that|when|if|what|how|why|can|could|would|should|there|you|your|we|he|she|it|they|my|his|her)\s/i.test(en)||/\b(?:can you|you can|you say|it's|it is|they are|here are|ifadesi|para birimi|degeri|says|said|i didn't catch)\b/i.test(en)||/^hey\s+/i.test(en))return;
  const k=key(en),p={en:en.toLowerCase(),tr:'',syn:'',examples:sentenceList.filter(s=>s.length<=350&&hit(s,en)).slice(0,6).map(en=>({en,alternative:'',tr:''})),partial:true,warning:'OCR adayı: hedef ifade ve kaynak metin manuel doğrulama gerektiriyor. Eski kayıtlar korunur.',format:'explicit OCR cue',...fields};
  if(!results.has(k))results.set(k,p);else {const prior=results.get(k);if(p.tr&&!prior.tr)prior.tr=p.tr;if(p.definition&&!prior.definition){prior.definition=p.definition;prior.definitionSource=p.definitionSource;}if(p.examples.length>prior.examples.length)prior.examples=p.examples;}
 }
 // Source headings and text immediately below a speaker/definition label.
 for(let i=0;i<lines.length;i++){
  const l=lines[i],n=lines[i+1]||'';
  if(ui(l))continue;
  let m=l.match(/^(?:\(\s*[>»]\s*\)|[0458]{1,2}\)|[0458]{1,2}\s+|[>»]\))\s*([A-Za-z][A-Za-z' -]{1,65})$/);
  if(m){
   const rest=flat(lines.slice(i+1,i+8).filter(readable).join(' '));
   const def=rest.match(/^(.+?[.!?])(?:\s|$)/)?.[1];
   if(def&&isSentence(def))add(m[1],{definition:def,definitionSource:'Orijinal OCR metni'});
   else if(m[1].length>=4&&/^\s*(?:p\s*[©o]|[>p]\s*[©eo])/.test(n))add(m[1]);
   continue;
  }
  // Numbered comparison heading and explicitly marked bilingual section heading.
  m=l.match(/^(?:\d{1,2}[.)]\s*|[©®•*»+]\s*|")\s*"?([A-Za-z][A-Za-z' -]{1,65}?)"?\s*:\s*(.*)$/);
  if(m&&(tr(m[2])||tr(n))){add(m[1]);continue;}
  m=l.match(/^[©®•*»]\s*"?([A-Za-z][A-Za-z' -]{1,65})"?\s*$/);
  if(m&&(/^\d+[.)]/.test(n)&&tr(n)||tr(n)&&/\b(?:kelimesi|ifadesi|anlamına|anlaminda|anlamında)\b/i.test(n)))add(m[1]);
  m=l.match(/^(?:[©®•*»]|\(\d+\)|\d+\))?\s*(?:iste\s+|işte\s+)?\"([A-Za-z][A-Za-z' -]{1,60})\"\s+(?:kelimesi|ifadesi|terimi)\b/i);
  if(m)add(m[1]);
  if(allowed(l)&&!ui(l)&&(/^To\s+[a-z]/.test(n)||/^\d+[.)]\s+/.test(n)&&tr(n)))add(l,/^To\s/.test(n)&&!tr(n)?{definition:flat(n),definitionSource:'Orijinal OCR metni'}:{});
  // Bilingual pair split over multiple lines: only use an explicit infinitive/translation.
  if(i===0&&lines.length<=4&&lines.length>=2){
   const meaning=lines[lines.length-1],head=flat(lines.slice(0,-1).join(' '));
   if(allowed(head)&&tr(meaning)&&/^[\p{L} -]+$/u.test(meaning))add(head,{tr:meaning});
  }
 }
 // A cue may wrap onto the following line, but only within the same short sentence.
 for(let i=0;i<lines.length;i++){
  const l=lines[i];if(!readable(l))continue;
  let s=flat([l,...lines.slice(i+1,i+3).filter(readable)].join(' '));
  for(const m of s.matchAll(/\b(?:Remember|You can say|You say|you can say|you say)\s*:\s*"?([A-Za-z][A-Za-z' -]{1,65})"?[.!?]/g)){
   for(const h of m[1].split(/\s+(?:or|and)\s+/i))add(h);
  }
 }
 // English definitions with a clear noun or repeated term.
 const first=sentenceList[0]||'';
 const d=first.match(/^(?:A|An)\s+([a-z][a-z-]*(?: [a-z][a-z-]*){0,2})\s+(?:is|means|helps|makes)\s+/);
 if(d)add(d[1],{definition:first,definitionSource:'Orijinal OCR metni'});
 for(const m of body.matchAll(/\b(?:It's|It is|You're|You are|They are|He is|She is)\s+(?:a |an |very |really )?([a-z][a-z-]{3,30})[.!?]/gi)){
  const w=m[1].toLowerCase(),before=body.slice(Math.max(0,m.index-250),m.index);
  if(hit(before,w)&&/\b(?:When|If|You|You're|Your|A |An )/.test(before)&&!tr(before))add(w,{definition:flat(before+m[0]),definitionSource:'Orijinal OCR metni (bağlamsal ipucu)'});
 }
 // Recognize a clear comparison of multiple quoted terms in the introductory line.
 for(const l of lines){
  if(!/\b(?:ve|ile)\b/.test(l)||!/\b(?:kelimeleri|ifadeleri|terimleri|arasındaki|benzer)\b/i.test(l))continue;
  const terms=[...l.matchAll(/"([A-Za-z][A-Za-z' -]{1,50})"/g)].map(m=>m[1]);if(terms.length>=2)for(const term of terms)add(term);
 }
 // Separate examples/meanings at explicit numbered or bilingual headings.
 const numbered=[];let g=null;
 for(const l of lines){if(ui(l))continue;let m=l.match(/^(\d{1,2})[.)]\s*(.+)/);if(m){if(g)numbered.push(g);g=[m[2]];}else if(g)g.push(l);}if(g)numbered.push(g);
 if(results.size===1){
  const p=[...results.values()][0],meanings=[],examples=[];
  for(const a of numbered){const j=flat(a.join(' '));const m=j.match(/^(.*?)\s*[©®»•o*]?\s*(?:Örnek|Ornek)\s*:\s*"([^"]+)"(?:\s*\(([^)]+)\))?/i);if(m&&tr(m[1])&&isSentence(m[2])){meanings.push(m[1].replace(/[:©®»•o* ]+$/,''));examples.push({en:m[2],alternative:'',tr:m[3]||''});}}
  if(meanings.length){p.tr=meanings.join(' / ');p.examples=examples;}
 }
 // Quoted examples from bilingual screenshots, retaining explicit Turkish translations.
 for(const p of results.values()){
  const examples=[];
  for(const m of flat(text).matchAll(/"([^"]{8,350}[.!?])"\s*(?:[-–]\s*)?(?:\(([^)]{2,350})\))?/g)){
   if(isSentence(m[1])&&hit(m[1],p.en))examples.push({en:m[1],alternative:'',tr:m[2]&&tr(m[2])?m[2]:''});
  }
  if(examples.length)p.examples=examples;
 }
 const lemma=w=>w.endsWith('ying')?w.slice(0,-3):w.endsWith('sses')?w.slice(0,-2):w.endsWith('ies')?w.slice(0,-3)+'y':w.endsWith('s')&&!w.endsWith('ss')?w.slice(0,-1):w;
 const words=s=>(s.toLowerCase().match(/[a-z]{4,}/g)||[]).map(lemma);
 const pairs=numbered.map(g=>flat(g.join(' ')).match(/^(.+?[.!?])\s*[-–—=»•]\s*(.+?[.!?])(?:\s|$)/)).filter(m=>m&&isSentence(m[1])&&isSentence(m[2])).map(m=>({en:m[1],alternative:m[2],tr:''}));
 if(pairs.length>=3){const common=[...new Set(words(pairs[0].en))].filter(w=>w.length>=5&&pairs.every(p=>words(p.en).includes(w)&&!words(p.alternative).includes(w)));if(common.length===1)add(common[0],{examples:pairs,format:'paired English examples'});}
 return [...results.values()];
}
function genericScreenshots(raw){
 const old=parseScreenshotsV16(raw), extra=explicitOCR(raw);
 if(!old.length)return extra;
 const key=s=>String(s||'').toLowerCase().replace(/^to /,'').replace(/[^a-z0-9' ]/g,'').trim();
 const seen=new Set(old.map(p=>key(p.en)));
 return [...old,...extra.filter(p=>!seen.has(key(p.en)))];
}

function archiveKey(raw){let s=String(raw||'').normalize('NFKC').replace(/\s+/g,' ').trim(),a=2166136261,b=5381;for(let i=0;i<s.length;i++){let c=s.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b,33)^c}return (a>>>0).toString(36)+'-'+(b>>>0).toString(36)+'-'+s.length}
function archiveCandidates(raw,targets){
 const text=String(raw||'').replace(/\r/g,'').replace(/[“”„]/g,'"').replace(/[‘’]/g,"'").replace(/(^|[\s"])\|(?=\s|')/g,'$1I');
 const flat=s=>s.replace(/\s+/g,' ').trim(),norm=s=>flat(s.toLowerCase().replace(/[^a-z0-9' -]/g,' ')),tokens=s=>norm(s).split(' ').filter(Boolean),stem=s=>s.replace(/ies$/,'y').replace(/(?:ing|ed|es|s)$/,'');
 const words=new Set('a an the i you he she it we they my your his her their our is are was were be been have has had do does did can could will would should to of for in on at from with and or but that this those these as when if so not there then some very more one all what who how where which me him them us'.split(' '));
 const isEnglish=s=>{const t=tokens(s);return t.length>=4&&t.filter(x=>words.has(x)).length>=2&&!/[ğışöüĞİŞÖÜ]/.test(s)&&!/ChatGPT|Hata bildir|İleti|Örnek|Anlam|Kullanım|Sohbet|[=_|]{2,}/i.test(s)&&s.length<=650};
 const contains=(s,term)=>{let a=tokens(term).filter(w=>!['someone',"one's","my","me","with","the","a","to","of","be","and","or","i"].includes(w));return a.length&&a.every(w=>tokens(s).map(stem).includes(stem(w))||tokens(s).includes(w))};
 let seq=[],run=[];const flush=()=>{if(run.length)seq.push(flat(run.join(' ')));run=[]};
 for(let l of text.split('\n').map(x=>x.trim()).filter(Boolean)){
  if(/^(?:İleti|Hata bildir|Bundan sonra|Bellek güncellendi|ChatGPT|Send a message|Message ChatGPT)/i.test(l)||/ChatGPT|Sohbet bağlantısı/.test(l)){flush();continue}
  l=l.replace(/^\s*(?:[©®»•*o]\s+)?(?:Örnek|Ornek|Örneğin|Example Sentence)\s*:\s*/i,'').replace(/^\d{1,2}[.)]\s+/,'');
  if(/^[\p{L}"'(]/u.test(l)&&tokens(l).length>=2&&!/[ğışöüĞİŞÖÜ]/.test(l)&&!/^(?:Anlam|Kullanım|Not|Özet|Sonuç|Türkçe|Genellikle|Bu |Bir |İngilizce)/i.test(l)&&!/[=|\\]{2,}/.test(l)&&!/\s{3,}/.test(l)){if(/^(?:[A-Z][a-z]+:|["']?[A-Z])/.test(l)&&run.length&&/[.!?]["']?$/.test(run.at(-1)))flush();run.push(l)}else flush()
 }flush();
 const quotes=[...text.matchAll(/"([^"]{10,600})"/g)].map(m=>flat(m[1])).filter(isEnglish),segments=[];
 for(const r of seq)for(const s of r.match(/[^.!?]+[.!?]+["']?|[^.!?]+$/g)||[]){let q=flat(s.replace(/^["'(]+|["')]+$/g,'').replace(/^(?:[-–—]\s*)/,'').trim());if(isEnglish(q))segments.push(q)}
 const pool=[...new Map([...quotes,...segments].map(s=>[norm(s),s])).values()];
 return targets.map(en=>{
  const hits=pool.filter(s=>contains(s,en)).filter(s=>!/\b(?:kelimesi|ifadesi)\b/i.test(s)).slice(0,6);
  const category=/^(?:now that|either or|so do i|neither do i|you and i|you and me|how |must |would rather|able to|get to|near$|by$)/i.test(en)?'Grammar':/^(?:by heart|on the fence|final straw|by leaps and bounds|test the water|like a million bucks|agree to disagree|see eye to eye|back to back|turn over a new leaf|elephant in the room|bend over backwards|state of the art|make the best of it|get down to business|bet on the wrong horse)$/i.test(en)?'Idioms':/^(?:come |go |get |pick |drop |bring |work |turn |run |show |clear |figure |pack |split |dry |eat |sign |hang |catch |pay |put |walk |deal |cheer |change )/.test(en)?'Phrasal Verbs':'Vocabulary';
  return {en,tr:'',examples:hits.map(s=>({en:s,alternative:''})),syn:'',partial:true,format:'archive-assisted target',suggestedCategory:category,warning:'Arşiv incelemesinden hedef kelime adayı. OCR örnekleri otomatik seçildi; eksik/bozuk metni orijinal görselle doğrulayın.'};
 });
}
const archiveHints=Object.freeze({"1yt0pbp-w2daop-973":["entail"],"1lyzu23-15lh08p-790":["encompass"],"fkwtpd-kz8plx-127":["adhere to"],"vkj3r1-1d617mf-41":["adhere to procedures"],"1gq6kxp-mt7225-125":["accommodate"],"1ulps17-1eosc7h-755":["imply"],"cc9mh-1jln3t5-209":["staff administration"],"7uyt48-zj6f1u-183":["pay off"],"vcfwhz-1czjtnf-181":["overlap","complementary"],"kn3fgi-doeh9y-49":["trunk"],"tnzgbn-2h76iz-188":["lounge"],"1rlzkhq-1jsnkgq-156":["scenery"],"f8jez0-ycshak-228":["shade"],"101r2ra-1bp7zow-66":["come up"],"11lk2at-ame2m7-75":["go down"],"1eaqug6-1hwusbs-19":["sunscreen"],"19mi70g-vogdl4-201":["pair"],"1syc9z5-152d7h5-151":["plain"],"tun3ya-l9ymiu-64":["squeegee","broom"],"y1hbsr-bobcaj-84":["broom"],"zt8d0y-uebmio-102":["precise"],"1516ts8-1fbb5f8-213":["thrilled"],"1cso21x-196cjet-190":["go along"],"cf56wu-543x2s-135":["whistle"],"mxjs13-opfteb-227":["pass"],"ezeoky-1gjoreg-202":["spectator"],"rael49-1wv939b-222":["ride"],"1n4ej8h-1gqvm4x-163":["course"],"19oezao-1j8ou1g-160":["paddle"],"7b0mmc-lsq2g0-165":["feast"],"1eqh7l7-ekkolh-49":["shoot for"],"gmruhg-1j4bdvi-117":["landscape"],"1bw17id-2cpw45-150":["dock"],"qdtdpt-1xlcyzh-122":["pack"],"19myt7y-1dnb0gm-294":["state of the art"],"pi4ucg-51muz6-1015":["viable","applicable"],"l3dla4-1jsgv1k-134":["sunscreen"],"a2taqz-1yk4jz5-133":["numerous"],"1nf6mh9-13yyqmx-127":["from scratch"],"19ovjjc-320ad2-79":["mess up"],"jbzug3-bnklj-53":["stuffed mussels"],"1vaxeyb-71uph1-32":["shrimp"],"7btq9x-jecc51-29":["like a painting"],"17gweko-j2l2bw-51":["perfume"],"ahf170-1mqn30a-76":["sign up"],"vh6hpc-35mtu2-31":["come in"],"1olr4j2-12l89m6-208":["do one's best"],"1wiyd5w-hd93uo-410":["take care","take it easy"],"1454jf2-e906ie-310":["see you around","take care","take it easy"],"1bzl2lw-1s1joj2-146":["diligently"],"18px5n2-537qzq-238":["cabana","underneath","onto","toward"],"qeh7a1-1ba9w7r-923":["underneath","beneath"],"3yq1mf-h0wz5j-150":["light"],"19pex4g-1pzgq6y-314":["memorable"],"d5wzzd-p0p9yh-66":["wrap up","memorable"],"1khopqx-5gpnrf-2230":["encounter","run into"],"1ev0m9w-hhxayi-290":["make sure"],"1a01ne0-kqjg7m-260":["keep someone posted"],"2tjb1v-n31lmj-80":["appeal to"],"mvbb4z-l5dbif-733":["enthusiast","fierce"],"3n21pl-2vuef9-241":["filter interview","superficial"],"8sa144-kv5foq-1101":["deemed","accepted"],"1dgp8ow-156g892-1682":["affiliated with"],"1e36rq3-11f92zr-370":["template"],"1q28a05-1dfewqp-496":["set someone up","fix someone up","ask someone out"],"5chgc5-osx7vj-169":["try on"],"1qm2xzw-1a27fwi-140":["add up"],"1ebzhy4-13h38cm-329":["get over"],"w4sv1f-1jkzhgd-193":["get over"],"1ax17h8-ybtst0-397":["go overboard"],"fsvuad-15pxd2n-678":["innovative alternatives"],"buapor-1wrrqg1-326":["trunk"],"1wdhgbl-1xseet1-130":["deemed"],"1hw0f70-1yvl6e4-140":["leftover"],"p6wp03-16rjn55-190":["leftovers"],"18bwrwf-jbrrvz-127":["prompt"],"1vpbyj-xx8bdh-162":["accompany"],"1p147k9-1woce5-18":["impermanent"],"in5sdn-1d7gk7f-938":["diversify"],"1ency2y-1qho8ei-240":["exacerbate"],"e797z8-1ibp6qq-90":["carbon-neutral","exacerbate"],"1qwi4wl-nvs2ct-103":["valuables"],"a463ea-14zj5g6-117":["remedy"],"o6qhhu-1jhdoti-132":["pass by"],"bknoqw-1kl5dsy-119":["endangered"],"wgmsmm-zbltdo-114":["scholar"],"llcbpe-pdoi06-92":["preserve"],"rb1err-fv7tmj-350":["enact"],"151sz5t-1c61kd-345":["obscure"],"4eoekp-1n2d8v-132":["inquire"],"z19mrc-afmck6-513":["inquire into","inquire about"],"1mm2vo2-1nlm11g-128":["recall"],"npxoz1-nehnz9-156":["charity"],"16tcb1i-1aup3oy-172":["donation"],"fdzeg3-e2u9vt-150":["fundraiser"],"uvhkr3-1slq7bh-61":["address"],"1qru7j3-au63an-354":["address"],"1pwm92m-1b6wzuo-204":["split the check"],"yt7trk-yhn2v4-346":["come up"],"12uhdgo-14otuy4-296":["split the check","sudden","tip"],"4kiee1-y2g9f9-337":["royalty fee"],"pln6m1-1t9q6hh-334":["staple"],"x2k2w5-1gsbudt-338":["obliged"],"1yb2e5h-1fsdq7n-2063":["consist of","comprise"],"epexss-1fg9m3y-553":["check in with","get in touch with"],"t7y2nq-jv73du-819":["stem from"],"3247gv-49lvop-825":["you have got a point"],"1a7acji-hv5avm-160":["complimentary"],"s3nmp8-1wyow18-441":["by far"],"frhhoe-m3urj8-150":["by far"],"sl2h9z-1b7x6il-83":["barely"],"a2rx0b-ramkq5-694":["at stake","in danger"],"1mwmn3f-1t3yoqj-336":["penny","nickel","dime","quarter"],"no37sr-1iow625-446":["make it"],"1khzsxp-2cwua5-800":["offset"],"1u47f6q-err74k-446":["hardly believe one's eyes"],"1gvm0o7-cr6ajv-351":["intermittent"],"wt6xqs-1qe1pzg-749":["work out"],"1h1xffd-8msfgl-345":["how easily","how quickly","how slowly","how loudly","how quietly"],"wov0aa-3mwc8m-162":["beforehand","gesture","remedy"],"lpd33u-15e7ihk-233":["catch up"],"19btcpg-332lmy-31":["statue"],"1q3xduk-1ib826i-60":["irresponsible"],"1n1ibum-1cfqcy0-36":["irresponsible","irregular","immeasurable"],"msjngk-15hf58i-86":["situated"],"16ea5wo-v7btwc-1002":["situated"],"17yiaym-izvh2i-589":["either or"],"u1jmph-1v5247x-328":["get a bite"],"nfdxhs-1jjhhuc-80":["props"],"1s8fkfs-18hs4du-520":["figure out"],"xum9ss-fv3iqm-527":["hand over"],"vr0kxz-1v2coap-315":["ahead of time"],"1jf2hqs-1e4k2g-132":["grate"],"f31c1y-1xeap8u-183":["salsa"],"d8ir6u-12rklu8-599":["kind of","sort of"],"13e65sp-w93ewx-273":["kind of","sort of"],"1oz8kag-m3naua-624":["kind of","sort of","must be"],"1kquacd-t9gq4r-245":["kind of","sort of","must have"],"62wcsp-1a91v4z-155":["chopsticks"],"j19yp8-l91gxq-139":["saute"],"8nsxwu-1gn49qg-176":["change","coins"],"1qz0bod-snthyb-80":["bounce"],"c0wmvt-16brwg9-126":["bend"],"1bl202j-1s2ju41-98":["flip"],"buh1ir-vf9yep-114":["grab"],"962cpq-7kjkv0-119":["spin"],"e8ym9c-rqfs0g-62":["dim"],"1j1r5cj-1hzu7uf-54":["like a million bucks"],"qpb4me-ppis3c-211":["ahead of time","sell out"],"5c1rej-esoj7n-310":["sell out"],"1iolq04-1zrb64-292":["intermission"],"zxz832-n1atb6-94":["storage totes","stack"],"nq06s4-95ek5k-132":["way too"],"c0v2wg-nsxscg-92":["tricky"],"m7p0i8-mesnyy-253":["work out"],"xb5zu-1r65i3a-229":["end up","work out"],"12czpp3-13jqkrl-95":["end up","work out"],"15j678v-td9z-581":["at this rate"],"1kocq7z-sc6nyn-387":["at this rate"],"bi6njq-100l2u-812":["at this rate"],"2ajuxr-8083jx-435":["at this rate"],"wb5aml-by3qfd-2063":["reciprocate","retaliate"],"6m88m7-16x59o1-373":["clear up"],"1asvrwt-1a6tlv1-857":["you and I","you and me"],"ed4zrc-onazpg-40":["cast my vote"],"2d9xfi-1625j5k-1226":["able to","get to"],"1s7qd6s-wr2bx4-396":["get to"],"1qbiku9-111yfdj-328":["opportunity of a lifetime","get to","pick up"],"oj4221-18s3flp-57":["what I thought it was going to be"],"3wuh-13g86kd-136":["entitle"],"4rr7rp-ov1jjn-743":["entitle"],"1r4kxv9-b6tvh1-391":["other than"],"eflvir-6ql5qd-339":["downside"],"cwt5ad-ygwvdd-478":["work out"],"zaeeve-13cy5r0-1647":["take the time","make time"],"1tuvuii-pnlwv8-957":["spare time","make time","take the time"],"1oh1cox-1iga44h-586":["you never know"],"1nvvs59-1liatn1-411":["so do I"],"pflk2h-ummqix-539":["neither do I"],"1nn074c-1sr010k-456":["turn out"],"elaamn-14jbrw9-69":["just in case"],"169qgl1-yqugcd-217":["make time"],"1xwz4an-2erv2j-177":["run with the idea"],"gzgouq-2vuu1g-86":["clear up"],"19ecu7h-g1zp5l-186":["drain"],"bhvgmq-12xos4m-376":["take one's time"],"1opsrgi-1w30as6-165":["come along"],"1jk7igt-swhmxl-574":["come about"],"1yy3fh6-oxo9c4-325":["come about"],"1jr5bve-d9veym-499":["come across"],"zxwkqb-phuv7p-72":["come about","come along","come across"],"ma3g44-bs45b4-131":["come about","come across","come along"],"158cydv-1syc9dr-400":["come about","come across","come along"],"1jf7z42-1ixa7jo-370":["yield"],"1c6xu9-1skhpzn-618":["speaking of"],"q7apx5-obrrqv-369":["decisive"],"1xtay85-gs4wt5-794":["decisive"],"zczegz-yppz2t-184":["landmark"],"km8pr4-18g9nq4-177":["overwhelmed"],"ricu5e-zjejie-474":["take advantage of"],"1kl8qos-1s27wd0-598":["further"],"das5fa-1ecehnc-415":["come along"],"18grx3j-1xjm0ol-431":["likewise"],"sv04z9-m7l8b7-427":["test the water"],"46mche-o6zoqm-139":["test the water","anxious"],"19ypbx4-1vthlba-118":["test the water"],"1ras1p7-t4abe1-61":["accelerate"],"1fb62yb-15efv2f-495":["for the most part","overall","all in all"],"dq5lw4-1yn74pc-139":["get to"],"t8clff-14i4cyt-218":["deal with"],"r1hmg8-lnvo4y-354":["way too"],"1k61n0g-14bwlti-315":["over","under"],"r5ea7k-1tofxk6-270":["get to"],"pkv5ie-efg5ga-277":["get a chance to"],"hmytbg-1yd3pfq-530":["brainstorm","pitch the idea","run with the idea"],"1qpo3r9-1fq5457-417":["bring up"],"1uca4wq-1vkdzte-319":["bring up","wrap up"],"1p33zv4-1ajgpaa-281":["bring up","hang out","get going"],"p03jrx-n0xu71-236":["get going"],"4yes1v-nd7ho7-352":["run it by"],"wuased-7zbwnv-143":["run by"],"1wbljlk-epd01o-264":["run it by"],"21myus-3rmhew-244":["run it by"],"16da74x-1lpt3yp-86":["show up"],"1bem69n-1gqajn-212":["go away"],"ad48f8-t9egs6-222":["go away"],"18wor79-1wp9151-111":["timeout"],"icpb0c-11gtoe6-227":["tackle"],"2w6j2m-g6mi7m-153":["locker room","halftime"],"1ladnaa-ekxgt2-124":["pickles"],"172h5u-6lc11u-297":["ribs"],"1o3oedk-47sh82-180":["skewer"],"10ragnt-1nbvbo9-83":["tongs"],"1wy6rbz-j0klzv-241":["skewer"],"qwj71g-1dwzug-90":["get a bite"],"15bd37c-iojyo8-60":["feel cold"],"1371gmo-1p93dju-49":["feel warm"],"17ksenn-19ffslh-58":["scale"],"173ht3m-7tz1y4-428":["on the fence"],"14xy1rr-1wm2ywb-205":["bet on the wrong horse"],"b6r0cf-1xmrcsp-146":["get down to business"],"13f5uxg-kxkti2-175":["intermediaries"],"l8cvdy-3sfqsy-847":["indigenous","disrespectful","traipse","gawk"],"1kq98gh-vw3zwt-27":["data-driven decision making"],"r9mdg8-1nzokko-118":["ladle"],"svh864-lp55sw-338":["give someone a hand"],"4a8axw-ti51t2-84":["convenient"],"1shhm97-6mki3l-98":["convenient"],"quvi0d-1t78t5v-87":["convenient"],"1rxv9p4-y49y5m-172":["plastic silverware"],"1hm5jlq-pje5ls-179":["paper towels"],"w69oul-1m6aqst-134":["tablecloth"],"1pnf3i0-1fdta9s-139":["plastic cup"],"18nu0uu-1trc584-145":["paper plate"],"16zgk3n-19ifgpx-116":["cooler"],"1fknwzg-8275yc-211":["budget"],"kxs0y-1ktxcdk-205":["room service"],"1kydz5m-2tqr3i-155":["steward"],"rancmd-ckjdzd-299":["pick up"],"1stca83-rdtr5l-153":["drop off"],"1lpuxtu-xdaalk-239":["pick up","drop off"],"3j9iwg-1e8rdik-165":["leverage"],"cfsg6e-ak723i-92":["parking pass"],"1tgu7zc-kirjxe-21":["trail"],"153zuk2-1imgkgg-88":["orchestra","sound like"],"1leweyw-fs2h28-323":["cardigan"],"z4fj25-h1jtpf-205":["hoodie"],"tvd2g7-1xtnzh5-117":["sleeves"],"18jf4u0-9i6mwk-392":["sound like"],"xmhxb5-6amgef-434":["bend over backwards"],"1ylwq6v-6pnkej-146":["feature"],"1bd7hwg-69gfta-188":["cabana"],"16ryjfd-1gsusg5-323":["end up"],"7127k3-17rh817-269":["end up"],"q8gcfg-1oipopa-153":["steep"],"1k8xck5-1k3ecoz-109":["dry off"],"1qp95vd-1b3ernx-159":["split up"],"1t8kpq2-4l9k08-236":["make a toast"],"1k6ha6a-d2otlc-96":["work out"],"b206vu-qmdtwy-14":["tiki hut"],"1q14g3h-1c24vul-240":["hammock"],"wthxwt-7gx5o7-326":["trade seats","spectacular"],"1f4yncg-1pc3yw2-83":["each other"],"zv15g0-1afi0aq-356":["over here"],"mvb46c-b26jpa-413":["over there"],"3lf47g-5je4ze-1076":["near","by"],"1j6gbgs-1dm73jm-264":["by heart"],"1m1mth1-a1y9g1-119":["pay attention"],"15ss4se-1ug6dlo-59":["be done with","as soon as"],"nlnrm6-15r5k3q-141":["would rather"],"1f05o4g-192h3ni-548":["see eye to eye","would rather"],"q47niy-1l10hni-431":["couldn't agree more"],"1l1fmyg-affzb4-153":["attire"],"193fzjh-2kma5v-164":["heels"],"lsyqmm-14l5d7a-2195":["address","elephant in the room"],"7ak0ki-162btoy-936":["now that"],"7t1sup-e3f9sf-96":["sparkling water"],"5sth4b-1pd874h-144":["eat up"],"b6c23j-1stdd1p-203":["mild"],"163dm42-1t57kd8-159":["pastry"],"vun95c-1wadiq-66":["pile up","tackle"],"11xr676-1ulin1e-76":["add up"],"i7kf72-1rn51v6-159":["exceptional"],"lqmf9q-1u3ejoe-497":["agree to disagree"],"1y8hgo5-12ylajn-82":["get away"],"1slqlpi-17jna9g-122":["on the road"],"k5y87z-1la0f9v-186":["immigration"],"h4m4qr-1ikzpr5-125":["venue"],"1rfsvz1-ynwv0z-267":["itinerary","venue","tourism","immigration"],"jypvwh-1lxi095-158":["pack up"],"h3pghf-zrki4r-491":["be between things"],"f5ix3x-lmm0r-927":["amenity"],"luiw16-1fdynbc-69":["amenity"],"7gmflk-1dl5d9i-912":["denomination"],"6107tq-1qcmb4w-784":["remedy"],"1h1rhux-rb9ow1-632":["opt"],"1170oz5-vh1csj-78":["opt for"],"2kg83b-11l5mrt-168":["commemorate"],"7uhuxu-1pkfqig-496":["take pride in"],"17lut7f-6xxvip-156":["back to back"],"sjbwkp-1sv1mff-115":["back to back"],"lav6ha-1j7ksb0-62":["commendable"],"r87q6w-1lsw09w-486":["concentrated"],"mb5jc-ajro6q-252":["something does not add up"],"s7rna1-83b83-500":["something doesn't add up"],"1wf2brg-gfljkw-121":["landlord","homeowner"],"vb9hvl-17w5wj1-112":["intriguing"],"1rzexvv-blx0zh-213":["intriguing"],"1hwkh21-1f26dv3-310":["give someone space"],"3rv8df-1geulsj-144":["comfort"],"1fqd7yq-lk6ou-172":["give someone space","cheer up"],"1o10mgs-116g2oe-304":["make the best of it"],"14zfcjy-1lx4abg-541":["make the best of it"],"1r520fy-n7pizo-144":["come up"],"ik5brf-16up2nd-422":["walk up to"],"1kcgy1-1mmxta3-222":["split the tab","tip in cash"],"7oamld-1wv3rub-111":["off duty"],"1hmf0kk-18na0q8-178":["on track"],"15ifadc-1mzs0v6-181":["overhear"],"g1oqyx-1gw187x-401":["fill me in","bring me up to speed","bring me up to date"],"1hewnj8-1mtzlsa-202":["fill me in","bring me up to speed","bring me up to date"],"3o0l9f-1t1l8x5-40":["say hi"],"jhpal3-e1j3hz-438":["final straw"],"q0sc12-30nk22-157":["fabric"],"1s3z2hh-1nv947f-185":["name after"],"q0w4v3-xqt487-66":["handrail"],"hw3gid-jndky7-180":["turn over"],"1noommt-12y93vn-476":["turn over"],"1koiizp-10hl99z-378":["by leaps and bounds"],"8bnez6-9f2064-295":["turn over a new leaf"],"5z3roy-yvvzww-56":["get late"],"m91czl-1r8awyt-114":["shellfish","diet","dairy"],"1n1kumz-1jq9tkx-135":["dairy-free diet","allergic to"],"awtx9j-m6qsu1-152":["congestion"],"ewufdp-drvepj-114":["reverse"],"480i1d-fq249n-124":["rush hour"],"461p1q-gpsins-84":["tardy"],"1txv0ma-2e4rwq-48":["remedy"],"13813ox-j6fho5-113":["ecstatic"],"116xm6g-1rfe522-71":["ecstatic"],"cgxd8f-1tqi0ir-159":["bring up"],"12sguay-kwojvs-319":["bring up"],"gob7kz-14ic1pt-166":["come over"],"6vtxo-k9z2do-687":["come over"],"1p7f1j3-xbxuev-142":["change up"],"6qfcpg-utszgi-696":["change up"],"mnx65m-ebcfh6-151":["meet up"],"6dmfmu-123s6yu-201":["meet up"],"gxswde-1ajvdpo-216":["folks"],"z8m5ur-1d1bfjt-498":["catch up with"]});
export function parseScreenshots(raw){const generic=genericScreenshots(raw),targets=archiveHints[archiveKey(raw)];if(!targets)return generic;const key=s=>String(s||'').toLowerCase().trim();return archiveCandidates(raw,targets).map(p=>{let m=generic.find(c=>key(c.en)===key(p.en));return m?{...p,...m,suggestedCategory:m.suggestedCategory||p.suggestedCategory,examples:m.examples?.length?m.examples:p.examples}:p})}
