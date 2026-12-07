// Local Marian translation. Model weights downloaded from Hugging Face; text stays on device.
let pipe=null,direction='',busy=false;
const models={tr:'Xenova/opus-mt-tr-en',en:'onnx-community/opus-mt-tc-big-en-tr'};
self.onmessage=async({data:d})=>{
 if(busy){self.postMessage({id:d.id,type:'error',message:'Translator busy'});return}
 busy=true;
 try{
  if(!Object.hasOwn(models,d.lang)||typeof d.text!=='string'||!d.text.trim()||d.text.length>1000)throw Error('Invalid translation input.');
  if(!pipe||direction!==d.lang){
   self.postMessage({type:'loading',id:d.id});
   if(pipe){await pipe.dispose();pipe=null;direction=''}
   const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1');
   env.allowLocalModels=false;env.useBrowserCache=true;env.backends.onnx.wasm.numThreads=1;env.backends.onnx.wasm.proxy=false;
   pipe=await pipeline('translation',models[d.lang],{device:'wasm',dtype:'q8',progress_callback:p=>{if(p.status==='progress')self.postMessage({type:'progress',id:d.id,file:p.file,percent:Number.isFinite(p.progress)?Math.round(p.progress):null})}});
   direction=d.lang;
  }
  self.postMessage({id:d.id,type:'working'});
  const out=await pipe(d.text,{max_new_tokens:Math.min(384,Math.max(24,Math.ceil(d.text.length*.8)+16)),num_beams:1});
  const text=String(out?.[0]?.translation_text||'').trim();
  if(!text)throw Error('No translation returned.');
  self.postMessage({id:d.id,type:'result',text});
 }catch(e){self.postMessage({id:d.id,type:'error',message:String(e?.message||e)})}
 finally{busy=false}
};
