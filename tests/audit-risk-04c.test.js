import test from 'node:test';
import assert from 'node:assert/strict';
import {departments} from '../src/business-catalog.js';
const expected = {
  "reduce the operational risk": "operasyonel riski azaltmak",
  "report the operational risk": "operasyonel riski raporlamak",
  "reduce the strategic risk": "stratejik riski azaltmak",
  "report the strategic risk": "stratejik riski raporlamak",
  "reduce the financial risk": "finansal riski azaltmak",
  "report the financial risk": "finansal riski raporlamak",
  "reduce the credit risk": "kredi riskini azaltmak",
  "report the credit risk": "kredi riskini raporlamak",
  "reduce the liquidity risk": "likidite riskini azaltmak",
  "report the liquidity risk": "likidite riskini raporlamak",
  "reduce the market risk": "piyasa riskini azaltmak",
  "report the market risk": "piyasa riskini raporlamak",
  "reduce the reputational risk": "itibar riskini azaltmak",
  "report the reputational risk": "itibar riskini raporlamak",
  "reduce the cyber risk": "siber riski azaltmak",
  "report the cyber risk": "siber riski raporlamak",
  "reduce the concentration risk": "yoğunlaşma riskini azaltmak",
  "report the concentration risk": "yoğunlaşma riskini raporlamak",
  "reduce the regulatory risk": "mevzuat riskini azaltmak",
  "report the regulatory risk": "mevzuat riskini raporlamak"
};
test('04C risk expressions retain stable IDs, natural glosses and distinct contextual examples',()=>{
 const risk=departments.find(d=>d.id==='risk');
 assert.ok(risk);
 const seen=new Set();
 for(const [phrase,tr] of Object.entries(expected)){
  const id='risk-'+phrase.replace(/[^a-z0-9]+/g,'-');
  const matches=risk.words.filter(w=>w.id===id);
  assert.equal(matches.length,1,id);
  const w=matches[0];
  assert.equal(w.en,phrase); assert.equal(w.tr,tr); assert.equal(w.kind,'expression');
  assert.ok(w.definition.trim()); assert.equal(w.examples.length,3,id);
  for(const example of w.examples){
   assert.ok(example.toLowerCase().includes(phrase),id);
   assert.ok(!seen.has(example.toLowerCase()),example); seen.add(example.toLowerCase());
   assert.doesNotMatch(example,/before the meeting|agreed to|discuss the next steps/i);
  }
 }
 assert.equal(seen.size,60);
});
