// Reviewed explanations and bilingual examples; open-ended generation is optional.
const modal=[
{title:'Would have + V3',explanation:'Geçmişte bir koşul gerçekleşseydi ortaya çıkacak varsayımsal sonucu anlatır.',examples:[
['I would have helped you if I had known.','Bilseydim sana yardım ederdim.'],['We would have accepted the offer if the price had been lower.','Fiyat daha düşük olsaydı teklifi kabul ederdik.'],['I would have called you if I had had time.','Vaktim olsaydı seni arardım.'],['She would have joined the meeting if she had been invited.','Davet edilseydi toplantıya katılırdı.'],['I would have bought it if it had been cheaper.','Daha ucuz olsaydı onu satın alırdım.'],['They would have supported our decision if we had explained it.','Açıklasaydık kararımızı desteklerlerdi.'],['If the supplier had called, we would have delayed the shipment.','Tedarikçi arasaydı sevkiyatı ertelerdik.'],['If I had seen the message, I would have replied.','Mesajı görseydim cevap verirdim.']]},
{title:'Could have + V3',explanation:'Geçmişte mümkün olan bir eylemi, kullanılmamış bir fırsatı veya geçmişe ilişkin bir olasılığı ifade eder.',examples:[
['I could have finished the project earlier.','Projeyi daha erken bitirebilirdim.'],['We could have avoided this mistake.','Bu hatayı önleyebilirdik.'],['You could have asked me for help.','Benden yardım isteyebilirdin.'],['She could have missed the train.','Treni kaçırmış olabilir.'],['We could have negotiated a better price.','Daha iyi bir fiyat için pazarlık yapabilirdik.'],['He could have forgotten the meeting.','Toplantıyı unutmuş olabilir.'],['We could have taken a taxi instead.','Onun yerine taksiye binebilirdik.'],['The parcel could have arrived yesterday.','Paket dün ulaşmış olabilir.']]},
{title:'Should have + V3',explanation:'Geçmişte yapılması daha doğru olacak bir eylemi anlatır; genellikle pişmanlık, eleştiri veya yerine getirilmemiş beklenti ifade eder.',examples:[
['I should have studied harder.','Daha çok çalışmalıydım.'],['You should have checked the report.','Raporu kontrol etmeliydin.'],['We should have informed the customer.','Müşteriyi bilgilendirmeliydik.'],['I should have left home earlier.','Evden daha erken çıkmalıydım.'],['They should have followed the instructions.','Talimatlara uymalıydılar.'],['You should have told me the truth.','Bana gerçeği söylemeliydin.'],['We should have kept a copy of the contract.','Sözleşmenin bir kopyasını saklamalıydık.'],['I should have booked the tickets in advance.','Biletleri önceden ayırtmalıydım.']]}];
modal.push(
{title:'Might have + V3',explanation:'Geçmişte gerçekleşmiş olabilecek fakat kesin olarak bilinmeyen bir olayı ifade eder. Might have, geçmişe ilişkin belirsiz bir tahmindir.',examples:[
['The supplier might have sent the wrong invoice.','Tedarikçi yanlış faturayı göndermiş olabilir.'],
['The customer might have misunderstood the offer.','Müşteri teklifi yanlış anlamış olabilir.'],
['The team might have overlooked a risk.','Ekip bir riski gözden kaçırmış olabilir.'],
['She might have missed the train.','Treni kaçırmış olabilir.'],
['They might have forgotten the appointment.','Randevuyu unutmuş olabilirler.'],
['The package might have arrived yesterday.','Paket dün ulaşmış olabilir.'],
['He might have left his phone at home.','Telefonunu evde bırakmış olabilir.'],
['The system might have recorded the payment twice.','Sistem ödemeyi iki kez kaydetmiş olabilir.']]},
{title:'Must have + V3',explanation:'Geçmişte olan bir olay hakkında mevcut kanıtlara dayanan güçlü bir çıkarımı ifade eder; geçmişteki zorunluluğu anlatmaz.',examples:[
['The system must have processed the refund.','Sistem iadeyi işlemiş olmalı.'],
['The supplier must have received our order.','Tedarikçi siparişimizi almış olmalı.'],
['Someone must have approved the payment.','Birisi ödemeyi onaylamış olmalı.'],
['She must have forgotten her keys.','Anahtarlarını unutmuş olmalı.'],
['He must have taken the earlier train.','Daha erken trene binmiş olmalı.'],
['They must have left before us.','Bizden önce ayrılmış olmalılar.'],
['The team must have completed the report.','Ekip raporu tamamlamış olmalı.'],
['The customer must have changed the delivery address.','Müşteri teslimat adresini değiştirmiş olmalı.']]}
);
const businessModal={
 'Would have + V3':[
 ['We would have approved the budget if the figures had been accurate.','Rakamlar doğru olsaydı bütçeyi onaylardık.'],
 ['We would have renewed the contract if the terms had been better.','Koşullar daha iyi olsaydı sözleşmeyi yenilerdik.'],
 ['The team would have met the deadline if the resources had been available.','Kaynaklar mevcut olsaydı ekip işi zamanında tamamlardı.']],
 'Could have + V3':[
 ['We could have avoided the loss with better controls.','Daha iyi kontrollerle kaybı önleyebilirdik.'],
 ['The team could have negotiated a better price.','Ekip daha iyi bir fiyat için pazarlık yapabilirdi.'],
 ['The supplier could have missed the deadline.','Tedarikçi son teslim tarihini kaçırmış olabilir.']],
 'Should have + V3':[
 ['We should have verified the invoice before payment.','Ödeme öncesinde faturayı doğrulamalıydık.'],
 ['The manager should have reviewed the risk assessment.','Yönetici risk değerlendirmesini gözden geçirmeliydi.'],
 ['You should have informed the customer earlier.','Müşteriyi daha erken bilgilendirmeliydin.']]
};
const perfect=[
{title:'Present perfect',explanation:'Have/has + V3, geçmişteki bir olayın şimdiyle bağlantısını veya bugüne kadar devam eden bir durumu anlatır. Bitmiş belirli bir geçmiş zamanla normalde kullanılmaz.',examples:[['I have worked here for five years.','Beş yıldır burada çalışıyorum.'],['We have already completed the audit.','Denetimi zaten tamamladık.'],['Have you ever visited London?','Hiç Londra’yı ziyaret ettin mi?'],['She has lost her keys.','Anahtarlarını kaybetti.'],['They have not replied yet.','Henüz cevap vermediler.'],['He has lived here since 2020.','2020’den beri burada yaşıyor.']]},
{title:'Past simple',explanation:'Bitmiş geçmiş zamandaki olayları veya durumları anlatır. Yesterday, last week ve in 2020 gibi ifadelerle kullanılır.',examples:[['I worked there in 2020.','2020 yılında orada çalıştım.'],['We completed the audit yesterday.','Denetimi dün tamamladık.'],['She visited London last year.','Geçen yıl Londra’yı ziyaret etti.'],['He lost his keys on Monday.','Pazartesi anahtarlarını kaybetti.'],['They replied two hours ago.','İki saat önce cevap verdiler.'],['I lived there for five years before moving.','Taşınmadan önce orada beş yıl yaşadım.']]}];
const fold=s=>String(s??'').toLowerCase().normalize('NFKC').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();
export function uniqueExamples(rows,existing=[]){
 const seen=new Set(existing.map(x=>fold(x[0]))),out=[];
 for(const x of rows||[]){if(!Array.isArray(x)||x.length!==2||x.some(v=>typeof v!=='string'||!v.trim()||v.length>500))continue;const key=fold(x[0]).replace(/[.!?]+$/,'');if([...seen].some(v=>v.replace(/[.!?]+$/,'')===key))continue;seen.add(fold(x[0]));out.push(x.map(v=>v.trim()))}return out
}
export function reviewedCoach(query,lessons=[],matches=[]){
 const q=fold(query),m=modal.filter(x=>q.includes(x.title.split(' +')[0].toLowerCase()));
 if(m.length&&!/\bthird conditional\b/.test(q)){
  const rows=structuredClone(m).sort((a,b)=>q.indexOf(a.title.split(' +')[0].toLowerCase())-q.indexOf(b.title.split(' +')[0].toLowerCase()));
  if(/business english|business|iş ingilizce|iş hayatı|iş dünyası|kurumsal|retail|audit/.test(q))for(const row of rows)row.examples=uniqueExamples([...(businessModal[row.title]||[]),...row.examples]);
  return rows;
 }
 if(q.includes('present perfect')&&(q.includes('past simple')||q.includes('simple past')))return structuredClone(perfect);
 const specific=matches.filter(l=>l.id.startsWith('academy-')||l.id.startsWith('custom-')||l.id==='prepositions'||l.id==='perfect');
 const selected=specific.length?specific:matches.filter(l=>l.id!=='basic'&&l.id!=='modal');
 return selected.slice(0,4).map(l=>({title:l.title,explanation:l.explanation,examples:uniqueExamples(l.examples||[])})).filter(x=>x.explanation&&x.examples.length>=2);
}
// Scan complete JSON arrays without treating brackets in prose or quoted strings as structure.
function* jsonArrays(raw){
 const t=String(raw??'').slice(0,20000);
 for(let start=t.indexOf('[');start>=0;start=t.indexOf('[',start+1)){
  let depth=0,quoted=false,escaped=false;
  for(let i=start;i<t.length;i++){const ch=t[i];if(quoted){if(escaped)escaped=false;else if(ch==='\\')escaped=true;else if(ch==='"')quoted=false;continue}if(ch==='"'){quoted=true;continue}if(ch==='[')depth++;else if(ch===']'&&--depth===0){try{const value=JSON.parse(t.slice(start,i+1));if(Array.isArray(value))yield value}catch{}break}}
 }
}
function validateSections(rows){
 if(!Array.isArray(rows)||!rows.length||rows.length>5)throw Error('Invalid lesson.');
 return rows.map(x=>{if(!x||typeof x.title!=='string'||!x.title.trim()||x.title.length>150||typeof x.explanation!=='string'||!x.explanation.trim()||x.explanation.length>2000)throw Error('Incomplete explanation.');const examples=uniqueExamples(x.examples);if(examples.length<2)throw Error('Incomplete examples.');return {title:x.title.trim(),explanation:x.explanation.trim(),examples:examples.slice(0,8)}})
}
export function parseCoachSections(raw){
 for(const rows of jsonArrays(raw)){try{return validateSections(rows)}catch{}}
 // The simpler retry format still requires a complete title, explanation and two bilingual examples.
 const rows=[];let row=null;
 for(const line of String(raw??'').split(/\r?\n/)){const m=line.trim().match(/^(TITLE|EXPLANATION|EXAMPLE)\s*:\s*(.+)$/i);if(!m)continue;const key=m[1].toUpperCase(),v=m[2].trim();if(key==='TITLE'){row={title:v,explanation:'',examples:[]};rows.push(row)}else if(row&&key==='EXPLANATION')row.explanation=v;else if(row&&key==='EXAMPLE'){const pair=v.split('|||').map(x=>x.trim());if(pair.length===2)row.examples.push(pair)}}
 return validateSections(rows);
}
export function parseCoachExamples(raw,existing,count=2){
 for(const rows of jsonArrays(raw)){const out=uniqueExamples(rows,existing);if(out.length>=count)return out.slice(0,count)}
 const rows=String(raw??'').split(/\r?\n/).map(x=>x.trim().replace(/^EXAMPLE:\s*/i,'').split('|||').map(v=>v.trim()));const out=uniqueExamples(rows,existing);if(out.length<count)throw Error('Not enough valid new examples.');return out.slice(0,count)
}
