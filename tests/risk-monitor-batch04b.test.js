import test from 'node:test';
import assert from 'node:assert/strict';
import {departments,newBusinessState,setRating} from '../src/business-catalog.js';
test('ten risk monitoring expressions preserve IDs and ratings with contextual examples',()=>{
 const dept=departments.find(d=>d.id==='risk');
 const terms=['operational','strategic','financial','credit','liquidity','market','reputational','cyber','concentration','regulatory'];
 const tr=['operasyonel riski','stratejik riski','finansal riski','kredi riskini','likidite riskini','piyasa riskini','itibar riskini','siber riski','yoğunlaşma riskini','mevzuat riskini'];
 const examples=new Set(); let state=newBusinessState({});
 assert.equal(dept.words.length,250);
 for(let i=0;i<terms.length;i++){
  const id='risk-monitor-the-'+terms[i]+'-risk';
  const card=dept.words.find(w=>w.id===id);
  assert.ok(card,id); assert.equal(card.tr,tr[i]+' izlemek');
  assert.equal(card.examples.length,3);
  for(const sentence of card.examples){
   assert.ok(sentence.toLowerCase().includes(card.en));
   assert.ok(!examples.has(sentence)); examples.add(sentence);
   assert.doesNotMatch(sentence,/before the meeting|agreed to|discuss the next steps/);
  }
  state=setRating(state,dept,id,50);
  assert.equal(state.ratings[id],50);
 }
 assert.equal(examples.size,30);
});
