import test from 'node:test';
import assert from 'node:assert/strict';
import {correctLexicalQuestion,lexicalCoach} from '../src/coach-lexical.js';
test('explicit lexical typo is corrected and original Turkish/casing remains',()=>{
 assert.deepEqual(correctLexicalQuestion('Miscondcut ne demek? Türkçe açıklar mısın?'),{question:'Misconduct ne demek? Türkçe açıklar mısın?',corrections:[{from:'miscondcut',to:'misconduct'}]});
 assert.equal(correctLexicalQuestion('MISCONDCUT, lütfen açıkla.',[],{context:'misconduct'}).question,'MISCONDUCT, lütfen açıkla.');
 assert.equal(correctLexicalQuestion('miscondcut miscondcut',[],{context:'misconduct'}).question,'misconduct misconduct');
 assert.equal(correctLexicalQuestion('miscondcut').question,'miscondcut');
});
test('no phantom corrections when folded text differs from original',()=>{
 const question='mıscondcut ne demek';
 assert.deepEqual(correctLexicalQuestion(question),{question,corrections:[]});
});
test('misspelling still reaches reviewed comparison lesson',()=>{
 assert.equal(lexicalCoach('miscondcut ile misbehaviour arasındaki fark nedir?')[0]?.title,'misconduct vs misbehaviour');
});
