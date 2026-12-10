'use client';
import {useState} from 'react';
import {StarCinematicEntry} from './StarCinematicIntro';
export function StarIntroPreview(){
  const [version,setVersion]=useState(0);
  return <StarCinematicEntry key={version} forceReplay><section className="film-preview-end"><p>YOUR STAR JOURNEY</p><h1>Ready to meet Nova?</h1><p>The opening is silent, ready for your music.</p><div><a href="/onboarding/preview">Meet Nova →</a><button type="button" onClick={()=>setVersion(v=>v+1)}>Replay intro ↗</button><a href="/onboarding/intro?view=phone">Phone preview ↗</a></div></section></StarCinematicEntry>;
}
