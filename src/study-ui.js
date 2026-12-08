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


export function coachGrammarMistakes(attempts,topic,now=Date.now()){
 const latest=new Map();
 for(const a of attempts){
  if(a.skill!=='grammar'||a.grammarTopic!==topic||a.recognitionUnconfirmed||!Number.isFinite(a.score)||!Number.isFinite(a.date)||a.date<now-30*86400000||a.date>now)continue;
  const key=a.expectedSentence?'sentence:'+a.expectedSentence:a.rule?'rule:'+a.rule:null;
  if(key&&(!latest.has(key)||latest.get(key).date<=a.date))latest.set(key,a);
 }
 return [...latest.values()].filter(a=>a.score<80);
}
export function coachAllocate(tasks,minutes){
 if(!tasks.length||minutes<1)return [];
 const chosen=tasks.slice(0,Math.min(minutes,tasks.length)),base=Math.min(2,Math.floor(minutes/chosen.length));
 const rest=minutes-base*chosen.length,total=chosen.reduce((n,t)=>n+t.weight,0);
 const shares=chosen.map((t,i)=>({i,exact:rest*t.weight/total}));
 const counts=shares.map(s=>base+Math.floor(s.exact));
 let left=minutes-counts.reduce((a,b)=>a+b,0);
 for(const s of shares.slice().sort((a,b)=>(b.exact%1)-(a.exact%1)||a.i-b.i)){if(left<=0)break;counts[s.i]++;left--}
 return chosen.map((t,i)=>({...t,minutes:counts[i]}));
}
export function coachRefreshTasks(plan,previous=[]){
 const done=previous.filter(t=>t.done),used=done.reduce((n,t)=>n+Math.max(0,Number(t.minutes)||0),0);
 if(used>plan.minutes)throw Error('Selected duration is shorter than the completed planned minutes.');
 const available=plan.tasks.filter(t=>!done.some(d=>d.kind===t.kind));
 const remaining=coachAllocate(available.map(t=>({...t,weight:t.weight||1})),plan.minutes-used);
 return [...done,...remaining.map(t=>({...t,done:false}))];
}
export function coachPlan(cards,attempts,topics,minutes=20,now=Date.now()){
 minutes=[10,15,20,30,45,60].includes(Number(minutes))?Number(minutes):20;
 const approved=cards.filter(c=>c.status==='approved'),ids=new Set(approved.map(c=>c.id)),topicIds=new Set(topics.map(t=>t.key));
 const recent=attempts.filter(a=>Number.isFinite(a.date)&&a.date>=now-30*86400000&&a.date<=now&&Number.isFinite(a.score)&&!a.recognitionUnconfirmed&&['meaning','spelling','listening','reading','grammar','writing'].includes(a.skill)&&(!a.cardId||ids.has(a.cardId))&&(!a.grammarTopic||topicIds.has(a.grammarTopic)));
 const latest=new Map();
 for(const a of recent)if(ids.has(a.cardId)){const k=a.cardId+':'+a.skill;if(!latest.has(k)||latest.get(k).date<=a.date)latest.set(k,a)}
 const wrong=new Set([...latest.values()].filter(a=>a.score<80).map(a=>a.cardId));
 const due=approved.filter(c=>cardDue(c,now)),dueIds=new Set(due.map(c=>c.id));
 const ranked=approved.filter(c=>wrong.has(c.id)||dueIds.has(c.id)).sort((a,b)=>Number(wrong.has(b.id))-Number(wrong.has(a.id))||Number(dueIds.has(b.id))-Number(dueIds.has(a.id))||String(a.id).localeCompare(String(b.id)));
 const topicScores=topics.map(t=>{
  const first=recent.filter(x=>x.skill==='grammar'&&x.grammarTopic===t.key&&x.attempt===1&&!x.reinforcement);
  const pending=coachGrammarMistakes(recent,t.key,now);
  return {key:t.key,title:t.title,errors:pending.length,attempts:first.length,score:first.length?Math.round(first.reduce((n,a)=>n+a.score,0)/first.length):null};
 }).sort((a,b)=>b.errors-a.errors||(a.score??75)-(b.score??75)||a.attempts-b.attempts||a.key.localeCompare(b.key));
 const skills=['meaning','spelling','listening','reading','grammar','writing'].map(skill=>{
  const rows=recent.filter(a=>a.skill===skill&&!a.reinforcement);
  return {skill,count:rows.length,score:rows.length?Math.round(rows.reduce((n,a)=>n+a.score,0)/rows.length):null};
 });
 const weakest=skills.filter(s=>s.count>=3).sort((a,b)=>a.score-b.score)[0]||null;
 const listening=skills.find(s=>s.skill==='listening'),listeningWeak=listening.count>=3&&listening.score<75;
 const tasks=[];
 if(ranked.length)tasks.push({id:'review',kind:'review',title:'Priority vocabulary review',weight:wrong.size?4:2,reason:wrong.size?wrong.size+' cards with recent unresolved mistakes':due.length+' cards due for review',cardIds:ranked.slice(0,Math.max(3,Math.round(minutes*.4))).map(c=>c.id)});
 if(topicScores.length){const t=topicScores[0];tasks.push({id:'grammar',kind:'grammar',title:t.title,topic:t.key,weight:t.errors?5:2,reason:t.errors?t.errors+' unresolved grammar items':'Topic practice based on recent results',priorityMistakes:t.errors>0})}
 if(approved.length)tasks.push({id:'listening',kind:'listening',title:'Listening practice',weight:listeningWeak?5:2,reason:listeningWeak?'Recent listening score '+listening.score+'%':'Regular listening practice',cardIds:(ranked.length?ranked:approved).slice(0,Math.max(2,Math.round(minutes*.25))).map(c=>c.id)});
 tasks.push({id:'speaking',kind:'speaking',title:'Speaking practice',weight:2,reason:'Regular speaking practice; recognition scores are not grammar grades'});
 return {minutes,due:due.length,wrong:wrong.size,skills,tasks:coachAllocate(tasks,minutes),topicScores,weakest};
}

