// Greedy CTC decoding: collapse consecutive frame IDs BEFORE removing the blank.
// Each vocabulary label is a whole phoneme token, including multicharacter IPA.
export function buildPhonemeVocabulary(vocab,config={},modelConfig={}){
 if(!vocab||typeof vocab!=='object'||Array.isArray(vocab))throw Error('Invalid phoneme vocabulary.');
 const labels=new Map();
 for(const [token,id] of Object.entries(vocab)){
  if(!Number.isInteger(id)||id<0||id>10000||!token||labels.has(id))throw Error('Invalid phoneme vocabulary ID.');
  labels.set(id,token);
 }
 for(const [key,entry] of Object.entries(config.added_tokens_decoder||{})){
  const id=Number(key),token=entry?.content;
  if(!Number.isInteger(id)||id<0||id>10000||typeof token!=='string'||!token)throw Error('Invalid added phoneme token.');
  if(labels.has(id)&&labels.get(id)!==token)throw Error('Conflicting phoneme token.');
  labels.set(id,token);
 }
 const blank=Number.isInteger(modelConfig.pad_token_id)?modelConfig.pad_token_id:vocab[config.pad_token||'[PAD]'];
 if(!Number.isInteger(blank)||labels.get(blank)!==(config.pad_token||'[PAD]'))throw Error('Phoneme blank token mismatch.');
 return {labels,blank,delimiter:config.word_delimiter_token||'|',unknown:config.unk_token||'[UNK]',special:new Set([config.bos_token,config.eos_token,'<s>','</s>',...(config.additional_special_tokens||[])].filter(Boolean))};
}
export function normalizePhonemeAudio(audio){
 if(!(audio instanceof Float32Array)||audio.length<3200||audio.length>128000)throw Error('Expected 0.2–8 seconds of 16 kHz mono audio.');
 let sum=0,sq=0;
 for(const x of audio){if(!Number.isFinite(x))throw Error('Invalid audio sample.');sum+=x;sq+=x*x}
 const mean=sum/audio.length,variance=Math.max(0,sq/audio.length-mean*mean);
 if(Math.sqrt(variance)<0.001)throw Error('No usable speech signal. Speak closer to the microphone.');
 const scale=Math.sqrt(variance+1e-7);
 return Float32Array.from(audio,x=>(x-mean)/scale);
}
export function decodePhonemeLogits(logits,vocabulary){
 const {dims,data}=logits||{}, {labels,blank,delimiter,unknown,special}=vocabulary;
 if(!Array.isArray(dims)||dims.length!==3||dims[0]!==1||!Number.isInteger(dims[1])||!Number.isInteger(dims[2])||dims[1]<1||dims[2]<2||data?.length!==dims[1]*dims[2])throw Error('Unexpected phoneme model output shape.');
 const [_,frames,width]=dims;
 if(blank>=width)throw Error('CTC blank outside model vocabulary.');
 for(let i=0;i<width;i++)if(!labels.has(i))throw Error('Incomplete phoneme vocabulary for model output.');
 const tokens=[],evidence=[];let previous=-1,unknownCount=0;
 for(let t=0;t<frames;t++){
  let best=-1,score=-Infinity;
  for(let k=0;k<width;k++){const s=data[t*width+k];if(Number.isFinite(s)&&s>score){score=s;best=k}}
  if(best<0)throw Error('Invalid acoustic logits.');
  if(best!==previous&&best!==blank){
   const token=labels.get(best);
   if(token===unknown)unknownCount++;
   else if(!special.has(token)){tokens.push(token===delimiter?'|':token);let denom=0;for(let k=0;k<width;k++)denom+=Math.exp(data[t*width+k]-score);evidence.push({token,frame:t,peakPosterior:Math.round(100/denom)})}
  }
  previous=best;
 }
 while(tokens[0]==='|')tokens.shift();
 while(tokens.at(-1)==='|')tokens.pop();
 if(!tokens.length||tokens.every(t=>t==='|'))throw Error('No usable phoneme sequence recognized.');
 return {text:tokens.join(' '),tokens,unknownCount,evidence:evidence.filter(x=>x.token!==delimiter)};
}
