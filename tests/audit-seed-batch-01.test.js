import test from 'node:test';
import assert from 'node:assert/strict';
import {departments,newBusinessState,businessStats} from '../src/business-catalog.js';

test('audit seed terminology corrections preserve persistent card IDs and ratings',()=>{
 const dept=departments.find(d=>d.id==='audit');
 const cards=new Map(dept.words.map(w=>[w.id,w]));
 const expected={
 'audit-misconduct':['misconduct','işyeri kurallarına aykırı davranış; uygunsuz davranış'],
 'audit-remediation':['remediation','düzeltici faaliyetler; eksikliklerin giderilmesi'],
 'audit-chain-of-custody':['chain of custody','delil muhafaza zinciri'],
 'audit-internal-control':['internal control','iç kontrol']
 };
 for(const [id,[en,tr]] of Object.entries(expected)){
  assert.equal(cards.get(id)?.en,en);
  assert.equal(cards.get(id)?.tr,tr);
 }
 assert.match(cards.get('audit-chain-of-custody').definition,/collection, handling, transfer and storage/);
 assert.match(cards.get('audit-internal-control').examples[0],/^Internal control helps ensure/);
 const state=newBusinessState({ratings:Object.fromEntries(Object.keys(expected).map(id=>[id,100]))});
 assert.equal(businessStats(dept,state).known,4);
 assert.equal(dept.words.length,250);
 assert.equal(cards.size,250);
});
