import {buildPhonemeVocabulary,normalizePhonemeAudio,decodePhonemeLogits} from './phoneme-ctc.js?v=125';
const MODEL='onnx-community/wav2vec2-ljspeech-gruut-ONNX';
const ROOT='https://huggingface.co/'+MODEL+'/resolve/main/';
let engine=null,busy=false;
async function metadata(file){
 const url=ROOT+file;
 let cache;
 try{cache=await caches.open('english-phoneme-metadata-v1');const saved=await cache.match(url);if(saved)return await saved.json()}catch{}
 const response=await fetch(url,{credentials:'omit'});
 if(!response.ok)throw Error('Phoneme metadata unavailable: '+file+' (HTTP '+response.status+')');
 const value=await response.clone().json();
 try{await cache?.put(url,response)}catch{}
 return value;
}
async function prepare(id){
 if(engine)return engine;
 const {AutoModelForCTC,Tensor,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1');
 env.allowLocalModels=false;env.useBrowserCache=true;env.backends.onnx.wasm.numThreads=1;env.backends.onnx.wasm.proxy=false;
 // The repository has vocab.json, but not tokenizer.json. Bypass AutoTokenizer.
 const [vocab,tokenConfig]=await Promise.all([metadata('vocab.json'),metadata('tokenizer_config.json')]);
 const model=await AutoModelForCTC.from_pretrained(MODEL,{device:'wasm',dtype:'q4',progress_callback:p=>{if(p.status==='progress')self.postMessage({type:'progress',id,file:String(p.file||''),percent:Number.isFinite(p.progress)?Math.round(p.progress):null})}});
 try{
  const vocabulary=buildPhonemeVocabulary(vocab,tokenConfig,model.config);
  engine={model,Tensor,vocabulary};
  return engine;
 }catch(e){await model.dispose?.();throw e}
}
self.onmessage=async({data:d})=>{
 if(busy)return self.postMessage({type:'error',id:d?.id,message:'Phoneme model is busy.'});
 busy=true;
 try{
  if(!['prepare','recognize'].includes(d?.type))throw Error('Unsupported request.');
  const samples=d.type==='recognize'?normalizePhonemeAudio(d.audio):null;
  const {model,Tensor,vocabulary}=await prepare(d.id);
  if(d.type==='prepare'){self.postMessage({type:'ready',id:d.id});return}
  const shape=[1,samples.length],input=new Tensor('float32',samples,shape);
  const mask=new Tensor('int64',new BigInt64Array(samples.length).fill(1n),shape);
  let output;
  try{
   // Independent acoustic inference; no expected word or transcript is supplied.
   output=await model({input_values:input,attention_mask:mask});
   const decoded=decodePhonemeLogits(output.logits,vocabulary);
   self.postMessage({type:'result',id:d.id,text:decoded.text.slice(0,1000),unknownCount:decoded.unknownCount,tokens:decoded.tokens,evidence:decoded.evidence});
  }finally{input.dispose?.();mask.dispose?.();output?.logits?.dispose?.()}
 }catch(e){self.postMessage({type:'error',id:d?.id,message:String(e?.message||e)})}
 finally{busy=false}
};
