export function studyCardMatches(c,scope,members=[]){
 const all=[c,...members],cats=scope.categories||[],sources=scope.sources||[];
 return (!cats.length||all.some(x=>cats.includes(x.category)))&&(!sources.length||all.some(x=>sources.includes(x.sourceId))||(c.consolidation?.sourceIds||[]).some(id=>sources.includes(id)));
}

export function reinforcementQuestion(q,card,pool,make,normalize){
 if(!card)return null;
 const modes=q.mode==='definition'?['spelling','listening-en','meaning']:q.mode==='spelling'?['definition','meaning','listening-en']:q.mode==='listening-en'||q.mode==='listening'?['definition','spelling','meaning']:['definition','spelling','listening-en'];
 for(const mode of modes){const n=make(card,mode,pool);if(n&&n.cardId===q.cardId&&n.mode!==q.mode&&normalize(n.question)!==normalize(q.question))return n}
 return null;
}

export function cardDue(c,now=Date.now()){
 const rows=Object.values(c.review||{}).filter(r=>r&&Number.isFinite(r.due));
 return !rows.length||rows.some(r=>r.due<=now);
}
export function shuffleStudy(items,random=Math.random){
 const out=items.slice();for(let i=out.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out;
}
export function studyOrder(cards,priority=false,now=Date.now(),random=Math.random){
 const list=shuffleStudy(cards,random);if(!priority)return list;
 const rank=c=>{const rows=Object.values(c.review||{}).filter(r=>r&&Number.isFinite(r.due));const due=rows.filter(r=>r.due<=now);return due.some(r=>r.streak===0&&r.wrong>0)?0:due.length?1:!rows.length?2:3};
 return list.sort((a,b)=>rank(a)-rank(b));
}
export function acceptedEnglishForms(card,normalize){
 return [...new Set([card.en,...(card.consolidation?.headwords||[])].map(normalize).filter(Boolean))];
}
export function answerMatches(question,answer,card,normalize){
 const a=normalize(answer);if(!a)return false;if(a===normalize(question.answer))return true;
 return !!card&&['definition','spelling'].includes(question.mode)&&acceptedEnglishForms(card,normalize).includes(a);
}

export function questionCount(value,fallback=10){
 const n=Number(value);return value==null||String(value).trim()===''||!Number.isFinite(n)?fallback:Math.max(1,Math.min(100,Math.trunc(n)));
}

export function sourceModeCards(cards,mode,scope,membersFor=()=>[]){
 const groups={grammar:['Grammar','Conjunctions'],reading:['Reading'],writing:['Writing','Professional Email Writing'],speaking:['Speaking','Business Meetings','Job Interviews','Business Presentations','Negotiation'],listening:['Listening']};
 const categories=groups[mode]||[];
 return cards.filter(c=>c.status==='approved'&&studyCardMatches(c,scope,membersFor(c))&&[c,...membersFor(c)].some(x=>categories.includes(x.category)));
}
