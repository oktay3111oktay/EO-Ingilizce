const seeds={"misconduct":[["wrongdoing|yanlış davranış","misbehaviour|uygunsuz davranış","improper conduct|usulsüz davranış"],["proper conduct|uygun davranış","ethical conduct|etik davranış","good behaviour|iyi davranış"]],"misbehaviour":[["misconduct|uygunsuz davranış","bad behaviour|kötü davranış"],["good behaviour|iyi davranış","proper conduct|uygun davranış"]],"audit":[["examination|inceleme","inspection|teftiş","review|gözden geçirme"],[]],"finding":[["observation|gözlem","discovery|tespit"],[]],"evidence":[["proof|kanıt","supporting information|destekleyici bilgi"],[]],"compliance":[["adherence|kurallara bağlılık","conformity|uygunluk"],["noncompliance|uyumsuzluk","violation|ihlal"]],"recommendation":[["suggestion|öneri","proposal|teklif"],[]],"materiality":[["significance|önemlilik"],["immateriality|önemsizlik"]],"scope":[["extent|kapsam","coverage|kapsama alanı"],[]],"risk assessment":[["risk evaluation|risk değerlendirmesi","risk analysis|risk analizi"],[]],"root cause":[["underlying cause|temel neden"],[]],"shortage":[["deficit|açık","shortfall|eksiklik"],["surplus|fazlalık"]],"profit":[["earnings|kazanç","gain|kazanç"],["loss|zarar"]],"impartial":[["unbiased|tarafsız","objective|objektif"],["biased|taraflı"]],"procurement":[["purchasing|satın alma","sourcing|tedarik etme"],[]]};
const key=v=>String(v||'').normalize('NFKC').toLowerCase().trim().replace(/\s+/g,' ');
export function validateRelations(value,term){
 if(!value||typeof value!=='object')return null;
 const seen=new Set([key(term)]),out={synonyms:[],antonyms:[],noAntonym:value.noAntonym===true};
 for(const field of ['synonyms','antonyms'])for(const pair of Array.isArray(value[field])?value[field]:[]){
 if(!Array.isArray(pair)||pair.length!==2||pair.some(v=>typeof v!=='string'))continue;
 const en=pair[0].trim(),tr=pair[1].trim(),k=key(en);
 if(!/^[A-Za-z][A-Za-z'’ -]{0,99}$/.test(en)||!tr||tr.length>200||key(tr)===k||seen.has(k))continue;
 seen.add(k);out[field].push([en,tr]);if(out[field].length===5)break;
 }
 if(out.antonyms.length)out.noAntonym=false;
 return out.synonyms.length||out.antonyms.length||out.noAntonym?out:null;
}
export function reviewedRelations(term){const k=key(term);if(!Object.hasOwn(seeds,k))return null;const [s,a]=seeds[k];return validateRelations({synonyms:s.map(x=>x.split('|')),antonyms:a.map(x=>x.split('|')),noAntonym:!a.length},term)}
export function relationPrompt(w){return 'For the English business term '+JSON.stringify(w.en)+' in the sense '+JSON.stringify(String(w.definition||w.tr||'').slice(0,500))+', give up to 3 contextual near synonyms and up to 3 genuine opposites with Turkish translations. Output only lines SYN: English expression ||| Turkish meaning or ANT: English expression ||| Turkish meaning. If no natural antonym exists, use ANT: NONE. Never invent an opposite, repeat the original word, or use unrelated words. No markdown.'}
export function parseRelations(raw,term){
 const result={synonyms:[],antonyms:[],noAntonym:false};
 for(const line of String(raw||'').split(/\r?\n/)){
 const m=line.trim().replace(/^[-*•]\s+/,'').replace(/\*\*/g,'').match(/^(SYN|ANT)(?:\s*\d+)?\s*:\s*(.+)$/i);if(!m)continue;
 if(m[1].toUpperCase()==='ANT'&&/^NONE[.!]?$/i.test(m[2].trim())){result.noAntonym=true;continue}
 const pair=m[2].split('|||').map(s=>s.trim());if(pair.length===2)result[m[1].toUpperCase()==='SYN'?'synonyms':'antonyms'].push(pair);
 }return validateRelations(result,term);
}