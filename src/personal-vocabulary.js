// Kept in a separate top-level backup field so older application code preserves it.
export const vocabularyKey=value=>String(value||'').normalize('NFKC').toLowerCase().replace(/’/g,"'").trim().replace(/\s+/g,' ');
const clean=(value,max=500)=>typeof value==='string'?value.trim().slice(0,max):'';
export function validTerm(value){return /^[A-Za-z][A-Za-z'’ -]{0,99}$/.test(String(value||'').trim())}
const reviewed={
 maintained:{tr:'korudu; sürdürdü; muhafaza etti',definition:'Kept something in an existing condition or ensured that it continued.',synonyms:'preserved, sustained, kept',examples:[['We maintained accurate records throughout the investigation.','Soruşturma boyunca doğru kayıtları muhafaza ettik.'],['The team maintained the required security standards during the audit.','Ekip denetim boyunca gerekli güvenlik standartlarını korudu.'],['The warehouse maintained the cold chain throughout transport.','Depo taşıma boyunca soğuk zinciri korudu.']]},
 examination:{tr:'inceleme; tetkik',definition:'A careful inspection or study of something.',synonyms:'inspection, review, scrutiny',examples:[['The examination of the invoices revealed duplicate payments.','Faturaların incelenmesi mükerrer ödemeleri ortaya çıkardı.'],['A detailed examination of the records supported the finding.','Kayıtların ayrıntılı incelenmesi bulguyu destekledi.'],['The examination focused on supplier contracts.','İnceleme tedarikçi sözleşmelerine odaklandı.']]},
 handled:{tr:'ele aldı; işledi; (delili) teslim aldı veya üzerinde işlem yaptı',definition:'Dealt with, managed or physically took care of something.',synonyms:'managed, dealt with, processed',examples:[['Only authorised staff handled the evidence.','Delil üzerinde yalnızca yetkili personel işlem yaptı.'],['The supervisor handled the customer complaint.','Yönetici müşteri şikâyetini ele aldı.'],['The finance team handled the payment request.','Finans ekibi ödeme talebini işleme aldı.']]},
 misbehaviour:{tr:'uygunsuz davranış; kötü davranış; disipline aykırı davranış',definition:'Behaviour that is inappropriate, unacceptable or against rules.',partOfSpeech:'Noun (uncountable)',pronunciation:'/ˌmɪsbɪˈheɪvjə/',synonyms:'misconduct, inappropriate behaviour, bad behaviour',family:'misbehave, behaviour, behavioural',examples:[['The supervisor documented the employee’s misbehaviour.','Yönetici çalışanın uygunsuz davranışını kayıt altına aldı.'],['Repeated misbehaviour can lead to disciplinary action.','Tekrarlanan uygunsuz davranış disiplin cezasına yol açabilir.'],['The company investigated the reported misbehaviour.','Şirket bildirilen uygunsuz davranışı soruşturdu.']]},
 reconciliation:{tr:'mutabakat',definition:'Comparing records to identify and resolve differences.',partOfSpeech:'Noun',pronunciation:'/ˌrekənsɪliˈeɪʃən/',synonyms:'matching, verification (in accounting contexts)',family:'reconcile, reconciled',examples:[['The daily cash reconciliation revealed a shortage.','Günlük kasa mutabakatı bir açık ortaya çıkardı.'],['Finance performed the stock reconciliation.','Finans ekibi stok mutabakatını gerçekleştirdi.'],['The reconciliation must be reviewed independently.','Mutabakat bağımsız olarak incelenmelidir.']]},
 impartially:{tr:'tarafsız bir şekilde; objektif olarak',definition:'Without favouring one person or side over another.',partOfSpeech:'Adverb',pronunciation:'/ɪmˈpɑːʃəli/',synonyms:'objectively, fairly, neutrally',family:'impartial, impartiality',examples:[['Auditors must act impartially.','Denetçiler tarafsız davranmalıdır.'],['All candidates should be evaluated impartially.','Tüm adaylar tarafsız bir şekilde değerlendirilmelidir.'],['The committee investigated the complaint impartially.','Komite şikâyeti tarafsız bir şekilde araştırdı.']]}
};
Object.assign(reviewed,{"corroborate":{"tr":"destekleyici kanıtla doğrulamak; teyit etmek","definition":"To support a statement or finding with independent evidence.","synonyms":"substantiate, confirm, verify, support","examples":[["The auditor used bank records to corroborate the allegation.","Denetçi iddiayı destekleyici kanıtla doğrulamak için banka kayıtlarını kullandı."],["Witness statements helped corroborate the findings.","Tanık ifadeleri bulguların doğrulanmasına yardımcı oldu."],["We need additional evidence to corroborate the employee's account.","Çalışanın anlatımını doğrulamak için ek kanıta ihtiyacımız var."],["The investigator reviewed security footage to corroborate the timeline.","Soruşturmacı olayların zaman sırasını doğrulamak için güvenlik görüntülerini inceledi."]]},"corroboration":{"tr":"destekleyici kanıtla doğrulama; teyit","definition":"Confirmation of a statement or finding through independent supporting evidence.","synonyms":"confirmation, substantiation, verification","examples":[["The allegation requires corroboration from independent sources.","İddianın bağımsız kaynaklarca doğrulanması gerekir."],["The auditor sought corroboration of the reported cash shortage.","Denetçi bildirilen kasa açığını doğrulayan ek kanıt aradı."],["The investigation report included corroboration from transaction records.","Soruşturma raporu işlem kayıtlarından elde edilen destekleyici kanıtları içeriyordu."],["Without corroboration, the witness's account remained unverified.","Destekleyici kanıt olmadan tanığın anlatımı doğrulanmamış olarak kaldı."]]},"corroborated":{"tr":"destekleyici kanıtla doğruladı; teyit etti","definition":"Supported a statement or finding with independent evidence.","synonyms":"confirmed, substantiated, verified","examples":[["The receipts corroborated the cashier's statement.","Fişler kasiyerin ifadesini doğruladı."],["Security footage corroborated the reported incident.","Güvenlik görüntüleri bildirilen olayı doğruladı."],["The bank statements corroborated the audit finding.","Banka ekstreleri denetim bulgusunu destekledi."],["Two independent witnesses corroborated the sequence of events.","İki bağımsız tanık olayların sırasını doğruladı."]]}});
const reviewedFourth={"maintained":["The company maintained adequate insurance coverage throughout the year.","Şirket yıl boyunca yeterli sigorta teminatını sürdürdü."],"examination":["The examination revealed weaknesses in access controls.","İnceleme erişim kontrollerindeki zayıflıkları ortaya çıkardı."],"handled":["The logistics team handled the damaged goods separately.","Lojistik ekibi hasarlı ürünleri ayrı olarak işleme aldı."],"misbehaviour":["Managers must address misbehaviour consistently.","Yöneticiler uygunsuz davranışları tutarlı biçimde ele almalıdır."],"reconciliation":["The monthly bank reconciliation identified an outstanding transfer.","Aylık banka mutabakatı henüz sonuçlanmamış bir transferi belirledi."],"impartially":["The panel assessed the supplier bids impartially.","Heyet tedarikçi tekliflerini tarafsızca değerlendirdi."]};
export function reviewedPersonalWord(term,{minimum=3}={}){const k=vocabularyKey(term);if(!Object.hasOwn(reviewed,k))return null;const row=structuredClone(reviewed[k]);if(minimum>=4&&row.examples.length<4&&Object.hasOwn(reviewedFourth,k))row.examples.push([...reviewedFourth[k]]);return row}
export function personalExamples(rows,term){
 const seen=new Map(),out=[],target=vocabularyKey(term);
 for(const row of Array.isArray(rows)?rows:[]){
  const en=clean(Array.isArray(row)?row[0]:row),tr=clean(Array.isArray(row)?row[1]:'');
  const normalized=vocabularyKey(en).replace(/[–—]/g,'-'),k=normalized.replace(/[.!?]+$/,'').trim();if(!en||!target||!(' '+normalized.replace(/[^a-z' -]/g,' ').replace(/\s+/g,' ').trim()+' ').includes(' '+target.replace(/[–—]/g,'-')+' '))continue;if(seen.has(k)){const pair=out[seen.get(k)];if(!pair[1]&&tr)pair[1]=tr;continue}seen.set(k,out.length);out.push([en,tr]);
 }
 return out.slice(0,100);
}
// Keep the original context first; other saved sentences remain available.
export function personalExampleRows(term,contexts=[],examples=[]){
 const originals=personalExamples(contexts,term),rows=personalExamples(examples,term);
 return personalExamples([...originals.slice(0,1),...rows,...originals.slice(1)],term);
}
// Reuse authentic existing sentences from the study corpus before asking the model.
export function corpusPersonalExamples(term,departments,preferred){
 const ordered=[...departments].sort((a,b)=>Number(b.id===preferred)-Number(a.id===preferred));
 return personalExamples(ordered.flatMap(d=>d.words.flatMap(w=>(w.examples||[]).map(e=>[e,w.translations?.[e]||'']))),term);
}
export function cleanPersonalSynonyms(value,term){
 const text=clean(value).replace(/^(?:the\s+)?synonyms?\s+(?:of|for)\s+.+?\s+(?:include|are)\s*[: ]*/i,'');
 return [...new Set(text.split(/[,;|]/).map(s=>s.trim().replace(/[.!]+$/,'')).filter(s=>validTerm(s)&&s.split(/\s+/).length<=5&&vocabularyKey(s)!==vocabularyKey(term)&&validPersonalContent(s)))].slice(0,5).join(', ');
}
// Accept real English sentences even when the local model cannot supply a translation.
export function parsePersonalExampleLines(raw,term){
 const rows=[];
 for(const line of String(raw||'').replace(/\*\*/g,'').split(/\r?\n/)){
  const body=line.trim().replace(/^(?:[-*•]|\d+[.)])\s+/,'').replace(/^(?:EXAMPLE|SENTENCE)(?:\s*\d+)?\s*:\s*/i,'');
  if(!body||/^(?:MEANING|DEFINITION|TYPE|IPA|SYNONYMS|FAMILY|TRANSLATION)\s*:/i.test(body))continue;
  const pair=body.split(/\s*\|\|\|?\s*/);const en=pair[0]?.trim(),tr=pair[1]?.trim()||'';
  if(!validPersonalContent(en)||en.split(/\s+/).length<3||!/^[A-Za-z]/.test(en)||!/[.!?]["']?$/.test(en))continue;
  rows.push([en,validPersonalContent(tr)&&vocabularyKey(tr)!==vocabularyKey(en)?tr:'']);
 }
 return personalExamples(rows,term);
}
export function personalWordFromCatalog(w){return {tr:w.tr,definition:w.definition,examples:(w.examples||[]).map(e=>[e,w.translations?.[e]||''])}}
// Reject instruction echoes and placeholders before they enter the editable card.
export function validPersonalContent(value){
 const s=clean(value);return !!s&&!/\b(?:MEANING|DEFINITION|TYPE|IPA|SYNONYMS|FAMILY|EXAMPLE)\s*\d*\s*:/i.test(s)&&!/(?:^|\b)(?:Turkish meaning|English definition|accurate Turkish translation|a distinct English sentence|part of speech|related words|exact expression|insert .{0,30} here|your answer here|no markdown|placeholder)(?:\b|$)/i.test(s)&&!/^(?:n\/a|none|unknown|undefined|null|translation|definition|example|\.\.\.)$/i.test(s)&&!/[<>[\]{}]/.test(s);
}
export function parsePersonalWord(raw,term,{partial=false}={}){
 const out={examples:[]},fields={MEANING:'tr',DEFINITION:'definition',TYPE:'partOfSpeech',IPA:'pronunciation',SYNONYMS:'synonyms',FAMILY:'family'};
 // Accept line-based output as well as labels separated by semicolons.
 const text=String(raw||'').replace(/\*\*/g,'').replace(/;\s*(?=(?:MEANING|DEFINITION|TYPE|IPA|SYNONYMS|FAMILY|EXAMPLE)(?:\s*\d+)?\s*:)/gi,'\n');
 for(const line of text.split(/\r?\n/)){
  const m=line.trim().replace(/^(?:[-*•]|\d+[.)])\s+/,'').match(/^(MEANING|DEFINITION|TYPE|IPA|SYNONYMS|FAMILY|EXAMPLE)(?:\s*\d+)?\s*:\s*(.+)$/i);if(!m)continue;
  const label=m[1].toUpperCase(),v=m[2].trim();
  if(label==='EXAMPLE'){
   const pair=v.split('|||').map(x=>x.trim());
   if(pair.length===2&&validPersonalContent(pair[0])&&validPersonalContent(pair[1])&&vocabularyKey(pair[0])!==vocabularyKey(pair[1])&&pair[0].split(/\s+/).length>=3)out.examples.push(pair);
  }else if(validPersonalContent(v)&&!(label==='MEANING'&&vocabularyKey(v)===vocabularyKey(term)))out[fields[label]]=clean(v);
 }
 out.examples=personalExamples([...out.examples,...parsePersonalExampleLines(raw,term)],term);if(out.synonyms)out.synonyms=cleanPersonalSynonyms(out.synonyms,term);
 if(!partial&&(!out.tr||!out.definition||out.examples.length<3))throw Error('The AI response was incomplete. Edit the fields or retry.');
 return out;
}
export function findPersonalWord(rows,term){const key=vocabularyKey(term);return Object.values(rows||{}).find(w=>vocabularyKey(w.en)===key)}
export function savePersonalWord(rows,draft,existingCatalogId,makeId,now=Date.now(),{allowIncomplete=false}={}){
 if(!validTerm(draft.en)||!validPersonalContent(draft.tr)||(!allowIncomplete&&!clean(draft.definition))||(clean(draft.definition)&&!validPersonalContent(draft.definition))||!clean(draft.department))throw Error('Enter a word, its meaning, definition and department.');
 const existing=findPersonalWord(rows,draft.en),id=existing?.id||existingCatalogId||makeId();
 const examples=personalExamples([...(draft.examples||[]),...(existing?.examples||[])],draft.en);
 if(!allowIncomplete&&examples.length<3)throw Error('Add at least three distinct examples containing the expression.');
 const contexts=personalExamples([...(draft.contexts||[]),...(existing?.contexts||[])],draft.en);
 const word={id,en:clean(existing?.en||draft.en,100),tr:clean(draft.tr),definition:clean(draft.definition),partOfSpeech:clean(draft.partOfSpeech??existing?.partOfSpeech,80),pronunciation:clean(draft.pronunciation??existing?.pronunciation,120),synonyms:clean(draft.synonyms),family:clean(draft.family??existing?.family),department:clean(draft.department,80),examples,contexts,...(!clean(draft.definition)||examples.length<3?{draft:true}:{}),added:existing?.added??now,updated:now};
 return {...rows,[id]:word};
}
export function personalCard(w,catalog){
 const rows=personalExampleRows(w.en,w.contexts,w.examples);
 return {...catalog,...w,personal:true,kind:w.en.includes(' ')?'expression':'term',rank:catalog?.rank||0,photoQuery:catalog?.photoQuery||w.en,examples:rows.slice(0,4).map(e=>e[0]),additionalPersonalExamples:rows.slice(4).map(e=>e[0]),translations:Object.fromEntries(rows.filter(e=>e[1]))};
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
