// MyMemory's documented GET endpoint accepts at most 500 UTF-8 bytes per request.
// No upload, contribution, account, or paid API key is used. Call only after explicit consent.
export function splitTranslationText(text,limit=480){
 const enc=new TextEncoder(),parts=[];let chunk='';
 for(const token of String(text).match(/\s+|[^\s]+/gu)||[]){
  if(enc.encode(chunk+token).length<=limit){chunk+=token;continue}
  if(chunk.trim())parts.push(chunk.trim());chunk='';
  for(const ch of token){if(enc.encode(chunk+ch).length>limit){if(chunk.trim())parts.push(chunk.trim());chunk=''}chunk+=ch}
 }
 if(chunk.trim())parts.push(chunk.trim());return parts;
}
export async function onlineTranslation(lang,text,{signal,fetcher=fetch}={}){
 if(!['tr','en'].includes(lang))throw Error('Unsupported language.');
 const parts=splitTranslationText(text),results=[];
 for(const q of parts){
  const url=new URL('https://api.mymemory.translated.net/get');
  url.searchParams.set('q',q);url.searchParams.set('langpair',lang+'|'+(lang==='tr'?'en':'tr'));
  const r=await fetcher(url.toString(),{signal,credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer'});
  if(!r.ok)throw Error('Online translation unavailable (HTTP '+r.status+').');
  const d=await r.json();
  if(Number(d.responseStatus)!==200||d.quotaFinished===true)throw Error('Online service limit or error: '+String(d.responseDetails||'try again later').slice(0,180));
  const value=d.responseData?.translatedText;
  if(typeof value!=='string'||!value.trim())throw Error('No translation returned.');
  results.push(value.replace(/&(?:amp|lt|gt|quot|apos|#39|#34);/g,x=>({'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&apos;':"'",'&#39;':"'",'&#34;':'"'}[x])));
 }
 return results.join(' ');
}
