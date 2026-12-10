'use client';

import {useEffect, useRef, useState, type CSSProperties, type ReactNode} from 'react';
import {createPortal} from 'react-dom';
import {starIntroDuration, starIntroPosition, starIntroShots} from '../lib/starIntroTimeline';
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

/** A silent, original motion sequence. Nova mounts only after this dialog closes. */
export function StarCinematicIntro({complete,reducedMotion}:{complete:()=>void;reducedMotion:boolean}) {
  const dialog=useRef<HTMLDialogElement>(null), progress=useRef<HTMLDivElement>(null);
  const elapsed=useRef(0), previous=useRef<number|null>(null), current=useRef(-1);
  const [ready,setReady]=useState(false),[paused,setPaused]=useState(false),[hidden,setHidden]=useState(false),[shot,setShot]=useState(0);
  const [lightFx,setLightFx]=useState(true);
  const stopped=paused||hidden||reducedMotion;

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
    // An unavailable photo must never trap someone outside their registration.
    const fallback=window.setTimeout(()=>{if(active)setReady(true);},3000);
    void Promise.all(images).then(()=>{if(active)setReady(true);});
    return()=>{active=false;window.clearTimeout(fallback);};
  },[]);
  useEffect(()=>{
    previous.current=null;
    if(!ready||stopped)return;
    let frame=0;
    const tick=(now:number)=>{
      // Use wall-clock time so a slow device cannot stretch the opening.
      // Visibility changes reset this clock, preserving intentional tab pauses.
      if(previous.current!==null)elapsed.current+=Math.max(now-previous.current,0);
      previous.current=now;
      if(elapsed.current>=starIntroDuration){complete();return;}
      const position=starIntroPosition(elapsed.current);
      if(position.index!==current.current){current.current=position.index;setShot(position.index);}
      progress.current?.style.setProperty('--film-progress',String(elapsed.current/starIntroDuration));
      frame=requestAnimationFrame(tick);
    };
    frame=requestAnimationFrame(tick);
    return()=>{cancelAnimationFrame(frame);previous.current=null;};
  },[ready,stopped,complete]);

  const selected=reducedMotion?starIntroShots.at(-1)!:starIntroShots[shot];
  const id=selected.id;
  return createPortal(<dialog ref={dialog} className="star-film" aria-label="Welcome to STAR" aria-describedby="star-film-description" onCancel={e=>{e.preventDefault();complete();}} data-paused={stopped||!ready} data-reduced={reducedMotion} data-light-fx={lightFx&&!reducedMotion}>
    <p id="star-film-description" className="star-film-sr">A 25-second silent football introduction with fast motion and brief stadium light effects. Use Light FX to turn the light effects off, or skip at any time to meet Nova.</p>
    <header className="star-film-chrome"><span>STAR <i/> SOMERSET</span><div>{!reducedMotion&&<button type="button" className="film-light-toggle" onClick={()=>setLightFx(value=>!value)} aria-pressed={lightFx} aria-label={lightFx?'Turn light effects off':'Turn light effects on'}>Light FX <b>{lightFx?'ON':'OFF'}</b></button>}{!reducedMotion&&<button type="button" onClick={()=>setPaused(value=>!value)} aria-label={paused?'Play introduction':'Pause introduction'}>{paused?'Play':'Pause'}</button>}<button type="button" autoFocus onClick={complete}>Skip intro <span aria-hidden="true">↗</span></button></div></header>
    <div key={id} className={`star-film-shot shot-${id}`} style={{'--shot-duration':`${selected.duration}ms`} as CSSProperties} aria-hidden="true">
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
      <div className="film-light-rig"><i/><i/><i/></div>
      <div className="film-lens-hit"/>
      <div className="film-particles">{Array.from({length:12},(_,i)=><i key={i} style={{'--particle':i} as CSSProperties}/>)}</div>
      <div className="star-film-grain"/>
    </div>
    {(!ready&&!reducedMotion)&&<p className="star-film-loading" role="status">Opening your STAR journey…</p>}
    <footer className="star-film-footer"><span>{reducedMotion?'WELCOME TO STAR':'BELIEVE. DEVELOP. ACHIEVE.'}</span>{(id==='star'||reducedMotion)&&<button type="button" onClick={complete}>Meet Nova <span aria-hidden="true">→</span></button>}<div ref={progress} className="star-film-progress"><div/></div></footer>
  </dialog>,document.body);
}
