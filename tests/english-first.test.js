import test from 'node:test';import assert from 'node:assert/strict';import {englishDefinition,canApprove,makeQuestion} from '../src/core.js';
const c={id:'x',en:'entail',tr:'',status:'approved',examples:[{en:'The job entails travel.'}]};
test('English-only approval and definition',()=>{assert.ok(canApprove(c));assert.match(englishDefinition(c).text,/necessary/);assert.equal(makeQuestion(c,'definition',[]).answer,'entail');assert.equal(makeQuestion(c,'meaning',[]),null)});
test('English dictation and no fabricated definition',()=>{assert.equal(makeQuestion(c,'listening-en',[]).answer,'entail');assert.equal(englishDefinition({en:'unknown-xyz'}),null);assert.equal(makeQuestion({...c,status:'pending'},'definition',[]),null)});
test('user definition takes precedence',()=>{assert.equal(englishDefinition({en:'risk',definition:'A custom definition.'}).text,'A custom definition.')});
