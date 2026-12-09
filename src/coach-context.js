// Original bilingual examples grounded in British Council Question forms,
// Passives, Advanced passives review, Third conditional and Cambridge Yes-no questions.
const fold=s=>String(s??'').toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();
const subjects=[
 [/kasa mutabakat|cash reconciliation/,'the cash reconciliation','Kasa mutabakatı','completed'],
 [/banka mutabakat|bank reconciliation/,'the bank reconciliation','Banka mutabakatı','completed'],
 [/stok sayim|stock count|inventory count/,'the stock count','Stok sayımı','completed'],
 [/fatura|invoice/,'the invoice','Fatura','checked'],
 [/odeme|payment/,'the payment','Ödeme','approved'],
 [/rapor|report/,'the report','Rapor','completed'],
 [/sozlesme|contract/,'the contract','Sözleşme','signed'],
 [/denetim|audit/,'the audit','Denetim','completed']
];
const subject=q=>subjects.find(t=>t[0].test(q));
const generic=[/x/,'the task','İş','completed'];
const verbs={completed:['tamamlandı','tamamlanıyor','tamamlanmış','tamamlanmamış','tamamlanmalı','tamamlanacak','tamamlansaydı','tamamlanır','tamamlanmış mıydı','tamamlanmadı','tamamlanmıyor','complete'],checked:['kontrol edildi','kontrol ediliyor','kontrol edilmiş','kontrol edilmemiş','kontrol edilmeli','kontrol edilecek','kontrol edilseydi','kontrol edilir','kontrol edilmiş miydi','kontrol edilmedi','kontrol edilmiyor','check'],approved:['onaylandı','onaylanıyor','onaylanmış','onaylanmamış','onaylanmalı','onaylanacak','onaylansaydı','onaylanır','onaylanmış mıydı','onaylanmadı','onaylanmıyor','approve'],signed:['imzalandı','imzalanıyor','imzalanmış','imzalanmamış','imzalanmalı','imzalanacak','imzalansaydı','imzalanır','imzalanmış mıydı','imzalanmadı','imzalanmıyor','sign']};
const ask=s=>{const v=[...s.toLocaleLowerCase('tr')].reverse().find(c=>'aeıioöuü'.includes(c));return s+' '+('aı'.includes(v)?'mı':'ei'.includes(v)?'mi':'ou'.includes(v)?'mu':'mü')+'?'};
const row=(title,explanation,examples)=>({title,explanation,examples});
const passive=q=>/passive|edilgen|yapildi|yapiliyor|yapilmis|yapilmamis|yapilmali|yapilacak|yapilsa|onaylandi|onaylanmis|onaylaniyor|kontrol edildi|kontrol edilmis|kontrol ediliyor|imzalandi|tamamlandi|tamamlanmis|tamamlaniyor|(?:has|have|had) .{0,50}been|(?:is|are|was|were) .{0,50}being/.test(q);
const question=q=>/soru|question|\b(mi|mu)\b|\?/.test(q);
function patterns(t){
 const [,x,tr,v]=t,[past,ongoing,perfect,negative,should,future,conditional,routine,earlier,notDone,notOngoing]=verbs[v];
 return {
 past:row('Was … '+v+'? — Past simple passive','Was/Were + özne + V3? Bitmiş, belirli geçmiş zamanda işlemin yapılıp yapılmadığını sorar.',[['Was '+x+' '+v+' yesterday?',tr+' dün '+ask(past)],['Was '+x+' '+v+' last week?',tr+' geçen hafta '+ask(past)]]),
 progress:row('Is … being '+v+'? — Present continuous passive','Is/Are + özne + being + V3? Şu anda devam eden işlemi sorar. Being devam eden edilgen eylemi gösterir.',[['Is '+x+' being '+v+' now?',tr+' şu anda '+ask(ongoing)],['Is '+x+' being '+v+' at the moment?',tr+' şu an '+ask(ongoing)]]),
 perfect:row('Has … been '+v+'? — Present perfect passive','Has/Have + özne + been + V3? Şu ana kadar tamamlanıp tamamlanmadığını sorar. Been, be fiilinin V3 biçimidir; perfect yapıda edilgenliği kurar. Yesterday gibi bitmiş zamanla Was kullanılır.',[['Has '+x+' been '+v+' yet?',tr+' şu ana kadar '+ask(perfect)],['Has '+x+' already been '+v+'?',tr+' çoktan '+ask(perfect)]]),
 obligation:row('Should … be '+v+'? — Modal passive','Should + özne + be + V3? Yapılması uygun veya beklenen işlemi sorar. Must daha güçlü zorunluluk bildirir.',[['Should '+x+' be '+v+' today?',tr+' bugün '+ask(should)],['Must '+x+' be '+v+' today?',tr+' bugün mutlaka '+ask(should)]]),
 negative:row("Hasn't … been "+v+"? — Negative questions","Hasn't … been? şimdiye kadar yapılmamış olmayı; Wasn't …? bitmiş geçmişi; Isn't … being? şu an yapılmıyor olmayı sorar. Olumsuz soru şaşkınlık veya teyit beklentisi taşıyabilir.",[["Hasn't "+x+" been "+v+" yet?",tr+' hâlâ '+ask(negative)],["Wasn't "+x+" "+v+" yesterday?",tr+' dün '+ask(notDone)],['Is '+x+' not being '+v+' now?',tr+' şu anda '+ask(notOngoing)]]),
 conditional:row('If … had been '+v+' — Third conditional','Gerçekleşmemiş geçmiş koşul: If + özne + had been + V3; sonucu sormak için What would have happened? kullanılır. Had … been + V3? tek başına geçmişteki bir durumun sorusudur, koşul değildir.',[['If '+x+' had been '+v+', what would have happened?',tr+' '+conditional+', ne olurdu?'],['Would we have detected the error if '+x+' had been '+v+'?',tr+' '+conditional+' hatayı tespit eder miydik?']]),
 routine:row('Is … '+v+'? — Present simple passive','Is/Are + özne + V3? Düzenli işlem veya prosedürü sorar. Is … being + V3? şimdi süren işlemi sorar.',[['Is '+x+' '+v+' regularly?',tr+' düzenli olarak '+ask(routine)],['Is '+x+' '+v+' every week?',tr+' her hafta '+ask(routine)]]),
 future:row('Will … be '+v+'? — Future passive','Will + özne + be + V3? Gelecekte yapılacak işlemi sorar.',[['Will '+x+' be '+v+' tomorrow?',tr+' yarın '+ask(future)],['Will '+x+' be '+v+' next week?',tr+' gelecek hafta '+ask(future)]]),
 earlier:row('Had … been '+v+'? — Past perfect passive','Had + özne + been + V3? Başka bir geçmiş olaydan önce işlemin gerçekleşip gerçekleşmediğini sorar.',[['Had '+x+' been '+v+' before the audit began?',tr+' denetim başlamadan önce '+earlier+'?'],['Had '+x+' been '+v+' before the meeting?',tr+' toplantıdan önce '+earlier+'?']]),
 regret:row('Should … have been '+v+'? — Past modal passive','Should + özne + have been + V3? Geçmişte yapılması gereken bir işi sorgular. Should … be + V3? ise şimdiki veya gelecekteki beklentiyi sorar.',[['Should '+x+' have been '+v+' yesterday?',tr+' dün '+perfect+' olmalı mıydı?'],['Should '+x+' have been '+v+' before the meeting?',tr+' toplantıdan önce '+perfect+' olmalı mıydı?']]),
 wh:row('Why / When / By whom — Passive questions','Soru kelimesi + yardımcı fiil + özne + kalan fiil yapısı. Why nedeni; When zamanı; By whom yapan kişiyi sorar.',[['Why has '+x+' not been '+v+'?',tr+' neden henüz '+notDone+'?'],['When was '+x+' '+v+'?',tr+' ne zaman '+past+'?'],['Who was '+x+' '+v+' by?',tr+' kim tarafından '+past+'?']])
 };
}
function comparison(t){
 const p=patterns(t);
 return row('Passive question forms — Aynı iş, farklı anlamlar','Was = bitmiş geçmiş; is being = şu anda devam ediyor; has been = şimdiye kadar; should be = beklenti; hasn’t been = olumsuz teyit; if … had been = gerçekleşmemiş geçmiş koşul; is = rutin; will be = gelecek. “Yapıldı mı?” bağlama göre Was …? veya Has … been? olabilir. Örneklerde zaman ifadesi farkı netleştirir.',['past','progress','perfect','obligation','negative','conditional','routine','future'].map(k=>p[k].examples[0]));
}
function active(){return [
 row('Do / Does / Did — Active questions','Do/Does + özne + V1? alışkanlık; Did + özne + V1? bitmiş geçmiş. Did ile fiil yalın kalır.',[['Do you check the cash balance every day?','Kasa bakiyesini her gün kontrol eder misin?'],['Does she approve invoices?','Faturaları o mu onaylıyor?'],['Did you check the cash balance yesterday?','Dün kasa bakiyesini kontrol ettin mi?']]),
 row('Am / Is / Are — Ongoing questions','Am/Is/Are + özne + V-ing? şu anda süren eylemi sorar.',[['Are you checking the cash balance now?','Şu anda kasa bakiyesini kontrol ediyor musun?'],['Is she preparing the report?','Raporu hazırlıyor mu?']]),
 row('Have / Has — Completed actions','Have/Has + özne + V3? şimdiye kadar gerçekleşen eylemi sorar; bitmiş belirli geçmiş için Did kullanılır.',[['Have you checked the cash balance yet?','Kasa bakiyesini kontrol ettin mi?'],['Has she approved the invoice?','Faturayı onayladı mı?']]),
 row('Modal and WH questions','Modal + özne + V1? olasılık, beklenti veya izin. WH sözcüğü çoğunlukla yardımcı fiilden önce gelir; Who özneyi soruyorsa do kullanılmaz.',[['Should we check the cash balance again?','Kasa bakiyesini tekrar kontrol etmeli miyiz?'],['When did you check the cash balance?','Kasa bakiyesini ne zaman kontrol ettin?'],['Who approved the invoice?','Faturayı kim onayladı?']])
]}
export function contextualCoach(query,previousQuestion='',previousSections=[]){
 const q=fold(query),prior=fold(previousQuestion+' '+previousSections.map(s=>s.title).join(' ')),wasPassive=passive(prior)||prior.includes('passive question forms');
 const newTopic=subject(q),oldTopic=String(previousQuestion).split(' / Follow-up: ').reverse().map(x=>subject(fold(x))).find(Boolean),t=newTopic||oldTopic||generic;
 if(/relative clause|phrasal verb|preposition|reported speech|indirect question|question tag|gerund|infinitive|artikel|edat/.test(q))return [];
 const reference=/\b(bu|bunu|bunlar|bunlarin|bunlari|ayni|peki|neden|why|farki|difference|these|those|this|it|olumsuz|etken|aktif|active|negative|being|been|olsaydi|olsay|should|must|had|has|was)\b|ornek|example/.test(q);
 if((passive(q)&&question(q))||(wasPassive&&(reference||passive(q)))||(/passive|edilgen/.test(q)&&/soru|question/.test(q))){
  if(!newTopic&&!oldTopic&&!/passive|edilgen|soru kali[bp]|question forms?/.test(q)&&!/^(?:yapildi|yapiliyor|yapilmis|yapilmamis|yapilmali|yapilacak)/.test(q))return [];
  const p=patterns(t),keys=[],add=k=>{if(!keys.includes(k))keys.push(k)};
  if(/etken|aktif|active voice|active form/.test(q))return [row('Active vs passive questions','Etken soruda işi yapan kişi özne, edilgen soruda yapılan iş özne olur. Has + kişi + V3? ile Has + iş + been + V3? yapılarını karşılaştır.',[['Has the cashier checked the cash balance?','Kasiyer kasa bakiyesini kontrol etmiş mi?'],['Has the cash balance been checked?','Kasa bakiyesi kontrol edilmiş mi?'],['Is the cashier checking the cash balance?','Kasiyer kasa bakiyesini kontrol ediyor mu?'],['Is the cash balance being checked?','Kasa bakiyesi kontrol ediliyor mu?']])];
  if(/being.*been|been.*being/.test(q))return [p.progress,p.perfect];
  if(/has.*was|was.*has|present perfect.*past simple|past simple.*present perfect/.test(q))return [p.past,p.perfect];
  if(/yapildi|edildi|onaylandi|tamamlandi|\bwas\b|\bwere\b|past simple|\bdun\b/.test(q))add('past');
  if(/yapiliyor|ediliyor|onaylaniyor|tamamlaniyor|being|su anda/.test(q))add('progress');
  if(/yapilmis\b|edilmis\b|onaylanmis\b|tamamlanmis\b|has been|have been|present perfect|has.*been/.test(q))add('perfect');
  if(/yapilmali|edilmeli|onaylanmali|should|must|zorunlu/.test(q))add(/should have|olmaliydi|yapilmaliydi|edilmeliydi/.test(q)?'regret':'obligation');
  if(/yapilmamis|olumsuz|negative|hasn't|haven't|wasn't|weren't|not been/.test(q))add('negative');
  if(/olsaydi|olsay|yapilsa|third conditional|had been.*would|would have happened|ne olurdu/.test(q))add('conditional');
  if(/her gun|duzenli|rutin|present simple/.test(q))add('routine');
  if(/yapilacak|edilecek|will|gelecek|yarin/.test(q))add('future');
  if(/had been|past perfect|daha once|yapilmis miydi/.test(q)&&!keys.includes('conditional'))add('earlier');
  if(/neden.*been|been.*neden|why.*been/.test(q))add('perfect');
  if(/neden.*being|being.*neden|why.*being/.test(q))add('progress');
  if(/wh.question|kim tarafindan|ne zaman|why has|why was|when was|how was/.test(q)&&!/neden.*been|why.*been/.test(q))add('wh');
  if(keys.length>=3)return [comparison(t),...keys.map(k=>p[k])];
  if(keys.includes('conditional')&&keys.length===2&&keys.includes('perfect'))return [p.conditional];
  if(keys.includes('regret')&&keys.length===2&&keys.includes('perfect'))return [p.regret];
  if(keys.length)return keys.map(k=>p[k]);
  if(question(q)&&passive(q)||newTopic&&reference||/ornek|example|ayni|bunlar/.test(q))return [comparison(t)];
  return [];
 }
 if(/soru kali[bp]|soru cumle|question forms?|questions? (?:structure|pattern)|sorular.*nasil/.test(q)&&!passive(q))return active();
 return [];
}
export function explicitCoachMatches(query,matches=[]){
 const q=fold(query);return matches.filter(l=>{const title=fold(l.title).replace(/\([^)]*\)/g,'').trim();return title.length>=4&&q.includes(title)});
}
export function coachConversationContext(question,sections,follow){
 const previous=String(question||'').slice(-850);
 const content=(sections||[]).slice(-4).map(s=>s.title+': '+s.explanation.slice(0,250)+' | '+s.examples.slice(0,2).map(x=>x.join(' = ')).join('; ')).join('\n').slice(-1300);
 return 'CURRENT QUESTION (answer this only): '+String(follow).slice(0,1000)+'\nPrevious question(s): '+previous+'\nPrevious answer: '+content;
}


