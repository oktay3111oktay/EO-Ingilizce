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
