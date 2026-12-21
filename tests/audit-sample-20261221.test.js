import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {departments} from '../src/business-catalog.js';
const report=JSON.parse(readFileSync(new URL('../docs/audit/business-english-2026-12-21-sample.json',import.meta.url),'utf8'));
const digest=w=>createHash('sha256').update(report.seed+'|'+w.id).digest('hex');
const select=(cards,n)=>[...cards].sort((a,b)=>digest(a).localeCompare(digest(b))).slice(0,n).sort((a,b)=>a.rank-b.rank);
const generic=w=>w.kind==='term'?w.examples[0].startsWith('We need to ')&&w.examples[0].endsWith(' before the next meeting.')&&/^The .+ team will .+ this week\.$/.test(w.examples[1])&&w.examples[2].startsWith('Could you ')&&w.examples[2].endsWith(' and share the results?'):w.examples[0]==='Could you '+w.en+' before the meeting?'&&/^The .+ team agreed to .+\.$/.test(w.examples[1])&&w.examples[2]==='We should '+w.en+' and discuss the next steps.';
test('10 percent stratified audit sample is reproducible and all selected IDs/ranks unchanged',()=>{
 assert.equal(report.departments.length,22);let sample=0,failures=0,corrected=0;
 for(const d of departments){
  const detail=report.departments.find(r=>r.department===d.id);
  const chosen=[...select(d.words.slice(0,200),20),...select(d.words.slice(200),5)];
  assert.deepEqual(chosen.map(w=>[w.id,w.rank,w.en]),detail.selections.map(w=>[w.id,w.rank,w.term]));
  for(const w of chosen){sample++;if(generic(w))failures++;if(report.correctedIds.includes(w.id)){corrected++;assert.equal(generic(w),false,w.id)}}
 }
 assert.equal(sample,550);assert.equal(failures,report.remainingSampleTemplateFailures);assert.equal(corrected,report.sampleCardsCorrected);
});
test('all changed example cards retain exact terms and three original, non-template sentences',()=>{
 const cards=departments.flatMap(d=>d.words);assert.equal(cards.length,5500);
 const byId=new Map(cards.map(w=>[w.id,w]));const sentences=new Set();
 for(const id of report.correctedIds){const w=byId.get(id);assert.ok(w,id);assert.equal(generic(w),false,id);
  assert.equal(w.examples.length,3);assert.ok(w.tr);assert.ok(w.definition);
  for(const s of w.examples){assert.ok(s.toLowerCase().includes(w.en.toLowerCase()),id);assert.ok(!sentences.has(s),s);sentences.add(s)}
 }
 assert.equal(sentences.size,report.changedCards*3);
 // Historical 10% audit remains immutable; the expanded audit may reduce the population backlog.
 assert.ok(cards.filter(generic).length<=report.remainingPopulationTemplateMatches);
});
