import {DEFAULT_PROFILE,profileStateKey,profileConsentKey} from './local-profiles.js?v=144';
import {validatePersonalVocabulary} from './personal-vocabulary.js?v=141';
import {validateReviewCopies} from './review-copies.js?v=127';
import {validateSavedLessons} from './coach-archive.js?v=127';
const DB='erkan-ingilizce-independent-v1',STORE='state';let dbPromise;let activeProfile=DEFAULT_PROFILE;let profileBound=false;
export function bindProfile(id){if(profileBound&&activeProfile!==id)throw Error('Profile cannot be switched without reloading.');activeProfile=id;profileBound=true}
export function currentProfileId(){return activeProfile}
export async function readProfileRegistry(){const db=await connect();return new Promise((res,rej)=>{const r=db.transaction(STORE).objectStore(STORE).get('local-profiles-v1');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
export async function writeProfileRegistry(profiles){const db=await connect();return new Promise((res,rej)=>{const t=db.transaction(STORE,'readwrite');t.objectStore(STORE).put(profiles,'local-profiles-v1');t.oncomplete=res;t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})}
function connect(){return dbPromise||=new Promise((resolve,reject)=>{let r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore(STORE);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
export async function load(){let db=await connect();return new Promise((res,rej)=>{let r=db.transaction(STORE).objectStore(STORE).get(profileStateKey(activeProfile));r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
export async function save(state){let db=await connect();return new Promise((res,rej)=>{let t=db.transaction(STORE,'readwrite');t.objectStore(STORE).put(state,profileStateKey(activeProfile));t.oncomplete=()=>res();t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})}
// Device permission is separate from learning records and is never included in backups.
export async function loadCoachSpeechConsent(){const db=await connect();return new Promise((res,rej)=>{const r=db.transaction(STORE).objectStore(STORE).get(profileConsentKey(activeProfile));r.onsuccess=()=>res(typeof r.result==='boolean'?r.result:null);r.onerror=()=>rej(r.error)})}
export async function saveCoachSpeechConsent(allowed){const db=await connect();return new Promise((res,rej)=>{const t=db.transaction(STORE,'readwrite');t.objectStore(STORE).put(allowed===true,profileConsentKey(activeProfile));t.oncomplete=()=>res();t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})}
export async function pack(state,includeAudio){let zip=new JSZip(),copy=structuredClone(state);for(const s of copy.sources){if(s.blob){if(!includeAudio&&s.kind==='audio'){delete s.blob;s.omitted=true;continue}zip.file('source/'+s.id,s.blob);delete s.blob;s.fileRef=true}}for(const a of copy.recordings){if(a.blob&&includeAudio){zip.file('audio/'+a.id,a.blob);a.fileRef=true}delete a.blob}if(!includeAudio)copy.recordings=[];zip.file('state.json',JSON.stringify({format:'erkan-ingilizce-backup',schema:1,state:copy}));return zip.generateAsync({type:'blob',compression:'DEFLATE'})}
export function validateBackupState(s){
 if(!s||typeof s!=='object'||Array.isArray(s))throw Error('Invalid backup state.');
 for(const k of ['sources','cards','attempts','recordings','programs','platforms','conversations','categories'])if(!Array.isArray(s[k]))throw Error('Missing backup field: '+k);
 for(const k of ['sources','cards','attempts','recordings','programs','platforms','conversations']){const seen=new Set();for(const row of s[k]){if(!row||typeof row!=='object'||typeof row.id!=='string'||!/^[a-zA-Z0-9_-]{1,120}$/.test(row.id)||seen.has(row.id))throw Error('Invalid or duplicate record ID: '+k);seen.add(row.id)}}
 if(s.categories.some(c=>typeof c!=='string'))throw Error('Invalid category.');
 if(s.settings!=null&&(typeof s.settings!=='object'||Array.isArray(s.settings)))throw Error('Invalid settings.');
 for(const c of s.cards){if(typeof c.en!=='string'||(c.tr!=null&&typeof c.tr!=='string')||(c.examples!=null&&!Array.isArray(c.examples))||(c.review!=null&&(typeof c.review!=='object'||Array.isArray(c.review))))throw Error('Invalid vocabulary card: '+c.id)}
 for(const p of s.programs){if(p.lessonId!=null&&typeof p.lessonId!=='string')throw Error('Invalid program: '+p.id)}
 if(s.savedLessons!=null)validateSavedLessons(s.savedLessons);validateReviewCopies(s.reviewCopies);validatePersonalVocabulary(s.personalVocabulary);
 return s;
}
export async function unpack(file){let zip=await JSZip.loadAsync(await file.arrayBuffer());let raw=zip.file('state.json');if(!raw)throw Error('Geçerli yedek değil.');const declared=raw._data?.uncompressedSize;if(Number.isFinite(declared)&&declared>100*1024*1024)throw Error('Backup metadata exceeds 100 MB.');let json=await raw.async('string');if(json.length>100*1024*1024)throw Error('Backup metadata exceeds 100 MB.');let p=JSON.parse(json);if(p.format!=='erkan-ingilizce-backup'||p.schema!==1)throw Error('Yedek sürümü desteklenmiyor.');let s=validateBackupState(p.state);for(const [list,dir] of [[s.sources,'source'],[s.recordings,'audio']])for(const x of list){if(x.fileRef){let f=zip.file(dir+'/'+x.id);if(!f)throw Error('Eksik dosya: '+x.id);x.blob=new Blob([await f.async('uint8array')],{type:x.mime||'application/octet-stream'});delete x.fileRef}}return s}
