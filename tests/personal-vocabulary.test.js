import test from 'node:test';
import assert from 'node:assert/strict';
import {reviewedPersonalWord,savePersonalWord,findPersonalWord,personalCard,parsePersonalWord,validTerm} from '../src/personal-vocabulary.js';
test('reviewed impartially card is bilingual and duplicate safe',()=>{
 const draft={en:'impartially',department:'audit',...reviewedPersonalWord('impartially'),contexts:[['The investigator assessed the allegation impartially.','Soruşturmacı iddiayı tarafsızca değerlendirdi.']]};
 const first=savePersonalWord({},draft,null,()=> 'personal-test',100);
 const second=savePersonalWord(first,{...draft,en:'IMPARTIALLY',contexts:[['The panel acted impartially.','Heyet tarafsız davrandı.']]},null,()=> 'other',200);
 assert.equal(Object.keys(second).length,1);
 const w=findPersonalWord(second,'Impartially');
 assert.equal(w.added,100);assert.equal(w.updated,200);assert.equal(w.contexts.length,2);assert.equal(w.examples.length,3);
 assert.equal(personalCard(w).examples.length,5);
});
test('catalog ID reused and personal records are independent',()=>{
 const draft={en:'impartially',department:'audit',...reviewedPersonalWord('impartially')};
 const first=savePersonalWord({},draft,'audit-existing',()=> 'new',100);
 assert.ok(first['audit-existing']);assert.equal(personalCard(first['audit-existing'],{rank:9}).rank,9);
 assert.throws(()=>savePersonalWord({}, {...draft,examples:[]},null,()=> 'new'));
 assert.equal(validTerm('on the other hand'),true);assert.equal(validTerm('<script>'),false);
});
test('AI draft requires three translated distinct examples',()=>{
 const source='MEANING: tarafsızca\nDEFINITION: Without bias.\nEXAMPLE: We acted impartially. ||| Tarafsız davrandık.\nEXAMPLE: She decided impartially. ||| Tarafsız karar verdi.\nEXAMPLE: He listened impartially. ||| Tarafsız dinledi.';
 assert.equal(parsePersonalWord(source,'impartially').examples.length,3);
 assert.throws(()=>parsePersonalWord(source.split('\n').slice(0,4).join('\n'),'impartially'));
});
