let last=[],utterance=null,queueId=0,recognizer=null,recorder=null,stream=null,micOpening=false,micGeneration=0,ttsFinish=null;let cb=()=>{};
export function onSpeechStatus(fn){cb=fn}
export const voices=()=>globalThis.speechSynthesis?.getVoices()||[];
export const normalizeLocale=value=>String(value||'').trim().replace(/_/g,'-').toLowerCase();
export function selectVoice(all,locale,settings={}){
 const target=normalizeLocale(locale),allowed=all.filter(x=>{const lang=normalizeLocale(x.lang);return (lang===target||lang.startsWith(target+'-'))&&(x.localService===true||settings.remoteTTS===true)});
 return allowed.find(x=>x.voiceURI===settings.voice)||allowed.find(x=>x.localService===true)||allowed[0]||null;
}
export function stopSpeech(){queueId++;const finish=ttsFinish;ttsFinish=null;finish?.(false);globalThis.speechSynthesis?.cancel();cb('Ses durduruldu')}
export function speak(text,settings={},lang='en-US'){return speakSeries([{text,lang}],settings)}
export function speakSeries(items,settings={}){
 if(!globalThis.speechSynthesis){cb('Seslendirme desteklenmiyor.');return Promise.resolve(false)}
 stopSpeech();last=[items,{...settings}];let token=queueId;const hidden=settings.hideSpokenText===true;
 return new Promise(resolve=>{let index=0,settled=false;const finish=value=>{if(settled)return;settled=true;if(ttsFinish===finish)ttsFinish=null;resolve(value)};ttsFinish=finish;const status=s=>{if(token===queueId)cb(s)};function next(){
 if(settled||token!==queueId)return finish(false);if(index>=items.length){status('Ses hazır');return finish(true)}
 let {text,lang='en-US'}=items[index++],locale=lang.startsWith('en')?(settings.accent||lang):lang;
 let v=selectVoice(voices(),locale,settings);if(!v){status(locale+' için izinli ses bulunamadı. Ayarlara bakın.');return finish(false)}
 try{utterance=new SpeechSynthesisUtterance(text);utterance.lang=String(v.lang).replace(/_/g,'-');utterance.voice=v;utterance.rate=Number(settings.rate||1);
 utterance.onstart=()=>status(hidden?'🔊 Playing audio…':'🔊 '+text);
 utterance.onboundary=e=>{if(e.name==='word'&&!hidden)status('🔊 '+text.slice(e.charIndex,e.charIndex+(e.charLength||18)))};
 utterance.onend=next;utterance.onerror=e=>{status('Ses: '+e.error);finish(false)};speechSynthesis.speak(utterance)}catch(e){status('Speech unavailable: '+e.message);finish(false)}
 }next()})
}
export function pauseSpeech(){if(!globalThis.speechSynthesis)return;if(speechSynthesis.paused){speechSynthesis.resume();cb('Ses devam ediyor')}else{speechSynthesis.pause();cb('Ses duraklatıldı')}}
export function repeatSpeech(){if(last.length)speakSeries(...last)}
export function recognitionAvailable(){return !!(globalThis.SpeechRecognition||globalThis.webkitSpeechRecognition)}
export async function recognize(lang,allowRemote,onStatus){let C=globalThis.SpeechRecognition||globalThis.webkitSpeechRecognition;if(!C)throw Error('Bu tarayıcı konuşma tanımayı desteklemiyor.');if(recognizer||recorder||micOpening)throw Error('Önce mevcut mikrofon işlemini bitirin.');const generation=++micGeneration;micOpening=true;let local=false;try{if(typeof C.available==='function'){try{local=(await C.available({langs:[lang],processLocally:true}))==='available'}catch{}}if(generation!==micGeneration)throw Error('Speech recognition cancelled.')}finally{micOpening=false}if(!local&&!allowRemote)throw Error('Yerel dil paketi hazır değil. Harici tanımaya açık onay verin veya manuel giriş kullanın.');return new Promise((resolve,reject)=>{let r=new C();recognizer=r;r.lang=lang;r.interimResults=false;r.continuous=false;r.maxAlternatives=5;if(local&&'processLocally' in r)r.processLocally=true;else if(local){local=false;if(!allowRemote){recognizer=null;reject(Error('Local speech recognition is not supported.'));return}}let result=null,failed=false;const finish=()=>{if(recognizer===r){recognizer=null;onStatus(false)}};r.onstart=()=>{if(recognizer===r)onStatus(true)};r.onresult=e=>{
 const segments=Array.from(e.results).filter(x=>x.isFinal!==false);
 if(!segments.length)return;
 let candidates=[{text:'',confidence:null}];
 for(const segment of segments){
  const next=[];
  for(const prior of candidates)for(const alt of Array.from(segment).slice(0,5)){
   const text=(prior.text+' '+String(alt.transcript||'').trim()).trim();
   const conf=Number.isFinite(alt.confidence)&&alt.confidence>0?alt.confidence:null;
   const confidence=prior.confidence===null?conf:conf===null?null:Math.min(prior.confidence,conf);
   if(text&&!next.some(x=>x.text===text))next.push({text,confidence});
  }
  candidates=next.slice(0,5);
 }
 if(candidates.length)result={text:candidates[0].text,alternatives:candidates};
};r.onerror=e=>{failed=true;finish();reject(Error('Konuşma tanıma: '+e.error))};r.onend=()=>{finish();if(!failed)result?resolve({...result,engine:local?'browser-local':'browser-remote'}):reject(Error('Konuşma algılanmadı.'))};try{r.start()}catch(e){finish();reject(e)}})}
// Energy-based endpoint detection for automatic tutor turns only.
export function voiceActivityStep(state,rms,now,options={}){
 const st={...state},floor=Number(st.noise)||.003,threshold=options.dictation?Math.max(.005,Math.min(.045,floor*2.5)):Math.max(.012,Math.min(.07,floor*3.5));
 if(rms>threshold){st.frames=(st.frames||0)+1;if(st.frames>=3){st.heard=true;st.lastVoice=now}}
 else{st.frames=0;if(!st.heard)st.noise=.94*floor+.06*Math.min(rms,.025)}
 return {...st,stop:!!st.heard&&now-st.lastVoice>=(options.dictation?2200:1400)||!st.heard&&now-st.start>=(options.dictation?12000:8000)};
}
export async function record(onStatus,options={}){
 if(!navigator.mediaDevices?.getUserMedia||!globalThis.MediaRecorder)throw Error('Ses kaydı HTTPS veya localhost ve desteklenen tarayıcı gerektirir.');
 if(recognizer||recorder||micOpening)throw Error('Mikrofon zaten kullanımda.');
 const generation=++micGeneration;micOpening=true;let opened;
 try{opened=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});if(generation!==micGeneration){opened.getTracks().forEach(t=>t.stop());throw Error('Recording cancelled.')}stream=opened}finally{micOpening=false}
 try{const r=new MediaRecorder(stream),parts=[],started=Date.now();recorder=r;
 return new Promise((resolve,reject)=>{
  let ac=null,monitor=null,source=null,vad=null,cleaned=false;
  const cleanup=()=>{if(cleaned)return;cleaned=true;clearInterval(monitor);try{source?.disconnect()}catch{}if(ac)ac.close().catch(()=>{});stream?.getTracks().forEach(t=>t.stop());stream=null;recorder=null;onStatus(false)};
  r.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
  r.onstop=()=>{const blob=new Blob(parts,{type:r.mimeType}),speechDetected=vad&&ac?.state==='running'?!!vad.heard:null;cleanup();resolve({blob,seconds:Math.round((Date.now()-started)/1000),speechDetected})};
  r.onerror=()=>{cleanup();reject(Error('Kayıt başarısız'))};
  try{r.start();onStatus(true);if(options.autoStop){
   const C=globalThis.AudioContext||globalThis.webkitAudioContext;
   if(C){try{ac=new C();source=ac.createMediaStreamSource(opened);const an=ac.createAnalyser();an.fftSize=1024;source.connect(an);const buf=new Float32Array(an.fftSize);ac.resume().catch(()=>{});vad={start:Date.now(),noise:.003,frames:0,heard:false,lastVoice:0};
   monitor=setInterval(()=>{if(r.state!=='recording'||ac.state!=='running')return;an.getFloatTimeDomainData(buf);let e=0;for(const x of buf)e+=x*x;vad=voiceActivityStep(vad,Math.sqrt(e/buf.length),Date.now(),options);if(vad.stop&&r.state==='recording')r.stop()},50)}catch{vad=null}}
  }}catch(e){cleanup();reject(e)}
 })}catch(e){stream?.getTracks().forEach(t=>t.stop());stream=null;recorder=null;throw e}
}
export function stopMic(){micGeneration++;if(recognizer)recognizer.stop();if(recorder&&recorder.state!=='inactive')recorder.stop()}
