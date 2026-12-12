// Use a dedicated Firebase Spark project. Public web configuration and reCAPTCHA site key only.
// Never put a Gemini API key, App Check debug token or service account credential here.
// App Check is enforced. Website restriction is still pending; Gemini is the default; ?gemini=0 explicitly selects the legacy offline coach.
export const geminiCoachConfig={enabled:true,pilotOnly:false,firebase:{"apiKey":"AIzaSyCCE5NSD5JHHoXpj2F1Cu4uf5C3BDTZFzs","authDomain":"business-english-ai-8997a.firebaseapp.com","projectId":"business-english-ai-8997a","storageBucket":"business-english-ai-8997a.firebasestorage.app","messagingSenderId":"355818930322","appId":"1:355818930322:web:a8e42994a7197ebdeca64b"},recaptchaSiteKey:'6LfCi0UuAAAAAIaW04S5MItWCnYNwSg63jgzK-SW',model:'gemini-3.5-flash-lite'};
