import {part1} from './business-expansion-1.js?v=120';
import {part2} from './business-expansion-2.js?v=120';
import {part3} from './business-expansion-3.js?v=120';
import {part4} from './business-expansion-4.js?v=120';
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
