import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {contextualCoach,extraContextExamples} from '../src/coach-context.js';
import {uniqueExamples} from '../src/coach-quick.js';

test('passive cards have distinct reviewed extra examples with the original subject',()=>{
 const cards=contextualCoach('Kasa mutabakatı yapılıyor mu ve yapılmış mı?');
 assert.ok(cards.length>=2);
 for(const card of cards){
  const extras=uniqueExamples(extraContextExamples(card),card.examples);
  assert.ok(extras.length>=4,card.title);
  assert.ok(extras.every(e=>e[0].includes('the cash reconciliation')&&e[1].startsWith('Kasa mutabakatı')));
 }
});
test('third conditional includes equivalent inversion and new examples',()=>{
 const cards=contextualCoach('Kasa mutabakatı yapılmış olsaydı ne olurdu?');
 const normal=cards.find(c=>c.title.endsWith('— Third conditional'));
 const inverted=cards.find(c=>c.title.endsWith('— Third conditional inversion'));
 assert.ok(normal&&inverted);
 assert.equal(inverted.examples[0][0],'Had the cash reconciliation been completed, what would have happened?');
 assert.equal(inverted.examples[0][1],normal.examples[0][1]);
 assert.equal(uniqueExamples(extraContextExamples(inverted),inverted.examples).length,4);
});
test('example buttons use targeted card rendering and keep stored examples',()=>{
 const app=readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
 const less=app.slice(app.indexOf('async function quickLess(i)'),app.indexOf('async function quickMore(i)'));
 const more=app.slice(app.indexOf('async function quickMore(i)'),app.indexOf('async function quickSpeak(key)'));
 assert.match(less,/s\.shown=Math\.min\(2,s\.examples\.length\)/);
 assert.doesNotMatch(less,/s\.examples\s*=|paintQuick\(\)/);
 assert.match(more,/if\(s\.shown<s\.examples\.length\)\{s\.shown=s\.examples\.length/);
 assert.match(more,/45000/);
 assert.doesNotMatch(more,/paintQuick\(\)/);
});
