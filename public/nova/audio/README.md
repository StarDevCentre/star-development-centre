# Nova narration

Authored signup prompts, recorded with Kokoro-82M v1.0 / `bf_emma`, speed 0.90,
English (GB). Comparison clips use `af_heart` and `bf_isabella`.
The voice's perceived age is subjective; no claim about a real speaker's age is made.

No customer names, photographs, answers, contact details or medical data are used
in this catalogue. Playback is static MP3 served from STAR, without a TTS API.
The displayed question may contain a player's name; the spoken version uses a
neutral equivalent. Nova is displayed as a still image; the legacy volume envelope is not loaded by the journey.

Regenerate the authored catalogue with `node scripts/build-nova-catalogue.cjs`.
Render it with `scripts/render-nova-audio.py --model MODEL --voices VOICE_BANK`.
The renderer needs Python, kokoro-onnx==0.6.0, soundfile, numpy, and ffmpeg.
Audio is 24 kHz mono, encoded to 72 kbit/s MP3; envelopes have 24 values per second.

Build sources:
- https://github.com/thewh1teagle/kokoro-onnx (MIT)
- https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.1
- https://huggingface.co/hexgrad/Kokoro-82M (Apache 2.0)
- https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md

The large model and voice-bank files are build inputs and are not shipped to browsers.