// Examples-first presentation. Explanations are shown only on an explicit follow-up.
export function coachWantsExplanation(query,key='follow'){
 if(key!=='follow')return false;
 const q=fold(query);
 if(/aciklama (?:istemi|yapma|yazma|verme)|aciklamasiz|sadece ornek|yalnizca ornek|only examples|no explanation|without explanation/.test(q))return false;
 return /acikla|anlat|neden|nicin|ne demek|ne anlama|anlami ne|fark(?:i|lari)? (?:ne|nedir)|arasindaki fark|nasil kullan|kullanim(?:i|ini)|why\b|explain\b|explanation\b|what (?:does|is .* meaning)|difference\b|how (?:do|does|to) .* use/.test(q);
}
export function coachExplanationRows(query,sections=[]){
 const q=fold(query);
 // A bare request to explain the previous answer should work without the local AI.
 if(!/^(?:(?:peki|lutfen)\s+)*(?:(?:bu|bunu|bunlari|bunlarin|ornekleri|bu ornekleri|bu kaliplari|kaliplari|onceki cevabi|bunlarin aciklamasini)\s+)?(?:acikla(?:r misin|yabilir misin|masini yap|masini ver)?|anlat(?:ir misin|abilir misin)?|aciklama (?:yap|ver|istiyorum|yazar misin|yaz)|explain(?: these| this| them)?)(?:\s+lutfen)?[.!?]*$/.test(q))return [];
 return sections.filter(s=>s.explanation&&s.examples?.length>=2&&!s.showExplanation).slice(-8).map(s=>({title:s.title,explanation:s.explanation,examples:s.examples}));
}
