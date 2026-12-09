import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {contextualCoach,extraContextExamples,completeCoachAlternatives,originalExampleCount,nextExampleVisibility,completeCoachOverview,coachExampleBatchSize} from '../src/coach-context.js';
import {uniqueExamples,parseCoachExamples} from '../src/coach-quick.js';
const question='Kasa mutabakatı yapıldı mı, yapılıyor mu, yapılmış mı, yapılmalı mı, yapılmamış mı, yapılmış olsaydı ne olurdu?';
test('main comparison has both equivalent third conditional forms adjacent',()=>{
 const [summary]=contextualCoach(question);
 const at=summary.examples.findIndex(e=>e[0].startsWith('If '));
 assert.equal(summary.examples.length,38);
 assert.equal(summary.examples[at+1][0],'Had the cash reconciliation been completed, what would have happened?');
 assert.equal(summary.examples[at][1],summary.examples[at+1][1]);
});
test('extra examples cover all 38 forms and change scenario',()=>{
 const [summary]=contextualCoach(question),extra=extraContextExamples(summary);
 assert.equal(extra.length,38);
 assert.ok(extra.every(e=>!e[0].includes('cash reconciliation')));
 assert.ok(new Set(extra.map(e=>e[0])).size===38);
 assert.ok(extra.some(e=>e[0].startsWith('Had ')));
 summary.examples.push(...extra);
 assert.equal(uniqueExamples(extraContextExamples(summary),summary.examples).length,38);
});
test('single pattern has two distinct scenarios, not repeated original subject',()=>{
 for(const card of contextualCoach('Kasa mutabakatı yapılıyor mu ve yapılmış mı?')){
  const extra=extraContextExamples(card);
  assert.equal(extra.length,2,card.title);
  assert.ok(extra.every(e=>!e[0].includes('cash reconciliation')));
  assert.ok(extra[0][0]!==extra[1][0]);
 }
});
test('old saved comparison is upgraded without deleting examples; collapse retained',()=>{
 const [summary]=contextualCoach(question);
 summary.examples=summary.examples.filter(e=>!e[0].startsWith('Had '));
 summary.shown=2; const old=structuredClone(summary.examples);
 const [upgraded]=completeCoachAlternatives([summary]);
 assert.equal(upgraded.examples.length,38);assert.equal(upgraded.shown,2);
 assert.ok(old.every(e=>upgraded.examples.some(x=>x[0]===e[0]&&x[1]===e[1])));
 assert.equal(completeCoachAlternatives([upgraded])[0].examples.length,38);
});
test('older separate third conditional card gains inversion',()=>{
 const rows=contextualCoach('Kasa mutabakatı yapılmış olsaydı ne olurdu?').filter(c=>!c.title.endsWith('inversion'));
 const result=completeCoachAlternatives(rows);assert.ok(result.some(c=>c.title.endsWith('inversion')));
});
test('example controls retain hidden examples, target only one card and no cancel button',()=>{
 const app=readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
 const less=app.slice(app.indexOf('async function quickLess(i)'),app.indexOf('async function quickMore(i)'));
 const more=app.slice(app.indexOf('async function quickMore(i)'),app.indexOf('async function quickSpeak(key)'));
 assert.ok(less.includes('s.shown=nextExampleVisibility(s,false)'));
 assert.ok(!less.includes('s.examples=')&&!less.includes('paintQuick()'));
 assert.ok(more.includes('const next=nextExampleVisibility(s,true)'));
 assert.ok(more.includes('45000'));assert.ok(!more.includes('paintQuick()'));
 assert.ok(!app.includes('quick-more-cancel'));
 assert.equal(parseCoachExamples(JSON.stringify([['A','a'],['B','b'],['C','c']]),[],3).length,3);
});

