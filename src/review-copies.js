export const reviewFolders=['Vocabulary','Grammar','Sentences'];
const str=v=>typeof v==='string'?v:'';
const fold=v=>str(v).toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function classify(category,title='',kind=''){
 const c=fold(category),t=fold(title);
 if(/grammar|conjunction|gramer|dil bilgisi/.test(c)||/grammar/.test(kind))return 'Grammar';
 if(/sentence|cumle/.test(c)||/sentence/.test(kind))return 'Sentences';
 if(/vocabulary|idiom|phrasal verb|kelime/.test(c))return 'Vocabulary';
 if(/\b(tense|modal perfect|conditional|passive voice|reported speech|relative clause|present perfect|past simple|would have|could have|should have)\b/.test(t))return 'Grammar';
 return 'Sentences';
}
const examples=rows=>(rows||[]).flatMap(x=>{if(typeof x==='string')return [[x,'']];if(Array.isArray(x))return typeof x[0]==='string'?[[x[0],str(x[1])]]:[];if(x&&typeof x.en==='string'){const correction=str(x.alternative);return [[correction.startsWith('SOURCE-CORRECTION: ')?correction.slice(19):x.en,correction.startsWith('SOURCE-CORRECTION: ')?'':str(x.tr)]]}return []});
const make=(key,folder,title,source,payload,now)=>({key,folder,title,source,payload:structuredClone(payload),added:now});
export function syncReviewCopies(state,departments=[],now=Date.now()){
 const prior=state.reviewCopies;
 const queue=prior||{version:1,items:[],seen:[]};
 const seen=new Set(queue.seen),items=queue.items.slice();let changed=!prior;
 function add(row){if(seen.has(row.key))return;seen.add(row.key);items.push(row);changed=true}
 const ratings=state.businessLearning?.ratings||{};
 for(const w of Object.values(state.personalVocabulary||{}))if(ratings[w.id]===100)add(make('word:'+w.id,'Vocabulary',w.en,departments.find(d=>d.id===w.department)?.name||'Personal vocabulary',{type:'word',en:w.en,tr:w.tr,definition:w.definition,examples:examples([...(w.contexts||[]),...(w.examples||[])]),photo:state.businessLearning?.photos?.[w.id]||null},now));
 for(const d of departments)for(const w of d.words||[])if(ratings[w.id]===100)add(make('word:'+w.id,'Vocabulary',w.en,d.name,{type:'word',en:w.en,tr:w.tr,definition:w.definition,examples:examples(w.examples),photo:state.businessLearning?.photos?.[w.id]||null},now));
 for(const c of state.cards||[]){
  if(c.status!=='approved'||!c.en||!(c.learning==='Tamamen öğrendim'||c.learning===100||c.learning==='100%'||c.rating===100))continue;
  let folder=classify(c.category,c.en,c.kind||c.type||'');
  if(folder==='Sentences'&&!/[.!?]$/.test(c.en)&&c.en.trim().split(/\s+/).length<=3&&!/sentence|cumle/.test(fold(c.category)))folder='Vocabulary';
  add(make('card:'+c.id,folder,c.en,c.category||'Source Library',{type:'card',en:c.en,tr:str(c.tr),definition:str(c.definition||c.enDefinition),explanation:str(c.usageNote),examples:examples(c.examples)},now));
 }
 for(const r of state.savedLessons||[]){
  const folder=classify(r.category,r.title);
  add(make('lesson:'+r.id,folder,r.title,'Learning Coach',{type:'lesson',question:r.question,sections:r.sections.map(s=>({title:s.title,explanation:s.explanation,examples:examples(s.examples)})),generated:!!r.generated},now));
 }
 if(changed)state.reviewCopies={version:1,items,seen:[...seen]};
 return changed;
}
export function removeReviewCopy(state,key){
 const q=state.reviewCopies;if(!q)return false;
 const items=q.items.filter(r=>r.key!==key);if(items.length===q.items.length)return false;
 state.reviewCopies={...q,items};return true;
}
export function findReviewCopies(state,folder,query=''){
 const words=fold(query).trim().split(/\s+/).filter(Boolean);
 return (state.reviewCopies?.items||[]).filter(r=>r.folder===folder&&words.every(w=>fold([r.title,r.source,JSON.stringify(r.payload)].join(' ')).includes(w))).sort((a,b)=>b.added-a.added);
}
export function validateReviewCopies(q){
 if(q==null)return;
 if(q.version!==1||!Array.isArray(q.items)||!Array.isArray(q.seen)||q.seen.some(k=>typeof k!=='string'||!/^(word|card|lesson):[a-zA-Z0-9_-]{1,160}$/.test(k))||new Set(q.seen).size!==q.seen.length)throw Error('Invalid Review backup.');
 const seen=new Set(q.seen),ids=new Set();
 for(const r of q.items){if(!r||!seen.has(r.key)||ids.has(r.key)||!reviewFolders.includes(r.folder)||typeof r.title!=='string'||typeof r.source!=='string'||!Number.isFinite(r.added)||!r.payload||!['word','card','lesson'].includes(r.payload.type))throw Error('Invalid Review copy.');ids.add(r.key);const p=r.payload;if(p.type==='lesson'){if(!Array.isArray(p.sections)||!p.sections.length||p.sections.some(s=>typeof s.title!=='string'||typeof s.explanation!=='string'||!Array.isArray(s.examples)))throw Error('Invalid Review lesson.')}else if(typeof p.en!=='string'||!Array.isArray(p.examples))throw Error('Invalid Review card.');
 const lists=p.type==='lesson'?p.sections.map(s=>s.examples):[p.examples];if(lists.some(xs=>xs.some(x=>!Array.isArray(x)||x.length!==2||x.some(v=>typeof v!=='string'))))throw Error('Invalid Review examples.');
 }
}
