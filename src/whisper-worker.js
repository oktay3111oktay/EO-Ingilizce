// Optional on-device speech-to-text. Never sends audio to a hosted inference API.
const mixed=new URL(self.location.href).searchParams.get('mode')==='mixed';
let transcriber=null,loading=null,busy=false;
async function prepare(){
 if(transcriber)return transcriber;
 if(!loading)loading=(async()=>{
  const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1');
  env.allowLocalModels=false;env.useBrowserCache=true;
  // GitHub Pages does not guarantee cross-origin isolation; use a single WASM thread.
  env.backends.onnx.wasm.numThreads=1;
  env.backends.onnx.wasm.proxy=false;
  transcriber=await pipeline('automatic-speech-recognition',(mixed?'onnx-community/whisper-base':'Xenova/whisper-tiny.en'),{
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
  const pipe=await prepare();
  // No target sentence or prompt is supplied: the recognition remains independent.
  const result=await pipe(data.audio,{max_new_tokens:128,return_timestamps:false,...(mixed?{task:'transcribe'}:{})});
  const text=String(result?.text||'').trim();
  if(!text)throw Error('No speech recognized.');
  self.postMessage({type:'result',id:data.id,text});
 }catch(error){self.postMessage({type:'error',id:data?.id,message:String(error?.message||error)})}
 finally{busy=false}
};
