import test from 'node:test';
import assert from 'node:assert/strict';
import {reviewedCoach,parseCoachSections,parseCoachExamples} from '../src/coach-quick.js';
test('modal comparison is split and reviewed examples are unique',()=>{const r=reviewedCoach('Would have, could have ve should have');assert.equal(r.length,3);for(const s of r){assert.ok(s.examples.length>=8);assert.equal(new Set(s.examples.map(x=>x[0])).size,s.examples.length)}assert.equal(reviewedCoach('should have').length,1)});
test('new examples reject repeats and malformed output',()=>{assert.throws(()=>parseCoachExamples('[["A.","X"],["a","Y"]]',[['A.','X']]));assert.deepEqual(parseCoachExamples('[["B.","B"],["C.","C"]]',[['A.','A']]),[['B.','B'],['C.','C']]);assert.throws(()=>parseCoachSections('[{"title":"x","explanation":"y","examples":[]}]'))});
