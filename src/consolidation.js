export function consolidationKey(s){return String(s??'').normalize('NFKC').replace(/[’‘]/g,"'").toLowerCase().replace(/[-‐‑–—]/g,' ').replace(/\s+/g,' ').trim()}

export function consolidationExamples(c){
 const ex=Array.isArray(c.examples)?c.examples.filter(x=>x&&typeof x.en==='string'&&x.en.trim()).map(x=>({...x,en:x.en.trim(),tr:String(x.tr??'').trim(),alternative:String(x.alternative??'').trim()})):[];
 if(typeof c.example==='string'&&c.example.trim())ex.push({en:c.example.trim(),tr:String(c.exampleTr??'').trim(),alternative:'',provenance:'legacy'});
 return ex;
}

export function consolidationExampleKey(e){return JSON.stringify([String(e.en??'').trim(),String(e.tr??'').trim(),String(e.alternative??'').trim()])}

export function consolidationUniqueExamples(examples){
 const m=new Map(),rank={source:4,'AI-corrected':3,'AI-added':2,legacy:1};
 for(const e of examples){const k=consolidationExampleKey(e),old=m.get(k);if(!old||(rank[e.provenance]||0)>(rank[old.provenance]||0))m.set(k,e)}
 return [...m.values()];
}

export function consolidationHistorical(members,current){
 const seen=new Set(current.map(consolidationExampleKey)),out=[];
 for(const c of members){
  let audit=c.contentAudit,visited=new Set();
  while(audit&&typeof audit==='object'&&!visited.has(audit)){
   visited.add(audit);
   const p=audit.previous;
   if(p&&consolidationKey(p.en)===consolidationKey(c.en))for(const e of consolidationExamples(p)){const k=consolidationExampleKey(e);if(!seen.has(k)){seen.add(k);out.push({...e,originCardId:c.id,originSourceId:c.sourceId,previousAuditAt:audit.appliedAt??null})}}
   audit=audit.previousAudit;
  }
 }
 return out;
}

export function consolidationEligibleGroups(state,groups){
 const attempts=new Set((state.attempts||[]).map(x=>x.cardId)),draft=new Set((state.auditDraft?.rows||[]).map(x=>x.id));
 return groups.filter(([,g])=>g.length>1&&new Set(g.map(c=>consolidationKey(c.en))).size===1&&g.every(c=>c.status==='pending'&&!c.consolidation&&!c.consolidatedInto&&!c.approvedAt&&!c.learning&&!Object.keys(c.review||{}).length&&!attempts.has(c.id)&&!draft.has(c.id)&&String(c.tr||'').trim()&&String(c.definition||'').trim()));
}

export function consolidationBuild(members,now){
 const primary=members.slice().sort((a,b)=>Number(!!b.structured)-Number(!!a.structured)||consolidationExamples(b).length-consolidationExamples(a).length||String(a.id).localeCompare(String(b.id)))[0];
 const others=members.filter(c=>c.id!==primary.id);
 const examples=consolidationUniqueExamples(members.flatMap(consolidationExamples));
 const distinct=k=>[...new Set(members.map(c=>String(c[k]??'').trim()).filter(Boolean))];
 const joined=k=>distinct(k).join(' | ');
 const historical=consolidationHistorical(members,examples);
 const merged={...primary,tr:joined('tr'),definition:joined('definition'),pos:joined('pos'),syn:joined('syn'),ant:joined('ant'),examples,example:'',exampleTr:'',definitionSource:'Birleştirilmiş kaynak kartlarının tanımları',level:distinct('level').length===1?distinct('level')[0]:'',warning:'Birleştirilmiş ifade: farklı anlamlar, örnekler ve kaynaklar ayrı ayrı korunur. Kullanıcı onayı bekleniyor.'};
 const metadata={version:1,at:now,memberIds:members.map(c=>c.id),sourceIds:[...new Set(members.map(c=>c.sourceId))],headwords:distinct('en'),primaryBefore:primary,historicalExamples:historical,originalExampleCount:members.reduce((n,c)=>n+consolidationExamples(c).length,0)};
 const archived=others.map(c=>({...c,status:'archived',consolidatedInto:primary.id,consolidatedAt:now,consolidatedPreviousStatus:c.status}));
 return {primaryId:primary.id,merged,metadata,archived};
}
