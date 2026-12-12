# Firebase setup (owner only)

The current production version is unchanged. Cloud mode is disabled while
src/firebase-config.js exports null. Do not put service-account keys, passwords
or learning backups into the public GitHub repository.

1. Create or select a Firebase project owned by the application owner. Enable
   Email/Password Authentication and add the actual GitHub Pages domain to
   authorized domains. Set up Firestore and a Cloud Storage bucket; verify
   pricing/billing and set budget alerts before enabling Storage.
2. Apply firestore.rules and storage.rules using Firebase CLI with the correct
   project explicitly selected:
   firebase deploy --only firestore:rules,storage --project YOUR_PROJECT_ID
   Do not deploy to a different existing project without reviewing its rules.
3. Set src/firebase-config.js to the Firebase web app's public configuration
   (apiKey, authDomain, projectId, storageBucket, appId, etc.). These client
   identifiers do not grant admin privileges; the security rules are mandatory.
4. Configure bucket CORS for the exact app origin (GET, HEAD; see Cloud Storage
   documentation for direct browser downloads). Do not use public read access.
5. Register and verify the owner's email through the app. Assign the admin custom
   claim using Firebase Admin SDK in a trusted server or local administrative
   environment, authenticated through Application Default Credentials. Never
   use a service-account secret in the browser. See admin/set-admin.mjs.
6. Before publishing, run two-user isolation tests with real verified test accounts:
   authentication, reset, private upload/download, mismatched revision rejection,
   cross-user access denial, admin-only metadata reads, and ZIP restore. Verify
   explicit release selection across consecutive deployed versions.
7. Existing local profile: export ZIP, sign in to the desired online profile,
   restore that ZIP, and explicitly upload. No automatic transfer of local data.
   A second device signs in and explicitly downloads the backup. Upload and
   download are manual to avoid overwriting simultaneous edits. On a conflict,
   export a separate local ZIP before downloading. There is no record-level merge.
8. The administrator panel lists up to 100 accounts that have synced; it does not
   read personal learning records or manage passwords. Account disabling, claim
   assignment, retention and cleanup are owner operations in the trusted console.
   The current upload mechanism retains old objects; review and configure a safe
   retention process, avoiding deletion of the object referenced by the current
   manifest. Cloud backups are not end-to-end encrypted.
9. Keep versioned release caches and the legacy app key. Browser storage eviction
   can still remove cached files; keep a ZIP backup. The device-wide version choice
   starts in 0.3.114, not earlier versions. If storage is lost, recovery needs a
   downloaded release. The owner should not distribute this preview until real
   browser and backend tests pass.

Official references:
https://firebase.google.com/docs/auth/web/password-auth
https://firebase.google.com/docs/auth/admin/custom-claims
https://firebase.google.com/docs/firestore/security/get-started
https://firebase.google.com/docs/storage/web/download-files
