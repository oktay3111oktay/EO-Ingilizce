import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {lessons,detect,programScenes} from '../src/lessons.js';
import {coachPlan,coachRefreshTasks,coachFollowup,confirmedSpeakingCheck,speechTiming,tutorDecision,coachSpeechSuggestion,tutorFollowup,tutorPendingLesson,learningMistakes,learningPeriods,adaptiveDifficulty,adaptiveQuestion,pitchSummary,grammarRulePractice,scenarioPage,tutorBranch,localChatMessages,phonemePracticeWords,stressPracticeWords,phonemeOutput} from '../src/study-ui.js';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('release and offline dependency graph',()=>{
 const sw=read('service-worker.js'),html=read('index.html'),core=read('src/core.js');
 const v=html.match(/name="english-release" content="([^"]+)"/)[1];
 assert.ok(sw.includes("RELEASE='"+v+"'")&&core.includes("VERSION='"+v+"'"));
 for(const p of ['src/app.js','src/core.js','src/importers.js']){
  for(const m of read(p).matchAll(/from ['"]\.\/([^'"]+)['"]/g))assert.ok(sw.includes('./src/'+m[1]),p+': '+m[1]);
 }
});
test('academy lesson structure',()=>{
 const a=lessons.filter(l=>l.id.startsWith('academy-'));
 assert.equal(a.length,36);
 for(const l of a){assert.equal(l.exercises.length,3);for(const q of l.exercises)assert.equal(q.prompt.replace('_____',q.answer),q.sentence);assert.ok(new RegExp(l.scenes[0].pattern,'i').test(l.scenes[0].sample));}
});
test('adaptive plan exact duration and completed tasks retained',()=>{
 for(const minutes of [10,15,20,30,45,60]){
  const p=coachPlan([{id:'a',status:'approved'}],[],[{key:'lesson:modal',title:'Modal'}],minutes);
  assert.equal(p.tasks.reduce((s,t)=>s+t.minutes,0),minutes);
  const done={...p.tasks[0],done:true,completedAt:1};
  const r=coachRefreshTasks(p,[done]);assert.equal(r[0].completedAt,1);assert.equal(r.reduce((s,t)=>s+t.minutes,0),minutes);
 }
});
test('modal followup and confirmed grammar',()=>{
 assert.equal(coachFollowup('modal',0).length,4);assert.equal(coachFollowup('unknown',0),null);
 const n=s=>s.toLowerCase();
 assert.equal(confirmedSpeakingCheck('I would have went','modal','would have',n).issues[0].corrected,'would have gone');
 assert.equal(confirmedSpeakingCheck('I would have gone','modal','would have',n).issues.length,0);
});
test('audio timing and tutor decision',()=>{
 assert.equal(speechTiming(new Float32Array(16000)),null);
 const a=new Float32Array(32000);a.fill(.05,0,8000);a.fill(.05,16000);
 assert.equal(speechTiming(a).pauses,1);
 assert.equal(tutorDecision(false,0,1),'retry');assert.equal(tutorDecision(false,0,2),'model');assert.equal(tutorDecision(true,0,1),'next');
});

test('expanded academy keeps old programs and suggests topics',()=>{const l=lessons.find(x=>x.id==='academy-be');assert.equal(programScenes({},l).length,1);assert.equal(programScenes({scenarioSet:'expanded'},l).length,3);assert.ok(detect('edilgen yapıyı öğrenmek istiyorum').some(x=>x.id==='academy-passive'));assert.ok(detect('present perfect tense').some(x=>x.id==='academy-present-perfect'));assert.equal(coachSpeechSuggestion('vud hev ve kud hev'), 'would have ve could have');assert.equal(coachSpeechSuggestion('I would have gone'),null)});

