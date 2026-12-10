# Nova narration

The 84 authored signup, account and Player Space tour prompts use ElevenLabs’
**Sineád – Confident Irish Sales** voice (`HHgUYJWWgtxj4ev19y6l`).
Recorded on 10 December 2026 through the ElevenLabs Text to Speech interface,
using Eleven v4, stability 0.5, similarity 0.75 and clone strength 0.
Generation 1 was downloaded for each exact catalogue transcript.

`manifest.json` maps the stable transcript keys to the versioned `sinead-v1/`
recordings, avoiding reuse of cached audio from the previous voice. The files
are MP3 at 44.1 kHz / 128 kbit/s. The welcome preview reuses an existing clip.

No customer names, photographs, answers, contact details or medical data are used
in this catalogue. Playback is static MP3 served from STAR, without a runtime
TTS API. The displayed question may contain a player's name; the spoken version
uses a neutral equivalent. Nova is displayed as a still image.

Regenerate the authored catalogue with `node scripts/build-nova-catalogue.cjs`.
Any changed transcript requires a new recording and manifest entry before release.
The older Kokoro renderer, recordings and volume envelopes are legacy assets;
they are not used by the current manifest or journey.
