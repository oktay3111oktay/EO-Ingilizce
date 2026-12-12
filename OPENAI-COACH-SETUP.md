# OpenAI Learning Coach — activation checklist

This branch is disabled by default. No paid API calls or cloud resources have been provisioned.

1. Create or select a Firebase project, enable verified email authentication, Firestore and Cloud Functions billing. Configure public Firebase web values in src/firebase-config.js and authorize the GitHub Pages domain.
2. Create an OpenAI project API key, configure API billing, and store the key only in Firebase Secret Manager: `firebase functions:secrets:set OPENAI_API_KEY --project YOUR_PROJECT`. Never commit it. The server model defaults to gpt-4.1-mini and is configurable.
3. Install function dependencies with `cd functions && npm install`, then deploy with `firebase deploy --only firestore:rules,functions:englishCoach --project YOUR_PROJECT`. Existing rules deny direct client access to coachQuota.
4. Via trusted Firebase Admin tooling grant approved verified accounts the custom claim coachAccess=true or use an existing verified admin claim. Refresh sign-in. Conservative initial quota: 20 requests per approved user per UTC day, 100 globally per UTC day. Review billing and usage. Consider App Check after client setup.
5. Only after real API verification, enable openAICoachEnabled in src/firebase-config.js and publish the matching versioned client. Do not migrate existing local learner records without a backup and explicit migration plan.
6. Test exact multiword questions, follow-ups, cancellation and late responses, bilingual examples, More examples, saved lessons, unauthorized accounts, quota limits and offline behavior. The remote path must not silently substitute local inference.
7. This covers Learning Coach main questions, follow-ups and generated More examples. Other modes are unchanged. Disabling the flag restores the existing local flow.

API billing is separate from ChatGPT. The backend sends only the question and bounded lesson context, sets store:false, and does not guarantee zero retention.
