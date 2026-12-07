import test from 'node:test';
import assert from 'node:assert/strict';
import {buildPhonemeVocabulary,normalizePhonemeAudio,decodePhonemeLogits} from '../src/phoneme-ctc.js';
const vocab=buildPhonemeVocabulary({'[PAD]':0,'ʃ':1,'ɪ':2,'p':3,'i':4,'aɪ':5,'[UNK]':6,'|':7},{pad_token:'[PAD]',unk_token:'[UNK]'}, {pad_token_id:0});
const logits=ids=>({dims:[1,ids.length,8],data:Float32Array.from(ids.flatMap(id=>Array.from({length:8},(_,k)=>k===id?10:-10)))});
test('CTC collapse, blank separation and multicharacter phones',()=>{
 assert.equal(decodePhonemeLogits(logits([0,1,1,0,2,2,3,0]),vocab).text,'ʃ ɪ p');
 assert.equal(decodePhonemeLogits(logits([1,4,4,3]),vocab).text,'ʃ i p');
 assert.equal(decodePhonemeLogits(logits([3,3,0,3,5,5]),vocab).text,'p p aɪ');
 assert.equal(decodePhonemeLogits(logits([0,1,6,3]),vocab).unknownCount,1);
});
test('CTC rejects no usable phones and incompatible labels',()=>{
 assert.throws(()=>decodePhonemeLogits(logits([0,0,6,7]),vocab),/No usable/);
 assert.throws(()=>decodePhonemeLogits({dims:[1,1,9],data:new Float32Array(9)},vocab),/Incomplete/);
 assert.throws(()=>buildPhonemeVocabulary({'[PAD]':0,'x':1},{},{pad_token_id:1}),/blank token mismatch/);
});
test('phoneme audio normalization rejects silence and invalid samples',()=>{
 assert.throws(()=>normalizePhonemeAudio(new Float32Array(4000)),/No usable speech/);
 const audio=Float32Array.from({length:4000},(_,i)=>.15*Math.sin(i/10)+.2);
 const normalized=normalizePhonemeAudio(audio);
 const mean=normalized.reduce((a,b)=>a+b,0)/normalized.length;
 assert.ok(Math.abs(mean)<1e-5);
 assert.ok(Math.abs(normalized.reduce((a,b)=>a+b*b,0)/normalized.length-1)<.001);
 audio[1]=NaN;assert.throws(()=>normalizePhonemeAudio(audio),/Invalid audio/);
});
