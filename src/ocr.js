// OCR runs in a sandboxed frame, not in the application data origin.
export function createOCR(onProgress=()=>{}){
 let frame=null,ready=null,pending=null;
 function close(){if(pending){clearTimeout(pending.timer);pending.reject(Error('OCR işlemi durduruldu'));pending=null}if(frame)frame.remove();frame=null;ready=null;window.removeEventListener('message',receive)}
 function receive(e){if(!frame||e.source!==frame.contentWindow||e.data?.channel!=='eo-ocr-v1'||!pending)return;const d=e.data;
 if(d.type==='progress'){onProgress('OCR: '+String(d.status||'')+' '+Math.round((Number(d.progress)||0)*100)+'%');return}
 if(d.type!=='result'&&d.type!=='error')return;
 const job=pending;pending=null;clearTimeout(job.timer);
 if(d.type==='error'){job.reject(Error(d.message||'OCR hatası'));close()}else job.resolve({text:String(d.text||''),confidence:Number.isFinite(d.confidence)?d.confidence:null});
 }
 function start(){if(ready)return ready;frame=document.createElement('iframe');frame.hidden=true;frame.setAttribute('sandbox','allow-scripts');frame.referrerPolicy='no-referrer';frame.src=new URL('./ocr-frame.html',import.meta.url).href;window.addEventListener('message',receive);
 ready=new Promise((resolve,reject)=>{const timeout=setTimeout(()=>reject(Error('OCR motoru yüklenemedi')),90000);frame.onload=()=>{clearTimeout(timeout);resolve()};frame.onerror=()=>{clearTimeout(timeout);reject(Error('OCR motoru yüklenemedi'))};document.body.append(frame)});return ready}
 return {async recognize(image){try{await start();return await new Promise((resolve,reject)=>{if(pending){reject(Error('OCR meşgul'));return}const timer=setTimeout(()=>{pending=null;reject(Error('OCR süre sınırı aşıldı'));close()},180000);pending={resolve,reject,timer};frame.contentWindow.postMessage({channel:'eo-ocr-v1',type:'recognize',image},'*')})}catch(e){close();throw e}},close};
}
