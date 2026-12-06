let last=[],utterance=null,queueId=0,recognizer=null,recorder=null,stream=null;let cb=()=>{};
export function onSpeechStatus(fn){cb=fn}
export const voices=()=>globalThis.speechSynthesis?.getVoices()||[];
export const normalizeLocale=value=>String(value||'').trim().replace(/_/g,'-').toLowerCase();
export function selectVoice(all,locale,settings={}){
 const target=normalizeLocale(locale),allowed=all.filter(x=>{const lang=normalizeLocale(x.lang);return (lang===target||lang.startsWith(target+'-'))&&(x.localService===true||settings.remoteTTS===true)});
 return allowed.find(x=>x.voiceURI===settings.voice)||allowed.find(x=>x.localService===true)||allowed[0]||null;
}
export function stopSpeech(){queueId++;globalThis.speechSynthesis?.cancel();cb('Ses durduruldu')}
export function speak(text,settings={},lang='en-US'){return speakSeries([{text,lang}],settings)}
export function speakSeries(items,settings={}){
 if(!globalThis.speechSynthesis){cb('Seslendirme desteklenmiyor.');return Promise.resolve(false)}
 stopSpeech();last=[items,{...settings}];let token=queueId;const hidden=settings.hideSpokenText===true;
 return new Promise(resolve=>{let index=0;const status=s=>{if(token===queueId)cb(s)};function next(){
 if(token!==queueId)return resolve(false);if(index>=items.length){status('Ses hazır');return resolve(true)}
 let {text,lang='en-US'}=items[index++],locale=lang.startsWith('en')?(settings.accent||lang):lang;
 let v=selectVoice(voices(),locale,settings);if(!v){status(locale+' için izinli ses bulunamadı. Ayarlara bakın.');return resolve(false)}
 utterance=new SpeechSynthesisUtterance(text);utterance.lang=String(v.lang).replace(/_/g,'-');utterance.voice=v;utterance.rate=Number(settings.rate||1);
 utterance.onstart=()=>status(hidden?'🔊 Playing audio…':'🔊 '+text);
 utterance.onboundary=e=>{if(e.name==='word'&&!hidden)status('🔊 '+text.slice(e.charIndex,e.charIndex+(e.charLength||18)))};
 utterance.onend=next;utterance.onerror=e=>{status('Ses: '+e.error);resolve(false)};speechSynthesis.speak(utterance)
 }next()})
}
export function pauseSpeech(){if(!globalThis.speechSynthesis)return;if(speechSynthesis.paused){speechSynthesis.resume();cb('Ses devam ediyor')}else{speechSynthesis.pause();cb('Ses duraklatıldı')}}
export function repeatSpeech(){if(last.length)speakSeries(...last)}
export function recognitionAvailable(){return !!(globalThis.SpeechRecognition||globalThis.webkitSpeechRecognition)}
export async function recognize(lang,allowRemote,onStatus){let C=globalThis.SpeechRecognition||globalThis.webkitSpeechRecognition;if(!C)throw Error('Bu tarayıcı konuşma tanımayı desteklemiyor.');if(recognizer||recorder)throw Error('Önce mevcut mikrofon işlemini bitirin.');let local=false;if(typeof C.available==='function'){try{local=(await C.available({langs:[lang],processLocally:true}))==='available'}catch{}}if(!local&&!allowRemote)throw Error('Yerel dil paketi hazır değil. Harici tanımaya açık onay verin veya manuel giriş kullanın.');return new Promise((resolve,reject)=>{let r=new C();recognizer=r;r.lang=lang;r.interimResults=false;r.continuous=false;if(local&&'processLocally' in r)r.processLocally=true;let result=null,failed=false;const finish=()=>{recognizer=null;onStatus(false)};r.onstart=()=>onStatus(true);r.onresult=e=>{result=e.results[e.resultIndex][0].transcript};r.onerror=e=>{failed=true;finish();reject(Error('Konuşma tanıma: '+e.error))};r.onend=()=>{finish();if(!failed)result?resolve({text:result,engine:local?'browser-local':'browser-remote'}):reject(Error('Konuşma algılanmadı.'))};try{r.start()}catch(e){finish();reject(e)}})}
export async function record(onStatus){if(!navigator.mediaDevices?.getUserMedia||!globalThis.MediaRecorder)throw Error('Ses kaydı HTTPS veya localhost ve desteklenen tarayıcı gerektirir.');if(recognizer||recorder)throw Error('Mikrofon zaten kullanımda.');stream=await navigator.mediaDevices.getUserMedia({audio:true});try{let r=new MediaRecorder(stream),parts=[],started=Date.now();recorder=r;return new Promise((resolve,reject)=>{const cleanup=()=>{stream?.getTracks().forEach(t=>t.stop());stream=null;recorder=null;onStatus(false)};r.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};r.onstop=()=>{let blob=new Blob(parts,{type:r.mimeType});cleanup();resolve({blob,seconds:Math.round((Date.now()-started)/1000)})};r.onerror=e=>{cleanup();reject(Error('Kayıt başarısız'))};r.start();onStatus(true)})}catch(e){stream?.getTracks().forEach(t=>t.stop());stream=null;recorder=null;throw e}}
export function stopMic(){if(recognizer)recognizer.stop();if(recorder&&recorder.state!=='inactive')recorder.stop()}
