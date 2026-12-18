import test from 'node:test';
import assert from 'node:assert/strict';
import {departments} from '../src/business-catalog.js';
const terms=["risk heatmap","risk assessment report","control self-assessment","compliance checklist","delegation matrix","conflict disclosure","incident register","risk treatment plan","compliance calendar","business continuity plan"];
test('04D risk documentation terms preserve IDs and contextual examples',()=>{
 const risk=departments.find(d=>d.id==='risk');
 const seen=new Set();
 for(const term of terms){
 const id='risk-'+term.replace(/[^a-z0-9]+/g,'-');
 const matches=risk.words.filter(w=>w.id===id);
 assert.equal(matches.length,1,id);
 const w=matches[0]; assert.equal(w.en,term); assert.equal(w.kind,'term'); assert.equal(w.examples.length,3);
 for(const e of w.examples){assert.ok(e.toLowerCase().includes(term));assert.ok(!seen.has(e));seen.add(e);}
 }
 assert.equal(seen.size,30);
});
