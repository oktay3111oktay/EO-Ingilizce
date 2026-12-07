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
export function lessonTitle(sections,question){return (sections.map(s=>s.title).join(' / ')||question).slice(0,180)}
export function savedSnapshot({id,question,sections,previous,now=Date.now(),generated=false}){
 return {id,title:previous?.title||lessonTitle(sections,question),category:previous?.category||lessonCategory(question,sections),question:String(question),sections:structuredClone(sections),generated:!!generated,created:previous?.created||now,updated:now};
}
export function searchLessons(rows,query='',category='All',sort='recent'){
 const words=fold(query).trim().split(/\s+/).filter(Boolean);
 return (rows||[]).filter(r=>(category==='All'||category===r.category)&&words.every(w=>fold([r.title,r.question,r.category,...r.sections.flatMap(s=>[s.title,s.explanation,...s.examples.flat()])].join(' ')).includes(w))).sort((a,b)=>sort==='az'?a.title.localeCompare(b.title,'en'):b.updated-a.updated);
}
export function validateSavedLessons(rows){
 if(rows==null)return [];
 if(!Array.isArray(rows))throw Error('Invalid saved lessons.');
 const ids=new Set();
 for(const r of rows){if(!r||typeof r.id!=='string'||!/^[a-zA-Z0-9_-]{1,120}$/.test(r.id)||ids.has(r.id)||typeof r.title!=='string'||typeof r.question!=='string'||!lessonCategories.includes(r.category)||!Number.isFinite(r.created)||!Number.isFinite(r.updated)||!Array.isArray(r.sections)||!r.sections.length)throw Error('Invalid saved lesson.');ids.add(r.id);for(const s of r.sections){if(!s||typeof s.title!=='string'||typeof s.explanation!=='string'||!Array.isArray(s.examples)||s.examples.length<2||s.examples.some(x=>!Array.isArray(x)||x.length!==2||x.some(v=>typeof v!=='string'))||!Number.isInteger(s.shown)||s.shown<2||s.shown>s.examples.length)throw Error('Invalid saved lesson section.');}}
 return rows;
}
