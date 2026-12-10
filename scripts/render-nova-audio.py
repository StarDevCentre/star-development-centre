"""Build STAR's authored neural narration. Run offline after downloading the
Kokoro model and voice bank listed in public/nova/audio/README.md.
Requires kokoro-onnx==0.6.0, soundfile, numpy and ffmpeg. No web runtime dependency.
"""
import argparse,json,pathlib,subprocess,os
os.environ.setdefault('OMP_NUM_THREADS','2')
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro
p=argparse.ArgumentParser();p.add_argument('--model',required=True);p.add_argument('--voices',required=True);p.add_argument('--voice',default='bf_emma');args=p.parse_args()
root=pathlib.Path(__file__).resolve().parent.parent
out=root/'public/nova/audio';out.mkdir(parents=True,exist_ok=True)
engine=Kokoro(args.model,args.voices)
manifest={};envelopes=json.loads((out/'envelopes.json').read_text()) if (out/'envelopes.json').exists() else {}
for item in json.loads((out/'catalogue.json').read_text()):
 key=item['key'];target=out/f'{key}.mp3';wav=out/f'{key}.wav'
 if not target.exists():
  samples,rate=engine.create(item['text'].replace('STAR','Star'),voice=args.voice,speed=.90,lang='en-gb',sentence_pause=.28)
  sf.write(str(wav),samples,rate)
  subprocess.run(['ffmpeg','-v','error','-y','-i',str(wav),'-codec:a','libmp3lame','-b:a','72k',str(target)],check=True)
  # Store 24 volume frames per second, aligned to the encoded clip. This drives
  # jaw motion without a microphone or a Web Audio permission.
  n=int(rate/24);values=[float(np.sqrt(np.mean(samples[i:i+n]**2))) for i in range(0,len(samples),n)]
  top=max(values) or 1
  (out/f'{key}.levels.json').write_text(json.dumps([round(min(1,(v/top)**.65),3) for v in values]))
  wav.unlink()
 manifest[key]='/nova/audio/'+target.name
 if (out/f'{key}.levels.json').exists():envelopes[key]=json.loads((out/f'{key}.levels.json').read_text())
 print(f'Recorded {key}',flush=True)
(out/'manifest.json').write_text(json.dumps(manifest,separators=(',',':'))+'\n');(out/'envelopes.json').write_text(json.dumps(envelopes,separators=(',',':'))+'\n')
for voice,name in [('bf_emma','emma'),('af_heart','heart'),('bf_isabella','isabella')]:
 samples,rate=engine.create('Hi, I’m Nova. Welcome to Star. We’ll get to know you, discover what you enjoy about football, and take your first step together. There’s no rush. This is your game, and your journey.',voice=voice,speed=.90,lang='en-gb' if voice.startswith('bf') else 'en-us')
 wav=out/f'voice-{name}.wav';sf.write(str(wav),samples,rate);subprocess.run(['ffmpeg','-v','error','-y','-i',str(wav),'-codec:a','libmp3lame','-b:a','96k',str(out/f'voice-{name}.mp3')],check=True);wav.unlink()
for intermediate in out.glob('*.levels.json'):intermediate.unlink()
print('Narration complete.',flush=True)
