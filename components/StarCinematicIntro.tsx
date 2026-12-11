'use client';

import {useEffect, useRef, useState, type CSSProperties, type ReactNode} from 'react';
import {createPortal} from 'react-dom';
import {starIntroAccent, starIntroAudio, starIntroDuration, starIntroPosition, starIntroShots} from '../lib/starIntroTimeline';
import {starIntroPhotography as photos, starIntroPhotoSources} from '../lib/starIntroPhotography';
import {StarIntroBoundary} from './StarIntroBoundary';
import './star-cinematic-intro.css';

const logo='/images/star-colour-transparent.webp';

export function StarCinematicEntry({children, forceReplay=false, enabled=true}:{children:ReactNode;forceReplay?:boolean;enabled?:boolean}) {
  return <StarIntroBoundary enabled={enabled} forceReplay={forceReplay} intro={controls=><StarCinematicIntro {...controls}/>}>{children}</StarIntroBoundary>;
}

function Stroke({circle=false}:{circle?:boolean}) {
  return <svg className={circle?'star-film-stroke is-circle':'star-film-stroke'} viewBox="0 0 1000 700" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d={circle?'M745 144 C425 -20 99 133 192 427 C272 673 789 627 815 336 C831 148 508 74 325 149':'M-50 595 Q270 325 1040 163 M-40 639 Q366 343 1058 210'}/></svg>;
}

function Picture({src, className=''}:{src:string;className?:string}) {
  return <img className={`star-film-photo ${className}`} src={src} alt="" decoding="sync"/>;
}

function SlicedPicture({src}:{src:string}) {
  return <div className="film-sliced-frame">{[0,1,2].map(i=><div key={i}><Picture src={src}/></div>)}</div>;
}

function PitchMotion(){
  return <div className="film-motion-field"><svg viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="film-field-light"><stop stopColor="#f0be48"/><stop offset="1" stopColor="#728bb8"/></linearGradient></defs><path d="M70 600V90h860v510H70M500 90v510M70 240h140v210H70m860 0H790V240h140"/><circle cx="500" cy="350" r="120"/><path className="film-ball-route" d="M40 590Q360 100 960 220"/></svg></div>;
}

function SoundPreparation(){
  return <div className="film-sound-icons" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M6 19v-4a10 10 0 0 1 20 0v4M6 17H4v9h6v-9H6Zm20 0h2v9h-6v-9h4Z"/></svg><span/><svg viewBox="0 0 32 32"><path d="m15 7-7 6H3v6h5l7 6V7Zm6 5a6 6 0 0 1 0 8m4-12a11 11 0 0 1 0 16"/></svg></div>;
}

function VolumeRise(){
  return <span className="film-volume-rise" aria-hidden="true"><i/><i/><i/><i/></span>;
}

