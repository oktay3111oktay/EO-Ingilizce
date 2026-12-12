import {cloudConfigured,cloudSignIn,cloudRegister,cloudReset,cloudResume,cloudSignOut} from './cloud-service.js?v=144';
import {DEFAULT_PROFILE,defaultProfiles,createLocalProfile,renameLocalProfile,verifyPassword,normalizeUsername} from './local-profiles.js?v=144';
import {bindProfile,readProfileRegistry,writeProfileRegistry,load} from './db.js?v=144';

const SESSION='english-local-profile-session-v1';
const readSession=()=>sessionStorage.getItem(SESSION);
const storeSession=id=>sessionStorage.setItem(SESSION,id);
let current=null;
const updatePreference='english-owner-update-style-v1';
function simpleUpdates(){try{return current?.id===DEFAULT_PROFILE&&localStorage.getItem(updatePreference)==='simple'}catch{return false}}
function paintProfileButton(){const b=document.getElementById('profileButton');if(!current)return;b.textContent=current.name;b.hidden=simpleUpdates();document.body.classList.toggle('local-owner-mode',simpleUpdates());window.dispatchEvent(new Event('english-update-style-changed'))}
function setUpdateStyle(simple){try{localStorage.setItem(updatePreference,simple?'simple':'standard')}catch{}paintProfileButton()}
const registry=async()=>await readProfileRegistry()||defaultProfiles();
const element=(tag,text)=>{const el=document.createElement(tag);if(text!==undefined)el.textContent=text;return el};
function input(form,label,type='text',value=''){
 const wrap=element('label',label),el=element('input');el.type=type;el.value=value;el.maxLength=type==='password'?128:32;el.autocomplete=type==='password'?'off':'username';wrap.append(el);form.append(wrap);return el;
}
function button(form,label,handler){
 const el=element('button',label);el.type='button';el.addEventListener('click',handler);form.append(el);return el;
}
function profileDialog(title){
 const dialog=element('dialog');dialog.className='personal-dialog account-dialog';
 const head=element('h2',title),description=element('p','Profiles and passwords are local to this browser. They separate learning records but do not provide secure online authentication or cloud backup.');
 dialog.append(head,description);const form=element('div');dialog.append(form);const status=element('p');status.setAttribute('role','status');dialog.append(status);
 document.body.append(dialog);dialog.showModal();
 return {dialog,form,status,close:()=>{dialog.close();dialog.remove()}};
}
async function guarded(button,status,fn){
 if(button.disabled)return;button.disabled=true;status.textContent='';
 try{await fn()}catch(error){status.textContent=String(error.message||error)}finally{button.disabled=false}
}
function activate(profile){storeSession(profile.id);current=profile;bindProfile(profile.id);const b=document.getElementById('profileButton');b.textContent=profile.name;b.title='Manage local profile';paintProfileButton()}
function reloadForProfile(id){storeSession(id);location.reload()}
function addCloudLogin(form,status,onSignedIn){
 if(!cloudConfigured){form.append(element('p','Cloud accounts are not enabled by the owner yet.'));return}
 form.append(element('hr'),element('h3','Online account'));
 const email=input(form,'Email address','email');email.maxLength=254;email.autocomplete='email';
 const password=input(form,'Online password','password');password.autocomplete='current-password';
 const signin=button(form,'Sign in online',()=>guarded(signin,status,async()=>{
  const p=await cloudSignIn(email.value.trim(),password.value);await onSignedIn(p);
 }));
 const name=input(form,'Online display name');name.maxLength=80;
 const create=button(form,'Create online account',()=>guarded(create,status,async()=>{
  if(name.value.trim().length<3)throw Error('Enter a display name.');
  if(password.value.length<8)throw Error('Use at least 8 characters.');
  await cloudRegister(name.value.trim(),email.value.trim(),password.value);password.value='';
  status.textContent='Check your email, verify your address, then sign in online.';
 }));
 const reset=button(form,'Reset online password',()=>guarded(reset,status,async()=>{
  await cloudReset(email.value.trim());status.textContent='If the account exists, a reset email will be sent.';
 }));
}
function chooseProfile(list){
 return new Promise(resolve=>{
  const {dialog,form,status,close}=profileDialog('Sign in to a local profile');
  dialog.addEventListener('cancel',e=>e.preventDefault());
  const select=element('select');select.id='localProfileSelect';select.setAttribute('aria-label','Username');for(const p of list){const option=element('option',p.name);option.value=p.id;select.append(option)}
  const label=element('label','Username');label.append(select);form.append(label);
  const password=input(form,'Password','password');
  const signin=button(form,'Sign in',()=>guarded(signin,status,async()=>{
   const latest=await registry(),p=latest.find(x=>x.id===select.value);if(!p||!await verifyPassword(password.value,p.password))throw Error('Incorrect password.');
   activate(p);close();resolve(p);
  }));
  const separator=element('hr');form.append(separator);
  const name=input(form,'New username'),newPassword=input(form,'New password (minimum 8 characters)','password');
  const create=button(form,'Create local profile',()=>guarded(create,status,async()=>{
   const latest=await registry(),next=await createLocalProfile(latest,name.value,newPassword.value);
   await writeProfileRegistry(next,latest);activate(next.at(-1));close();resolve(next.at(-1));
  }));
  addCloudLogin(form,status,async p=>{activate(p);close();resolve(p)});
 });
}
async function manageProfile(){
 const list=await registry(),p=list.find(x=>x.id===current?.id)||current;if(!p)throw Error('Profile unavailable.');
 const {dialog,form,status,close}=profileDialog('My profile');
 dialog.addEventListener('close',()=>dialog.remove(),{once:true});
 if(p.cloud){form.append(element('p','Online account: '+p.name));button(form,'Cloud backup / Administration',()=>{close();location.hash='settings'});const signout=button(form,'Sign out',()=>guarded(signout,status,async()=>{if(!confirm('Sign out? Saved local records stay on this device.'))return;await cloudSignOut();reloadForProfile('signed-out')}));button(form,'Close',close);return}
 const username=input(form,'Username','text',p.name);
 if(p.id===DEFAULT_PROFILE){const updateLabel=element('label','Owner layout and simple Update button (this device)');const updateToggle=element('input');updateToggle.type='checkbox';updateToggle.checked=simpleUpdates();updateLabel.prepend(updateToggle);form.append(updateLabel);updateToggle.onchange=()=>setUpdateStyle(updateToggle.checked);}
 const oldPassword=p.password?input(form,'Current password','password'):null;
 const password=input(form,'New password (optional)','password');
 const save=button(form,'Save profile',()=>guarded(save,status,async()=>{
  const latest=await registry(),existing=latest.find(x=>x.id===p.id);if(!existing||!await verifyPassword(oldPassword?.value||'',existing.password))throw Error('Incorrect current password.');
  const next=await renameLocalProfile(latest,p.id,username.value,password.value);await writeProfileRegistry(next,latest);
  current=next.find(x=>x.id===p.id);paintProfileButton();
  status.textContent='Profile saved. Existing learning records were retained.';password.value='';if(oldPassword)oldPassword.value='';
  close();
 }));
 form.append(element('hr'));
 const newName=input(form,'New username'),newPassword=input(form,'New password (minimum 8 characters)','password');
 const create=button(form,'Create and switch',()=>guarded(create,status,async()=>{
  if(!confirm('Switch profiles? Saved records stay with the current profile. Unsaved input may be lost.'))return;
  const latest=await registry(),next=await createLocalProfile(latest,newName.value,newPassword.value);await writeProfileRegistry(next,latest);reloadForProfile(next.at(-1).id);
 }));
 button(form,'Switch profile / Sign out',()=>{if(confirm('Sign out? Your saved learning records stay on this device.'))reloadForProfile('signed-out')});
 addCloudLogin(form,status,async p=>{reloadForProfile(p.id)});
 button(form,'Close',close);
}
async function welcomeProfile(list){
 return new Promise(resolve=>{
  const {dialog,form,status,close}=profileDialog('Welcome to Business English');
  dialog.addEventListener('cancel',e=>e.preventDefault());
  form.append(element('p','Choose your name once to start learning. Your records stay on this device. No online account is required.'));
  const name=input(form,'Your username');name.autocomplete='nickname';
  const pass=input(form,'Local password (optional)','password');
  const start=button(form,'Start learning',()=>guarded(start,status,async()=>{
   const next=await renameLocalProfile(list,DEFAULT_PROFILE,name.value,pass.value);
   await writeProfileRegistry(next,list);activate(next.find(p=>p.id===DEFAULT_PROFILE));close();resolve();
  }));
 });
}
export async function initializeProfiles({invited=false,installed=false}={}){
 document.addEventListener('click',e=>{const link=e.target.closest?.('[data-open-profile]');if(!link)return;e.preventDefault();document.getElementById('nav')?.classList.remove('open');manageProfile().catch(e=>alert(String(e.message||e)))});
 const list=await registry(),session=readSession();
 // One-time migration: the old unnamed profile with existing data gets the simplified developer workflow. New invited learners keep normal choices.
 try{if(localStorage.getItem(updatePreference)===null){const existing= !invited&&list.length===1&&list[0].id===DEFAULT_PROFILE&&list[0].name==='Local profile'&&!!await load();setUpdateStyle(existing)}}catch{}
 if((invited||installed)&&session===null&&list.length===1&&list[0].id===DEFAULT_PROFILE&&list[0].name==='Local profile'&&!list[0].password&&!await load()){
  await welcomeProfile(list);document.getElementById('profileButton').onclick=()=>manageProfile().catch(e=>alert(String(e.message||e)));return;
 }
 let p=list.find(x=>x.id===session)||(session===null?list.find(x=>x.id===DEFAULT_PROFILE&&!x.password):null);
 if(!p&&cloudConfigured&&session?.startsWith('cloud-')){try{p=await cloudResume(session)}catch{}}
 if(p)activate(p);else await chooseProfile(list);
 const b=document.getElementById('profileButton');
 b.onclick=()=>manageProfile().catch(e=>alert(String(e.message||e)));
}
