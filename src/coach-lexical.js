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

// Context-aware spelling: only repair unambiguous vocabulary in explicit term slots.
function distance(a,b){
 const d=Array.from({length:a.length+1},(_,i)=>[i]);
 for(let j=0;j<=b.length;j++)d[0][j]=j;
 for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){
 d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
 if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1);
 }return d[a.length][b.length];
}
function knownTerms(catalog){
 return [...new Set([...comparisons.flatMap(p=>[...p.terms,...(p.aliases||[])]),...catalog.map(w=>typeof w==='string'?w:w?.en||'')].map(fold).filter(t=>/^[a-z][a-z' -]{2,60}$/.test(t)))];
}
export function correctLexicalQuestion(question,catalog=[],{context=''}={}){
 const original=String(question||''),q=fold(original),terms=knownTerms(catalog),set=new Set(terms);
 // Turkish connective typos are interpreted only inside an explicit comparison.
 if(!context&&!compare(q)&&!explain(q))return {question:original,corrections:[]};
 const slots=[];
 const match=q.match(/^\s*(?:what is the difference between\s+|difference between\s+)?([a-z][a-z' -]{2,60}?)\s+(?:ile|ise|ve|and|vs\.?|versus|\/)\s+([a-z][a-z' -]{2,60}?)(?:\s+arasindaki|\s+arasinda|\s+fark|\s+difference|[?!.,]*$)/);
 if(match&&compare(q)){slots.push(match[1].trim(),match[2].trim())}
 else {const single=q.match(/^([a-z][a-z' -]{2,60}?)\s+(?:ne demek|anlami|meaning|definition)\b/);if(single)slots.push(single[1].trim())}
 const corrections=[];
 const prior=fold(context),priorTerms=terms.filter(t=>contains(prior,t));
 if(context)for(const token of q.match(/\b[a-z]{6,60}\b/g)||[]){
  if(set.has(token)||slots.includes(token))continue;
  const candidates=priorTerms.filter(t=>!t.includes(' ')&&Math.abs(t.length-token.length)<=2&&distance(token,t)<=(token.length>=9?2:1));
  if(candidates.length===1&&!corrections.some(x=>x.from===token))corrections.push({from:token,to:candidates[0]});
 }
 function resolve(token,other){
 if(set.has(token)||token.length<5)return null;
 const candidates=terms.filter(t=>Math.abs(t.length-token.length)<=2&&t.split(' ').length===token.split(' ').length).map(t=>({t,d:distance(token,t)})).filter(x=>x.d<=(token.length>=9?2:1)).sort((a,b)=>a.d-b.d);
 if(!candidates.length)return null;
 const min=candidates[0].d,best=candidates.filter(x=>x.d===min);
 const related=best.filter(x=>comparisons.some(p=>p.terms.includes(x.t)&&[...p.terms,...(p.aliases||[])].includes(other)));
 if(related.length===1)return related[0].t;
 return best.length===1?best[0].t:null;
 }
 for(const [i,token] of slots.entries()){const to=resolve(token,slots[1-i]);if(to)corrections.push({from:token,to})}
 let corrected=original;
 const applied=[];
 for(const {from,to} of corrections){
  // Do not silently transliterate Turkish or claim a correction that was not applied.
  const pattern=new RegExp('(?<![\\p{L}\\p{M}\\p{N}_])'+from+'(?![\\p{L}\\p{M}\\p{N}_])','giu');
  let matched=false;
  corrected=corrected.replace(pattern,match=>{matched=true;return match===match.toUpperCase()?to.toUpperCase():/^[A-Z]/.test(match)?to[0].toUpperCase()+to.slice(1):to});
  if(matched)applied.push({from,to});
 }
 return {question:corrected,corrections:applied};
}

export function lexicalCoach(question,catalog=[],{fallback=false}={}){
 const q=fold(correctLexicalQuestion(question,catalog).question);if(/sadece ornek|only examples|aciklamasiz|without explanation/.test(q))return [];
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

// Reviewed contextual answer for applying misconduct terminology to workplace scenarios.
export function lexicalFollowup(question,previousQuestion='',previousSections=[]){
 const q=fold(question),prior=fold(previousQuestion+' '+previousSections.map(s=>s.title+' '+s.explanation).join(' '));
 const both=t=>contains(t,'misconduct')&&(contains(t,'misbehaviour')||contains(t,'misbehavior'));
 if(!both(prior)&&!both(q))return [];
 if(/sadece ornek|only examples|aciklamasiz|without explanation|cevir|translate/.test(q))return [];
 const late=/ise gec|gec gel|gec kal|lateness|late for work|tardiness|devamsiz/.test(q);
 const breaks=/mola|break time|break policy/.test(q);
 const money=/zimmet|embezzl|para cal|steal money|misappropriat/.test(q);
 if(!late&&!breaks&&!money)return [];
 const examples=[],parts=['Bu ayrım kesin değildir. Misbehaviour genel uygunsuz davranışı, misconduct ise özellikle işyeri kurallarına veya mesleki yükümlülüklere aykırı davranışı anlatır.'];
 if(late){parts.push('İşe geç gelme, özellikle tekrarlanıyor veya kuralları ihlal ediyorsa, misconduct olarak da adlandırılabilir.');examples.push(['Repeated lateness may be treated as misconduct.','Tekrarlanan işe geç gelme, disiplin ihlali olarak değerlendirilebilir.'])}
 if(breaks){parts.push('Mola kurallarına uymamak da işyeri politikasına bağlı olarak misconduct olabilir.');examples.push(['Ignoring the company’s break policy may constitute misconduct.','Şirketin mola kurallarına uymamak disiplin ihlali sayılabilir.'])}
 if(money){parts.push('Zimmete para geçirmek embezzlement veya misappropriation of funds olarak ifade edilir; genellikle gross misconduct (ağır disiplin ihlali) niteliğindedir.');examples.push(['The employee was dismissed for gross misconduct involving embezzlement.','Çalışan zimmete para geçirmeyi içeren ağır disiplin ihlali nedeniyle işten çıkarıldı.'])}
 if(examples.length<2)examples.push(['Misbehaviour is a broader everyday term, whereas misconduct is common in formal disciplinary contexts.','Misbehaviour günlük dilde daha geniş bir terimken misconduct resmî disiplin bağlamlarında yaygındır.']);
 parts.push('Önemli olan sadece davranışın ağırlığı değil, bağlamı ve hangi kuralın ihlal edildiğidir; yaptırım şirket politikası ve geçerli hukuka bağlıdır.');
 return [{title:'Misconduct vs misbehaviour — workplace examples',explanation:parts.join(' '),examples,lexical:true}];
}
