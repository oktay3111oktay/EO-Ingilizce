import test from 'node:test';
import assert from 'node:assert/strict';
import {coachSpeechSuggestion} from '../src/study-ui.js';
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
