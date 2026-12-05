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
