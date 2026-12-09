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
 const p={
 past:row('Was … '+v+'? — Past simple passive','Was/Were + özne + V3? Bitmiş, belirli geçmiş zamanda işlemin yapılıp yapılmadığını sorar.',[['Was '+x+' '+v+' yesterday?',tr+' dün '+ask(past)],['Was '+x+' '+v+' last week?',tr+' geçen hafta '+ask(past)]]),
 progress:row('Is … being '+v+'? — Present continuous passive','Is/Are + özne + being + V3? Şu anda devam eden işlemi sorar. Being devam eden edilgen eylemi gösterir.',[['Is '+x+' being '+v+' now?',tr+' şu anda '+ask(ongoing)],['Is '+x+' being '+v+' at the moment?',tr+' şu an '+ask(ongoing)]]),
 perfect:row('Has … been '+v+'? — Present perfect passive','Has/Have + özne + been + V3? Şu ana kadar tamamlanıp tamamlanmadığını sorar. Been, be fiilinin V3 biçimidir; perfect yapıda edilgenliği kurar. Yesterday gibi bitmiş zamanla Was kullanılır.',[['Has '+x+' been '+v+' yet?',tr+' şu ana kadar '+ask(perfect)],['Has '+x+' already been '+v+'?',tr+' çoktan '+ask(perfect)]]),
 obligation:row('Should … be '+v+'? — Modal passive','Should + özne + be + V3? Yapılması uygun veya beklenen işlemi sorar. Must daha güçlü zorunluluk bildirir.',[['Should '+x+' be '+v+' today?',tr+' bugün '+ask(should)],['Must '+x+' be '+v+' today?',tr+' bugün mutlaka '+ask(should)]]),
 negative:row("Hasn't … been "+v+"? — Negative questions","Hasn't … been? şimdiye kadar yapılmamış olmayı; Wasn't …? bitmiş geçmişi; Isn't … being? şu an yapılmıyor olmayı sorar. Olumsuz soru şaşkınlık veya teyit beklentisi taşıyabilir.",[["Hasn't "+x+" been "+v+" yet?",tr+' hâlâ '+ask(negative)],["Wasn't "+x+" "+v+" yesterday?",tr+' dün '+ask(notDone)],['Is '+x+' not being '+v+' now?',tr+' şu anda '+ask(notOngoing)]]),
 conditional:row('If … had been '+v+' — Third conditional','Gerçekleşmemiş geçmiş koşul: If + özne + had been + V3; sonucu sormak için What would have happened? kullanılır. Had … been + V3? tek başına geçmişteki bir durumun sorusudur, koşul değildir.',[['If '+x+' had been '+v+', what would have happened?',tr+' '+conditional+', ne olurdu?'],['Would we have detected the error if '+x+' had been '+v+'?',tr+' '+conditional+' hatayı tespit eder miydik?']]),
 inversion:row('Had … been '+v+' — Third conditional inversion','If + özne + had been + V3 yerine Had + özne + been + V3 kullanılır. Anlam değişmez; daha resmî bir yapıdır. Ana cümlede would/could/might have + V3 kullanılır.',[['Had '+x+' been '+v+', what would have happened?',tr+' '+conditional+', ne olurdu?'],['Had '+x+' been '+v+', would we have detected the error?',tr+' '+conditional+' hatayı tespit eder miydik?']]),
 routine:row('Is … '+v+'? — Present simple passive','Is/Are + özne + V3? Düzenli işlem veya prosedürü sorar. Is … being + V3? şimdi süren işlemi sorar.',[['Is '+x+' '+v+' regularly?',tr+' düzenli olarak '+ask(routine)],['Is '+x+' '+v+' every week?',tr+' her hafta '+ask(routine)]]),
 future:row('Will … be '+v+'? — Future passive','Will + özne + be + V3? Gelecekte yapılacak işlemi sorar.',[['Will '+x+' be '+v+' tomorrow?',tr+' yarın '+ask(future)],['Will '+x+' be '+v+' next week?',tr+' gelecek hafta '+ask(future)]]),
 earlier:row('Had … been '+v+'? — Past perfect passive','Had + özne + been + V3? Başka bir geçmiş olaydan önce işlemin gerçekleşip gerçekleşmediğini sorar.',[['Had '+x+' been '+v+' before the audit began?',tr+' denetim başlamadan önce '+earlier+'?'],['Had '+x+' been '+v+' before the meeting?',tr+' toplantıdan önce '+earlier+'?']]),
 regret:row('Should … have been '+v+'? — Past modal passive','Should + özne + have been + V3? Geçmişte yapılması gereken bir işi sorgular. Should … be + V3? ise şimdiki veya gelecekteki beklentiyi sorar.',[['Should '+x+' have been '+v+' yesterday?',tr+' dün '+perfect+' olmalı mıydı?'],['Should '+x+' have been '+v+' before the meeting?',tr+' toplantıdan önce '+perfect+' olmalı mıydı?']]),
 wh:row('Why / When / By whom — Passive questions','Soru kelimesi + yardımcı fiil + özne + kalan fiil yapısı. Why nedeni; When zamanı; By whom yapan kişiyi sorar.',[['Why has '+x+' not been '+v+'?',tr+' neden henüz '+notDone+'?'],['When was '+x+' '+v+'?',tr+' ne zaman '+past+'?'],['Who was '+x+' '+v+' by?',tr+' kim tarafından '+past+'?']])
 };
 const pastProgress=ongoing.replace(/yor$/,'yordu');
 const canForms={completed:'tamamlanabilir',checked:'kontrol edilebilir',approved:'onaylanabilir',signed:'imzalanabilir',resolved:'çözülebilir',delivered:'teslim edilebilir',investigated:'incelenebilir',updated:'güncellenebilir',repaired:'onarılabilir',processed:'işleme alınabilir',reviewed:'değerlendirilebilir',sent:'gönderilebilir'};
 const possible=canForms[v];
 p.pastProgress=row('Was / Were … being V3? — Past continuous passive','Was/Were + özne + being + V3? Geçmişte devam eden edilgen işlem.',[
 ['Was '+x+' being '+v+' when you called?',tr+' aradığında '+ask(pastProgress)],['Was '+x+' being '+v+' at noon?',tr+' öğle saatlerinde '+ask(pastProgress)]]);
 p.obligation.examples.push(
 ['Can '+x+' be '+v+' today?',tr+' bugün '+ask(possible)],
 ['Could '+x+' be '+v+' by Friday?',tr+' cumaya kadar '+ask(possible)],
 ['May '+x+' be '+v+' remotely?',tr+' uzaktan '+ask(possible)],
 ['Would '+x+' be '+v+' if we had more time?',tr+' daha fazla zamanımız olsaydı '+ask(routine).replace('?','ydı?')]);
 p.obligation.explanation+=' Can/Could/May olasılık veya izin, Would koşula bağlı beklenti bildirir.';
 p.obligation.examples[1][1]=tr+' bugün '+should.replace(/malı$/,'ması').replace(/meli$/,'mesi')+' zorunlu mu?';
 p.regret.examples.push(
 ['Could '+x+' have been '+v+' earlier?',tr+' daha önce '+perfect+' olabilir mi?'],
 ['Might '+x+' have been '+v+' already?',tr+' çoktan '+perfect+' olabilir mi?'],
 ['Must '+x+' have been '+v+' before the meeting?',tr+' toplantıdan önce '+perfect+' olması şart mıydı?'],
 ['Would '+x+' have been '+v+' without our help?',tr+' yardımımız olmadan '+conditional.replace(/saydı$|seydi$/,'')+' olur muydu?']);
 // Avoid mechanically deriving Turkish conditional suffixes for the last modal.
 p.regret.examples[5][1]=tr+' yardımımız olmadan '+perfect+' olur muydu?';
 p.regret.explanation+=' Could/Might have been geçmiş olasılığı; Must have been güçlü çıkarım veya bağlamda zorunluluk; Would have been varsayımsal sonucu ifade eder.';
 p.negative.examples.push(
 ["Isn't "+x+" "+v+" regularly?",tr+' düzenli olarak '+routine.replace(/ır$|ir$|ur$|ür$/,'')+' mı?'],
 ["Won't "+x+" be "+v+" tomorrow?",tr+' yarın '+future.replace(/acak$|ecek$/,'')+' olmayacak mı?'],
 ["Shouldn't "+x+" be "+v+" today?",tr+' bugün '+should+' değil mi?'],
 ["Couldn't "+x+" be "+v+" earlier?",tr+' daha erken '+possible+' miydi?']);
 const negativeRoutine={completed:'tamamlanmaz',checked:'kontrol edilmez',approved:'onaylanmaz',signed:'imzalanmaz',resolved:'çözülmez',delivered:'teslim edilmez',investigated:'incelenmez',updated:'güncellenmez',repaired:'onarılmaz',processed:'işleme alınmaz',reviewed:'değerlendirilmez',sent:'gönderilmez'};
 const negativeFuture={completed:'tamamlanmayacak',checked:'kontrol edilmeyecek',approved:'onaylanmayacak',signed:'imzalanmayacak',resolved:'çözülmeyecek',delivered:'teslim edilmeyecek',investigated:'incelenmeyecek',updated:'güncellenmeyecek',repaired:'onarılmayacak',processed:'işleme alınmayacak',reviewed:'değerlendirilmeyecek',sent:'gönderilmeyecek'};
 p.negative.examples[3][1]=tr+' düzenli olarak '+ask(negativeRoutine[v]);
 p.negative.examples[4][1]=tr+' yarın '+ask(negativeFuture[v]);
 p.negative.examples[6][1]=tr+' daha erken '+possible+' değil miydi?';
 p.inversion.examples.push(['Would we have detected the error had '+x+' been '+v+'?',tr+' '+conditional+' hatayı tespit eder miydik?']);
 p.wh.examples.push(['How was '+x+' '+v+'?',tr+' nasıl '+past+'?'],['Where was '+x+' '+v+'?',tr+' nerede '+past+'?'],['By whom was '+x+' '+v+'?',tr+' kim tarafından '+past+'?']);
 p.futurePerfect=row('Will … have been V3? — Future perfect passive','Will + özne + have been + V3? Gelecekteki bir zamana kadar işlemin bitmiş olup olmayacağını sorar.',[
 ['Will '+x+' have been '+v+' by Friday?',tr+' cumaya kadar '+perfect+' olacak mı?'],['Will '+x+' have been '+v+' by the end of the day?',tr+' gün sonuna kadar '+perfect+' olacak mı?']]);
 return p;
}
const legacyComparisonKeys=['past','progress','perfect','obligation','negative','conditional','inversion','routine','future'];
const comparisonKeys=['routine','past','progress','pastProgress','perfect','earlier','future','futurePerfect','obligation','regret','negative','conditional','inversion','wh'];
// One representative for each distinct construction, not just one per tense.
const comparisonSlots=()=>{const p=patterns(generic);return comparisonKeys.flatMap(k=>k==='conditional'?[['conditional',0],['inversion',0],['conditional',1],['inversion',2],['inversion',1]]:k==='inversion'?[]:(['obligation','regret','negative','wh'].includes(k)?p[k].examples.map((_,i)=>i):[0]).map(i=>[k,i]))};
function comparison(t){
 const p=patterns(t);
 return row('Passive question forms — Aynı iş, farklı anlamlar','Was = bitmiş geçmiş; is being = şu anda devam ediyor; has been = şimdiye kadar; should be = beklenti; hasn’t been = olumsuz teyit; if … had been / had … been = gerçekleşmemiş geçmiş koşul; is = rutin; will be = gelecek. “Yapıldı mı?” bağlama göre Was …? veya Has … been? olabilir. Örneklerde zaman ifadesi farkı netleştirir.',comparisonSlots().map(([k,i])=>p[k].examples[i]));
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
  if(/olsaydi|olsay|yapilsa|third conditional|had been.*would|would have happened|ne olurdu|conditional inversion|devrik.*kosul/.test(q))add('conditional');
  if(/her gun|duzenli|rutin|present simple/.test(q))add('routine');
  if(/yapilacak|edilecek|will|gelecek|yarin/.test(q))add('future');
  if(/had been|past perfect|daha once|yapilmis miydi/.test(q)&&!keys.includes('conditional'))add('earlier');
  if(/neden.*been|been.*neden|why.*been/.test(q))add('perfect');
  if(/neden.*being|being.*neden|why.*being/.test(q))add('progress');
  if(/wh.question|kim tarafindan|ne zaman|why has|why was|when was|how was/.test(q)&&!/neden.*been|why.*been/.test(q))add('wh');
  const withAlternatives=keys=>keys.flatMap(k=>k==='conditional'?[p.conditional,p.inversion]:[p[k]]);
  if(keys.length>=3||/tum.*(?:soru|kalip)|butun.*(?:soru|kalip)|all.*question forms|soru kali[bp]|question forms?/.test(q))return [comparison(t),...comparisonKeys.map(k=>p[k])];
  if(keys.includes('conditional')&&keys.length===2&&keys.includes('perfect'))return [p.conditional,p.inversion];
  if(keys.includes('regret')&&keys.length===2&&keys.includes('perfect'))return [p.regret];
  if(keys.length)return withAlternatives(keys);
  if(question(q)&&passive(q)||newTopic&&reference||/ornek|example|ayni|bunlar/.test(q))return [comparison(t),...comparisonKeys.map(k=>p[k])];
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
 return sections.filter(s=>s.explanation&&s.examples?.length>=2&&!s.showExplanation).slice(-8).map(s=>({title:s.title,explanation:s.explanation,examples:s.examples,originalCount:originalExampleCount(s)}));
}