test('voice tutor targeted rules and follow-ups',()=>{const n=s=>s.toLowerCase();assert.equal(confirmedSpeakingCheck('I is ready','academy-be','ready',n).issues[0].corrected,'i am');assert.equal(confirmedSpeakingCheck('She can to swim','academy-can','can',n).issues[0].corrected,'can swim');assert.equal(confirmedSpeakingCheck('She have finished','academy-present-perfect','finished',n).issues[0].corrected,'she has finished');assert.equal(confirmedSpeakingCheck('Did you went','academy-past','did',n).issues[0].corrected,'did you go');assert.equal(confirmedSpeakingCheck('She can swim','academy-can','can',n).issues.length,0);assert.notEqual(tutorFollowup('modal',{q:'What happened?',hint:'should have'},true),'What happened?');const now=Date.now();assert.equal(tutorPendingLesson([{skill:'grammar',grammarTopic:'lesson:academy-can',score:0,rule:'modal-base',date:now}],lessons,now),'academy-can')});

test('personal mistakes and adaptive difficulty',()=>{const now=Date.now(),cards=[{id:'a',en:'audit'}],a={cardId:'a',skill:'meaning',score:0,date:now-1};assert.equal(learningMistakes([a],cards,[],now)[0].pending,true);assert.equal(learningMistakes([a,{...a,score:100,date:now}],cards,[],now)[0].pending,false);assert.equal(learningMistakes([{...a,recognitionUnconfirmed:true}],cards,[],now).length,0);assert.equal(learningPeriods([a,{...a,score:100,reinforcement:true}],now)[1].score,0);assert.equal(adaptiveDifficulty(2,true),3);assert.equal(adaptiveDifficulty(1,false),1);assert.deepEqual(adaptiveQuestion(cards[0],2,cards,()=>({options:['a','b']})).options,[]);assert.equal(lessons.filter(l=>l.id.startsWith('business-')).length,4)});

test('local acoustic estimate and rule review',()=>{const audio=new Float32Array(16000);for(let i=0;i<audio.length;i++)audio[i]=.1*Math.sin(2*Math.PI*200*i/16000);assert.ok(Math.abs(pitchSummary(audio).median-200)<12);assert.equal(pitchSummary(new Float32Array(16000)),null);assert.equal(grammarRulePractice('did-base','lesson:academy-past').answer,'send');assert.equal(grammarRulePractice('unknown','lesson:a'),null)});

test('scenario pagination and level search',()=>{const rows=Array.from({length:10},(_,i)=>({id:String(i),title:i%2?'Audit':'Travel',level:'B2',scenes:[{title:'Example',q:'What happened?'}]}));assert.equal(scenarioPage(rows).rows.length,8);assert.equal(scenarioPage(rows,'B2','audit').total,5);assert.equal(scenarioPage(rows,'A1').total,0);assert.equal(scenarioPage(rows,'All','',10).page,1)});

test('answer-dependent tutor branches',()=>{const sc={hint:'can',q:'What can you do?'};assert.equal(tutorBranch(sc,{found:false,issues:[]},1,false).next,'retry');assert.equal(tutorBranch(sc,{found:false,issues:[]},2,false).next,'model');assert.equal(tutorBranch(sc,{found:true,issues:[]},1,false).next,'followup');assert.equal(tutorBranch(sc,{found:true,issues:[]},1,true).next,'advance');assert.match(tutorBranch(sc,{found:true,issues:[{explanation:'Use the base verb',corrected:'can swim'}]},1,false).cue,/can swim/)});

test('local chat context is bounded and requires an answer',()=>{const h=Array.from({length:20},(_,i)=>({role:i%2?'assistant':'user',content:'x'.repeat(2000)}));const m=localChatMessages('Retail','B2',h,'Hello');assert.equal(m.length,8);assert.ok(m[0].content.includes('Retail'));assert.ok(m.every(x=>x.content.length<=1200));assert.equal(m.at(-1).content,'Hello');assert.throws(()=>localChatMessages('Retail','B2',[],' '))});

test('phoneme references and stress training',()=>{assert.equal(phonemePracticeWords.length,16);assert.equal(new Set(phonemePracticeWords.map(w=>w.word)).size,16);assert.equal(stressPracticeWords.length,10);assert.ok(stressPracticeWords.every(w=>w.stress>=0&&w.stress<w.parts.length&&w.parts.join('')===w.word));assert.equal(phonemeOutput('[PAD] ʃ | ɪ p [UNK]'),'ʃ ɪ p');assert.equal(phonemeOutput('[PAD] [UNK]'),'')});
