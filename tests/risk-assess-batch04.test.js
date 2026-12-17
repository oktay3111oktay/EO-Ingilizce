import test from 'node:test';
import assert from 'node:assert/strict';
import {departments,newBusinessState,setRating} from '../src/business-catalog.js';
test('ten risk assessment expressions retain identity, rank and ratings with natural translations',()=>{
 const dept=departments.find(d=>d.id==='risk');
 assert.equal(dept.words.length,250);
 const terms=['operational','strategic','financial','credit','liquidity','market','reputational','cyber','concentration','regulatory'];
 const translations=['operasyonel riski','stratejik riski','finansal riski','kredi riskini','likidite riskini','piyasa riskini','itibar riskini','siber riski','yoğunlaşma riskini','mevzuat riskini'];
 let state=newBusinessState({});
 const examples=new Set();
 for(let i=0;i<terms.length;i++){
  const id='risk-assess-the-'+terms[i]+'-risk';
  const card=dept.words.find(w=>w.id===id);
  assert.ok(card,id);
  assert.equal(card.rank,72+i);
  assert.equal(card.tr,translations[i]+' değerlendirmek');
  assert.equal(card.examples.length,3);
  for(const sentence of card.examples){
   assert.ok(sentence.toLowerCase().includes(card.en));
   assert.ok(!examples.has(sentence));
   examples.add(sentence);
   assert.doesNotMatch(sentence,/before the meeting|agreed to|discuss the next steps/);
  }
  state=setRating(state,dept,id,50);
 }
 assert.equal(examples.size,30);
 assert.equal(Object.keys(state.ratings).length,10);
 for(const term of terms) assert.equal(state.ratings['risk-assess-the-'+term+'-risk'],50);
});
