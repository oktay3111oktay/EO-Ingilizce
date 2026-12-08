import test from 'node:test';
import assert from 'node:assert/strict';
import {coachSpeechSuggestion,coachSpeechReviewSpans,coachSpeechContextSuggestion,coachManualReviewSpans} from '../src/study-ui.js';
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

test('four actual phone tests: detect missing terms and preserve correct ones',()=>{for(const [input,expected,corrected] of [
 ['should have my have ve Master hangi durumlarda kullanılır',['my have','Master'],'should have might have ve must have hangi durumlarda kullanılır'],
 ['present perfect ile Simple Past arasındaki farkı anlamıyorum',[],null],
 ['internet out ile internal Control arasındaki fark nedir',['internet out'],'internal audit ile internal Control arasındaki fark nedir'],
 ['e counto bileti ve respon smity arasındaki farkı açıklar mısın',['e counto bileti','respon smity'],'accountability ve responsibility arasındaki farkı açıklar mısın'],
 ['volt hem ve kultev arasındaki farkı anlamıyorum',['volt hem','kultev'],'would have ve could have arasındaki farkı anlamıyorum']
 ]){assert.deepEqual(coachSpeechReviewSpans(input).map(s=>s.original),expected);assert.equal(coachSpeechContextSuggestion(input),corrected)}});
test('dictionary similarity can flag previously unlisted term; exact spelling is preserved',()=>{assert.equal(coachSpeechContextSuggestion('procuremant ne demek',['procurement']),'procurement ne demek');assert.equal(coachSpeechContextSuggestion('procurement ne demek',['procurement']),null);assert.deepEqual(coachSpeechReviewSpans('elma ve armut arasındaki fark nedir'),[])});

test('all questions in the actual accumulated phone transcript are reviewed independently',()=>{const input='shoult ev Master ve myt have hangi durumlarda kullanılır present perfect ile Simple Past arasındaki farkı anlamıyorum internet Outlet ile internal Control arasındaki fark nedir accounto bilti very sponsibility arasındaki farkı açıklar mısın';const spans=coachSpeechReviewSpans(input);assert.deepEqual(spans.map(x=>input.slice(x.start,x.end)),['shoult ev','Master','myt have','internet Outlet','accounto bilti','very sponsibility']);assert.deepEqual(spans.map(x=>x.suggestion),['should have','must have','might have','internal audit','accountability','responsibility']);});
test('separate microphone recordings keep independent review offsets',()=>{const input='present perfect ile Simple Past arasındaki farkı anlamıyorum\ninternet Outlet ile internal Control arasındaki fark nedir';const spans=coachSpeechReviewSpans(input);assert.deepEqual(spans.map(x=>input.slice(x.start,x.end)),['internet Outlet']);assert.equal(coachSpeechContextSuggestion(input),'present perfect ile Simple Past arasındaki farkı anlamıyorum\ninternal audit ile internal Control arasındaki fark nedir');});

test('manual review flags ambiguous paired terms but exposes no replacements',()=>{const input='Master ve maytap hangi durumlarda kullanılır';const spans=coachManualReviewSpans(input,['master']);assert.deepEqual(spans.map(x=>x.original),['Master','maytap']);assert.ok(spans.every(x=>!('suggestion' in x)));assert.deepEqual(coachManualReviewSpans('Must have ve might have hangi durumlarda kullanılır'),[]);assert.deepEqual(coachManualReviewSpans('Master ne demek',['master']),[])});