// Each scenario changes both the subject and (where possible) the action.
const practiceSubjects=[
 subjects[3],subjects[4],subjects[6],subjects[2],subjects[5],subjects[7],
 [/x/,'the customer complaint','Müşteri şikâyeti','resolved'],
 [/x/,'the delivery','Teslimat','delivered'],
 [/x/,'the security incident','Güvenlik olayı','investigated'],
 [/x/,'the software','Yazılım','updated'],
 [/x/,'the equipment','Ekipman','repaired'],
 [/x/,'the refund','Para iadesi','processed'],
 [/x/,'the job application','İş başvurusu','reviewed'],
 [/x/,'the invitation','Davet','sent'],
 subjects[0],subjects[1]
];
Object.assign(verbs,{
 resolved:['çözüldü','çözülüyor','çözülmüş','çözülmemiş','çözülmeli','çözülecek','çözülseydi','çözülür','çözülmüş müydü','çözülmedi','çözülmüyor','resolve'],
 delivered:['teslim edildi','teslim ediliyor','teslim edilmiş','teslim edilmemiş','teslim edilmeli','teslim edilecek','teslim edilseydi','teslim edilir','teslim edilmiş miydi','teslim edilmedi','teslim edilmiyor','deliver'],
 investigated:['incelendi','inceleniyor','incelenmiş','incelenmemiş','incelenmeli','incelenecek','incelenseydi','incelenir','incelenmiş miydi','incelenmedi','incelenmiyor','investigate'],
 updated:['güncellendi','güncelleniyor','güncellenmiş','güncellenmemiş','güncellenmeli','güncellenecek','güncellenseydi','güncellenir','güncellenmiş miydi','güncellenmedi','güncellenmiyor','update'],
 repaired:['onarıldı','onarılıyor','onarılmış','onarılmamış','onarılmalı','onarılacak','onarılsaydı','onarılır','onarılmış mıydı','onarılmadı','onarılmıyor','repair'],
 processed:['işleme alındı','işleme alınıyor','işleme alınmış','işleme alınmamış','işleme alınmalı','işleme alınacak','işleme alınsaydı','işleme alınır','işleme alınmış mıydı','işleme alınmadı','işleme alınmıyor','process'],
 reviewed:['değerlendirildi','değerlendiriliyor','değerlendirilmiş','değerlendirilmemiş','değerlendirilmeli','değerlendirilecek','değerlendirilseydi','değerlendirilir','değerlendirilmiş miydi','değerlendirilmedi','değerlendirilmiyor','review'],
 sent:['gönderildi','gönderiliyor','gönderilmiş','gönderilmemiş','gönderilmeli','gönderilecek','gönderilseydi','gönderilir','gönderilmiş miydi','gönderilmedi','gönderilmiyor','send']
});
// A package is delivered, not a delivery itself.
practiceSubjects[7]=[/x/,'the package','Paket','delivered'];
const patternSuffix={pastProgress:'Past continuous passive',futurePerfect:'Future perfect passive',past:'Past simple passive',progress:'Present continuous passive',perfect:'Present perfect passive',obligation:'Modal passive',negative:'Negative questions',conditional:'Third conditional',inversion:'Third conditional inversion',routine:'Present simple passive',future:'Future passive',earlier:'Past perfect passive',regret:'Past modal passive',wh:'Passive questions'};
const formTitle={pastProgress:'Was / Were … being V3?',futurePerfect:'Will … have been V3?',past:'Was / Were … V3?',progress:'Is / Are … being V3?',perfect:'Has / Have … been V3?',obligation:'Should / Must / Can / Could … be V3?',negative:"Hasn't / Wasn't / Isn't …?",conditional:'If … had been V3',inversion:'Had … been V3',routine:'Is / Are … V3?',future:'Will … be V3?',earlier:'Had … been V3?',regret:'Should / Could / Might … have been V3?',wh:'Why / When / How / Where / By whom'};
const sectionKey=s=>Object.keys(patternSuffix).find(k=>String(s?.title||'').endsWith('— '+patternSuffix[k]));
const isComparison=s=>String(s?.title||'').startsWith('Passive question forms');
const exampleKey=e=>fold(e).replace(/[.!?]+$/,'');
function invertedPair(pair){
 const m=String(pair?.[0]||'').match(/^If\s+(.+?)\s+had\s+been\s+(.+?),\s*(.+\?)$/i);
 return m?['Had '+m[1]+' been '+m[2]+', '+m[3],pair[1]]:null;
}
// Upgrade older saved lessons on opening without deleting or rewriting any existing examples.
// Original and additional examples are stored together, with a stable boundary.
export function originalExampleCount(s){
 const n=s.examples.length;
 return Number.isInteger(s.originalCount)&&s.originalCount>=Math.min(2,n)&&s.originalCount<=n?s.originalCount:n;
}
export function nextExampleVisibility(s,more){
 const original=originalExampleCount(s),total=s.examples.length,shown=Math.min(total,s.shown??total);
 if(more)return shown<original?original:shown<total?total:null;
 return shown>original?original:Math.min(2,original);
}
// Recover older boundaries only when the exact reviewed original prefix matches.
function legacyOriginalCount(s){
 if(Number.isInteger(s.originalCount))return originalExampleCount(s);
 const first=String(s.examples[0]?.[0]||'').toLowerCase();
 const t=[...subjects,generic,...practiceSubjects].find(x=>first.includes(x[1]));
 if(!t)return s.examples.length;
 const key=sectionKey(s),p=patterns(t);
 const candidates=isComparison(s)?[comparison(t).examples,legacyComparisonKeys.map(k=>p[k].examples[0]),legacyComparisonKeys.filter(k=>k!=='inversion').map(k=>p[k].examples[0])]:key?[p[key].examples,p[key].examples.slice(0,({obligation:2,regret:2,negative:3,inversion:2,wh:3})[key]||p[key].examples.length)]:[];
 for(const base of candidates)if(base.length<=s.examples.length&&base.every((e,i)=>exampleKey(e[0])===exampleKey(s.examples[i][0])))return base.length;
 return s.examples.length;
}
function subjectFromSection(s){
 const first=String(s.examples[0]?.[0]||'').toLowerCase();
 return [...subjects,generic,...practiceSubjects].find(x=>first.includes(x[1]));
}
const sameExample=(a,b)=>exampleKey(a[0])===exampleKey(b[0]);
const appendUnique=(base,additional)=>[...base,...additional.filter((e,i)=>!base.some(x=>sameExample(x,e))&&additional.findIndex(x=>sameExample(x,e))===i)];
export function completeCoachAlternatives(sections){
 const result=[];
 for(const input of sections||[]){
  const s={...input,examples:[...input.examples]},key=sectionKey(s),oldOriginal=legacyOriginalCount(s);
  const oldShown=s.shown,allShown=oldShown===undefined||oldShown>=s.examples.length;
  if(key&&formTitle[key])s.title=formTitle[key]+' — '+patternSuffix[key];
  s.originalCount=oldOriginal;
  const original=s.examples.slice(0,oldOriginal),extra=s.examples.slice(oldOriginal),t=subjectFromSection(s);
  if(t&&(isComparison(s)||key)){
   const reviewed=isComparison(s)?comparison(t):patterns(t)[key];
   // Put the complete reviewed set first. Retain older original wording and all extra examples.
   const next=appendUnique(reviewed.examples,original);
   s.examples=[...next,...extra];s.originalCount=next.length;s.explanation=reviewed.explanation;
   if(oldShown!==undefined)s.shown=allShown?s.examples.length:oldShown>=oldOriginal?oldShown+next.length-oldOriginal:oldShown;
  }
  result.push(s);
  if(key==='conditional'&&t&&!sections.some(other=>sectionKey(other)==='inversion'&&subjectFromSection(other)?.[1]===t[1])){
   const p=patterns(t).inversion;
   result.push({...p,title:formTitle.inversion+' — '+patternSuffix.inversion,originalCount:p.examples.length,...(s.shown===undefined?{}:{shown:2,showExplanation:s.showExplanation===true})});
  }
 }
 // Existing saved broad passive lessons gain all the missing focused cards.
 const first=result[0],t=first&&isComparison(first)?subjectFromSection(first):null;
 if(t){
  const p=patterns(t),missing=comparisonKeys.filter(k=>!result.some(s=>sectionKey(s)===k&&subjectFromSection(s)?.[1]===t[1]));
  result.splice(1,0,...missing.map(k=>({...p[k],title:formTitle[k]+' — '+patternSuffix[k],originalCount:p[k].examples.length,...(first.shown===undefined?{}:{shown:Math.min(3,p[k].examples.length),showExplanation:false})})));
 }
 return result;
}
export function isCoachOverview(s){return isComparison(s)||s?.overview===true}
export function completeCoachOverview(rows){
 if(rows.length<2||rows.some(isCoachOverview))return rows;
 const examples=rows.reduce((all,s)=>appendUnique(all,s.examples.slice(0,originalExampleCount(s))),[]);
 return [{title:'Learning overview — All relevant forms',explanation:rows.map(s=>s.title+': '+s.explanation).join('\n').slice(0,2000),examples,originalCount:examples.length,overview:true,overviewGroups:rows.map(s=>({title:s.title,examples:s.examples.slice(0,originalExampleCount(s))}))},...rows];
}
export function extraContextExamples(section){
 const key=sectionKey(section),summary=isComparison(section);
 if(!summary&&!key)return [];
 const existing=section.examples||[],seen=new Set(existing.map(e=>exampleKey(e[0]))),used=new Set();
 const initial=String(existing[0]?.[0]||'').toLowerCase();
 const counts=t=>existing.filter(e=>e[0].toLowerCase().includes(t[1])).length;
 const ordered=[...practiceSubjects].sort((a,b)=>counts(a)-counts(b));
 const out=[];
 const slots=summary?comparisonSlots():['obligation','regret','negative','conditional','inversion','wh'].includes(key)?patterns(generic)[key].examples.map((_,i)=>[key,i]):[[key,0],[key,1]];
 for(const [k,i] of slots){
  let found=null;
  for(const distinct of [true,false]){
   for(const t of ordered){
    if(initial.includes(t[1])||(distinct&&used.has(t[1])))continue;
    const e=patterns(t)[k].examples[i];
    if(e&&!seen.has(exampleKey(e[0]))){found=[t,e];break}
   }
   if(found)break;
  }
  if(!found)return []; // Never silently produce an incomplete comparison round.
  const [t,e]=found;used.add(t[1]);seen.add(exampleKey(e[0]));out.push(e);
 }
 return out;
}
export function coachExampleBatchSize(s){const key=sectionKey(s);return isComparison(s)?comparisonSlots().length:s?.overview===true?originalExampleCount(s):key&&['obligation','regret','negative','conditional','inversion','wh'].includes(key)?patterns(generic)[key].examples.length:2}
