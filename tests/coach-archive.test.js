import test from 'node:test';
import assert from 'node:assert/strict';
import {savedSnapshot,searchLessons,validateSavedLessons,lessonTitle,displayLessonTitle,originalLessonQuestion,lessonSavedAt,lessonSavedTime} from '../src/coach-archive.js';
test('saved lesson snapshot, search content, keep metadata, validate',()=>{const sections=[{title:'Would have + V3',explanation:'Geçmiş koşul',examples:[['One','Bir'],['Two','İki']],shown:2}];const r=savedSnapshot({id:'x',question:'would have',sections,now:10});assert.equal(r.category,'Grammar');assert.equal(searchLessons([r],'gecmis').length,1);assert.equal(searchLessons([r],'iki').length,1);assert.equal(searchLessons([r],'nothing').length,0);assert.equal(validateSavedLessons([r])[0].id,'x');sections[0].examples.push(['Three','Üç']);assert.equal(r.sections[0].examples.length,2);const next=savedSnapshot({id:'x',question:'follow-up',sections,previous:r,now:20});assert.equal(next.created,10);assert.equal(next.sections[0].examples.length,3);assert.throws(()=>validateSavedLessons([r,r]))});

test('short title, original question and stable favorite date',()=>{
 const sections=[{title:'Passive question forms — Aynı iş, farklı anlamlar',explanation:'...',examples:[['One','Bir'],['Two','İki']],shown:2},{title:'Was … completed? — Past simple passive',explanation:'...',examples:[['Three','Üç'],['Four','Dört']],shown:2}];
 const q='Kasa mutabakatı yapıldı mı, yapılıyor mu?';
 const r=savedSnapshot({id:'first',question:q,sections,now:1000});
 assert.equal(r.title,'Cash Reconciliation – Question Forms');assert.equal(originalLessonQuestion(r),q);
 const next=savedSnapshot({id:r.id,question:q+' / Follow-up: Neden been?',sections,previous:r,now:9000});
 assert.equal(originalLessonQuestion(next),q);assert.equal(lessonSavedAt(next),1000);assert.equal(lessonSavedTime(next),lessonSavedTime(r));
 const second=savedSnapshot({id:'second',question:q,sections,now:5000});assert.equal(searchLessons([next,second])[0].id,'second');
 const legacy={...r,title:sections.map(s=>s.title).join(' / ').slice(0,180)};delete legacy.originalQuestion;
 assert.equal(displayLessonTitle(legacy),r.title);assert.equal(originalLessonQuestion(legacy),q);
 assert.equal(displayLessonTitle({...legacy,title:'My custom title',titleCustom:true}),'My custom title');assert.equal(validateSavedLessons([next,second]).length,2);
});

test('manual title before starring survives follow-ups',()=>{const sections=[{title:'Passive question forms',explanation:'x',examples:[['A','B'],['C','D']],shown:2}];const r=savedSnapshot({id:'custom',question:'Kasa mutabakatı',sections,title:'  Kasa – soru kalıpları  ',now:1000});assert.equal(r.title,'Kasa – soru kalıpları');assert.equal(r.titleCustom,true);const next=savedSnapshot({id:r.id,question:r.question+' / Follow-up: neden?',sections,previous:r,now:3000});assert.equal(displayLessonTitle(next),r.title);assert.equal(next.created,1000);assert.equal(originalLessonQuestion(next),r.question);assert.equal(savedSnapshot({id:'empty',question:r.question,sections,title:'  '}).title,'Cash Reconciliation – Question Forms');});
