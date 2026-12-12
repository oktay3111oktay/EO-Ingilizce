import {onCall,HttpsError} from 'firebase-functions/v2/https';
import {defineSecret,defineString} from 'firebase-functions/params';
import {initializeApp} from 'firebase-admin/app';
import {getFirestore} from 'firebase-admin/firestore';
import {coachInput,askOpenAI} from './coach-core.js';
initializeApp();
const openAIKey=defineSecret('OPENAI_API_KEY');
const model=defineString('OPENAI_COACH_MODEL',{default:'gpt-4.1-mini'});
// Verified, explicitly approved accounts only; reserve quota before each paid request.
export const englishCoach=onCall({region:'europe-west1',secrets:[openAIKey],timeoutSeconds:70,maxInstances:2,concurrency:4,cors:['https://oktay3111oktay.github.io']},async request=>{
 const auth=request.auth;
 if(!auth||auth.token.email_verified!==true)throw new HttpsError('unauthenticated','Sign in with a verified account.');
 if(auth.token.coachAccess!==true&&auth.token.admin!==true)throw new HttpsError('permission-denied','The owner must enable ChatGPT access for this account.');
 let input;try{input=coachInput(request.data)}catch{throw new HttpsError('invalid-argument','Invalid coach request.')}
 const db=getFirestore(),day=new Date().toISOString().slice(0,10),global=db.doc('coachQuota/'+day),user=global.collection('users').doc(auth.uid);
 await db.runTransaction(async tx=>{const [g,u]=await Promise.all([tx.get(global),tx.get(user)]);const all=g.data()?.count||0,mine=u.data()?.count||0;if(all>=100||mine>=20)throw new HttpsError('resource-exhausted','Daily coach limit reached.');tx.set(global,{count:all+1},{merge:true});tx.set(user,{count:mine+1},{merge:true})});
 try{return await askOpenAI(input,{apiKey:openAIKey.value(),model:model.value(),signal:AbortSignal.timeout(55000)})}
 catch(e){if(e.status===429)throw new HttpsError('resource-exhausted','OpenAI quota or rate limit reached.');throw new HttpsError('unavailable','ChatGPT is currently unavailable. Your question is kept.')}
});
