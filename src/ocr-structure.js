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
