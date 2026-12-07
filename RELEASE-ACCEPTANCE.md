# English V1.0 acceptance scope

Candidate release: 0.3.48 (0.3.47 syntax fix). Version 0.3.46 all four real inference jobs passed, but mixed synthetic phrase recovered none of the three target terms and phoneme outputs were inaccurate. Version 0.3.47 exposes alternatives, sequence alignment and tentative stress evidence; retest quality rather than merely nonempty output. Previous actual-inference results: English Whisper, mixed Whisper and local chat passed; phoneme failed because tokenizer.json was absent. Candidate uses the same acoustic model through direct CTC decoding; retest required. Existing personal learning data remain in IndexedDB; no user data in test fixtures. Vocabulary photo work is excluded by request.

## Automated acceptance
- Unit tests: content, adaptive review, grading, backup validation, cancellation, versioned offline shell.
- Browser smoke: import, approval, Coach, Grammar, typed Speaking/Voice Tutor, exams, backup/restore, offline startup.
- Acceptance: all 18 non-photo routes at mobile and desktop widths, default privacy, listening audio gate, device feature checks, mock local chat worker cancellation and retry. Mock results are not model validation.
- Experimental model workflow: actual browser inference with generated audio/text using the same workers as the application. Separate English, mixed-language, phoneme and local conversation jobs. Logs distinguish output availability, keyword checks and contrast. The models and runtime are downloaded from public repositories; no paid inference API.

## Remaining physical-device acceptance
- Android microphone permission, stop/cancel and natural Turkish-English code switching.
- Real mobile model download, latency, memory, offline availability and battery behavior.
- Learner speech recordings with known ground truth, dialect-aware phoneme mapping, comparison with trained human ratings; verify false positives before any acoustic grade.
- Human evaluation of local AI teaching quality and incorrect responses.

No acoustic pronunciation score or V1.0 final approval is claimed before these checks. Experimental models remain optional. Settings > Device readiness provides browser capability checks without accessing microphone or downloading models.

Scope change, release 0.3.49: pronunciation playback is sufficient for current use. Further phoneme and stress accuracy development is deferred. Mixed Small is optional and experimental. WhatsApp import is independent of speech features.