export function validateCoachLesson(data,normalize){
 const fail=t=>{throw Error('Lesson package: '+t)};
 const str=(v,max,label)=>{if(typeof v!=='string'||!v.trim()||v.trim().length>max)fail(label);return v.trim()};
 const arr=(v,min,max,label)=>{if(!Array.isArray(v)||v.length<min||v.length>max)fail(label);return v};
 if(!data||data.schema!=='english-coach-lesson-v1')fail('Unsupported schema.');
 const title=str(data.title,150,'title'),level=str(data.level,5,'level'),context=str(data.context,150,'context');
 if(!['A1','A2','B1','B2','C1','C2'].includes(level))fail('CEFR level.');
 const minutes=Number(data.minutes),days=Number(data.days);
 if(![10,15,20,30,45,60].includes(minutes)||![1,3,7,14,30].includes(days))fail('Duration or days.');
 const explanation=str(data.explanation,4000,'explanation');
 const pair=(x,a,b)=>{arr(x,2,2,'pair');return [str(x[0],a,'first text'),str(x[1],b,'second text')]};
 const examples=arr(data.examples,2,30,'examples').map(x=>pair(x,600,600));
 const scenes=arr(data.scenes,1,30,'scenes').map(s=>{
  if(!s||typeof s!=='object')fail('scene');
  const lines=arr(s.lines,2,16,'dialogue lines').map(x=>pair(x,60,800));
  const quiz=arr(s.quiz,4,4,'quiz').map(x=>str(x,400,'quiz text'));
  if(new Set(quiz.slice(1).map(normalize)).size!==3)fail('Quiz choices must differ.');
  const targets=arr(s.targets,1,8,'target phrases').map(x=>str(x,100,'target phrase'));
  if(targets.some(x=>!normalize(x)))fail('Empty normalized target.');
  const sample=str(s.sample,800,'sample answer');
  if(!targets.some(t=>(' '+normalize(sample)+' ').includes(' '+normalize(t)+' ')))fail('Sample must contain a target phrase.');
  return {title:str(s.title,150,'scene title'),lines,tr:str(s.tr,3000,'dialogue translation'),q:str(s.q,400,'speaking question'),hint:str(s.hint,250,'target hint'),targets,sample,quiz};
 });
 const exercises=arr(data.exercises,2,40,'exercises').map(x=>{
  const prompt=str(x.prompt,600,'exercise prompt'),answer=str(x.answer,150,'answer'),tr=str(x.tr,600,'translation');
  if(prompt.split('_____').length!==2||!normalize(answer))fail('One blank and a nonempty answer required.');
  return {prompt,answer,tr,sentence:prompt.replace('_____',()=>answer)};
 });
 return {schema:data.schema,title,level,context,minutes,days,explanation,examples,scenes,exercises};
}
export function coachLiteralPattern(targets,normalize){
 return '(?:^| )(?:'+targets.map(t=>normalize(t).replace(/[.*+?^$\x7b\x7d()|[\]\\]/g,'\\$&')).join('|')+')(?: |$)';
}

