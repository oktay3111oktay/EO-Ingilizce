import test from 'node:test';
import assert from 'node:assert/strict';
import {departments,newBusinessState,businessStats} from '../src/business-catalog.js';
test('risk batch 03 preserves IDs, ratings and distinct contextual examples',()=>{
 const dept=departments.find(d=>d.id==='risk');
 const cards=new Map(dept.words.map(w=>[w.id,w]));
 const terms=['operational','strategic','financial','credit','liquidity','market','reputational','cyber','concentration','regulatory'];
 const ids=terms.map(t=>'risk-'+t+'-risk');
 const frames=[];
 for(const t of terms){
  const w=cards.get('risk-'+t+'-risk');
  assert.equal(w?.en,t+' risk');
  assert.equal(w.examples.length,3);
  for(const e of w.examples){
   assert.ok(e.toLowerCase().includes(t+' risk'));
   frames.push(e.toLowerCase().replaceAll(t+' risk','TERM'));
  }
 }
 assert.equal(new Set(frames).size,30);
 assert.match(cards.get('risk-operational-risk').definition,/people.*external events/);
 assert.match(cards.get('risk-credit-risk').definition,/deteriorating in creditworthiness/);
 const state=newBusinessState({ratings:Object.fromEntries(ids.map(id=>[id,100]))});
 assert.equal(businessStats(dept,state).known,10);
 assert.equal(cards.size,250);
 assert.equal(dept.words.length,250);
});
