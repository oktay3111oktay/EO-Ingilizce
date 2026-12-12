// Run only in trusted admin environment with firebase-admin installed and ADC.
// Example: node admin/set-admin.mjs PROJECT_ID USER_UID true
import {initializeApp,applicationDefault} from 'firebase-admin/app';
import {getAuth} from 'firebase-admin/auth';
const [projectId,uid,enabled]=process.argv.slice(2);
if(!projectId||!uid||!['true','false'].includes(enabled))throw Error('Usage: node admin/set-admin.mjs PROJECT_ID USER_UID true|false');
initializeApp({credential:applicationDefault(),projectId});
const auth=getAuth(),user=await auth.getUser(uid);
if(!user.emailVerified)throw Error('Verify account email before granting administrator access.');
await auth.setCustomUserClaims(uid,{...(user.customClaims||{}),admin:enabled==='true'});
if(enabled==='false')await auth.revokeRefreshTokens(uid);
console.log('Administrator claim updated for UID:',uid);
