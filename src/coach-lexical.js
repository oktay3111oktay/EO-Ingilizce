const fold=v=>String(v||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').trim();
const comparisons=[
 {terms:['misconduct','misbehaviour'],aliases:['misbehavior'],explanation:'Misconduct, özellikle iş hayatında kurallara, mesleki standartlara veya etik yükümlülüklere aykırı davranıştır; daha resmî ve disiplin açısından daha ciddi bir çağrışımı olabilir. Misbehaviour (ABD: misbehavior) genel olarak uygunsuz veya kötü davranıştır; okulda, günlük yaşamda ve işyerinde kullanılabilir. Her iki kelime de ciddi davranışlar için kullanılabilir; ancak resmî soruşturma ve disiplin bağlamında misconduct daha yerleşiktir. İkisi de tek başına fraud (hile veya dolandırıcılık) anlamına gelmez.',examples:[['The employee was investigated for serious misconduct.','Çalışan ciddi disiplin ihlali nedeniyle soruşturuldu.'],['The supervisor warned the employee about repeated misbehaviour.','Yönetici çalışanı tekrarlanan uygunsuz davranışları konusunda uyardı.'],['The school dealt with the student’s misbehaviour.','Okul öğrencinin uygunsuz davranışını ele aldı.'],['The code of conduct defines what constitutes misconduct.','Davranış kuralları neyin disiplin ihlali sayıldığını tanımlar.']]},
 {terms:['category management','procurement'],explanation:'Category management ürün çeşitliliği, müşteri beklentileri, satış ve kârlılık açısından kategori yönetimidir. Procurement, ürün ve hizmetlerin uygun maliyet ve koşullarla tedarik edilmesidir.',examples:[['Category management determines which products to stock.','Kategori yönetimi hangi ürünlerin stoklanacağını belirler.'],['Procurement negotiates payment terms with suppliers.','Satın alma birimi tedarikçilerle ödeme koşullarını müzakere eder.']]},
 {terms:['fraud','misconduct'],explanation:'Fraud, aldatma yoluyla haksız menfaat elde etmeyi ifade eder. Misconduct daha geniş kapsamlıdır ve hile içermeyen kural veya etik ihlallerini de kapsar.',examples:[['The auditor found evidence of fraud in the invoices.','Denetçi faturalarda hileye ilişkin kanıt buldu.'],['Repeated breaches of workplace rules may constitute misconduct.','İşyeri kurallarının tekrarlanan ihlalleri disipline aykırı davranış sayılabilir.']]},
 {terms:['risk','control'],explanation:'Risk, hedefleri etkileyebilecek belirsizliktir. Control, riski önlemeye, tespit etmeye veya azaltmaya yönelik mekanizmadır.',examples:[['The team identified a risk of duplicate payments.','Ekip mükerrer ödeme riskini belirledi.'],['An approval control reduces the risk of duplicate payments.','Bir onay kontrolü mükerrer ödeme riskini azaltır.']]}
];
const compare=q=>/\b(?:fark\w*|difference\w*|versus|vs|compare|comparison|karsilastir\w*|ayni anlam\w*)\b/.test(q);
const contains=(q,term)=>(' '+q.replace(/[^a-z0-9' -]/g,' ').replace(/\s+/g,' ')+' ').includes(' '+fold(term)+' ');
const explain=q=>/\b(?:ne demek|anlami|meaning|define|definition|what does|what is)\b/.test(q);
export function lexicalCoach(question,catalog=[],{fallback=false}={}){
 const q=fold(question);if(/sadece ornek|only examples|aciklamasiz|without explanation/.test(q))return [];
 if(compare(q))for(const p of comparisons){if(contains(q,p.terms[0])&&[p.terms[1],...(p.aliases||[])].some(t=>contains(q,t)))return [{title:p.terms.join(' vs '),explanation:p.explanation,examples:p.examples.map(x=>[...x]),lexical:true}]}
 if(!fallback||!(compare(q)||explain(q)))return [];
 const words=[...catalog].filter(w=>w?.en&&w.tr&&w.definition&&contains(q,w.en)).sort((a,b)=>b.en.length-a.en.length);
 const picked=[];for(const w of words){if(picked.some(p=>contains(fold(p.en),w.en)))continue;picked.push(w);if(picked.length===2)break}
 if(compare(q)&&picked.length!==2||!compare(q)&&picked.length!==1)return [];
 const rows=picked.map(w=>{const examples=(w.examples||[]).map(e=>Array.isArray(e)?[e[0],e[1]||'']:[e,w.translations?.[e]||'']).filter(e=>e[0]).slice(0,3);return {title:w.en,explanation:'Türkçe karşılığı: '+w.tr+'. İngilizce tanımı: '+w.definition,examples,lexical:true,offlineReference:true}});
 if(rows.some(r=>r.examples.length<2))return [];
 if(rows.length===2)rows[0].explanation+=' Çevrimdışı sözlükteki iki ayrı tanım gösteriliyor; daha ayrıntılı kullanım farkı için AI bağlantısı gerekiyor.';
 return rows;
}
export const lexicalQuestion=q=>compare(fold(q))||explain(fold(q));