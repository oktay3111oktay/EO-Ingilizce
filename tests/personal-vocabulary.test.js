import test from 'node:test';
import assert from 'node:assert/strict';
import {reviewedPersonalWord,savePersonalWord,findPersonalWord,personalCard,parsePersonalWord,validTerm,parsePersonalExampleLines,corpusPersonalExamples,cleanPersonalSynonyms} from '../src/personal-vocabulary.js';
test('reviewed impartially card is bilingual and duplicate safe',()=>{
 const draft={en:'impartially',department:'audit',...reviewedPersonalWord('impartially'),contexts:[['The investigator assessed the allegation impartially.','Soruşturmacı iddiayı tarafsızca değerlendirdi.']]};
 const first=savePersonalWord({},draft,null,()=> 'personal-test',100);
 const second=savePersonalWord(first,{...draft,en:'IMPARTIALLY',contexts:[['The panel acted impartially.','Heyet tarafsız davrandı.']]},null,()=> 'other',200);
 assert.equal(Object.keys(second).length,1);
 const w=findPersonalWord(second,'Impartially');
 assert.equal(w.added,100);assert.equal(w.updated,200);assert.equal(w.contexts.length,2);assert.equal(w.examples.length,3);
 assert.equal(personalCard(w).examples.length,4);
 assert.equal(personalCard(w).examples[0],'The panel acted impartially.');
 assert.equal(personalCard(w).additionalPersonalExamples.length,1);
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

test('instruction echo never becomes a personal vocabulary meaning',()=>{
 const raw='MEANING: Turkish meaning; DEFINITION: English definition; TYPE: part of speech\nEXAMPLE: a distinct English sentence using the exact expression ||| accurate Turkish translation';
 const parsed=parsePersonalWord(raw,'maintained',{partial:true});
 assert.equal(parsed.tr,undefined);assert.equal(parsed.definition,undefined);assert.deepEqual(parsed.examples,[]);
 assert.throws(()=>savePersonalWord({}, {en:'maintained',tr:'Turkish meaning; DEFINITION: English definition',department:'audit'},null,()=> 'bad',1,{allowIncomplete:true}));
});
test('maintained has a reviewed bilingual card and old hidden metadata is retained',()=>{
 const row=reviewedPersonalWord('maintained');assert.equal(row.examples.length,3);assert.match(row.tr,/korudu/);assert.ok(row.definition);
 const draft={en:'maintained',department:'audit',...row,partOfSpeech:'Verb',pronunciation:'old',family:'maintain'};
 const old=savePersonalWord({},draft,null,()=> 'personal-maintained',1);
 const next=savePersonalWord(old,{en:'maintained',department:'audit',...row},null,()=> 'other',2);
 assert.equal(next['personal-maintained'].family,'maintain');assert.equal(next['personal-maintained'].partOfSpeech,'Verb');assert.equal(next['personal-maintained'].added,1);
});
test('inline labeled fields are parsed without copying the next label into the meaning',()=>{
 const result=parsePersonalWord('MEANING: korudu; DEFINITION: Kept something in good condition.\nEXAMPLE: We maintained the system. ||| Sistemi koruduk.','maintained',{partial:true});
 assert.equal(result.tr,'korudu');assert.equal(result.definition,'Kept something in good condition.');assert.equal(result.examples.length,1);
});

test('selected original sentence is first and four examples are displayed without duplicates',()=>{
 const row=reviewedPersonalWord('maintained'),original='We maintained the chain of custody for electronic evidence.';
 const draft={en:'maintained',department:'audit',...row,contexts:[[original,'Elektronik delillerin muhafaza zincirini koruduk.']],examples:[[original,''],...row.examples]};
 const saved=savePersonalWord({},draft,null,()=> 'personal-maintained',1);
 const card=personalCard(saved['personal-maintained']);
 assert.equal(card.examples.length,4);assert.equal(card.examples[0],original);assert.equal(new Set(card.examples).size,4);
 assert.equal(card.translations[original],'Elektronik delillerin muhafaza zincirini koruduk.');
});
test('reviewed four-example cards work with and without original context, including duplicate context',()=>{for(const term of ["maintained","examination","handled","misbehaviour","reconciliation","impartially"]){const row=reviewedPersonalWord(term,{minimum:4});assert.equal(row.examples.length,4);const original=row.examples[0];const draft={en:term,department:'audit',...row,contexts:[original]};const saved=savePersonalWord({},draft,null,()=> 'personal-test',1);assert.equal(personalCard(saved['personal-test']).examples.length,4);assert.equal(personalCard(saved['personal-test']).examples[0],original[0]);}});

test('corroborate and corroboration have independent four-example bilingual cards',()=>{
 for(const term of ['corroborate','corroboration','corroborated']){
  const row=reviewedPersonalWord(term,{minimum:4});assert.equal(row.examples.length,4);assert.equal(new Set(row.examples.map(x=>x[0])).size,4);assert.ok(row.examples.every(x=>x[1]));
 }
});
test('numbered English-only output is accepted instead of leaving Examples blank',()=>{
 const rows=parsePersonalExampleLines('1. We corroborate findings with receipts.\n2. Auditors corroborate statements independently.\nEXAMPLE 3: The team must corroborate the allegation. ||| Ekip iddiayı doğrulamalıdır.\nMEANING: Turkish meaning','corroborate');
 assert.equal(rows.length,3);assert.equal(rows[0][1],'');assert.equal(rows[2][1],'Ekip iddiayı doğrulamalıdır.');
});
test('existing catalog examples are recovered for non-headword vocabulary',()=>{
 const rows=corpusPersonalExamples('corroborate',[{id:'audit',words:[{en:'finding',examples:['We corroborate the finding with records.','We corroborate the finding with records!','Auditors corroborate the statement.']}]}],'audit');assert.equal(rows.length,2);
 assert.equal(cleanPersonalSynonyms('Synonyms of corroboration include corroboration, confirmation, verification.','corroboration'),'confirmation, verification');
});
