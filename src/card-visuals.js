export function validateCardVisual(input){
 if(!input||typeof input!=='object'||!['photo','illustration','icon'].includes(input.kind))return null;
 const description=typeof input.description==='string'?input.description.trim():'',source=typeof input.source==='string'?input.source.trim():'';
 if(!description||description.length>500||!source||source.length>500)return null;
 if(input.encoding==='raster'){
  if(typeof input.data!=='string'||input.data.length>800000||!/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(input.data))return null;
  return {kind:input.kind,encoding:'raster',description,source,data:input.data};
 }
 if(input.encoding!=='shapes'||input.kind==='photo'||!Array.isArray(input.shapes)||input.shapes.length<2||input.shapes.length>100)return null;
 const fields={circle:['cx','cy','r'],ellipse:['cx','cy','rx','ry'],rect:['x','y','width','height'],line:['x1','y1','x2','y2'],path:[]};
 const shapes=[];
 for(const s of input.shapes){
  if(!s||!Object.hasOwn(fields,s.type))return null;
  const out={type:s.type};
  for(const k of fields[s.type]){if(typeof s[k]!=='number'||!Number.isFinite(s[k])||s[k]<-640||s[k]>1280||(['r','rx','ry','width','height'].includes(k)&&s[k]<0))return null;out[k]=s[k]}
  if(s.type==='rect'&&s.rx!=null){if(typeof s.rx!=='number'||!Number.isFinite(s.rx)||s.rx<0||s.rx>100)return null;out.rx=s.rx}
  if(s.type==='path'){if(typeof s.d!=='string'||s.d.length>2200||!/^[MmLlHhVvCcSsQqTtAaZz0-9.,+\-\s]+$/.test(s.d)||!/^[Mm]/.test(s.d.trim()))return null;out.d=s.d}
  for(const k of ['fill','stroke']){if(s[k]!=null){if(typeof s[k]!=='string'||! /^(?:none|#[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?)$/.test(s[k]))return null;out[k]=s[k]}}
  if(s.strokeWidth!=null){if(typeof s.strokeWidth!=='number'||!Number.isFinite(s.strokeWidth)||s.strokeWidth<0||s.strokeWidth>12)return null;out.strokeWidth=s.strokeWidth}
  shapes.push(out);
 }
 return {kind:input.kind,encoding:'shapes',description,source,shapes};
}

export function visualCardSignature(c){return {id:c.id,en:String(c.en??''),tr:String(c.tr??''),definition:String(c.definition??''),pos:String(c.pos??'')}}

export function cardVisualFor(state,c){const entry=state.cardVisuals?.[c.id];if(!entry||entry.headword!==String(c.en??''))return null;return validateCardVisual(entry.visual)}

export function visualMarkup(visual,escape){const v=validateCardVisual(visual);if(!v)return '';if(v.encoding==='raster')return '<img loading="lazy" decoding="async" src="'+escape(v.data)+'" alt="'+escape(v.description)+'">';const shapes=v.shapes.map(s=>{const {type,...rest}=s;const attrs=Object.entries(rest).map(([k,val])=> (k==='strokeWidth'?'stroke-width':k)+'="'+escape(val)+'"').join(' ');return '<'+type+' '+attrs+'/>'}).join('');return '<svg role="img" aria-label="'+escape(v.description)+'" viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg">'+shapes+'</svg>'}

export function needsPhoto(v){return !v||v.kind!=='photo'||v.encoding!=='raster'}
export function photoUpgradeAllowed(previous,incoming){return !!incoming&&(!previous||(needsPhoto(previous)&&incoming.kind==='photo'&&incoming.encoding==='raster'))}
export function commonsPhotoCandidate(page){
 const i=page?.imageinfo?.[0],m=i?.extmetadata||{},v=k=>String(m[k]?.value||'');
 if(!i||!['image/jpeg','image/png','image/webp'].includes(i.mime))return null;
 const license=v('LicenseShortName'),author=v('Artist').replace(/<[^>]*>/g,'').trim();
 if(!/^(?:CC BY(?:-SA)? [1-4]\.0|CC0|Public domain)$/i.test(license)||(!author&&/^CC BY/i.test(license)))return null;
 const thumb=String(i.thumburl||''),source=String(i.descriptionurl||'');
 if(!/^https:\/\/upload\.wikimedia\.org\/[^\s]+$/.test(thumb)||!/^https:\/\/commons\.wikimedia\.org\/[^\s]+$/.test(source))return null;
 const title=String(page.title||'').replace(/^File:/,'');
 if(!title||/\b(?:illustration|drawing|diagram|cartoon|icon|logo|painting|render|generated)\b/i.test(title))return null;
 const credit=[author||'Public domain / CC0',license,source,v('LicenseUrl'),'Resized JPEG copy'].filter(Boolean).join(' · ');
 if(credit.length>500)return null;
 return {title,thumb,source,license,credit};
}

const photoStopWords=new Set('a an the to of in on at for with and or by from as is are was were person people photo photos photograph photographs image images real life showing'.split(' '));
function photoTerms(s){return [...new Set(String(s||'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(t=>t.length>2&&!photoStopWords.has(t)).map(t=>t.replace(/(?:ies)$/,'y').replace(/s$/,'')))]}
export function photoSearchQueries(query){
 const q=String(query||'').trim();
 if(!q)return [];
 const custom={
  'shareholders annual general meeting':['shareholders meeting','annual shareholders meeting','stockholders meeting'],
  'community stakeholders public consultation':['community consultation meeting','public consultation meeting','stakeholder meeting']
 };
 return [...new Set([...(custom[q.toLowerCase()]||[q]),q])].slice(0,3);
}
export function photoRelevance(query,title,tags=[]){
 const keys=photoTerms(query),name=photoTerms(title),all=new Set([...name,...photoTerms(tags.join(' '))]);
 if(!keys.length)return 0;
 const hit=keys.filter(t=>all.has(t)).length,heading=keys.filter(t=>name.includes(t)).length;
 if(hit<Math.min(keys.length,Math.max(2,Math.ceil(keys.length*.55))))return 0;
 if(!heading&&hit!==keys.length)return 0;
 return hit/keys.length+heading/keys.length;
}
const notPhoto=/\b(?:illustration|drawing|diagram|cartoon|icon|logo|painting|render|generated|infographic|chart|map|schematic|sketch|poster|screenshot|vector|schema|schéma)\b/i;
export function openversePhotoCandidate(row,query){
 if(row?.category!=='photograph'||row.mature!==false||!['by','by-sa','cc0','pdm'].includes(row.license))return null;
 const title=String(row.title||'').trim(),creator=String(row.creator||'').trim(),source=String(row.foreign_landing_url||''),licenseURL=String(row.license_url||'');
 const thumb=String(row.thumbnail||'');
 if(!title||notPhoto.test(title)||!/^https:\/\/api\.openverse\.org\/v1\/images\/[a-f0-9-]+\/thumb\/?(?:\?.*)?$/i.test(thumb)||!/^https:\/\/[^\s]+$/.test(source)||!/^https:\/\/creativecommons\.org\//.test(licenseURL)||(/^by/.test(row.license)&&!creator))return null;
 const tags=(Array.isArray(row.tags)?row.tags:[]).map(t=>String(t?.name||''));
 const score=photoRelevance(query,title,tags);if(!score)return null;
 const license=(row.license==='pdm'?'Public domain':row.license==='cc0'?'CC0':'CC '+row.license.toUpperCase())+' '+String(row.license_version||'');
 const credit=[creator||'Public domain / CC0',license.trim(),source,licenseURL,'Resized JPEG copy'].join(' · ');
 if(credit.length>500)return null;
 return {title,thumb,source,license:license.trim(),credit,score,tags,provider:'Openverse'};
}

export function photoMeaningMatches(headword,originalQuery,candidate){
 const head=String(headword||'').trim().toLowerCase(),title=String(candidate?.title||''),tags=Array.isArray(candidate?.tags)?candidate.tags:[],words=new Set(photoTerms([title,...tags].join(' ')));
 if(head==='shareholder'||head==='shareholders')return (words.has('shareholder')||words.has('stockholder'))&&(words.has('meeting')||words.has('vote')||words.has('voting')||words.has('assembly'));
 if(head==='stakeholder'||head==='stakeholders')return words.has('stakeholder')||(words.has('consultation')&&(words.has('public')||words.has('community')));
 return photoRelevance(originalQuery,title,tags)>0;
}
export function diversePhotoCandidates(rows,limit=8){
 const titles=new Set(),urls=new Set(),result=[];
 for(const v of [...rows].sort((a,b)=>b.score-a.score)){
  const key=String(v.title||'').toLowerCase().replace(/\.(jpg|jpeg|png|webp)$/i,'').replace(/\s+/g,' ').trim();
  if(!key||titles.has(key)||urls.has(v.thumb))continue;
  titles.add(key);urls.add(v.thumb);result.push(v);
  if(result.length>=limit)break;
 }
 return result;
}
export function reviewedPhotoTitles(headword,query){
 const word=String(headword||'').trim().toLowerCase(),q=String(query||'').trim().toLowerCase();
 if(word==='shareholder'&&q==='shareholders annual general meeting')return ['File:Alice and Jim Walton attend shareholders meeting (full).jpg','File:Berkshire Hathaway 2007 Shareholders Meeting.jpg'];
 if(word==='stakeholder'&&q==='community stakeholders public consultation')return ['File:Picture of stakeholders attending an RCE meeting.JPG'];
 return [];
}

export function businessPhotoIdentity(photo){
 const source=String(photo?.credit||photo?.source||'').match(/https?:\/\/[^\s·]+/i)?.[0]||'';
 let canonical=source.toLowerCase().replace(/\/$/,'');
 try{const u=new URL(source);canonical=u.hostname.toLowerCase()+decodeURIComponent(u.pathname).replace(/_/g,' ').toLowerCase().replace(/\/$/,'')}catch{}
 const title=String(photo?.title||photo?.description||'').toLowerCase().replace(/\.(jpg|jpeg|png|webp)$/i,'').replace(/[_\s]+/g,' ').trim();
 return [canonical&&'source:'+canonical,title&&'title:'+title].filter(Boolean);
}
export function unseenBusinessPhotos(rows,rejected=[]){
 const blocked=new Set(rejected);return diversePhotoCandidates(rows.filter(v=>!businessPhotoIdentity(v).some(k=>blocked.has(k))),12);
}

const photoSceneWords=new Set('photo image photograph picture file jpg jpeg png webp edited cropped crop copy version resized original the a an of at in and for with'.split(' '));
function photoSceneTokens(title){return [...new Set(String(title||'').toLowerCase().replace(/\d+/g,' ').replace(/[^a-z ]/g,' ').split(/\s+/).filter(x=>x.length>2&&!photoSceneWords.has(x)))]}
export function similarBusinessPhoto(a,b){
 if(businessPhotoIdentity(a).some(k=>businessPhotoIdentity(b).includes(k)))return true;
 const x=photoSceneTokens(a.title||a.description),y=photoSceneTokens(b.title||b.description),overlap=x.filter(k=>y.includes(k)).length;
 if(overlap>=2&&overlap/Math.min(x.length,y.length)>=.8)return true;
 const h=a.hash,k=b.hash;
 if(typeof h==='string'&&typeof k==='string'&&h.length===64&&k.length===64&&h.split('').filter((v,i)=>v!==k[i]).length<=10)return true;
 return false;
}
export function distinctBusinessPhotoSet(rows,previous=[],limit=4){
 const result=[];
 for(const candidate of rows){
  if([...previous,...result].some(old=>similarBusinessPhoto(old,candidate)))continue;
  result.push(candidate);if(result.length>=limit)break;
 }
 return result;
}
export function businessPhotoSearchScenes(w){
 const key=String(w.en||'').toLowerCase(),base=String(w.photoQuery||'').trim();
 const scenes={
  compliance:['compliance','regulatory compliance','compliance checklist','legal documents','workplace safety inspection','policy document','quality inspection','business regulation'],
  recommendation:['business consultation','business meeting','action plan','business report','office teamwork','project planning','consultant presentation','checklist'],
  'audit trail':['transaction receipts','accounting ledger records','computer audit log','document filing records'],
  accountability:['employee reporting results','manager performance review','signed responsibility document','team project review'],
  'internal audit':['auditor reviewing documents','warehouse inventory inspection','financial records audit','audit team meeting']
 };
 return [...new Set([...(scenes[key]||[]),...photoSearchQueries(base),key].filter(Boolean))].slice(0,10);
}

export function businessPhotoChoiceCount(width,height){return width<=600||height<650?2:4}
export function businessPhotoQueryRound(w,round){
 const all=businessPhotoSearchScenes(w),base=String(w.photoQuery||'').trim(),terms=base.toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(t=>t.length>2&&!photoStopWords.has(t));
 const broader=terms.length>2?[terms.slice(0,2).join(' '),terms.slice(-2).join(' ')]:[];
 const queries=[...new Set([...all,...broader,base].filter(Boolean))];
 const start=(round*3)%queries.length;
 return [...queries.slice(start),...queries.slice(0,start)].slice(0,3);
}

export function stockPhotoSearchLinks(word){
 const q=encodeURIComponent(String(word||'').trim());
 return [{name:'Pexels',url:'https://www.pexels.com/search/'+q+'/'},{name:'Pixabay',url:'https://pixabay.com/photos/search/'+q+'/'},{name:'Unsplash',url:'https://unsplash.com/s/photos/'+q.replace(/%20/g,'-')}];
}
export function pexelsBusinessPhoto(row,query){
 const thumb=String(row?.src?.medium||row?.src?.small||''),source=String(row?.url||''),author=String(row?.photographer||'').trim(),profile=String(row?.photographer_url||'');
 if(!/^https:\/\/images\.pexels\.com\//i.test(thumb)||!/^https:\/\/www\.pexels\.com\/photo\//i.test(source)||!author||!/^https:\/\/www\.pexels\.com\/@/i.test(profile))return null;
 const title=String(row.alt||query).trim().slice(0,300),credit=[author,'Pexels',source,profile,'https://www.pexels.com/license/','Resized JPEG copy'].join(' · ');
 if(!title||credit.length>500)return null;
 return {title,thumb,source,credit,license:'Pexels License',provider:'Pexels',photographer:author,profile,score:2+photoRelevance(query,title),scene:query};
}
