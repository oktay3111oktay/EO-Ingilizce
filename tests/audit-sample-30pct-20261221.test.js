import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {departments} from '../src/business-catalog.js';
const read=name=>JSON.parse(readFileSync(new URL('../docs/audit/'+name,import.meta.url),'utf8'));
const previous=read('business-english-2026-12-21-sample.json'),report=read('business-english-2026-12-21-sample-30pct.json');
const digest=w=>createHash('sha256').update(report.seed+'|'+w.id).digest('hex');
const choose=(list,n)=>[...list].sort((a,b)=>digest(a).localeCompare(digest(b))).slice(0,n).sort((a,b)=>a.rank-b.rank);
const generic=w=>w.kind==='term'?w.examples[0].startsWith('We need to ')&&w.examples[0].endsWith(' before the next meeting.')&&/^The .+ team will .+ this week\.$/.test(w.examples[1])&&w.examples[2].startsWith('Could you ')&&w.examples[2].endsWith(' and share the results?'):w.examples[0]==='Could you '+w.en+' before the meeting?'&&/^The .+ team agreed to .+\.$/.test(w.examples[1])&&w.examples[2]==='We should '+w.en+' and discuss the next steps.';
test('30% nested sample is reproducible: 60 core and 15 extra for all 22 departments, no previous sample removed',()=>{
 assert.equal(report.seed,previous.seed);assert.equal(report.departments.length,22);const ids=new Set();let oldCount=0,fail=0,corrected=0,newFixed=0;
 for(const d of departments){
  const old=previous.departments.find(x=>x.department===d.id),detail=report.departments.find(x=>x.department===d.id);
  const selections=[...choose(d.words.slice(0,200),60),...choose(d.words.slice(200),15)];
  const previousIds=new Set(old.selections.map(x=>x.id));
  assert.deepEqual(selections.map(w=>[w.id,w.rank,w.en]),detail.selections.map(w=>[w.id,w.rank,w.term]));
  assert.equal(selections.length,75);assert.equal(selections.filter(w=>w.rank<=200).length,60);assert.equal(selections.filter(w=>w.rank>200).length,15);
  assert.equal(selections.filter(w=>previousIds.has(w.id)).length,25);
  for(const w of selections){assert.ok(!ids.has(w.id));ids.add(w.id);if(previousIds.has(w.id))oldCount++;if(generic(w))fail++;
    if(report.correctedIds.includes(w.id)){corrected++;assert.equal(generic(w),false,w.id)}
    if(report.newCorrectionIds.includes(w.id)){newFixed++;assert.ok(!previousIds.has(w.id));assert.ok(!w.tr.includes(':'));assert.equal(w.examples.length,3);assert.ok(w.definition);for(const s of w.examples)assert.ok(s.toLowerCase().includes(w.en.toLowerCase()),w.id)}
  }
  assert.equal(selections.filter(generic).length,detail.remainingTemplateFailures);
  assert.equal(selections.filter(w=>report.newCorrectionIds.includes(w.id)).length,1);
 }
 assert.equal(ids.size,1650);assert.equal(oldCount,550);assert.equal(ids.size-oldCount,1100);assert.equal(fail,report.remainingSampleTemplateFailures);assert.equal(corrected,report.correctedSampleCards);assert.equal(newFixed,22);
});
test('expanded-audit 95 corrected cards have distinct exact-headword examples and population count is reproducible',()=>{
 const cards=departments.flatMap(d=>d.words);const map=new Map(cards.map(w=>[w.id,w]));const seen=new Set();assert.equal(map.size,5500);assert.equal(report.correctedIds.length,95);
 for(const id of report.correctedIds){const w=map.get(id);assert.ok(w);assert.equal(generic(w),false,id);for(const s of w.examples){assert.ok(!seen.has(s),s);seen.add(s);assert.ok(s.toLowerCase().includes(w.en.toLowerCase()),id)}}
 assert.equal(seen.size,285);assert.equal(cards.filter(generic).length,report.remainingPopulationTemplateMatches);
});
