export function parseScreenshot(raw){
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
