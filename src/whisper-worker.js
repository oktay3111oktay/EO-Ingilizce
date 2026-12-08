import {speechSegments} from './audio-study.js?v=113';
// Optional on-device speech-to-text. Never sends audio to a hosted inference API.
const mode=new URL(self.location.href).searchParams.get('mode'),mixed=mode==='mixed'||mode==='mixed-small';
let transcriber=null,loading=null,busy=false;
async function prepare(){
 if(transcriber)return transcriber;
 if(!loading)loading=(async()=>{
  const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1');
  env.allowLocalModels=false;env.useBrowserCache=true;
  // GitHub Pages does not guarantee cross-origin isolation; use a single WASM thread.
  env.backends.onnx.wasm.numThreads=1;
  env.backends.onnx.wasm.proxy=false;
  transcriber=await pipeline('automatic-speech-recognition',(mode==='mixed-small'?'onnx-community/whisper-small':mixed?'onnx-community/whisper-base':'Xenova/whisper-tiny.en'),{
   device:'wasm',dtype:'q8',
   progress_callback:p=>{if(p.status==='progress')self.postMessage({type:'progress',file:String(p.file||''),percent:Number.isFinite(p.progress)?Math.round(p.progress):null});}
  });
  return transcriber;
 })().catch(error=>{loading=null;throw error});
 return loading;
}
self.onmessage=async({data})=>{
 if(busy){self.postMessage({type:'error',id:data?.id,message:'Whisper is busy.'});return}
 busy=true;
 try{
  if(!['prepare','transcribe'].includes(data?.type))throw Error('Unsupported request.');
  if(data.type==='prepare'){await prepare();self.postMessage({type:'ready',id:data.id});return}
  if(!(data.audio instanceof Float32Array)||data.audio.length<1600||data.audio.length>16*16000)throw Error('Expected a short 16 kHz mono recording.');
  const pipe=await prepare();self.postMessage({type:'working',id:data.id});
  // No target sentence or prompt is supplied: the recognition remains independent.
  const result=await pipe(data.audio,{max_new_tokens:128,return_timestamps:false,...(mixed?{task:'transcribe',...(data.coach&&data.fast?{language:'turkish'}:{})}:{})});
  const automatic=String(result?.text||'').trim();
  let text=automatic;
  const alternatives=[];
  // Learning Coach is designed for Turkish questions containing English terms.
  // Turkish conditioning is a separate hypothesis, not a guaranteed correction.
  if(mixed&&data.coach&&!data.fast){
   self.postMessage({type:'working',id:data.id,stage:'Checking Turkish + English…'});
   try{const tr=await pipe(data.audio,{language:'turkish',task:'transcribe',max_new_tokens:128,return_timestamps:false});const candidate=String(tr?.text||'').trim();if(candidate)text=candidate}catch{}
   if(automatic&&automatic.toLowerCase()!==text.toLowerCase())alternatives.push({label:'Automatic language detection',text:automatic});
  }
  if(!text)throw Error('No speech recognized.');
  if(mixed&&!data.fast){
   const add=(label,value)=>{const t=String(value||'').trim();if(t&&t.toLowerCase()!==text.toLowerCase()&&!alternatives.some(x=>x.text.toLowerCase()===t.toLowerCase()))alternatives.push({label,text:t})};
   // Same model, alternative language conditioning. Never automatically replace the independent transcript.
   if(!data.coach){try{const tr=await pipe(data.audio,{language:'turkish',task:'transcribe',max_new_tokens:96,return_timestamps:false});add('Turkish-conditioned',tr.text)}catch{}}
   const segments=speechSegments(data.audio);
   if(segments.length&&(!data.coach||segments.length<=4)){try{if(data.coach)self.postMessage({type:'working',id:data.id,stage:'Checking speech segments…'});const parts=[];for(const segment of segments){const r=await pipe(segment,{task:'transcribe',max_new_tokens:48,return_timestamps:false});if(r.text?.trim())parts.push(r.text.trim())}add('Segmented automatic',parts.join(' '))}catch{}}
  }
  self.postMessage({type:'result',id:data.id,text,alternatives});
 }catch(error){self.postMessage({type:'error',id:data?.id,message:String(error?.message||error)})}
 finally{busy=false}
};
