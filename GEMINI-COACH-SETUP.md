# Gemini Free Learning Coach — activation

The development branch is disabled until a real project and App Check are configured. It uses Firebase AI Logic with the Gemini Developer API, not Vertex AI or paid Cloud Functions. No paid service or API call has been activated.

1. Open https://console.firebase.google.com/ and create a dedicated project on the no-cost Spark plan. Do not attach a Cloud Billing account or upgrade to Blaze.
2. Add a Web App, then open Firebase AI Logic and select the Gemini Developer API. Follow its provisioning steps. Use gemini-3.1-flash-lite if available in the project free tier; verify the active model and limits in Google AI Studio. Do not select paid-only features.
3. Set up Firebase App Check for the web app using reCAPTCHA Enterprise, with oktay3111oktay.github.io as an allowed domain. Keep the project on Spark and stay within free quotas. Enforce App Check for AI Logic before enabling the integration publicly.
4. The public Firebase web configuration (including appId, projectId and Firebase web API key) and reCAPTCHA public site key belong in src/gemini-config.js. Never expose a Gemini Developer API key, debug token or service-account credential. Keep enabled=false until a protected live test succeeds.
5. Test the exact question “Engagement plan ve audit scope arasındaki fark nedir?” and a follow-up with accurate Turkish explanations, two or more bilingual examples and More examples. Test quota exhaustion, offline operation and App Check rejection. Verify the free plan in the console. No silent fallback to local inference after activation.
6. Only after these checks, set enabled=true and publish the matching versioned client. The existing local profiles and learning data are unchanged. This integration is scoped to Learning Coach, follow-up questions and new More examples; personal vocabulary and other modes are unaffected.
7. Google's free-tier terms may allow submitted prompts and responses to be used to improve products. Do not submit personal, confidential or company-sensitive content. Review the terms and obtain user consent before enabling production use.

Official docs:
- https://firebase.google.com/docs/ai-logic/pricing
- https://firebase.google.com/docs/ai-logic/get-started
- https://firebase.google.com/docs/ai-logic/app-check
- https://ai.google.dev/gemini-api/docs/pricing

The mocked request is not proof of a real API connection. No live Gemini response has yet been verified.

## Pilot status
Firebase console screenshots confirm Spark, Gemini API enabled, and production App Check enforcement. The browser key's website restriction was not saved on mobile; complete it on desktop. The public Firebase Web SDK configuration is now supplied. Gemini is opt-in with ?gemini=1#coach; regular users retain the previous local flow. A consent prompt precedes real requests. Confirm actual response on the intended origin before removing pilotOnly. No paid plan or billing account was enabled by this change.
