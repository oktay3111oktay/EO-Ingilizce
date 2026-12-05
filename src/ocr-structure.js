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

export function parseScreenshots(raw){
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
