import test from 'node:test';
import assert from 'node:assert/strict';
import {departments} from '../src/business-catalog.js';
import {applyReviewedCatalogExamples} from '../src/catalog-reviewed-examples.js';
test('all 22 departments retain 250 complete cards and unique IDs',()=>{assert.equal(departments.length,22);const ids=new Set();for(const d of departments){assert.equal(d.words.length,250);for(const w of d.words){assert.ok(!ids.has(w.id));ids.add(w.id);assert.ok(w.en&&w.tr&&w.definition);assert.equal(w.examples.length,3);assert.equal(new Set(w.examples).size,3);assert.ok(w.examples.every(e=>e.toLowerCase().includes(w.en.toLowerCase())))}}assert.equal(ids.size,5500)});
test('reviewed examples are not generic meeting templates',()=>{const audit=departments.find(d=>d.id==='audit').words.find(w=>w.en==='audit charter');assert.match(audit.examples[0],/board approved/);assert.ok(audit.examples.every(e=>!e.includes('before the meeting')));assert.deepEqual(applyReviewedCatalogExamples({words:[{id:'x',en:'unlisted term',examples:['original']}]}).words[0].examples,['original'])});
