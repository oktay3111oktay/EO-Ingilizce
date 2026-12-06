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

export function writingCloze(cards,examples,normalize){
 const out=[],seen=new Set();
 for(const c of cards){
  if(c.status!=='approved')continue;
  const terms=[c.en,...(c.consolidation?.headwords||[])].filter(t=>typeof t==='string'&&t.trim()&&t.trim().length<=100);
  for(const x of examples(c)){
   const sentence=String(x.en||'').trim();if(sentence.length<10||sentence.length>420)continue;
   for(const term of terms){
    const escaped=term.trim().replace(/[.*+?^$\x7b\x7d()|[\]\\]/g,'\\$&');
    const re=new RegExp('(^|[^\\p{L}\\p{N}])('+escaped+')(?=$|[^\\p{L}\\p{N}])','iu');
    const m=re.exec(sentence);if(!m)continue;
    const start=m.index+m[1].length,end=start+m[2].length;
    const prompt=sentence.slice(0,start)+'_____ '+sentence.slice(end).trimStart();
    const key=normalize(prompt)+'|'+normalize(m[2]);if(seen.has(key))continue;
    seen.add(key);out.push({cardId:c.id,prompt,answer:m[2],sentence,tr:String(x.tr||''),definition:String(c.definition||''),meaning:String(c.tr||'')});break;
   }
  }
 }
 return out;
}

export function coachPlan(cards,attempts,topics,minutes=20,now=Date.now()){
 minutes=[10,15,20,30,45,60].includes(Number(minutes))?Number(minutes):20;
 const approved=cards.filter(c=>c.status==='approved'),ids=new Set(approved.map(c=>c.id));
 const recent=attempts.filter(a=>Number.isFinite(a.date)&&a.date>=now-30*86400000&&a.date<=now&&Number.isFinite(a.score)&&['meaning','spelling','listening','reading','grammar','writing'].includes(a.skill));
 const latest=new Map();
 for(const a of recent)if(ids.has(a.cardId)){const k=a.cardId+':'+a.skill;if(!latest.has(k)||latest.get(k).date<=a.date)latest.set(k,a)}
 const wrong=new Set([...latest.values()].filter(a=>a.score<80).map(a=>a.cardId));
 const due=approved.filter(c=>cardDue(c,now)),dueIds=new Set(due.map(c=>c.id));
 const eligible=approved.filter(c=>wrong.has(c.id)||dueIds.has(c.id));
 const ranked=eligible.sort((a,b)=>Number(wrong.has(b.id))-Number(wrong.has(a.id))||Number(dueIds.has(b.id))-Number(dueIds.has(a.id))||String(a.id).localeCompare(String(b.id)));
 const topicScores=topics.map(t=>{
  const a=recent.filter(x=>x.skill==='grammar'&&x.grammarTopic===t.key);
  const first=a.filter(x=>x.attempt===1&&!x.reinforcement);
  return {key:t.key,title:t.title,errors:first.filter(x=>x.score<80).length,attempts:first.length};
 }).sort((a,b)=>b.errors-a.errors||a.attempts-b.attempts||a.key.localeCompare(b.key));
 const skills=['meaning','spelling','listening','reading','grammar','writing'].map(skill=>{
  const rows=recent.filter(a=>a.skill===skill&&!a.reinforcement);
  return {skill,count:rows.length,score:rows.length?Math.round(rows.reduce((n,a)=>n+a.score,0)/rows.length):null};
 });
 const tasks=[];
 if(ranked.length)tasks.push({id:'review',kind:'review',title:'Priority vocabulary review',minutes:Math.max(3,Math.round(minutes*.3)),cardIds:ranked.slice(0,Math.max(3,Math.round(minutes*.4))).map(c=>c.id)});
 if(topicScores.length)tasks.push({id:'grammar',kind:'grammar',title:topicScores[0].title,topic:topicScores[0].key,minutes:Math.max(2,Math.round(minutes*.15))});
 if(approved.length)tasks.push({id:'listening',kind:'listening',title:'Listening practice',minutes:Math.max(2,Math.round(minutes*.25)),cardIds:(ranked.length?ranked:approved).slice(0,Math.max(2,Math.round(minutes*.25))).map(c=>c.id)});
 tasks.push({id:'speaking',kind:'speaking',title:'Speaking practice',minutes:Math.max(2,minutes-tasks.reduce((n,t)=>n+t.minutes,0))});
 return {minutes,due:due.length,wrong:wrong.size,skills,tasks,topicScores};
}
