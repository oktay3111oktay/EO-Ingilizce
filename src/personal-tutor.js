// Topic-aware review, independent of mastery ratings.
const fold=x=>String(x??'').toLowerCase().replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const groups=[
[/hirsiz|shoplift|theft|stolen|steal|calin|shrinkage/,'Store theft, loss prevention and investigation',['loss','audit','store','risk'],/theft|fraud|investigat|evidence|witness|cctv|shrinkage|loss prevention|stock discrepancy|incident report|allegation|interview|misconduct|chain of custody|stock count|control|risk/],
[/denetim|audit|sorustur|investigat|hile|fraud/,'Internal audit and investigation',['audit','risk','loss'],/audit|investigat|fraud|control|evidence|finding|risk|witness|interview|report|compliance|allegation|reconciliation/],
[/past tense|past simple|simple past|gecmis zaman/,'Past tense practice',[],null],
[/tedarik|supplier|procurement|satin alma/,'Supplier management',['procurement','supply','category'],null],
[/musteri|customer|complaint|sikayet/,'Customer relations',['customer','sales','store'],null],
[/finans|finance|butce|budget|muhasebe/,'Finance and budgeting',['finance'],null],
[/ise alim|recruit|human resources|personel/,'Human resources and recruitment',['hr'],null]
];
export function resolveTutorTopic(raw){const topic=String(raw??'').trim().slice(0,200),g=groups.find(x=>x[0].test(fold(topic)));return {raw:topic,english:g?.[1]||topic||'General business English',group:g}}
export function tutorVocabulary(depts,state,raw,department='auto',turn=0){
 const {group:g}=resolveTutorTopic(raw),tokens=fold(raw).split(' ').filter(x=>x.length>=4&&!['about','konusunda','hakkinda','konusalim','konusmak','english','practice','want','with','konu'].includes(x));
 const all=depts.flatMap(d=>d.words.slice(0,200+50*(state.extra?.[d.id]===true?1:Math.max(0,Number(state.extra?.[d.id])||0))).map(w=>({...w,department:d.id,rating:state.ratings?.[w.id]})));
 const rows=all.filter(w=>[0,50,100].includes(w.rating)).map(w=>{const word=fold(w.en+' '+w.tr),body=fold(w.definition+' '+w.photoQuery),direct=tokens.some(t=>word.includes(t)),strong=!!g?.[3]?.test(word+' '+body),groupMatch=!!g?.[2].includes(w.department),depMatch=department!=='auto'&&department===w.department;return {...w,score:direct?5:strong&&groupMatch?4:depMatch?3:groupMatch&&!g?.[3]?2:0}}).filter(w=>w.score>0).sort((a,b)=>b.score-a.score||a.rating-b.rating||a.rank-b.rank);
 const seen=new Set(),unique=rows.filter(w=>{const k=fold(w.en);if(seen.has(k))return false;seen.add(k);return true});
 const pick=(a,n)=>a.length?Array.from({length:Math.min(n,a.length)},(_,i)=>a[(turn+i)%a.length]):[];
 const red=unique.filter(w=>w.rating===0),yellow=unique.filter(w=>w.rating===50),green=unique.filter(w=>w.rating===100);
 return [...pick(red,yellow.length?1:2),...pick(yellow,red.length?1:2),...pick(green,1)].slice(0,3);
}
export function tutorMessages(topic,level,dep,history,answer,words,mode='each',opening=false){
 const t=resolveTutorTopic(topic),clean=(v,n)=>String(v??'').trim().slice(0,n),cefr=['A1','A2','B1','B2','C1','C2'].includes(level)?level:'B2';
 const system='You are an English conversation tutor for retail and FMCG professionals at '+cefr+'. Topic in Turkish or English: '+t.raw+'. English topic hint: '+t.english+'. Department: '+clean(dep,70)+'. Stay on topic. Speak English. Ask one short relevant open question at a time. '+(mode==='end'?'Do not correct during dialogue. ':'Correct at most one genuine grammar error briefly, then continue. ')+'Use these revision words naturally: '+clean(words.map(w=>w.en).join(', '),150)+'. Encourage the learner to use them. Do not invent errors or claim pronunciation scores.';
 const turns=(Array.isArray(history)?history:[]).filter(m=>['user','assistant'].includes(m.role)).slice(-6).map(m=>({role:m.role,content:clean(m.content,600)}));
 return [{role:'system',content:system.slice(0,1200)},...turns,{role:'user',content:opening?'Start the conversation with a relevant question in English.':clean(answer,600)}];
}
export function tutorCue(reply,words){const text=String(reply??'').trim(),f=' '+fold(text)+' ',missing=words.filter(w=>!f.includes(' '+fold(w.en)+' '));return missing.length?text+'\n\nTry using '+missing.map(w=>w.en).join(' / ')+' in your answer where relevant.':text;}

// Instant spoken introduction and explicitly labelled guided fallback.
// No inference is needed for these questions; do not claim they are AI-generated.
const guidedTopics=[
 [/hirsiz|shoplift|theft|stolen|steal|calin|shrinkage|sorustur|investigat/,['What happened at the store?','What evidence did you collect?','Who did you interview during the investigation?','How did you verify the inventory records?','What controls would you recommend to prevent another incident?','What did you report to management?']],
 [/denetim|audit|hile|fraud/,['What was the purpose of your last audit?','Which controls did you test?','What did you discover?','How did you verify your findings?','What recommendations did you make?']],
 [/past tense|past simple|simple past|gecmis zaman/,['What did you do yesterday?','What happened next?','Who did you meet last week?','What did you learn from that experience?','How did you solve a problem recently?']],
 [/tedarik|supplier|procurement|satin alma/,['How do you select suppliers?','What problems did you have with deliveries?','How did you resolve the issue?','How do you evaluate supplier performance?']],
 [/musteri|customer|complaint|sikayet/,['How do you handle customer complaints?','Tell me about a difficult customer situation.','What did you do to resolve it?','How could customer service be improved?']],
 [/finans|finance|butce|budget|muhasebe/,['How do you prepare a budget?','What financial risks do you monitor?','How did you explain the last variance?','What changes would you recommend?']],
 [/ise alim|recruit|human resources|personel/,['How do you select candidates?','What skills are important for the role?','Tell me about a difficult interview.','How do you evaluate performance?']]
];
export function guidedTutorQuestion(topic,turn=0){
 const text=fold(topic),list=guidedTopics.find(x=>x[0].test(text))?.[1]||['Could you tell me a little about your chosen topic?','Can you describe a specific example?','What happened next?','What was the most important challenge?','What would you do differently?','What did you learn from that experience?'];
 return list[((Math.floor(Number(turn)||0)%list.length)+list.length)%list.length];
}
export function tutorIntroduction(topic){return 'Hello! My name is Alex. I am your English conversation tutor. Let us get started. '+guidedTutorQuestion(topic,0);}
