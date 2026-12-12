import {firebaseConfig,openAICoachEnabled} from './firebase-config.js?v=166';
export const cloudCoachEnabled=openAICoachEnabled===true;
export const cloudConfigured=!!(firebaseConfig?.apiKey&&firebaseConfig?.projectId&&firebaseConfig?.authDomain&&firebaseConfig?.storageBucket);
let pending;
async function services(){
 if(!cloudConfigured)throw Error('Cloud service is not configured by the owner.');
 return pending||= (async()=>{
  const root='https://www.gstatic.com/firebasejs/11.10.0/';
  const [appSDK,authSDK,dbSDK,storageSDK]=await Promise.all(['firebase-app.js','firebase-auth.js','firebase-firestore.js','firebase-storage.js'].map(f=>import(root+f)));
  const app=appSDK.initializeApp(firebaseConfig);
  const auth=authSDK.getAuth(app);await authSDK.setPersistence(auth,authSDK.browserSessionPersistence);await auth.authStateReady();
  return {app,auth,authSDK,db:dbSDK.getFirestore(app),dbSDK,storage:storageSDK.getStorage(app),storageSDK};
 })().catch(e=>{pending=null;throw e});
}
export async function cloudSignIn(email,password){
 const s=await services(),{user}=await s.authSDK.signInWithEmailAndPassword(s.auth,email,password);
 if(!user.emailVerified){await s.authSDK.signOut(s.auth);throw Error('Verify your email before signing in.')}
 return {id:'cloud-'+user.uid,name:user.displayName||user.email,cloud:true};
}
export async function cloudRegister(name,email,password){
 const s=await services(),{user}=await s.authSDK.createUserWithEmailAndPassword(s.auth,email,password);
 try{await s.authSDK.updateProfile(user,{displayName:name});await s.authSDK.sendEmailVerification(user)}
 finally{await s.authSDK.signOut(s.auth)}
}
export async function cloudReset(email){const s=await services();await s.authSDK.sendPasswordResetEmail(s.auth,email)}
export async function cloudSignOut(){if(cloudConfigured){const s=await services();await s.authSDK.signOut(s.auth)}}
export async function cloudResume(profileId){
 const s=await services(),u=s.auth.currentUser;
 return u?.emailVerified&&'cloud-'+u.uid===profileId?{id:profileId,name:u.displayName||u.email,cloud:true}:null;
}
async function authenticated(profileId){
 const s=await services(),u=s.auth.currentUser;
 if(!u||!u.emailVerified||'cloud-'+u.uid!==profileId)throw Error('Sign in to the matching cloud profile first.');
 return {...s,u};
}
const digest=async buffer=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',buffer)),x=>x.toString(16).padStart(2,'0')).join('');
function refs(s){return {user:s.dbSDK.doc(s.db,'englishUsers',s.u.uid),head:s.dbSDK.doc(s.db,'englishUsers',s.u.uid,'sync','head')}}
export async function cloudHead(profileId){
 const s=await authenticated(profileId),r=await s.dbSDK.getDocFromServer(refs(s).head);return r.exists()?r.data():null;
}
export async function cloudUpload(profileId,blob,expectedRevision,version){
 const s=await authenticated(profileId),{head,user}=refs(s);
 if(!blob.size||blob.size>104857600)throw Error('Cloud backup exceeds 100 MB.');
 const object=crypto.randomUUID()+'.zip',path='english-backups/'+s.u.uid+'/'+object;
 const target=s.storageSDK.ref(s.storage,path),sha256=await digest(await blob.arrayBuffer());
 await s.storageSDK.uploadBytes(target,blob,{contentType:'application/zip'});
 // A unique object is written first; only the transaction publishes it.
 // On ambiguous network failures retain the object rather than deleting a published backup.
 const revision=await s.dbSDK.runTransaction(s.db,async tx=>{
  const snap=await tx.get(head),old=snap.exists()?snap.data().revision:0;
  if(old!==expectedRevision)throw Error('Cloud backup changed on another device. Download it or export your local ZIP before resolving the conflict.');
  const revision=old+1;
  tx.set(head,{revision,object,sha256,size:blob.size,version,updatedAt:s.dbSDK.serverTimestamp()});
  tx.set(user,{name:(s.u.displayName||s.u.email||'Learner').slice(0,80),version,updatedAt:s.dbSDK.serverTimestamp()});
  return revision;
 });
 return revision;
}
export async function cloudDownload(profileId){
 const s=await authenticated(profileId),snap=await s.dbSDK.getDocFromServer(refs(s).head);
 if(!snap.exists())throw Error('No cloud backup yet.');
 const h=snap.data();
 if(!/^[a-f0-9-]{36}\.zip$/.test(h.object)||!Number.isInteger(h.size)||h.size<1||h.size>104857600)throw Error('Invalid backup manifest.');
 const data=await s.storageSDK.getBytes(s.storageSDK.ref(s.storage,'english-backups/'+s.u.uid+'/'+h.object),104857600);
 if(data.byteLength!==h.size||await digest(data)!==h.sha256)throw Error('Cloud backup integrity check failed.');
 return {blob:new Blob([data],{type:'application/zip'}),revision:h.revision,version:h.version};
}
export async function cloudAdminUsers(profileId){
 const s=await authenticated(profileId),token=await s.u.getIdTokenResult(true);
 if(token.claims.admin!==true)throw Error('Administrator permission required.');
 const q=s.dbSDK.query(s.dbSDK.collection(s.db,'englishUsers'),s.dbSDK.limit(100));
 const result=await s.dbSDK.getDocsFromServer(q);
 return result.docs.map(d=>({id:d.id,...d.data()}));
}

export async function cloudCoachRequest(profileId,question,mode='answer',count=0){
 if(!cloudCoachEnabled)throw Error('ChatGPT backend is not enabled.');
 const s=await authenticated(profileId);const sdk=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-functions.js');
 const callable=sdk.httpsCallable(sdk.getFunctions(s.app,'europe-west1'),'englishCoach',{timeout:75000});
 const result=await callable({question,mode,count});return result.data;
}