test('visibility cycles through originals and orange extras without changing the list',()=>{
 const examples=Array.from({length:18},(_,i)=>['Example '+i,'Örnek '+i]);
 const a={examples:[...examples],originalCount:9,shown:18};
 const b={examples:[...examples],originalCount:9,shown:18};
 const step=more=>{const n=nextExampleVisibility(a,more);if(n!==null)a.shown=n;return n};
 assert.equal(step(false),9);assert.equal(step(false),2);
 assert.equal(step(true),9);assert.equal(step(true),18);assert.equal(step(true),null);
 assert.deepEqual(a.examples,examples);assert.equal(b.shown,18);
 assert.equal(originalExampleCount(a),9);
});
test('two original examples need only one collapse step',()=>{
 const s={examples:[['A','a'],['B','b'],['C','c']],originalCount:2,shown:3};
 s.shown=nextExampleVisibility(s,false);assert.equal(s.shown,2);
 assert.equal(nextExampleVisibility(s,true),3);
});
test('legacy comparison restores known original boundary and keeps all added examples',()=>{
 const [s]=contextualCoach(question);const original=s.examples.length;
 s.examples.push(...extraContextExamples(s));s.shown=s.examples.length;
 const [upgraded]=completeCoachAlternatives([s]);assert.equal(upgraded.originalCount,original);
 assert.deepEqual(upgraded.examples,s.examples);assert.equal(upgraded.shown,76);
});
test('orange examples are distinguished in markup and both themes',()=>{
 const app=readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
 const css=readFileSync(new URL('../style.css',import.meta.url),'utf8');
 assert.ok(app.includes("j>=originalExampleCount(s)?' quick-example-extra'"));
 assert.ok(css.includes('.quick-example-extra strong,.quick-example-extra small'));
 assert.ok(css.includes('#f59e42'));assert.ok(css.includes('#a94e0a'));
});

test('main summary has all specific user requested forms and all focused groups',()=>{
 const rows=contextualCoach(question),[main]=rows;
 const list=main.examples.map(e=>e[0]);
 for(const prefix of ['Must ','Can ','Could ','Was the cash reconciliation being','Had the cash reconciliation been completed before','Would we have detected the error if','Would we have detected the error had','Should the cash reconciliation have been','Why ','When ','How ','Where ','By whom '])assert.ok(list.some(e=>e.startsWith(prefix)),prefix);
 assert.equal(rows.length,15);assert.equal(coachExampleBatchSize(main),38);
 const focused=rows.find(s=>s.title.endsWith('— Modal passive'));
 const more=extraContextExamples(focused);assert.equal(more.length,6);assert.ok(more.every(e=>/^(Should|Must|Can|Could|May|Would) .* be /.test(e[0])));
});
test('general multi-topic lessons get a first complete overview without altering focused lists',()=>{
 const rows=[{title:'A',explanation:'A',examples:[['A1','a'],['A2','a']]},{title:'B',explanation:'B',examples:[['B1','b'],['B2','b']]}];
 const out=completeCoachOverview(rows);assert.equal(out[0].examples.length,4);assert.equal(out[0].overview,true);assert.deepEqual(out.slice(1),rows);assert.equal(completeCoachOverview(out).length,3);
});
test('previous nine-original comparison upgrades while preserving orange entries',()=>{
 const [summary]=contextualCoach(question);
 const full=summary.examples;
 const oldIndexes=[1,2,4,8,20,27,28,0,6]; // construct exact legacy prefix by selecting known English forms below
 const prefixes=['Was the cash reconciliation completed yesterday','Is the cash reconciliation being completed now','Has the cash reconciliation been completed yet','Should the cash reconciliation be completed today',"Hasn't the cash reconciliation been completed yet",'If the cash reconciliation had been completed,','Had the cash reconciliation been completed,','Is the cash reconciliation completed regularly','Will the cash reconciliation be completed tomorrow'];
 const old=prefixes.map(p=>full.find(e=>e[0].startsWith(p)));
 assert.ok(old.every(Boolean));const extra=['Has the refund been processed yet?','Para iadesi işleme alınmış mı?'];
 const [upgraded]=completeCoachAlternatives([{...summary,examples:[...old,extra],originalCount:9,shown:10}]);
 assert.equal(upgraded.originalCount,38);assert.deepEqual(upgraded.examples.at(-1),extra);assert.equal(upgraded.shown,39);
});
