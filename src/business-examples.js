// Reviewed examples plus strict structural validation for on-device generation.
const reviewed={
  "root cause": [
    "A faulty scanner turned out to be the root cause of the pricing discrepancies.",
    "Have we established the root cause of the repeated delivery delays?",
    "Unless the root cause is eliminated, these losses will continue.",
    "By tracing the transaction backwards, the auditor uncovered the root cause of the duplicate payment.",
    "The root cause of the stock shortage had been overlooked during the previous investigation."
  ],
  "audit": [
    "An unannounced audit revealed that several refunds had been processed without approval.",
    "Could the audit be completed before the acquisition closes?",
    "The board commissioned an audit after receiving a whistleblower complaint.",
    "If the audit confirms the allegations, management will suspend the supplier.",
    "An external audit is not a substitute for continuous monitoring."
  ],
  "reconciliation": [
    "A reconciliation of the bank statement against the general ledger exposed a duplicate transfer.",
    "Who signed off on yesterday's cash reconciliation?",
    "The supplier dispute remained unresolved until the reconciliation was complete.",
    "Had the reconciliation been performed correctly, the discrepancy would have been detected earlier.",
    "Automating reconciliation has freed the accounting team to investigate unusual transactions."
  ],
  "finding": [
    "One significant finding involved employees sharing administrator credentials.",
    "How should we classify a finding that has no immediate financial impact?",
    "The finding was escalated because it affected every distribution centre.",
    "A finding should distinguish the observed condition from its underlying cause.",
    "Management has challenged the finding but has not provided contradictory evidence."
  ],
  "internal control": [
    "An internal control prevented a cashier from approving their own refund.",
    "Would this internal control still work if the store manager were absent?",
    "The internal control was bypassed by using a colleague's login.",
    "Without an effective internal control, duplicate invoices may go undetected.",
    "We redesigned the internal control to separate ordering from payment approval."
  ],
  "evidence": [
    "Photographs of the damaged pallets were retained as evidence.",
    "What evidence would justify escalating this matter to the board?",
    "The witness statement alone was insufficient evidence of collusion.",
    "Unless new evidence emerges, the investigation cannot establish who authorised the transfer.",
    "Evidence collected from the server contradicted the employee's explanation."
  ],
  "risk assessment": [
    "A risk assessment of the new payment platform revealed exposure to account takeover.",
    "When was the last risk assessment of third-party logistics providers conducted?",
    "The risk assessment must be revised whenever a major system changes.",
    "Had the risk assessment included refrigerated transport, the vulnerability might have been recognised.",
    "Insurance costs are one input to the risk assessment, not its sole purpose."
  ],
  "audit trail": [
    "An intact audit trail allowed us to identify who changed the supplier's bank details.",
    "Can the audit trail distinguish between manual and automated transactions?",
    "The deletion of historical records broke the audit trail.",
    "Without an audit trail, it would be difficult to prove that approval preceded payment.",
    "The new system automatically adds timestamps to the audit trail."
  ],
  "recommendation": [
    "Our recommendation is to restrict access to the refund function.",
    "Which recommendation would deliver the greatest reduction in stock loss?",
    "The committee rejected the recommendation because implementation costs were excessive.",
    "A recommendation should address the cause of a problem rather than its symptoms.",
    "The recommendation has been implemented at three pilot stores."
  ],
  "compliance": [
    "Failure to demonstrate compliance could delay the opening of the new warehouse.",
    "How is compliance with food safety standards verified during transport?",
    "The regulator assessed compliance by inspecting temperature records.",
    "The company cannot claim compliance merely because its policy has been published.",
    "Better access controls have strengthened compliance with data protection requirements."
  ],
  "sampling": [
    "Statistical sampling helped us estimate the error rate across thousands of invoices.",
    "Would stratified sampling be more appropriate for stores with different turnover levels?",
    "Sampling cannot guarantee that every fraudulent transaction will be found.",
    "The auditor increased the sampling coverage after discovering several irregular refunds.",
    "Random sampling reduces the influence of personal judgment when selecting records."
  ],
  "exception": [
    "A payment exceeding the authorised limit was flagged as an exception.",
    "Who is authorised to approve an exception to the purchasing policy?",
    "The system recorded the exception but failed to notify the supervisor.",
    "If an exception becomes routine, the underlying policy may need revision.",
    "Every exception must have a documented justification."
  ],
  "materiality": [
    "A small payment may have qualitative materiality if it involves bribery.",
    "How does materiality affect the number of transactions selected for testing?",
    "The concept of materiality was applied differently to each subsidiary.",
    "Because the error affected a key performance indicator, materiality could not be assessed solely by its monetary value.",
    "The auditor reassessed materiality after obtaining the final revenue figures."
  ],
  "scope": [
    "The scope was extended to include online returns after unusual refund activity emerged.",
    "Does the scope cover franchise stores as well as company-owned outlets?",
    "A clear scope helps prevent duplication between internal and external assurance teams.",
    "The investigation exceeded its original scope when evidence of collusion was discovered.",
    "Had supplier rebates fallen within the scope, we could have examined those contracts."
  ],
  "fieldwork": [
    "During fieldwork, auditors observed how staff handled damaged stock.",
    "Will fieldwork require access to the night shift at the distribution centre?",
    "Remote interviews reduced the time needed for fieldwork.",
    "Fieldwork was suspended until the missing transaction records could be restored.",
    "Before concluding fieldwork, the team resolved outstanding questions with store managers."
  ],
  "action plan": [
    "The action plan assigns responsibility for replacing the defective scanners.",
    "Has the action plan been agreed with the regional directors?",
    "Without measurable milestones, an action plan is difficult to monitor.",
    "The action plan was revised after the supplier missed its first deadline.",
    "Each completed task in the action plan requires supporting evidence."
  ]
};
const key=s=>String(s).toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const words=s=>key(s).split(' ').filter(Boolean);
export function reviewedBusinessExamples(w){return Object.hasOwn(reviewed,w.en.toLowerCase())?reviewed[w.en.toLowerCase()].slice():[]}
export function businessExamplePrompt(w){return 'Write exactly five original, natural English business sentences teaching the exact expression "'+w.en+'". Meaning: '+w.definition+' Context: '+w.department+'. Every sentence must contain the exact expression (case insensitive). Use five substantially different situations and sentence structures, including a question and a conditional if natural. Do not talk about studying, discussing, defining or learning the word itself. Use it in real work situations. Do not copy these existing examples: '+(w.examples||[]).join(' / ')+'. Output only five lines, each starting EXAMPLE: followed by one complete English sentence.'}
export function validatedBusinessExamples(raw,w){
 const term=key(w.en), existing=(w.examples||[]).map(key), used=new Set(existing), out=[];
 const contains=(s,t)=>(' '+s+' ').includes(' '+t+' ');
 const skeleton=s=>(' '+s+' ').replaceAll(' '+term+' ',' ').trim();
 const similar=(a,b)=>{const x=new Set(words(skeleton(a))),y=new Set(words(skeleton(b)));const overlap=[...x].filter(t=>y.has(t)).length;return overlap/Math.max(1,new Set([...x,...y]).size)>=0.75};
 for(const line of String(raw||'').split(/\r?\n/)){
  const s=line.replace(/^\s*(?:EXAMPLE\s*:\s*|\d+[.)]\s*|[-*]\s*)/i,'').trim().replace(/^["“]|["”]$/g,'');
  const k=key(s);
  if(!/^[A-Z0-9]/.test(s)||!/[.?!]$/.test(s)||s.length>260||words(s).length<6||!contains(k,term)||used.has(k)||[...used].some(v=>similar(k,v)))continue;
  if(/\b(?:morning meeting|training session covered|report includes information about|asked a question about|guidance provides examples related to)\b/i.test(s))continue;
  used.add(k);out.push(s);if(out.length===5)break;
 }
 return out;
}
