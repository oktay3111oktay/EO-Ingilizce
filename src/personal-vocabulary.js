// Kept in a separate top-level backup field so older application code preserves it.
export const vocabularyKey=value=>String(value||'').normalize('NFKC').toLowerCase().replace(/’/g,"'").trim().replace(/\s+/g,' ');
const clean=(value,max=500)=>typeof value==='string'?value.trim().slice(0,max):'';
export function validTerm(value){return /^[A-Za-z][A-Za-z'’ -]{0,99}$/.test(String(value||'').trim())}
const reviewed={
 misbehaviour:{tr:'uygunsuz davranış; kötü davranış; disipline aykırı davranış',definition:'Behaviour that is inappropriate, unacceptable or against rules.',partOfSpeech:'Noun (uncountable)',pronunciation:'/ˌmɪsbɪˈheɪvjə/',synonyms:'misconduct, inappropriate behaviour, bad behaviour',family:'misbehave, behaviour, behavioural',examples:[['The supervisor documented the employee’s misbehaviour.','Yönetici çalışanın uygunsuz davranışını kayıt altına aldı.'],['Repeated misbehaviour can lead to disciplinary action.','Tekrarlanan uygunsuz davranış disiplin cezasına yol açabilir.'],['The company investigated the reported misbehaviour.','Şirket bildirilen uygunsuz davranışı soruşturdu.']]},
 reconciliation:{tr:'mutabakat',definition:'Comparing records to identify and resolve differences.',partOfSpeech:'Noun',pronunciation:'/ˌrekənsɪliˈeɪʃən/',synonyms:'matching, verification (in accounting contexts)',family:'reconcile, reconciled',examples:[['The daily cash reconciliation revealed a shortage.','Günlük kasa mutabakatı bir açık ortaya çıkardı.'],['Finance performed the stock reconciliation.','Finans ekibi stok mutabakatını gerçekleştirdi.'],['The reconciliation must be reviewed independently.','Mutabakat bağımsız olarak incelenmelidir.']]},
 impartially:{tr:'tarafsız bir şekilde; objektif olarak',definition:'Without favouring one person or side over another.',partOfSpeech:'Adverb',pronunciation:'/ɪmˈpɑːʃəli/',synonyms:'objectively, fairly, neutrally',family:'impartial, impartiality',examples:[['Auditors must act impartially.','Denetçiler tarafsız davranmalıdır.'],['All candidates should be evaluated impartially.','Tüm adaylar tarafsız bir şekilde değerlendirilmelidir.'],['The committee investigated the complaint impartially.','Komite şikâyeti tarafsız bir şekilde araştırdı.']]}
};
export function reviewedPersonalWord(term){const k=vocabularyKey(term);return Object.hasOwn(reviewed,k)?structuredClone(reviewed[k]):null}
export function personalExamples(rows,term){
 const seen=new Map(),out=[],target=vocabularyKey(term);
 for(const row of Array.isArray(rows)?rows:[]){
  const en=clean(Array.isArray(row)?row[0]:row),tr=clean(Array.isArray(row)?row[1]:'');
  const k=vocabularyKey(en);if(!en||!target||!(' '+k.replace(/[^a-z' -]/g,' ').replace(/\s+/g,' ')+' ').includes(' '+target+' '))continue;if(seen.has(k)){const pair=out[seen.get(k)];if(!pair[1]&&tr)pair[1]=tr;continue}seen.set(k,out.length);out.push([en,tr]);
 }
 return out.slice(0,100);
}
export function personalWordFromCatalog(w){return {tr:w.tr,definition:w.definition,examples:(w.examples||[]).map(e=>[e,''])}}
export function parsePersonalWord(raw,term,{partial=false}={}){
 const out={examples:[]},fields={MEANING:'tr',DEFINITION:'definition',TYPE:'partOfSpeech',IPA:'pronunciation',SYNONYMS:'synonyms',FAMILY:'family'};
 for(const line of String(raw||'').split(/\r?\n/)){
  const m=line.trim().replace(/^[-*•]\s+/,'').replace(/\*\*/g,'').match(/^(MEANING|DEFINITION|TYPE|IPA|SYNONYMS|FAMILY|EXAMPLE)(?:\s*\d+)?\s*:\s*(.+)$/i);if(!m)continue;
  const label=m[1].toUpperCase();if(label==='EXAMPLE'){const pair=m[2].split('|||').map(x=>x.trim());if(pair.length===2&&pair[1])out.examples.push(pair);else if(partial&&pair[0])out.examples.push([pair[0],''])}else out[fields[label]]=clean(m[2]);
 }
 out.examples=personalExamples(out.examples,term);
 if(!partial&&(!out.tr||!out.definition||out.examples.length<3))throw Error('The AI response was incomplete. Edit the fields or retry.');
 return out;
}
export function findPersonalWord(rows,term){const key=vocabularyKey(term);return Object.values(rows||{}).find(w=>vocabularyKey(w.en)===key)}
export function savePersonalWord(rows,draft,existingCatalogId,makeId,now=Date.now(),{allowIncomplete=false}={}){
 if(!validTerm(draft.en)||!clean(draft.tr)||(!allowIncomplete&&!clean(draft.definition))||!clean(draft.department))throw Error('Enter a word, its meaning, definition and department.');
 const existing=findPersonalWord(rows,draft.en),id=existing?.id||existingCatalogId||makeId();
 const examples=personalExamples([...(existing?.examples||[]),...(draft.examples||[])],draft.en);
 if(!allowIncomplete&&examples.length<3)throw Error('Add at least three distinct examples containing the expression.');
 const contexts=personalExamples([...(existing?.contexts||[]),...(draft.contexts||[])],draft.en);
 const word={id,en:clean(existing?.en||draft.en,100),tr:clean(draft.tr),definition:clean(draft.definition),partOfSpeech:clean(draft.partOfSpeech,80),pronunciation:clean(draft.pronunciation,120),synonyms:clean(draft.synonyms),family:clean(draft.family),department:clean(draft.department,80),examples,contexts,...(!clean(draft.definition)||examples.length<3?{draft:true}:{}),added:existing?.added??now,updated:now};
 return {...rows,[id]:word};
}
export function personalCard(w,catalog){
 return {...catalog,...w,personal:true,kind:w.en.includes(' ')?'expression':'term',rank:catalog?.rank||0,photoQuery:catalog?.photoQuery||w.en,examples:personalExamples([...(w.contexts||[]),...(w.examples||[])],w.en).map(e=>e[0]),translations:Object.fromEntries([...(w.examples||[]),...(w.contexts||[])].filter(e=>e[1]).map(e=>[e[0],e[1]]))};
}

export function validatePersonalVocabulary(rows){
 if(rows==null)return;
 if(typeof rows!=='object'||Array.isArray(rows))throw Error('Invalid personal vocabulary.');
 const keys=new Set();
 for(const [id,w] of Object.entries(rows)){
  if(!/^[a-zA-Z0-9_-]{1,120}$/.test(id)||!w||w.id!==id||!validTerm(w.en)||keys.has(vocabularyKey(w.en))||typeof w.department!=='string'||!w.department||typeof w.tr!=='string'||typeof w.definition!=='string'||!Number.isFinite(w.added)||!Number.isFinite(w.updated))throw Error('Invalid personal word.');
  for(const field of ['examples','contexts'])if(!Array.isArray(w[field])||w[field].length>100||w[field].some(e=>!Array.isArray(e)||e.length!==2||e.some(v=>typeof v!=='string')))throw Error('Invalid personal examples.');
  if((w.examples.length<3||!clean(w.definition))&&w.draft!==true)throw Error('Incomplete personal word.');
  keys.add(vocabularyKey(w.en));
 }
}
