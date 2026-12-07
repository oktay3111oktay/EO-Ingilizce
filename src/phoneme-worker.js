const MODEL='onnx-community/wav2vec2-ljspeech-gruut-ONNX';
let recognizer=null,busy=false;
async function prepare(id){
 if(recognizer)return recognizer;
 const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1');
 env.allowLocalModels=false;env.useBrowserCache=true;env.backends.onnx.wasm.numThreads=1;env.backends.onnx.wasm.proxy=false;
 recognizer=await pipeline('automatic-speech-recognition',MODEL,{device:'wasm',dtype:'q4',progress_callback:p=>{if(p.status==='progress')self.postMessage({type:'progress',id,file:String(p.file||''),percent:Number.isFinite(p.progress)?Math.round(p.progress):null})}});
 return recognizer;
}
self.onmessage=async({data:d})=>{
 if(busy)return self.postMessage({type:'error',id:d?.id,message:'Phoneme model is busy.'});
 busy=true;
 try{
  if(!['prepare','recognize'].includes(d?.type))throw Error('Unsupported request.');
  if(d.type==='recognize'&&(!(d.audio instanceof Float32Array)||d.audio.length<3200||d.audio.length>8*16000))throw Error('Expected 0.2–8 seconds of 16 kHz mono audio.');
  const pipe=await prepare(d.id);
  if(d.type==='prepare'){self.postMessage({type:'ready',id:d.id});return}
  // No expected word is passed into the acoustic model.
  const result=await pipe(d.audio);
  const text=String(result?.text||'').trim();
  if(!text||!text.replace(/\[PAD\]|\[UNK\]|<\/?s>|[|\s]/g,''))throw Error('No usable phoneme sequence recognized.');
  self.postMessage({type:'result',id:d.id,text:text.slice(0,1000)});
 }catch(e){self.postMessage({type:'error',id:d?.id,message:String(e?.message||e)})}
 finally{busy=false}
};
