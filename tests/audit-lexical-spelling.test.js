import test from 'node:test';
import assert from 'node:assert/strict';
import {correctLexicalQuestion} from '../src/coach-lexical.js';
test('explicit lexical typo is actually replaced',()=>{
 const r=correctLexicalQuestion('miscondcut ne demek');
 assert.equal(r.question,'misconduct ne demek');
 assert.deepEqual(r.corrections,[{from:'miscondcut',to:'misconduct'}]);
});
test('contextual typo replacement preserves whole word boundaries',()=>{
 const r=correctLexicalQuestion('miscondcut miscondcut',[],{context:'misconduct'});
 assert.equal(r.question,'misconduct misconduct');
});
test('unprompted spelling is not changed',()=>{
 assert.equal(correctLexicalQuestion('miscondcut').question,'miscondcut');
});
