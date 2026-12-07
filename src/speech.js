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
export async function record(onStatus){if(!navigator.mediaDevices?.getUserMedia||!globalThis.MediaRecorder)throw Error('Ses kaydı HTTPS veya localhost ve desteklenen tarayıcı gerektirir.');if(recognizer||recorder||micOpening)throw Error('Mikrofon zaten kullanımda.');const generation=++micGeneration;micOpening=true;let opened;try{opened=await navigator.mediaDevices.getUserMedia({audio:true});if(generation!==micGeneration){opened.getTracks().forEach(t=>t.stop());throw Error('Recording cancelled.')}stream=opened}finally{micOpening=false}try{let r=new MediaRecorder(stream),parts=[],started=Date.now();recorder=r;return new Promise((resolve,reject)=>{const cleanup=()=>{stream?.getTracks().forEach(t=>t.stop());stream=null;recorder=null;onStatus(false)};r.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};r.onstop=()=>{let blob=new Blob(parts,{type:r.mimeType});cleanup();resolve({blob,seconds:Math.round((Date.now()-started)/1000)})};r.onerror=e=>{cleanup();reject(Error('Kayıt başarısız'))};r.start();onStatus(true)})}catch(e){stream?.getTracks().forEach(t=>t.stop());stream=null;recorder=null;throw e}}
export function stopMic(){micGeneration++;if(recognizer)recognizer.stop();if(recorder&&recorder.state!=='inactive')recorder.stop()}
