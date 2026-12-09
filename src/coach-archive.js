// Saved lessons are part of the existing local state and ZIP backups.
export const lessonCategories=['Grammar','Vocabulary','Business English','Daily English','Other'];
const fold=s=>String(s??'').toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
export function lessonCategory(question,sections){
 const t=fold(question+' '+sections.map(s=>s.title).join(' '));
 if(/grammar|gramer|dil bilgisi|modal|would have|could have|should have|tense|perfect|past simple|present simple|conditional|passive|edilgen|preposition|article|relative clause|\bv3\b/.test(t))return 'Grammar';
 if(/vocabulary|kelime|synonym|es anlam|phrasal verb|anlami/.test(t))return 'Vocabulary';
 if(/business|audit|denetim|retail|perakende|negotiat|musteri|supplier|tedarik/.test(t))return 'Business English';
 if(/daily|gunluk|travel|seyahat|airport|restaurant|restoran/.test(t))return 'Daily English';
 return 'Other';
}
export function originalLessonQuestion(row){return typeof row.originalQuestion==='string'?row.originalQuestion:String(row.question||'').split(' / Follow-up: ')[0]}
export function lessonTitle(sections,question){
 const first=String(sections[0]?.title||'').trim(),q=fold(String(question||'').split(' / Follow-up: ')[0]);
 if(/^passive question forms/i.test(first)){
  const subjects=[[/kasa mutabakat|cash reconciliation/,'Cash Reconciliation'],[/banka mutabakat|bank reconciliation/,'Bank Reconciliation'],[/stok sayim|stock count|inventory count/,'Stock Count'],[/fatura|invoice/,'Invoice'],[/odeme|payment/,'Payment'],[/rapor|report/,'Report'],[/sozlesme|contract/,'Contract'],[/denetim|audit/,'Audit']];
  const subject=subjects.find(([pattern])=>pattern.test(q))?.[1];
  return subject?subject+' – Question Forms':'Passive Question Forms';
 }
 const raw=first||String(question||'').trim()||'Learning Coach';
 if(raw.length<=72)return raw;
 const short=raw.slice(0,69),boundary=short.lastIndexOf(' ');
 return (boundary>35?short.slice(0,boundary):short)+'…';
}
export function displayLessonTitle(row){
 if(row.titleCustom===true)return row.title;
 const old=String(row.title||''),joined=(row.sections||[]).map(s=>s.title).join(' / ');
 if(!old||old===joined.slice(0,180)||joined.startsWith(old+' / ')||(old.length===180&&joined.startsWith(old)))return lessonTitle(row.sections||[],originalLessonQuestion(row));
 return old;
}
export function lessonSavedAt(row){return Number.isFinite(row.created)?row.created:row.updated}
export function lessonSavedTime(row){const d=new Date(lessonSavedAt(row)),pad=n=>String(n).padStart(2,'0');return pad(d.getDate())+'.'+pad(d.getMonth()+1)+'.'+d.getFullYear()+' · '+pad(d.getHours())+':'+pad(d.getMinutes())}
export function savedSnapshot({id,question,sections,previous,now=Date.now(),generated=false,title}){
 const custom=typeof title==='string'?title.trim().slice(0,180):'';
 return {id,title:custom||(previous?displayLessonTitle(previous):lessonTitle(sections,question)),...(custom||previous?.titleCustom===true?{titleCustom:true}:{}),category:previous?.category||lessonCategory(question,sections),question:String(question),originalQuestion:originalLessonQuestion(previous||{question}),sections:structuredClone(sections),generated:!!generated,created:previous?.created??now,updated:now};
}
export function searchLessons(rows,query='',category='All',sort='recent'){
 const words=fold(query).trim().split(/\s+/).filter(Boolean);
 return (rows||[]).filter(r=>(category==='All'||category===r.category)&&words.every(w=>fold([displayLessonTitle(r),r.title,originalLessonQuestion(r),r.question,r.category,...r.sections.flatMap(s=>[s.title,s.explanation,...s.examples.flat()])].join(' ')).includes(w))).sort((a,b)=>sort==='az'?displayLessonTitle(a).localeCompare(displayLessonTitle(b),'en')||lessonSavedAt(b)-lessonSavedAt(a):lessonSavedAt(b)-lessonSavedAt(a));
}
export function validateSavedLessons(rows){
 if(rows==null)return [];
 if(!Array.isArray(rows))throw Error('Invalid saved lessons.');
 const ids=new Set();
 for(const r of rows){if(!r||typeof r.id!=='string'||!/^[a-zA-Z0-9_-]{1,120}$/.test(r.id)||ids.has(r.id)||typeof r.title!=='string'||typeof r.question!=='string'||(r.originalQuestion!==undefined&&typeof r.originalQuestion!=='string')||(r.titleCustom!==undefined&&typeof r.titleCustom!=='boolean')||!lessonCategories.includes(r.category)||!Number.isFinite(r.created)||!Number.isFinite(r.updated)||!Array.isArray(r.sections)||!r.sections.length)throw Error('Invalid saved lesson.');ids.add(r.id);for(const s of r.sections){if(!s||typeof s.title!=='string'||typeof s.explanation!=='string'||!Array.isArray(s.examples)||s.examples.length<2||s.examples.some(x=>!Array.isArray(x)||x.length!==2||x.some(v=>typeof v!=='string'))||!Number.isInteger(s.shown)||s.shown<2||s.shown>s.examples.length||(s.originalCount!==undefined&&(!Number.isInteger(s.originalCount)||s.originalCount<2||s.originalCount>s.examples.length)))throw Error('Invalid saved lesson section.');}}
 return rows;
}
