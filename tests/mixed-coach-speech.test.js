import test from 'node:test';
import assert from 'node:assert/strict';
import {coachSpeechSuggestion,coachSpeechReviewSpans} from '../src/study-ui.js';
test('joined and split modal recognition errors',()=>{
 assert.equal(coachSpeechSuggestion('"Vultev" ve "Shultev" arasındaki parka anlamıyorum.'),'"would have" ve "should have" arasındaki farkı anlamıyorum.');
 assert.equal(coachSpeechSuggestion('Vult ev ve şult ev arasındaki farkı anlamıyorum.'),'would have ve should have arasındaki farkı anlamıyorum.');
 assert.equal(coachSpeechSuggestion('Kud hev ve mayt ev nasıl kullanılıyor?'),'could have ve might have nasıl kullanılıyor?');
});
test('other grammar and business topics; do not modify already correct text',()=>{
 assert.equal(coachSpeechSuggestion('prezent pörfekt ve simpl past arasındaki farkı anlat'),'present perfect ve simple past arasındaki farkı anlat');
 assert.equal(coachSpeechSuggestion('internal odit ve internal kontrol nedir?'),'internal audit ve internal control nedir?');
 assert.equal(coachSpeechSuggestion('Would have ve should have arasındaki farkı anlamıyorum.'),null);
 assert.equal(coachSpeechSuggestion('Bugün parka gitmek istiyorum.'),null);
});

test('review spans flag only suspect terms and retain exact original offsets',()=>{const input='Kult ev ve şult ev arasındaki farkı anlamıyorum.';const spans=coachSpeechReviewSpans(input);assert.deepEqual(spans.map(x=>input.slice(x.start,x.end)),['Kult ev','şult ev']);assert.deepEqual(spans.map(x=>x.suggestion),['could have','should have']);assert.deepEqual(coachSpeechReviewSpans('Could have ve should have arasındaki farkı anlamıyorum.'),[]);assert.deepEqual(coachSpeechReviewSpans('Bugün eve gidiyorum.'),[])});

test('reported 0.3.84 phone recognition errors are highlighted',()=>{const text='buld have ve coult ev arasındaki farkı anlamıyorum';const spans=coachSpeechReviewSpans(text);assert.deepEqual(spans.map(x=>text.slice(x.start,x.end)),['buld have','coult ev']);assert.deepEqual(spans.map(x=>x.suggestion),['would have','could have']);assert.equal(coachSpeechSuggestion(text),'would have ve could have arasındaki farkı anlamıyorum');assert.deepEqual(coachSpeechReviewSpans('Would have ve could have arasındaki farkı anlamıyorum'),[])});
