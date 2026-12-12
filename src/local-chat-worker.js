const MODEL='onnx-community/SmolLM2-360M-Instruct-ONNX';
let generator=null,busy=false,backend='wasm';
async function prepareOnce(id,forceCPU=false){
 if(generator)return generator;
 self.postMessage({type:'status',id,stage:'library',message:'Loading AI library…'});
 const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1');
 env.allowLocalModels=false;env.useBrowserCache=true;env.backends.onnx.wasm.numThreads=1;env.backends.onnx.wasm.proxy=false;
 const progress_callback=p=>{if(p.status==='progress')self.postMessage({type:'progress',id,file:String(p.file||''),percent:Number.isFinite(p.progress)?Math.round(p.progress):null})};
 if(!forceCPU&&globalThis.navigator?.gpu){
  try{const adapter=await navigator.gpu.requestAdapter();if(adapter){self.postMessage({type:'status',id,stage:'initialize',message:'Starting GPU acceleration…'});generator=await pipeline('text-generation',MODEL,{device:'webgpu',dtype:'q4',progress_callback});backend='webgpu'}}catch(e){self.postMessage({type:'status',id,message:'GPU unavailable · using CPU'})}
 }
 if(!generator){backend='wasm';self.postMessage({type:'status',id,stage:'initialize',message:'Starting CPU model…'});generator=await pipeline('text-generation',MODEL,{device:'wasm',dtype:'q4',progress_callback})}
 return generator;
}
async function prepare(id,forceCPU=false){try{return await prepareOnce(id,forceCPU)}catch(e){if(!/network|fetch|download|load|connection|offline/i.test(String(e?.message||e)))throw e;generator=null;self.postMessage({type:'status',id,message:'AI model connection interrupted · retrying…'});await new Promise(r=>setTimeout(r,800));return await prepareOnce(id,forceCPU)}}
self.onmessage=async({data:d})=>{
 if(busy)return self.postMessage({type:'error',id:d?.id,message:'Local AI is busy.'});
 busy=true;
 try{
  if(!['prepare','reply','coach'].includes(d?.type))throw Error('Unsupported request.');
  if(d.type==='prepare'){await prepare(d.id,d.forceCPU===true);self.postMessage({type:'ready',id:d.id,backend});return}
  const messages=d.messages;
  if(!Array.isArray(messages)||messages.length<2||messages.length>9||messages[0]?.role!=='system'||messages.at(-1)?.role!=='user'||messages.some(m=>!['system','user','assistant'].includes(m.role)||typeof m.content!=='string'||m.content.length>(d.type==='coach'?3500:1200)))throw Error('Invalid conversation.');
  const pipe=await prepare(d.id,d.forceCPU===true);
  self.postMessage({type:'status',id:d.id,stage:'generate',message:'Model ready · preparing your answer…'});
  const output=await pipe(messages,{max_new_tokens:d.type==='coach'?600:64,do_sample:false,return_full_text:false,repetition_penalty:1.1});
  const generated=output?.[0]?.generated_text;
  const text=typeof generated==='string'?generated:Array.isArray(generated)&&generated.at(-1)?.role==='assistant'?generated.at(-1)?.content:'';
  if(typeof text!=='string'||!text.trim())throw Error('No reply generated.');
  self.postMessage({type:'result',id:d.id,text:text.trim().slice(0,d.type==='coach'?10000:1200)});
 }catch(e){self.postMessage({type:'error',id:d?.id,message:String(e?.message||e)})}
 finally{busy=false}
};