/** Original football imagery choreographed to the supplied recording. Nova mounts afterwards. */
export function StarCinematicIntro({complete,reducedMotion}:{complete:()=>void;reducedMotion:boolean}) {
  const dialog=useRef<HTMLDialogElement>(null), progress=useRef<HTMLDivElement>(null);
  const media=useRef<HTMLAudioElement>(null), stage=useRef<HTMLDivElement>(null);
  const elapsed=useRef(0), current=useRef(-1), launching=useRef(false), finished=useRef(false);
  const [ready,setReady]=useState(false),[hidden,setHidden]=useState(false),[shot,setShot]=useState(0);
  const [lightFx,setLightFx]=useState(true),[started,setStarted]=useState(false);
  const [waiting,setWaiting]=useState(false),[audioError,setAudioError]=useState(false);
  const stopped=!started||hidden||waiting||reducedMotion;

  const finish=()=>{if(finished.current)return;finished.current=true;media.current?.pause();complete();};
  const start=async()=>{
    if(!ready||launching.current)return;
    if(reducedMotion){finish();return;}
    setAudioError(false);
    const audio=media.current;
    if(!audio)return;
    launching.current=true;
    try{await audio.play();setStarted(true);}catch{if(audio.error)finish();else setAudioError(true);}finally{launching.current=false;}
  };
  useEffect(()=>{
    const node=dialog.current;
    node?.showModal();
    const visibility=()=>setHidden(document.hidden);
    visibility(); document.addEventListener('visibilitychange',visibility);
    return()=>{document.removeEventListener('visibilitychange',visibility);node?.close();};
  },[]);
  useEffect(()=>{
    let active=true;
    const images=[...starIntroPhotoSources,logo].map(src=>new Promise<void>(resolve=>{
      const img=new Image();
      const decoded=()=>{void img.decode().catch(()=>{}).then(()=>resolve());};
      img.onload=decoded;img.onerror=()=>resolve();img.src=src;
      if(img.complete)decoded();
    }));
    const fallback=window.setTimeout(()=>{if(active)setReady(true);},3000);
    void Promise.all(images).then(()=>{if(active)setReady(true);});
    return()=>{active=false;window.clearTimeout(fallback);};
  },[]);
  useEffect(()=>{
    const audio=media.current;
    return()=>{audio?.pause();};
  },[]);
  useEffect(()=>{
    if(!started)return;
    const audio=media.current;
    if(!audio)return;
    if(reducedMotion){finish();return;}
    if(hidden){audio.pause();return;}
    void audio.play().catch(()=>{setStarted(false);setWaiting(false);setAudioError(true);});
  },[started,hidden,reducedMotion,complete]);
  useEffect(()=>{
    if(!ready||stopped)return;
    let frame=0;
    const tick=()=>{
      // Never advance pictures while the recording is buffering or paused.
      const audio=media.current;
      if(!audio||audio.paused||audio.readyState<2){frame=requestAnimationFrame(tick);return;}
      elapsed.current=audio.currentTime*1000;
      if(elapsed.current>=starIntroDuration){if(!finished.current){finished.current=true;audio.pause();complete();}return;}
      const position=starIntroPosition(elapsed.current);
      if(position.index!==current.current){current.current=position.index;setShot(position.index);}
      progress.current?.style.setProperty('--film-progress',String(elapsed.current/starIntroDuration));
      const accent=starIntroAccent(elapsed.current);
      const root=dialog.current;
      root?.style.setProperty('--beat-power',String(accent.power));
      root?.style.setProperty('--beat-left',String(accent.side===0?accent.power:0));
      root?.style.setProperty('--beat-right',String(accent.side===1?accent.power:0));
      root?.style.setProperty('--beat-snare',String(accent.snare?accent.power:0));
      root?.style.setProperty('--secondary-left',String(accent.secondarySide===0?accent.secondaryPower:0));
      root?.style.setProperty('--secondary-right',String(accent.secondarySide===1?accent.secondaryPower:0));
      // CSS camera moves and transitions use the same media clock, including their delays.
      const active=stage.current;
      if(active?.dataset.shot===starIntroShots[position.index].id){
        for(const animation of active.getAnimations({subtree:true})){
          animation.pause();animation.currentTime=elapsed.current-position.start;
        }
      }
      frame=requestAnimationFrame(tick);
    };
    frame=requestAnimationFrame(tick);
    return()=>{cancelAnimationFrame(frame);};
  },[ready,stopped,complete]);

  const selected=reducedMotion?starIntroShots.at(-1)!:starIntroShots[shot];
  const id=selected.id;
  return createPortal(<dialog ref={dialog} className="star-film" aria-label="Welcome to STAR" aria-describedby="star-film-description" onCancel={e=>{e.preventDefault();finish();}} data-paused={stopped||!ready} data-started={started} data-shot={id} data-reduced={reducedMotion} data-light-fx={lightFx&&!reducedMotion}>
    <p id="star-film-description" className="star-film-sr">A 25-second football introduction with music, strobe lighting and flashing effects. Before starting, turn up your volume and choose Turn FX Off if you prefer no lighting effects. The film opens Nova automatically when it ends. Press Escape to go directly to Nova.</p>
    <header className="star-film-chrome"><span>STAR <i/> SOMERSET</span></header>
    <audio ref={media} src={starIntroAudio} preload="auto" onWaiting={()=>setWaiting(true)} onPlaying={()=>setWaiting(false)} onCanPlay={()=>setWaiting(false)} onEnded={finish} onError={()=>{if(started)finish();else setAudioError(true);}}/>
    <div ref={stage} data-shot={id} key={id} className={`star-film-shot shot-${id}`} style={{'--shot-duration':`${selected.duration}ms`} as CSSProperties} aria-hidden="true">
      {id==='ignition'&&<><PitchMotion/><div className="film-shutter-blades"/><h1 className="film-ignition-type">YOUR<br/><em>GAME.</em></h1><Stroke/></>}
      {(id==='sole'||id==='touch'||id==='detail')&&<><Picture src={photos[id as 'sole'|'touch'|'detail']} className={id==='sole'?'film-sole-photo':id==='touch'?'film-touch-photo':'film-macro-photo'}/><div className="film-scan-line"/>{id!=='touch'&&<span className="star-film-caption">{id==='sole'?'OWN THE BALL.':'EVERY DETAIL.'}</span>}</>}
      {id==='focus'&&<><Picture src={photos.focus} className="film-focus-detail"/><div className="film-edge-marks"/><span className="star-film-caption">LOCK IN.</span></>}
      {id==='game'&&<><Picture src={photos.game} className="film-game-photo"/><div className="film-side-shade"/><h1 className="film-big-type">YOUR<br/><em>GAME.</em><small>YOUR WAY.</small></h1><Stroke/></>}
      {(id==='sprint'||id==='cutback'||id==='drive')&&<><Picture src={photos[id as 'sprint'|'cutback'|'drive']} className={id==='sprint'?'film-sprint-photo':id==='cutback'?'film-cutback-photo':'film-drive-photo'}/>{id==='cutback'&&<SlicedPicture src={photos.cutback}/>}<div className="film-speed-rails"/>{id!=='cutback'&&<span className="star-film-caption">{id==='drive'?'GO AGAIN.':'CHANGE THE PACE.'}</span>}</>}
      {id==='believe'&&<><PitchMotion/><div className="film-repeat">BELIEVE<br/>BELIEVE<br/>BELIEVE</div><h1 className="film-single-word">BELIEVE<span>.</span></h1><Stroke circle/></>}
      {(id==='strike'||id==='impact'||id==='finish')&&<><Picture src={photos[id as 'strike'|'impact'|'finish']} className={id==='strike'?'film-strike-photo':id==='impact'?'film-impact-photo':'film-finish-photo'}/>{id==='impact'&&<SlicedPicture src={photos.impact}/>}<div className="film-speed-rails"/>{id!=='impact'&&<span className="star-film-caption">{id==='finish'?'MAKE IT YOURS.':'ALL IN.'}</span>}</>}
      {id==='develop'&&<><Picture src={photos.develop} className="film-develop-photo"/><div className="film-side-shade"/><h1 className="film-single-word">DEVELOP<span>.</span></h1><span className="star-film-caption">SMALL DETAILS. REAL PROGRESS.</span><Stroke/></>}
      {id==='kit'&&<><Picture src={photos.kit} className="film-kit-photo"/><div className="film-kit-line"/><span className="star-film-caption">THIS SHIRT.<br/><em>IS MINE.</em></span></>}
      {id==='split'&&<><div className="film-split-panels">{[photos.split_touch,photos.split_turn,photos.split_strike].map((src,i)=><div key={src}><Picture src={src}/><span>0{i+1}</span></div>)}</div><span className="star-film-caption">TOUCH. TURN. STRIKE.</span></>}
      {id==='together'&&<><Picture src={photos.together} className="film-belong-photo"/><div className="film-side-shade"/><h1 className="film-big-type">YOU<br/><em>BELONG</em><br/>HERE.</h1><Stroke circle/></>}
      {id==='breakout'&&<><PitchMotion/><h1 className="film-breakout-type">NEXT<br/><em>LEVEL.</em></h1><div className="film-shutter-blades"/></>}
      {id==='achieve'&&<><Picture src={photos.achieve} className="film-achieve-photo"/><div className="film-side-shade"/><h1 className="film-single-word">ACHIEVE<span>.</span></h1><Stroke/></>}
      {id==='words'&&<><h1 className="film-word-stack">BELIEVE.<br/><em>DEVELOP.</em><br/>ACHIEVE.</h1><div className="film-stripes"/></>}
      {id==='star'&&<><div className="film-final-field"><PitchMotion/><Stroke circle/></div><div className="film-end-panel"><img className="film-official-logo" src={logo} alt=""/><div className="film-end-rule"/><h1>YOUR JOURNEY<br/><em>STARTS HERE.</em></h1><p>BELIEVE. DEVELOP. ACHIEVE.</p></div><div className="film-end-stripes"/></>}
      <div className="film-particles">{Array.from({length:12},(_,i)=><i key={i} style={{'--particle':i} as CSSProperties}/>)}</div>
      <div className="star-film-grain"/>
    </div>
    <div className="film-beat-lights" aria-hidden="true"><span className="film-beat-impact"/><i/><i/><b/><span className="film-secondary-strobes"><i/><i/></span></div>
    {!started&&<div className="film-start"><div className="film-start-panel">
      <span className="film-start-eyebrow">YOUR STAR JOURNEY</span>
      <SoundPreparation/>
      <h1>Turn your<br/><span>volume up<VolumeRise/></span></h1>
      <p className="film-start-copy">Headphones or speakers.<br/>Your journey starts here.</p>
      <button className="film-begin" type="button" autoFocus disabled={!ready} onClick={()=>void start()}>{ready?"Let's Begin":'Preparing your film…'}<span aria-hidden="true">↗</span></button>
      <div className="film-fx-notice"><p><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m10 2 8 15H2L10 2Zm0 5v4m0 3v.1"/></svg>Contains strobe lighting and flashing effects.</p>{reducedMotion?<span className="film-fx-status">Reduced motion is on. We’ll take you straight to Nova.</span>:<button type="button" className="film-fx-toggle" aria-pressed={!lightFx} onClick={()=>setLightFx(value=>!value)}>{lightFx?'Turn FX Off':'Turn FX On'}</button>}{!lightFx&&!reducedMotion&&<span className="film-fx-status" role="status">Lighting effects off</span>}</div>
      {audioError&&<p className="film-start-error" role="status">The music couldn’t start. Tap Let’s Begin to try again.</p>}
    </div></div>}
    {started&&waiting&&<p className="star-film-loading" role="status">Loading music…</p>}
    {started&&<footer className="star-film-footer"><span>BELIEVE. DEVELOP. ACHIEVE.</span><div ref={progress} className="star-film-progress"><div/></div></footer>}
  </dialog>,document.body);
}
