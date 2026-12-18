import {part1} from './business-expansion-1.js?v=128';
import {part2} from './business-expansion-2.js?v=127';
import {part3} from './business-expansion-3.js?v=127';
import {part4} from './business-expansion-4.js?v=127';
const groups={...part1,...part2,...part3,...part4};
// Shared professional terms are intentionally repeated across relevant departments.
const common=[
['document','status report|durum raporu|Document describing the current state of work\nmeeting agenda|toplantı gündemi|List of matters for a meeting\napproval record|onay kaydı|Document recording a decision to approve\nprocedure manual|prosedür kılavuzu|Written instructions for performing activities'],
['plan','action plan|aksiyon planı|Set of tasks with owners and deadlines\nwork schedule|iş takvimi|Planned timing of work activities\nresource plan|kaynak planı|Plan for allocating people and other resources\nimplementation plan|uygulama planı|Steps for putting a decision into practice'],
['metric','operating cost|işletme maliyeti|Cost of running an activity or operation\nperformance indicator|performans göstergesi|Measure used to assess results\ncompletion rate|tamamlanma oranı|Proportion of planned work completed\nprocessing time|işlem süresi|Time needed to complete an operation'],
['process','process improvement|süreç iyileştirme|Enhancing how work is performed\nquality review|kalite incelemesi|Evaluation of work against quality expectations\nstaff training|personel eğitimi|Developing employee knowledge and skills\nprogress monitoring|ilerleme izleme|Tracking progress against planned work']
];
// Patterns create separately labelled, practical verb–noun expressions, not extra independent headwords.
const actions={
 document:[['review','İncelemek','examine the content of'],['prepare','Hazırlamak','create or assemble'],['verify','Doğrulamak','check the accuracy of'],['update','Güncellemek','bring information up to date in']],
 plan:[['review','Gözden geçirmek','evaluate the suitability of'],['prepare','Hazırlamak','draw up'],['update','Güncellemek','revise'],['implement','Uygulamak','put into practice']],
 process:[['review','Gözden geçirmek','examine how the organisation carries out'],['document','Dokümante etmek','record how the organisation carries out'],['improve','İyileştirmek','make more effective'],['evaluate','Değerlendirmek','assess the performance of']],
 metric:[['track','Takip etmek','follow changes in'],['analyse','Analiz etmek','examine the meaning and patterns of'],['compare','Karşılaştırmak','compare across periods or groups'],['report','Raporlamak','communicate results relating to']],
 risk:[['assess','Değerlendirmek','evaluate the likelihood or consequences of'],['monitor','İzlemek','keep track of'],['reduce','Azaltmak','lower the exposure associated with'],['report','Raporlamak','communicate information about']],
 issue:[['identify','Tespit etmek','recognise or locate'],['investigate','İncelemek; soruşturmak','establish the facts or causes of'],['address','Ele almak','take appropriate action regarding'],['report','Bildirmek','communicate the occurrence of']],
 asset:[['inspect','Muayene etmek','examine the condition of'],['check','Kontrol etmek','check the condition or suitability of'],['maintain','Bakımını yapmak','keep in suitable working condition'],['replace','Değiştirmek','substitute a new item for']],
 system:[['configure','Yapılandırmak','set up the settings of'],['test','Test etmek','check the functionality of'],['monitor','İzlemek','observe the performance of'],['update','Güncellemek','bring the software or settings up to date for']],
 goods:[['inspect','Muayene etmek','examine the condition of'],['track','Takip etmek','follow the location or status of'],['handle','Elleçlemek','manage the physical handling of'],['check','Kontrol etmek','verify the condition or details of']],
 transaction:[['record','Kaydetmek','enter in the appropriate records'],['verify','Doğrulamak','check the correctness of'],['review','İncelemek','examine the details of'],['reconcile','Mutabakatını yapmak','compare against supporting records']]
};
const lower=s=>s[0].toLowerCase()+s.slice(1);
const noArticle=/^(?:risk-based auditing|continuous auditing|fraud detection|data validation|inventory verification|reperformance|employee engagement|talent acquisition|workforce planning|succession planning|payroll processing|employee development|grievance handling|financial reporting|budgeting|cash management|credit control|cost allocation|asset valuation|variance analysis|capital planning|freight forwarding|import compliance|lubrication|calibration|fault diagnosis|condition monitoring|overheating|corrosion|shoplifting|employee theft|collusion|retaliation|negligence|infringement|non-compliance|cross-contamination|microbial contamination|allergen cross-contact|sanitation|pest control|cross-selling|upselling|lead generation|packing|putaway|cross-docking|remarketing|content marketing|brand positioning|headcount|reach|throughput|latency|working capital|gross profit|net profit|operating profit|EBITDA|customer churn|organic traffic|sales growth|stock availability|inventory accuracy)$/i;
const object=en=>noArticle.test(en)?en:'the '+en;
const slug=en=>en.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
const decap=s=>/^[A-Z]{2,}/.test(s)?s:lower(s);
const reviewedRiskAssess = {
  "assess the operational risk": {
    "tr": "operasyonel riski değerlendirmek",
    "examples": [
      "Assess the operational risk of running the warehouse with one loading dock closed.",
      "Before outsourcing deliveries, assess the operational risk of losing direct control over dispatch.",
      "Assess the operational risk associated with manual stock adjustments."
    ]
  },
  "assess the strategic risk": {
    "tr": "stratejik riski değerlendirmek",
    "examples": [
      "Assess the strategic risk of entering a market dominated by discount retailers.",
      "The board asked management to assess the strategic risk of relying on a single sales channel.",
      "Assess the strategic risk before committing capital to the new store format."
    ]
  },
  "assess the financial risk": {
    "tr": "finansal riski değerlendirmek",
    "examples": [
      "Assess the financial risk of funding the expansion with short-term debt.",
      "Use cash-flow forecasts to assess the financial risk of the proposed acquisition.",
      "Assess the financial risk if supplier costs rise faster than retail prices."
    ]
  },
  "assess the credit risk": {
    "tr": "kredi riskini değerlendirmek",
    "examples": [
      "Assess the credit risk before extending payment terms to a new wholesale customer.",
      "Use the customer's payment history to assess the credit risk of the proposed limit.",
      "Assess the credit risk of receivables concentrated in financially distressed customers."
    ]
  },
  "assess the liquidity risk": {
    "tr": "likidite riskini değerlendirmek",
    "examples": [
      "Assess the liquidity risk before scheduling large seasonal inventory purchases.",
      "Treasury must assess the liquidity risk under a scenario of delayed customer payments.",
      "Assess the liquidity risk of refinancing debt during a period of restricted bank lending."
    ]
  },
  "assess the market risk": {
    "tr": "piyasa riskini değerlendirmek",
    "examples": [
      "Assess the market risk of unhedged foreign-currency purchase commitments.",
      "Use sensitivity analysis to assess the market risk of the bond portfolio.",
      "Assess the market risk arising from changes in commodity prices."
    ]
  },
  "assess the reputational risk": {
    "tr": "itibar riskini değerlendirmek",
    "examples": [
      "Assess the reputational risk before renewing a contract with a supplier accused of labour violations.",
      "The communications team must assess the reputational risk of a delayed product recall.",
      "Assess the reputational risk of publishing an unsupported sustainability claim."
    ]
  },
  "assess the cyber risk": {
    "tr": "siber riski değerlendirmek",
    "examples": [
      "Assess the cyber risk before connecting the new payment terminal to the store network.",
      "Review vendor access privileges to assess the cyber risk of remote maintenance.",
      "Assess the cyber risk of retaining customer data in an unsupported system."
    ]
  },
  "assess the concentration risk": {
    "tr": "yoğunlaşma riskini değerlendirmek",
    "examples": [
      "Assess the concentration risk of sourcing most private-label products from one manufacturer.",
      "Treasury should assess the concentration risk of holding cash with a single bank.",
      "Assess the concentration risk created by dependence on one distribution centre."
    ]
  },
  "assess the regulatory risk": {
    "tr": "mevzuat riskini değerlendirmek",
    "examples": [
      "Assess the regulatory risk before launching a promotion involving customer data.",
      "Legal counsel must assess the regulatory risk of the proposed cross-border sales model.",
      "Assess the regulatory risk of selling products with outdated mandatory labels."
    ]
  },
  "monitor the operational risk": {
    "tr": "operasyonel riski izlemek",
    "examples": [
      "Monitor the operational risk by tracking checkout outages across stores.",
      "Monitor the operational risk of understaffed night shifts using incident reports.",
      "Monitor the operational risk during the migration to a new warehouse system."
    ]
  },
  "monitor the strategic risk": {
    "tr": "stratejik riski izlemek",
    "examples": [
      "Monitor the strategic risk of the expansion through quarterly market-share reviews.",
      "Monitor the strategic risk posed by changing customer preferences.",
      "Monitor the strategic risk of the acquisition against its integration milestones."
    ]
  },
  "monitor the financial risk": {
    "tr": "finansal riski izlemek",
    "examples": [
      "Monitor the financial risk of the investment by reviewing debt covenants.",
      "Monitor the financial risk arising from declining gross margins.",
      "Monitor the financial risk of the expansion against its approved budget."
    ]
  },
  "monitor the credit risk": {
    "tr": "kredi riskini izlemek",
    "examples": [
      "Monitor the credit risk of wholesale customers using overdue receivables reports.",
      "Monitor the credit risk of counterparties after a rating downgrade.",
      "Monitor the credit risk by reviewing utilisation of approved customer limits."
    ]
  },
  "monitor the liquidity risk": {
    "tr": "likidite riskini izlemek",
    "examples": [
      "Monitor the liquidity risk through daily cash-flow projections.",
      "Monitor the liquidity risk as seasonal supplier payments fall due.",
      "Monitor the liquidity risk by checking available committed credit facilities."
    ]
  },
  "monitor the market risk": {
    "tr": "piyasa riskini izlemek",
    "examples": [
      "Monitor the market risk of foreign-currency positions against treasury limits.",
      "Monitor the market risk of the bond portfolio as interest rates change.",
      "Monitor the market risk associated with commodity price volatility."
    ]
  },
  "monitor the reputational risk": {
    "tr": "itibar riskini izlemek",
    "examples": [
      "Monitor the reputational risk following a product recall by reviewing customer complaints.",
      "Monitor the reputational risk of supplier misconduct through independent audit findings.",
      "Monitor the reputational risk of misleading advertising by tracking regulatory complaints."
    ]
  },
  "monitor the cyber risk": {
    "tr": "siber riski izlemek",
    "examples": [
      "Monitor the cyber risk of remote access through security alerts.",
      "Monitor the cyber risk of unsupported software using vulnerability reports.",
      "Monitor the cyber risk of payment systems by reviewing suspicious login activity."
    ]
  },
  "monitor the concentration risk": {
    "tr": "yoğunlaşma riskini izlemek",
    "examples": [
      "Monitor the concentration risk by tracking the share of purchases from the largest supplier.",
      "Monitor the concentration risk of bank deposits against counterparty limits.",
      "Monitor the concentration risk of revenue generated by a single customer."
    ]
  },
  "monitor the regulatory risk": {
    "tr": "mevzuat riskini izlemek",
    "examples": [
      "Monitor the regulatory risk of product labelling by tracking legislative changes.",
      "Monitor the regulatory risk of cross-border sales through local compliance reviews.",
      "Monitor the regulatory risk of personal data processing by reviewing enforcement decisions."
    ]
  },
  "reduce the operational risk": {
    "tr": "operasyonel riski azaltmak",
    "examples": [
      "Cross-train cashiers to reduce the operational risk of unexpected absences.",
      "Install redundant network links to reduce the operational risk of checkout failures.",
      "Separate stock adjustment duties to reduce the operational risk of manual errors."
    ]
  },
  "report the operational risk": {
    "tr": "operasyonel riski raporlamak",
    "examples": [
      "Report the operational risk of repeated conveyor failures to the warehouse director.",
      "Report the operational risk identified during the disaster recovery exercise.",
      "Report the operational risk associated with inadequate shift coverage in the monthly dashboard."
    ]
  },
  "reduce the strategic risk": {
    "tr": "stratejik riski azaltmak",
    "examples": [
      "Pilot the new store format to reduce the strategic risk of nationwide expansion.",
      "Diversify sales channels to reduce the strategic risk of dependence on marketplaces.",
      "Use staged investment commitments to reduce the strategic risk of entering an unfamiliar market."
    ]
  },
  "report the strategic risk": {
    "tr": "stratejik riski raporlamak",
    "examples": [
      "Report the strategic risk of declining market share to the board.",
      "Report the strategic risk of a competitor's acquisition in the annual planning review.",
      "Report the strategic risk arising from a failed integration milestone to the steering committee."
    ]
  },
  "reduce the financial risk": {
    "tr": "finansal riski azaltmak",
    "examples": [
      "Renegotiate fixed costs to reduce the financial risk of falling sales.",
      "Phase capital expenditure to reduce the financial risk of the expansion.",
      "Maintain adequate insurance to reduce the financial risk of major property damage."
    ]
  },
  "report the financial risk": {
    "tr": "finansal riski raporlamak",
    "examples": [
      "Report the financial risk of a projected covenant breach to the CFO.",
      "Report the financial risk associated with rising supplier costs in the budget review.",
      "Report the financial risk of an uninsured loss to the audit committee."
    ]
  },
  "reduce the credit risk": {
    "tr": "kredi riskini azaltmak",
    "examples": [
      "Require collateral to reduce the credit risk of a large customer exposure.",
      "Set customer credit limits to reduce the credit risk of wholesale sales.",
      "Obtain a bank guarantee to reduce the credit risk of deferred payment terms."
    ]
  },
  "report the credit risk": {
    "tr": "kredi riskini raporlamak",
    "examples": [
      "Report the credit risk of a deteriorating receivables portfolio to the credit committee.",
      "Report the credit risk arising from a customer's insolvency to finance.",
      "Report the credit risk of an overdue counterparty exposure in the monthly risk report."
    ]
  },
  "reduce the liquidity risk": {
    "tr": "likidite riskini azaltmak",
    "examples": [
      "Arrange a committed credit line to reduce the liquidity risk of seasonal purchases.",
      "Stagger supplier payments to reduce the liquidity risk of clustered maturities.",
      "Maintain a cash reserve to reduce the liquidity risk of delayed collections."
    ]
  },
  "report the liquidity risk": {
    "tr": "likidite riskini raporlamak",
    "examples": [
      "Report the liquidity risk revealed by the cash-flow stress test to treasury.",
      "Report the liquidity risk of a funding shortfall before the next debt maturity.",
      "Report the liquidity risk arising from restricted cash balances to the finance director."
    ]
  },
  "reduce the market risk": {
    "tr": "piyasa riskini azaltmak",
    "examples": [
      "Use currency forwards to reduce the market risk of foreign-currency purchase commitments.",
      "Shorten bond duration to reduce the market risk of rising interest rates.",
      "Hedge commodity exposures to reduce the market risk of volatile input prices."
    ]
  },
  "report the market risk": {
    "tr": "piyasa riskini raporlamak",
    "examples": [
      "Report the market risk of unhedged currency positions to the treasury committee.",
      "Report the market risk of the bond portfolio after the interest-rate shock.",
      "Report the market risk associated with commodity derivatives against approved limits."
    ]
  },
  "reduce the reputational risk": {
    "tr": "itibar riskini azaltmak",
    "examples": [
      "Verify sustainability claims to reduce the reputational risk of misleading advertising.",
      "Respond promptly to complaints to reduce the reputational risk of poor service.",
      "Publish accurate recall notices to reduce the reputational risk of withholding safety information."
    ]
  },
  "report the reputational risk": {
    "tr": "itibar riskini raporlamak",
    "examples": [
      "Report the reputational risk of adverse media coverage to communications.",
      "Report the reputational risk arising from supplier labour violations to the ethics committee.",
      "Report the reputational risk of unresolved customer complaints in the executive briefing."
    ]
  },
  "reduce the cyber risk": {
    "tr": "siber riski azaltmak",
    "examples": [
      "Require multifactor authentication to reduce the cyber risk of stolen credentials.",
      "Patch exposed servers to reduce the cyber risk of known vulnerabilities.",
      "Segment payment networks to reduce the cyber risk of lateral movement."
    ]
  },
  "report the cyber risk": {
    "tr": "siber riski raporlamak",
    "examples": [
      "Report the cyber risk of unsupported software to the security officer.",
      "Report the cyber risk identified in the penetration test to the system owner.",
      "Report the cyber risk of excessive vendor privileges to the risk committee."
    ]
  },
  "reduce the concentration risk": {
    "tr": "yoğunlaşma riskini azaltmak",
    "examples": [
      "Qualify alternative suppliers to reduce the concentration risk of single-source purchasing.",
      "Spread deposits across approved banks to reduce the concentration risk of treasury balances.",
      "Develop new customer segments to reduce the concentration risk of revenue dependence."
    ]
  },
  "report the concentration risk": {
    "tr": "yoğunlaşma riskini raporlamak",
    "examples": [
      "Report the concentration risk of relying on one distribution centre to operations.",
      "Report the concentration risk of deposits exceeding a counterparty limit to treasury.",
      "Report the concentration risk of sales to the largest customer in the portfolio review."
    ]
  },
  "reduce the regulatory risk": {
    "tr": "mevzuat riskini azaltmak",
    "examples": [
      "Review mandatory labels before printing to reduce the regulatory risk of product launches.",
      "Train staff on data retention rules to reduce the regulatory risk of unlawful processing.",
      "Obtain legal clearance to reduce the regulatory risk of cross-border promotions."
    ]
  },
  "report the regulatory risk": {
    "tr": "mevzuat riskini raporlamak",
    "examples": [
      "Report the regulatory risk of outdated product labels to compliance.",
      "Report the regulatory risk arising from new packaging requirements to procurement.",
      "Report the regulatory risk of an overdue licence renewal to the legal department."
    ]
  }
};
function buildTerm(dept,type,en,tr,definition){
 const a=actions[type],obj=object(en),team=dept.name.replace(/\s*\([^)]*\)/g,'')+' team';
 const phrases=a.map(([verb])=>verb+' '+obj);
 const noun={en,tr,definition:definition.replace(/[.]$/,'')+'.',photoQuery:en,kind:'term',examples:[
  'We need to '+phrases[0]+' before the next meeting.',
  'The '+team+' will '+phrases[1]+' this week.',
  'Could you '+phrases[2]+' and share the results?'
 ]};
 const expressions=a.map(([verb,turkish,meaning],i)=>({
  en:phrases[i],tr:turkish+': '+tr,definition:'To '+meaning+' '+obj+'.',photoQuery:en,kind:'expression',baseTerm:en,examples:[
   'Could you '+phrases[i]+' before the meeting?',
   'The '+team+' agreed to '+phrases[i]+'.',
   'We should '+phrases[i]+' and discuss the next steps.'
  ]
 }));
 if(dept.id==='risk' && type==='risk') for(const expression of expressions){
  const reviewed=reviewedRiskAssess[expression.en];
  if(reviewed) Object.assign(expression,reviewed);
 }
 return {noun,expressions};
}
export function expandDepartment(dept){
 const starter=dept.words.map(w=>({...w,kind:'term'})),concepts=[];
 for(const [type,raw] of [...(groups[dept.id]||[]),...common]){
  for(const line of raw.split('\n')){
   const [en,tr,definition]=line.split('|');
   if(!en||!tr||!definition||!actions[type])throw Error('Invalid vocabulary expansion: '+dept.id+' '+line);
   concepts.push(buildTerm(dept,type,en,tr,definition));
  }
 }
 const seen=new Set(starter.map(w=>w.id)),out=[...starter];
 const append=w=>{
  const id=dept.id+'-'+slug(w.en);if(seen.has(id))return;
  seen.add(id);out.push({...w,id,rank:out.length+1,department:dept.id});
 };
 // Learn the specialist and shared headwords before the associated expressions.
 concepts.forEach(c=>append(c.noun));
 for(let i=0;i<4;i++)for(const c of concepts)append(c.expressions[i]);
 if(out.length<250)throw Error('Incomplete vocabulary expansion: '+dept.id+' '+out.length);
 return {...dept,words:out.slice(0,250)};
}
