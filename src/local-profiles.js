// Local profiles are convenience partitions, not server-authenticated accounts.
// The original installation always retains its original IndexedDB record key.
export const DEFAULT_PROFILE='local';
export const profileStateKey=id=>id===DEFAULT_PROFILE?'app':'app:'+id;
export const profileConsentKey=id=>id===DEFAULT_PROFILE?'coach-speech-consent':'coach-speech-consent:'+id;
export const profilePreferenceKey=(id,key)=>id===DEFAULT_PROFILE?key:'profile:'+id+':'+key;
export const normalizeUsername=v=>String(v||'').trim().normalize('NFKC').toLowerCase();
export function validateUsername(name){const n=String(name||'').trim().normalize('NFKC');if(!/^[\p{L}\p{N}_. -]{3,32}$/u.test(n))throw Error('Use 3–32 letters, numbers, spaces, dots or underscores.');return n}
export const defaultProfiles=()=>[{id:DEFAULT_PROFILE,name:'Local profile',password:null}];
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
const bytes=s=>Uint8Array.from(s.match(/../g)||[],x=>parseInt(x,16));
async function derive(password,salt,iterations){
 const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);
 return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:bytes(salt),iterations},key,256));
}
export async function makePassword(password){
 if(typeof password!=='string'||password.length<8||password.length>128)throw Error('Choose a password of 8–128 characters.');
 const salt=hex(crypto.getRandomValues(new Uint8Array(16))),iterations=600000;
 return {salt,iterations,hash:await derive(password,salt,iterations)};
}
export async function verifyPassword(password,record){
 if(!record)return true;
 if(typeof password!=='string'||password.length>128||!/^([0-9a-f]{32})$/.test(record.salt)||!/^([0-9a-f]{64})$/.test(record.hash)||record.iterations!==600000)return false;
 return await derive(password,record.salt,record.iterations)===record.hash;
}
export async function createLocalProfile(profiles,name,password,id=crypto.randomUUID()){
 name=validateUsername(name);
 if(profiles.some(p=>normalizeUsername(p.name)===normalizeUsername(name)))throw Error('This username is already in use on this browser.');
 if(profiles.some(p=>p.id===id))throw Error('Duplicate profile ID.');
 return [...profiles,{id,name,password:await makePassword(password)}];
}
export async function renameLocalProfile(profiles,id,name,password){
 name=validateUsername(name);
 if(profiles.some(p=>p.id!==id&&normalizeUsername(p.name)===normalizeUsername(name)))throw Error('This username is already in use on this browser.');
 const p=profiles.find(p=>p.id===id);if(!p)throw Error('Unknown profile.');
 const protection=password?await makePassword(password):p.password;
 return profiles.map(x=>x.id===id?{...x,name,password:protection}:x);
}
