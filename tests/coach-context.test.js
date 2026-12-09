import test from 'node:test';
import assert from 'node:assert/strict';
import {contextualCoach,explicitCoachMatches,coachConversationContext,coachWantsExplanation,coachExplanationRows} from '../src/coach-context.js';
const q="Kasa mutabakatı yapıldı mı, yapılıyor mu? yapılmış mı, yapılmalı mı? Yapılmamış mı? yapılmış olsaydı, yapılmış olsaydı ne olurdu? gibi soru kalıplarını öğrenmek istiyorum";
const base=contextualCoach(q);
test('exact cash reconciliation questions',()=>{assert.equal(base[0].examples.length,38);assert.ok(base[0].examples.every(x=>x[0].includes('cash reconciliation')));assert.ok(base[0].examples.some(x=>x[0].startsWith('Has ')));});
for(const [q2,title] of [["Peki bunların olumsuzu?","Negative questions"],["Has been ile being arasındaki fark nedir?","Present continuous passive"],["Peki fatura için aynı örnekler?","Passive question forms"],["Yapılmış olsaydı ne olurdu?","Third conditional"],["Should have been ne demek?","Past modal passive"],["Bunların etken hali?","Active vs passive questions"],["Neden been kullanıyoruz?","Present perfect passive"],["Peki ne zaman yapıldı?","Past simple passive"]])test('follow-up: '+q2,()=>assert.ok(contextualCoach(q2,q,base).some(x=>x.title.includes(title))));
test('new topic not hijacked',()=>assert.equal(contextualCoach('Relative clause örnekleri',q,base).length,0));
test('generic tense rejected',()=>assert.equal(explicitCoachMatches(q,[{title:'Past simple'}]).length,0));
test('general question forms',()=>assert.ok(contextualCoach('Soru kalıpları nasıl kurulur?').length));
test('actual context',()=>{const p=coachConversationContext(q,base,'Why been?');assert.ok(p.startsWith('CURRENT QUESTION'));assert.ok(p.includes('cash reconciliation'));});

test('latest follow-up subject stays in context',()=>{const next=contextualCoach('Peki fatura için aynı örnekler?',q,base);const r=contextualCoach('Neden been kullanıyoruz?',q+' / Follow-up: Peki fatura için aynı örnekler?',[...base,...next]);assert.ok(r[0].examples.every(x=>x[0].includes('invoice')));});
test('unrecognized specific topic does not get generic answer',()=>assert.equal(contextualCoach('Sipariş gönderildi mi?').length,0));

test('examples first; only explicit follow-up requests explanations',()=>{for(const q of ['Açıklar mısın?','Neden been kullanıyoruz?','Been ile being arasındaki fark nedir?','Bunları anlatır mısın?']){assert.equal(coachWantsExplanation(q,'follow'),true);assert.equal(coachWantsExplanation(q,'main'),false);}for(const q of ['5 örnek daha ver','Bunların olumsuzu?','Sadece örnekleri yaz, açıklama istemiyorum'])assert.equal(coachWantsExplanation(q,'follow'),false);});
test('bare explanation request reuses previous lesson',()=>{assert.ok(coachExplanationRows('Bunları açıklar mısın?',base).length);assert.equal(coachExplanationRows('Relative clause açıkla',base).length,0);});