const importHeadings=[
 ['Grammar',/^(?:grammar|gramer|dil bilgisi)(?=\s*[:–—-]|\s*$)/iu],
 ['Conjunctions',/^(?:conjunctions?|bağlaçlar?)(?=\s*[:–—-]|\s*$)/iu],
 ['Reading',/^(?:reading(?: comprehension| passage)?|okuma(?: metni)?)(?=\s*[:–—-]|\s*$)/iu],
 ['Writing',/^(?:writing|yazma|essay)(?=\s*[:–—-]|\s*$)/iu],
 ['Professional Email Writing',/^(?:email writing|e-mail writing|iş e-postası)(?=\s*[:–—-]|\s*$)/iu],
 ['Listening',/^(?:listening(?: practice)?|dinleme)(?=\s*[:–—-]|\s*$)/iu],
 ['Speaking',/^(?:speaking(?: practice)?|conversation|dialogue|dialog|diyalog|konuşma)(?=\s*[:–—-]|\s*$)/iu],
 ['Pronunciation',/^(?:pronunciation|telaffuz)(?=\s*[:–—-]|\s*$)/iu],
 ['Vocabulary',/^(?:vocabulary|kelimeler?|kelime bilgisi)(?=\s*[:–—-]|\s*$)/iu],
 ['Phrasal Verbs',/^(?:phrasal verbs?)(?=\s*[:–—-]|\s*$)/iu],
 ['Idioms',/^(?:idioms?|deyimler?)(?=\s*[:–—-]|\s*$)/iu]
];
export function classifyImportText(text,allowed=[]){
 const line=String(text||'').trim().replace(/^#{1,6}\s+/,'').replace(/^\*+|\*+$/g,'').trim();
 for(const [category,re] of importHeadings){
  const m=re.exec(line);if(m&&allowed.includes(category))return {category,reason:'Explicit source heading',title:line.slice(m[0].length).replace(/^\s*[:–—-]\s*/,'').trim()||m[0]};
 }
 return null;
}
export function segmentImportText(blocks,allowed=[]){
 const result=[];
 for(const block of blocks){
  let current=null;
  const flush=()=>{if(!current)return;const lexical=['Vocabulary','Phrasal Verbs','Idioms'].includes(current.category),nonempty=current.lines.filter(x=>x.trim());if(nonempty.length&&lexical&&nonempty.every(x=>/^.{1,300}?(?:\s[-–—]\s|\s*[:=]\s*|\t).{1,600}$/u.test(x.trim()))){for(const line of nonempty)result.push({kind:'line',text:line.trim(),category:current.category,reason:current.reason})}else if(nonempty.length)result.push({kind:'note',category:current.category,title:current.title,body:current.lines.join('\n'),original:current.original.join('\n'),reason:current.reason});else result.push({kind:'line',text:current.original.join('\n')});current=null};
  for(const raw of String(block).split(/\r?\n/)){
   const line=raw.trim();if(!line){if(current)current.lines.push('');continue}
   const heading=classifyImportText(line,allowed);
   if(heading){flush();current={...heading,lines:[],original:[raw]};continue}
   if(current){current.lines.push(raw);current.original.push(raw)}
   else result.push({kind:'line',text:line});
  }
  if(current&&!current.lines.some(x=>x.trim()))current.lines=[];
  flush();
 }
 return result;
}
export function sourceNoteMatches(note,source,mode,scope={}){
 const group={grammar:['Grammar','Conjunctions'],reading:['Reading'],writing:['Writing','Professional Email Writing'],speaking:['Speaking','Business Meetings','Job Interviews','Business Presentations','Negotiation'],listening:['Listening'],pronunciation:['Pronunciation'],vocab:['Vocabulary','Phrasal Verbs','Idioms']};
 return note?.status==='approved'&&(group[mode]||[]).includes(note.category)&&(!(scope.sources||[]).length||scope.sources.includes(source.id))&&(!(scope.categories||[]).length||scope.categories.includes(note.category));
}

const modalFollowups=[["What should the team have checked earlier?","The supplier records.","The travel schedule.","The office furniture."],["What could they have caught if they had acted earlier?","The earlier train.","An earlier flight.","A later bus."],["What would Alex need before opening another store?","A feasibility study.","A new flight ticket.","A tax return."],["What would asking for evidence reduce?","The risk.","The price of the product.","The number of employees."],["What did the team rely on instead?","The supplier's statement.","The staff list.","The delivery routes."],["What did the team sign before reviewing the costs?","The lease.","An employment contract.","A delivery note."],["What could the team have used instead?","Another supplier.","Another invoice.","Another office."]];
export function coachFollowup(lessonId,index){
 return lessonId==='modal'&&Number.isInteger(index)&&modalFollowups[index]?modalFollowups[index].slice():null;
}
export function coachReviewDays(attempts,programId,days){
 const latest=new Map();
 for(const a of attempts){
  if(a.programId!==programId||a.skill!=='listening'||!Number.isFinite(a.score)||!Number.isInteger(a.programDay)||a.programDay<1||a.programDay>days)continue;
  const key=a.programDay;
  if(!latest.has(key)||(latest.get(key).date||0)<=(a.date||0))latest.set(key,a);
 }
 return [...latest].filter(([,a])=>a.score<80).map(([day])=>day).sort((a,b)=>a-b);
}
export function coachQuizOrder(random=Math.random){return shuffleStudy([1,2,3],random)}

const modalParticipleCorrections={went:'gone',ate:'eaten',saw:'seen',took:'taken',gave:'given',wrote:'written',spoke:'spoken',broke:'broken',chose:'chosen',drove:'driven',forgot:'forgotten',knew:'known',did:'done',began:'begun',go:'gone',eat:'eaten',see:'seen',take:'taken',give:'given',write:'written',speak:'spoken',break:'broken',choose:'chosen',drive:'driven',forget:'forgotten',know:'known',do:'done',begin:'begun',be:'been',is:'been',was:'been',were:'been',tell:'told',say:'said',check:'checked',review:'reviewed',ask:'asked',warn:'warned',leave:'left',catch:'caught',buy:'bought',bring:'brought'};
const modalReinforcement={gone:['If I had known about the traffic, I would have _____ earlier.','gone'],checked:['The figures were incorrect. We should have _____ them before publishing.','checked'],written:['The agreement was unclear. We should have _____ it down.','written'],seen:['If you had arrived earlier, you could have _____ the presentation.','seen'],taken:['If I had known about the delay, I would have _____ a taxi.','taken'],done:['We should have _____ more research before deciding.','done'],told:['I would have _____ you if I had known.','told'],been:['We could have _____ more careful.','been']};
export function confirmedSpeakingCheck(text,lessonId,pattern,normalize){
 const clean=normalize(text),found=new RegExp(pattern,'i').test(clean);
 const issues=[];
 if(['modal','academy-third','academy-mixed'].includes(lessonId)){
  // Only a restricted, explicit modal-perfect + verb form rule. Not a full grammar parser.
  const re=/\b((?:would|could|should|might|must)(?: not|n't)? have|(?:would|could|should|might|must)(?:n't)?'ve) ([a-z]+)\b/g;
  for(const m of clean.matchAll(re)){
   const replacement=Object.prototype.hasOwnProperty.call(modalParticipleCorrections,m[2])?modalParticipleCorrections[m[2]]:null;
   if(!replacement)continue;
   const tail=clean.slice(m.index+m[0].length);
   // Avoid ambiguous reported fragments and nominal uses (e.g. "could have a go").
   if(/^\s+(?:a|an|the)\s+(?:go|say)\b/.test(tail))continue;
   const phrase=m[0],corrected=m[1]+' '+replacement;
   if(!issues.some(x=>x.phrase===phrase))issues.push({phrase,corrected,rule:'modal-perfect-v3',explanation:'After modal + have, use the past participle (V3).',practice:modalReinforcement[replacement]||null});
  }
 }
 const targeted=[
  {ids:['basic','academy-be','academy-continuous'],rule:'be-agreement',re:/\b(i (?:is|are)|(?:he|she|it) (?:am|are)|(?:we|you|they) (?:am|is))\b/g,correct:m=>{const subject=m[0].split(' ')[0];return subject+' '+(subject==='i'?'am':['he','she','it'].includes(subject)?'is':'are')},explanation:'Match am, is or are to the subject.',practice:['They _____ ready to begin.','are']},
  {ids:['academy-can'],rule:'modal-base',re:/\b(?:can|cannot|can't) to (?:go|swim|drive|read|write|speak|help|work|sit|play|run|come|leave)\b/g,correct:m=>m[0].replace(' to ',' '),explanation:'Use the base verb directly after can or cannot.',practice:['She can _____ English. (speak / to speak)','speak']},
  {ids:['perfect','academy-present-perfect','academy-perfect-continuous'],rule:'have-agreement',re:/\b(?:he|she|it) have (?:been|gone|seen|done|finished|written|lost|sent|eaten|taken)\b|\b(?:i|we|you|they) has (?:been|gone|seen|done|finished|written|lost|sent|eaten|taken)\b/g,correct:m=>m[0].replace(/ have | has /,x=>x===' have '?' has ':' have '),explanation:'Use has with he, she, it; have with I, you, we, they.',practice:['She _____ already finished the report.','has']},
  {ids:['academy-past','academy-present-perfect'],rule:'did-base',re:/\b(?:did|didn't|did not) (?:i |you |he |she |it |we |they )?(?:went|ate|saw|took|gave|wrote|spoke|drove|bought|caught)\b/g,correct:m=>m[0].replace(/\b(went|ate|saw|took|gave|wrote|spoke|drove|bought|caught)$/,(w)=>({went:'go',ate:'eat',saw:'see',took:'take',gave:'give',wrote:'write',spoke:'speak',drove:'drive',bought:'buy',caught:'catch'})[w]),explanation:'After did or did not, use the base verb.',practice:['Did you _____ to the meeting? (go / went)','go']}
 ];
 for(const r of targeted){
  if(!r.ids.includes(lessonId))continue;
  for(const m of clean.matchAll(r.re)){
   const corrected=r.correct(m);
   if(!issues.some(x=>x.phrase===m[0]))issues.push({phrase:m[0],corrected,rule:r.rule,explanation:r.explanation,practice:r.practice});
  }
 }
 return {found,issues};
}

export function speechTiming(audio,rate=16000){
 if(!(audio instanceof Float32Array)||!Number.isFinite(rate)||rate<=0||audio.length<rate*.1)return null;
 const frame=Math.max(1,Math.round(rate*.02)),energy=[];
 for(let i=0;i<audio.length;i+=frame){let sum=0,n=Math.min(frame,audio.length-i);for(let j=0;j<n;j++)sum+=audio[i+j]**2;energy.push(Math.sqrt(sum/n))}
 const peak=Math.max(...energy);if(peak<.002)return null;
 const threshold=Math.max(.002,peak*.08),active=energy.map(v=>v>=threshold),first=active.indexOf(true),last=active.lastIndexOf(true);
 if(first<0)return null;
 let pauses=0,quiet=0;for(let i=first;i<=last;i++){if(!active[i])quiet++;else{if(quiet>=15)pauses++;quiet=0}}
 return {duration:Math.round(audio.length/rate*10)/10,activeSeconds:Math.round(active.slice(first,last+1).filter(Boolean).length*.02*10)/10,pauses};
}
export function tutorDecision(found,issues,attempt){return issues>0||!found?(attempt<2?'retry':'model'):'next'}

// Conservative phonetic aliases for Turkish-language English-learning questions.
// Only suggest changes; keep the independent transcript and require user confirmation.
export function coachSpeechSuggestion(text){
 const raw=String(text||'');
 const turkishContext=/(?:arasındaki|arasindaki|farkı|farki|anlamıyorum|anlamiyorum|ne demek|nasıl|nasil|kullanılıyor|kullanılır|kullanilir|hangi durumlarda|örnek|ornek|cümle|cumle|gramer|açıkla|acikla|nedir)/iu.test(raw);
 if(!turkishContext){
  let legacy=raw;const rules=[[/\b(?:vud|wud|wood)\s+(?:hev|have|hav)\b/gi,'would have'],[/\b(?:kud|kood)\s+(?:hev|have|hav)\b/gi,'could have'],[/(^|[\s,.;])(?:şud|şhud|shud)\s+(?:hev|have|hav)\b/gi,'$1should have']];
  for(const [pattern,replacement] of rules)legacy=legacy.replace(pattern,replacement);
  return legacy===raw?null:legacy;
 }
 const entries=[
 ['would have','(?:vud|wud|wood|vuld|vult|volt|vuldh|vudt|vud|buld|bult|wuld|wult|woud|would)'],
 ['could have','(?:kud|kood|kuld|kult|coult|coud|kould|could)'],
 ['should have','(?:şud|şhud|shud|şuld|şult|shuld|shult|shoud|shoul|shoult|şould|should)'],
 ['might have','(?:mayt|mait|mayd|myt|my|might)'],
 ['must have','(?:mast|mıst|must)'],
 ['would be','(?:vud|wud|wood|vuld|vult|volt|would)'],
 ['could be','(?:kud|kood|kuld|kult|coult|coud|kould|could)'],
 ['should be','(?:şud|şhud|shud|şuld|şult|shuld|shult|shoud|shoul|shoult|şould|should)'],
 ];
 let suggestion=raw;
 for(const [term,stem] of entries){const tail=term.endsWith(' have')?'(?:hev|have|hav|hem|ev|ef|av|of)':'(?:bi|bee|be)';const pattern=new RegExp('(^|[^\\p{L}\\p{N}])'+stem+'[\\s-]*'+tail+'(?=$|[^\\p{L}\\p{N}])','giu');suggestion=suggestion.replace(pattern,(all,boundary)=>all.slice(boundary.length).toLowerCase()===term.toLowerCase()?all:boundary+term)}
 const phrases=[
 ['present perfect','(?:prez[ei]nt|pres[ei]nt|prezent)[\\s-]+(?:p[öoe]rf[ei]kt|p[öoe]rfekt|perfect)'],
 ['past simple','(?:past|pest)[\\s-]+(?:simp[ıil]l?|simpel|simple)'],
 ['simple past','(?:simp[ıil]l?|simpel|simple)[\\s-]+(?:past|pest)'],
 ['past perfect','(?:past|pest)[\\s-]+(?:p[öoe]rf[ei]kt|perfect)'],
 ['present continuous','(?:prez[ei]nt|pres[ei]nt)[\\s-]+(?:kontinyus|kontin[yı]us|continuous)'],
 ['phrasal verb','(?:freyz[ıa]l|frez[ıa]l|phrasal)[\\s-]+(?:v[öe]rb|verb)'],
 ['internal audit','(?:int[ıeö]rnal|internal)[\\s-]+(?:odit|audit)'],
 ['internal control','(?:int[ıeö]rnal|internal)[\\s-]+(?:kontrol|control)'],
 ['risk management','(?:risk)[\\s-]+(?:men[ıi]cment|menecment|menecm[ıe]nt|management)'],
 ['cash flow','(?:keş|kaş|cash)[\\s-]+(?:flo|flov|flow)'],
 ['business English','(?:bizn[ıi]s|biznes|business)[\\s-]+(?:ingliş|inglış|english)']
 ];
 for(const [term,alias] of phrases){const pattern=new RegExp('(^|[^\\p{L}\\p{N}])'+alias+'(?=$|[^\\p{L}\\p{N}])','giu');suggestion=suggestion.replace(pattern,(all,boundary)=>all.slice(boundary.length).toLowerCase()===term.toLowerCase()?all:boundary+term)}
 // Only repair this common Turkish recognition error in the exact comparison context.
 if(suggestion!==raw)suggestion=suggestion.replace(/(arasındaki|arasindaki)\s+parka(?=\s+anlam[ıi]yorum)/giu,'$1 farkı');
 return suggestion!==raw?suggestion:null;
}

// Find bounded, editable suspect spans without silently replacing the recognized text.
// Known phonetic aliases are more reliable than generic comparison-context guesses.
const coachCoreTerms=['would have','could have','should have','might have','must have','would be','could be','should be','present perfect','simple past','past simple','past perfect','present continuous','past continuous','future simple','phrasal verb','internal audit','internal control','accountability','responsibility','risk assessment','risk management','compliance','corporate governance','cash flow','business English','despite','although','however'];
const coachWordKey=s=>String(s??'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/ı/g,'i').replace(/[^a-z0-9]/g,'');
function coachSoundKey(s){return coachWordKey(s).replace(/ph/g,'f').replace(/sh/g,'s').replace(/ch/g,'c').replace(/ck/g,'k').replace(/qu/g,'k').replace(/c(?=[aou])/g,'k').replace(/w/g,'v').replace(/y/g,'i').replace(/[aeiou]/g,'').replace(/(.)\1+/g,'$1')}
function coachDistance(a,b){let prev=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const row=[i];for(let j=1;j<=b.length;j++)row[j]=Math.min(row[j-1]+1,prev[j]+1,prev[j-1]+Number(a[i-1]!==b[j-1]));prev=row}return prev[b.length]}
function coachNearTerm(text,terms){const a=coachWordKey(text),p=coachSoundKey(text);if(a.length<5||a.length>44||p.length<3)return null;let best=null,second=0;for(const term of terms){const b=coachWordKey(term);if(b===a)return null;if(Math.abs(a.length-b.length)>Math.max(4,Math.ceil(a.length*.4)))continue;const q=coachSoundKey(term);if(q.length<3||Math.abs(p.length-q.length)>3)continue;const spelling=1-coachDistance(a,b)/Math.max(a.length,b.length),sound=1-coachDistance(p,q)/Math.max(p.length,q.length),score=.45*spelling+.55*sound;if(score>(best?.score??0)){second=best?.score??0;best={term,score}}else second=Math.max(second,score)}return best&&best.score>=.70&&best.score-second>=.055?best.term:null}
function coachReviewSingle(text,dictionary=[]){
 const raw=String(text||''),words=[...raw.matchAll(/[\p{L}\p{N}]+(?:['’][\p{L}]+)?/gu)],spans=[];
 const context=/(?:arasındaki|arasindaki|farkı|farkını|farki|anlamıyorum|anlamiyorum|ne demek|nasıl|nasil|kullanılıyor|kullanılır|kullanilir|hangi durumlarda|örnek|ornek|cümle|cumle|gramer|açıkla|acikla|nedir)/iu.test(raw);
 if(!context)return spans;
 for(let i=0;i<words.length;i++){
  for(let size=Math.min(3,words.length-i);size>=1;size--){
   const start=words[i].index,end=words[i+size-1].index+words[i+size-1][0].length,original=raw.slice(start,end);
   if(/[^\p{L}\p{N}'’\s-]/u.test(original))continue;
   const suffix=' ne demek',corrected=coachSpeechSuggestion(original+suffix);
   if(!corrected||!corrected.endsWith(suffix))continue;
   const suggestion=corrected.slice(0,-suffix.length);
   // A span may not include unrelated neighboring words.
   if(!/^(?:would|could|should|might|must) (?:have|be)$|^(?:present perfect|past simple|simple past|past perfect|present continuous|phrasal verb|internal audit|internal control|risk management|cash flow|business English)$/i.test(suggestion))continue;
   if(original.toLowerCase()===suggestion.toLowerCase())continue;
   spans.push({start,end,original,suggestion});i+=size-1;break;
  }
 }
 // Analyze complete topic slots in Turkish comparison/list questions, not arbitrary Turkish prose.
 const cue=raw.match(/\s+(?:arasındaki|arasindaki|hangi durumlarda|ne demek|nedir|nasıl kullanılır|nasil kullanilir)(?=\s|[?.!,]|$)/iu);
 if(cue&&cue.index>0){
  const head=raw.slice(0,cue.index),terms=[...new Set([...coachCoreTerms,...dictionary.filter(x=>typeof x==='string'&&x.length<=70).map(x=>x.trim())])],known=new Set(terms.map(coachWordKey));
  const slots=[...head.matchAll(/[^,;]+?(?=\s+(?:ve|ile)\s+|[,;]|$)/giu)].map(m=>{const chunk=m[0].replace(/^\s*(?:ve|ile)\s+/iu,'').trim();const start=m.index+m[0].indexOf(chunk);return {start,end:start+chunk.length,original:chunk}}).filter(x=>x.original&&x.original.length<=70);
  const modalContext=/\b(?:would|could|should|might|must)\s+have\b/i.test(head)||spans.some(x=>x.start<cue.index&&/^(?:would|could|should|might|must) have$/i.test(x.suggestion));
  const auditContext=/\binternal\s+(?:audit|control)\b/i.test(head);
  const report=(x,suggestion)=>{if(!spans.some(y=>y.start<x.end&&y.end>x.start))spans.push({...x,suggestion:suggestion||''})};
  // A missing separator can leave a known or phonetic term followed by another term.
  for(const slot of slots){
   if(known.has(coachWordKey(slot.original)))continue;
   const fragments=[...slot.original.matchAll(/[\p{L}]+/gu)];
   if(modalContext){
    for(const m of fragments)if(/^master$/i.test(m[0]))report({start:slot.start+m.index,end:slot.start+m.index+m[0].length,original:m[0]},'must have');
   }
   const split=slot.original.match(/^(accounto?\s+bil(?:i?ti|ti))\s+(very\s+sponsibility)$/i);
   if(split){for(const [fragment,suggestion] of [[split[1],'accountability'],[split[2],'responsibility']]){const start=slot.start+slot.original.indexOf(fragment);report({start,end:start+fragment.length,original:fragment},suggestion)}continue}

   // A known term followed by an unrecognized fragment may be a list with dropped punctuation.
   const prefix=slot.original.match(/^(?:would|could|should|might|must)\s+have\s+/i);
   const x=prefix?{start:slot.start+prefix[0].length,end:slot.end,original:slot.original.slice(prefix[0].length)}:slot;
   if(!x.original||known.has(coachWordKey(x.original)))continue;
   let suggestion=null;
   if(modalContext&&/^master$/i.test(x.original))suggestion='must have';
   if(auditContext&&/^internet\s+out(?:let)?$/i.test(x.original))suggestion='internal audit';
   if(/^e\s+counto\s+bileti$/i.test(x.original))suggestion='accountability';
   if(/^respon\s+smity$/i.test(x.original))suggestion='responsibility';
   suggestion??=coachNearTerm(x.original,terms);
   if(suggestion)report(x,suggestion);
   // In a recognized modal comparison, flag any remaining short English-like slot for manual review.
   else if(modalContext&&/^[a-z][a-z\s'-]{2,20}$/i.test(x.original))report(x,null);
  }
 }
 return spans.sort((a,b)=>a.start-b.start);
}
// Treat each dictated question as its own context, even if browser speech drops punctuation.
export function coachSpeechReviewSpans(text,dictionary=[]){
 const raw=String(text||''),spans=[];let start=0;
 const boundary=/\r?\n+|[?!]+\s*|(?:arasındaki\s+fark(?:ı|i)?\s+(?:anlamıyorum|anlamiyorum|nedir|ne|açıklar\s+mısın|aciklar\s+misin)|hangi\s+durumlarda\s+kullan[ıi]l[ıi]r|ne\s+demek)(?=\s|[?!.,]|$)/giu;
 function scan(end){if(end<=start)return;for(const x of coachReviewSingle(raw.slice(start,end),dictionary))spans.push({...x,start:x.start+start,end:x.end+start});start=end}
 for(const m of raw.matchAll(boundary))scan(m.index+m[0].length);
 scan(raw.length);return spans;
}
// Manual review exposes suspect offsets only, not guessed replacements.
export function coachManualReviewSpans(text,dictionary=[]){
 const raw=String(text??''),spans=coachSpeechReviewSpans(raw,dictionary).map(({start,end,original})=>({start,end,original}));
 const add=(start,end)=>{if(!spans.some(x=>x.start<end&&x.end>start))spans.push({start,end,original:raw.slice(start,end)})};
 // Both words can be valid dictionary entries yet be suspect in a modal comparison.
 // Require the pair and a usage/comparison cue, rather than flagging either word everywhere.
 const pair=/(?:^|[^\p{L}])((?:master|maytap)\s+(?:ve|ile)\s+(?:master|maytap))(?=\s+(?:hangi durumlarda|arasındaki|nasıl kullanılır|ne demek))/giu;
 for(const m of raw.matchAll(pair)){const phrase=m[1],start=m.index+m[0].lastIndexOf(phrase);if(!/master/i.test(phrase)||!/maytap/i.test(phrase))continue;for(const w of phrase.matchAll(/master|maytap/gi))add(start+w.index,start+w.index+w[0].length)}
 return spans.sort((a,b)=>a.start-b.start);
}
export function coachSpeechContextSuggestion(text,dictionary=[]){const raw=String(text||'');const spans=coachSpeechReviewSpans(raw,dictionary);let result=raw;for(const span of [...spans].reverse())if(span.suggestion)result=result.slice(0,span.start)+span.suggestion+result.slice(span.end);return result===raw?null:result;}

export function tutorFollowup(lessonId,scene,variant){
 if(!variant)return scene.q;
 if(scene.followup)return scene.followup;
 if(lessonId==='modal'){
  const h=String(scene.hint||'').toLowerCase();
  if(h.includes('should have'))return 'Think of a mistake from last week. What should you have done instead?';
  if(h.includes('could have'))return 'Think of a missed opportunity. What could you have done differently?';
  if(h.includes('might have'))return 'Imagine a colleague missed a message. What might have happened?';
  return 'Imagine you had known about a problem earlier. What would you have done differently?';
 }
 return 'Think of a different situation in your own life. Make a sentence using: '+scene.hint+'.';
}
export function tutorPendingLesson(attempts,lessons,now=Date.now()){
 const ranked=lessons.map(l=>({id:l.id,pending:coachGrammarMistakes(attempts,'lesson:'+l.id,now).filter(a=>a.confirmedRuleIssue||a.rule).length})).filter(x=>x.pending>0).sort((a,b)=>b.pending-a.pending);
 return ranked[0]?.id||null;
}

export function learningMistakes(attempts,cards,topics,now=Date.now(),days=30){
 const ids=new Map(cards.map(c=>[c.id,c.en])),titles=new Map(topics.map(t=>[t.key,t.title])),groups=new Map();
 const rows=attempts.filter(a=>!a.recognitionUnconfirmed&&Number.isFinite(a.score)&&Number.isFinite(a.date)&&a.date<=now&&a.date>=now-days*86400000).sort((a,b)=>a.date-b.date);
 for(const a of rows){
  let key,title,kind,ref;
  if(a.skill==='grammar'&&titles.has(a.grammarTopic)&&(a.expectedSentence||a.rule)){
   kind='grammar';ref=a.grammarTopic;title=titles.get(ref);key=JSON.stringify([kind,ref,a.expectedSentence||a.rule]);
  }else if(ids.has(a.cardId)&&['meaning','spelling','listening','reading','writing'].includes(a.skill)){
   kind='vocabulary';ref=a.cardId;title=ids.get(ref);key=JSON.stringify([kind,ref,a.skill]);
  }else continue;
  const g=groups.get(key)||{kind,ref,title,skill:a.skill,rule:a.rule||'',wrong:0,correct:0};
  if(a.score<80)g.wrong++;else g.correct++;
  g.pending=a.score<80;g.last=a.date;g.expected=a.expectedSentence||a.expected||a.rule||'';g.actual=a.actual||a.answer||'';groups.set(key,g);
 }
 return [...groups.values()].filter(g=>g.wrong).sort((a,b)=>Number(b.pending)-Number(a.pending)||b.wrong-a.wrong||b.last-a.last);
}
export function learningPeriods(attempts,now=Date.now()){
 const allowed=['meaning','spelling','listening','reading','grammar','writing'];
 const rows=attempts.filter(a=>allowed.includes(a.skill)&&!a.recognitionUnconfirmed&&!a.reinforcement&&Number.isFinite(a.score)&&Number.isFinite(a.date)&&a.date<=now);
 return [1,7,30].map(days=>{
  const cutoff=days===1?new Date(new Date(now).setHours(0,0,0,0)).getTime():now-days*86400000;
  const r=rows.filter(a=>a.date>=cutoff);
  return {days,count:r.length,score:r.length?Math.round(r.reduce((s,a)=>s+a.score,0)/r.length):null,activeDays:new Set(r.map(a=>new Date(a.date).toDateString())).size};
 });
}
export function adaptiveDifficulty(level,correct){
 const n=Math.max(1,Math.min(3,Number(level)||1));
 return Math.max(1,Math.min(3,n+(correct?1:-1)));
}
export function adaptiveQuestion(card,level,pool,make){
 const modes=level===1?['definition','meaning','listening-en']:level===2?['definition','spelling','listening-en']:['listening-en','definition','spelling'];
 for(const mode of modes){const q=make(card,mode,pool);if(q){if(level>=2)q.options=[];return {...q,difficulty:level,requestedDifficulty:level}}}
 return null;
}

export function pitchSummary(audio,rate=16000){
 if(!(audio instanceof Float32Array)||!Number.isFinite(rate)||rate<8000||audio.length<rate*.2)return null;
 const step=Math.max(1,Math.round(rate/4000)),sr=rate/step,window=Math.floor(sr*.045),hop=Math.floor(rate*.08),lo=Math.floor(sr/400),hi=Math.ceil(sr/70),points=[];
 for(let start=0;start+window*step<=audio.length;start+=hop){
  const x=new Float32Array(window);let mean=0,power=0;
  for(let i=0;i<window;i++){let total=0;for(let j=0;j<step;j++)total+=audio[start+i*step+j];x[i]=total/step;mean+=x[i]}
  mean/=window;for(let i=0;i<window;i++){x[i]-=mean;power+=x[i]*x[i]}
  if(Math.sqrt(power/window)<.004)continue;
  const corr=[];for(let lag=lo;lag<=hi;lag++){let xy=0,xx=0,yy=0;for(let i=0;i<window-lag;i++){const u=x[i],v=x[i+lag];xy+=u*v;xx+=u*u;yy+=v*v}corr[lag]=xy/Math.sqrt(xx*yy||1)}
  const peaks=[];for(let k=lo+1;k<hi;k++)if(corr[k]>=corr[k-1]&&corr[k]>=corr[k+1]&&corr[k]>=.75)peaks.push(k);
  if(!peaks.length)continue;
  const best=Math.max(...peaks.map(k=>corr[k])),lag=peaks.find(k=>corr[k]>=best*.92),hz=sr/lag;
  if(Number.isFinite(hz)&&hz>=70&&hz<=400)points.push({time:Math.round((start/rate+.0225)*100)/100,hz:Math.round(hz)});
 }
 if(points.length<4)return null;
 const sorted=points.map(x=>x.hz).sort((a,b)=>a-b);
 const q=p=>sorted[Math.round((sorted.length-1)*p)];
 return {points,median:q(.5),low:q(.1),high:q(.9),duration:audio.length/rate};
}
export function grammarRulePractice(rule,topic){
 const bank={
  'modal-perfect-v3':["We should have _____ the report yesterday. (finish / finished)","finished"],
  'be-agreement':["My colleagues _____ ready for the meeting. (is / are)","are"],
  'modal-base':["I can _____ the problem. (solve / to solve)","solve"],
  'have-agreement':["He _____ already completed the task. (have / has)","has"],
  'did-base':["Did she _____ the email? (send / sent)","send"]
 };
 const p=bank[rule];if(!p)return null;
 return {topic,rule,prompt:p[0],answer:p[1],sentence:p[0].replace('_____',p[1]).replace(/ \([^)]*\)$/,'')};
}

export function scenarioPage(lessons,level='All',query='',page=0,size=8){
 const fold=s=>String(s??'').toLowerCase().replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const terms=fold(query).trim().split(/\s+/).filter(Boolean);
 const rows=lessons.flatMap(l=>(level==='All'||String(l.level).split(/[–-]/).includes(level))?(l.scenes||[]).map((sc,index)=>({lesson:l,scene:sc,index})):[]).filter(({lesson,scene})=>{
  const hay=fold([lesson.title,lesson.level,scene.title,scene.q,scene.hint].join(' '));
  return terms.every(t=>hay.includes(t));
 });
 const pages=Math.max(1,Math.ceil(rows.length/size)),current=Math.max(0,Math.min(pages-1,Math.floor(Number(page)||0)));
 return {rows:rows.slice(current*size,(current+1)*size),total:rows.length,page:current,pages};
}

export function tutorBranch(scene,result,attempt,variant){
 const issue=result.issues?.[0];
 if(issue&&attempt<2)return {next:'retry',cue:'Try again. '+issue.explanation+' Use: '+issue.corrected+'.',needsModel:false};
 if(!result.found&&attempt<2)return {next:'retry',cue:'Answer in a complete sentence using: '+scene.hint+'.',needsModel:false};
 if(issue||!result.found)return {next:'model',cue:'',needsModel:true};
 return {next:variant?'advance':'followup',cue:'',needsModel:false};
}

export function localChatMessages(topic,level,history,answer){
 const clean=(v,n)=>String(v??'').trim().slice(0,n);
 const target=clean(topic,100)||'Daily English',cefr=['A1','A2','B1','B2','C1','C2'].includes(level)?level:'B2';
 const text=clean(answer,600);if(!text)throw Error('Enter an English answer.');
 const turns=(Array.isArray(history)?history:[]).filter(m=>['user','assistant'].includes(m?.role)&&typeof m.content==='string').slice(-6).map(m=>({role:m.role,content:clean(m.content,600)}));
 return [{role:'system',content:'You are a friendly English conversation practice partner at '+cefr+'. Topic: '+target+'. Respond to the learner’s actual meaning. Use 1–3 short sentences at their level. Ask exactly one relevant open question. If correcting, give one clear example and avoid inventing errors. Never claim to assess acoustic pronunciation or give proficiency grades.'},...turns,{role:'user',content:text}];
}

export const phonemePracticeWords=[
 {word:'ship',ipa:'ʃɪp',hint:'Short relaxed /ɪ/ as in sit.'},
 {word:'sheep',ipa:'ʃiːp',hint:'Close front vowel /iː/ as in see.'},
 {word:'bit',ipa:'bɪt',hint:'Short relaxed /ɪ/.'},
 {word:'beat',ipa:'biːt',hint:'Close front vowel /iː/.'},
 {word:'full',ipa:'fʊl',hint:'Relaxed /ʊ/ as in book.'},
 {word:'fool',ipa:'fuːl',hint:'Close rounded vowel /uː/.'},
 {word:'fan',ipa:'fæn',hint:'Voiceless /f/: air passes between lip and upper teeth.'},
 {word:'van',ipa:'væn',hint:'Voiced /v/: feel vibration in your throat.'},
 {word:'thin',ipa:'θɪn',hint:'Voiceless /θ/: tongue lightly between the teeth.'},
 {word:'then',ipa:'ðɛn',hint:'Voiced /ð/: tongue lightly between the teeth.'},
 {word:'sip',ipa:'sɪp',hint:'Voiceless /s/ at the start.'},
 {word:'zip',ipa:'zɪp',hint:'Voiced /z/ at the start.'},
 {word:'cap',ipa:'kæp',hint:'Final /p/ is voiceless.'},
 {word:'cab',ipa:'kæb',hint:'Final /b/ is voiced.'},
 {word:'light',ipa:'laɪt',hint:'For /l/, touch the ridge behind the upper teeth.'},
 {word:'right',ipa:'ɹaɪt',hint:'For American /ɹ/, avoid touching the ridge with your tongue.'}
];
export const stressPracticeWords=[
 {word:'important',parts:['im','por','tant'],stress:1,ipa:'ɪmˈpɔɹtənt'},
 {word:'development',parts:['de','vel','op','ment'],stress:1,ipa:'dɪˈvɛləpmənt'},
 {word:'management',parts:['man','age','ment'],stress:0,ipa:'ˈmænɪdʒmənt'},
 {word:'decision',parts:['de','ci','sion'],stress:1,ipa:'dɪˈsɪʒən'},
 {word:'opportunity',parts:['op','por','tu','ni','ty'],stress:2,ipa:'ˌɑpɚˈtunəti'},
 {word:'responsible',parts:['re','spon','si','ble'],stress:1,ipa:'ɹɪˈspɑnsəbəl'},
 {word:'analysis',parts:['a','nal','y','sis'],stress:1,ipa:'əˈnæləsɪs'},
 {word:'recommend',parts:['rec','om','mend'],stress:2,ipa:'ˌɹɛkəˈmɛnd'},
 {word:'evidence',parts:['ev','i','dence'],stress:0,ipa:'ˈɛvɪdəns'},
 {word:'information',parts:['in','for','ma','tion'],stress:2,ipa:'ˌɪnfɚˈmeɪʃən'}
];
export function phonemeOutput(text){
 const s=String(text??'').replace(/\[PAD\]|\[UNK\]|<\/?s>/g,'').replace(/\|/g,' ').replace(/\s+/g,' ').trim();
 return s.slice(0,1000);
}
