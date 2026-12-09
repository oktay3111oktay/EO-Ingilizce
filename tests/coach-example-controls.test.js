import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {contextualCoach,extraContextExamples,completeCoachAlternatives} from '../src/coach-context.js';
import {uniqueExamples,parseCoachExamples} from '../src/coach-quick.js';
const question='Kasa mutabakatı yapıldı mı, yapılıyor mu, yapılmış mı, yapılmalı mı, yapılmamış mı, yapılmış olsaydı ne olurdu?';
test('main comparison has both equivalent third conditional forms adjacent',()=>{
 const [summary]=contextualCoach(question);
 const at=summary.examples.findIndex(e=>e[0].startsWith('If '));
 assert.equal(summary.examples.length,9);
 assert.equal(summary.examples[at+1][0],'Had the cash reconciliation been completed, what would have happened?');
 assert.equal(summary.examples[at][1],summary.examples[at+1][1]);
});
test('extra examples cover all nine forms and change scenario',()=>{
 const [summary]=contextualCoach(question),extra=extraContextExamples(summary);
 assert.equal(extra.length,9);
 assert.ok(extra.every(e=>!e[0].includes('cash reconciliation')));
 assert.equal(new Set(extra.map(e=>e[0].match(/the ([a-z ]+?)(?= (?:been|being|had|be|checked|approved|signed|completed|resolved|delivered|investigated|updated|repaired|processed|reviewed|sent))/i)?.[1])).size,9);
 assert.ok(extra.some(e=>e[0].startsWith('Had ')));
 summary.examples.push(...extra);
 assert.equal(uniqueExamples(extraContextExamples(summary),summary.examples).length,9);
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
 assert.equal(upgraded.examples.length,9);assert.equal(upgraded.shown,2);
 assert.ok(old.every(e=>upgraded.examples.some(x=>x[0]===e[0]&&x[1]===e[1])));
 assert.equal(completeCoachAlternatives([upgraded])[0].examples.length,9);
});
test('older separate third conditional card gains inversion',()=>{
 const rows=contextualCoach('Kasa mutabakatı yapılmış olsaydı ne olurdu?').filter(c=>!c.title.endsWith('inversion'));
 const result=completeCoachAlternatives(rows);assert.ok(result.some(c=>c.title.endsWith('inversion')));
});
test('example controls retain hidden examples, target only one card and no cancel button',()=>{
 const app=readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
 const less=app.slice(app.indexOf('async function quickLess(i)'),app.indexOf('async function quickMore(i)'));
 const more=app.slice(app.indexOf('async function quickMore(i)'),app.indexOf('async function quickSpeak(key)'));
 assert.ok(less.includes('s.shown=Math.min(2,s.examples.length)'));
 assert.ok(!less.includes('s.examples=')&&!less.includes('paintQuick()'));
 assert.ok(more.includes('if(s.shown<s.examples.length){s.shown=s.examples.length'));
 assert.ok(more.includes('45000'));assert.ok(!more.includes('paintQuick()'));
 assert.ok(!app.includes('quick-more-cancel'));
 assert.equal(parseCoachExamples(JSON.stringify([['A','a'],['B','b'],['C','c']]),[],3).length,3);
});
