'use client';
import {useEffect,useRef,useState} from 'react';
import {NovaGuide} from './NovaGuide';
import {tourStops} from '../lib/novaNarration';

export function PlayerSpaceTour({playerId,preview,onBack}:{playerId?:string|null;preview:boolean;onBack:()=>void}){
 const[step,setStep]=useState(0),[ready,setReady]=useState(false),[slow,setSlow]=useState(false);
 const frame=useRef<HTMLIFrameElement>(null),root=useRef<HTMLElement>(null),current=useRef(0);current.current=step;
 const own=!!playerId&&!preview,base=own?`/player-portal?player=${encodeURIComponent(playerId!)}&novaTour=1`:'/player-portal/preview?novaTour=1';
 function show(index:number){frame.current?.contentWindow?.postMessage({type:'nova-tour:navigate',step:index},window.location.origin);}
 useEffect(()=>{
  const receive=(event:MessageEvent)=>{if(event.origin!==window.location.origin||event.source!==frame.current?.contentWindow||event.data?.type!=='nova-tour:ready')return;setReady(true);setSlow(false);show(current.current);};
  window.addEventListener('message',receive);const timer=window.setTimeout(()=>setSlow(true),18000);return()=>{window.removeEventListener('message',receive);window.clearTimeout(timer);};
 },[]);
 useEffect(()=>{if(ready)show(step);root.current?.scrollIntoView({block:'start',behavior:'auto'});},[step,ready]);
 const stop=tourStops[step];
 return <section ref={root} className="star-journey-root nova-live-tour" aria-label="Nova’s guided Player Space tour">
  <div className="nova-tour-rail"><NovaGuide player narrationActive={ready} stage={`Inside Player Space · ${step+1} of ${tourStops.length}`} question={stop.title} copy={stop.copy} narration={`${stop.title} ${stop.copy}`}>
   <div className="nova-tour-controls"><button className="journey-back" type="button" onClick={()=>step?setStep(v=>v-1):onBack()}>Back</button>{step<tourStops.length-1?<button className="journey-next" type="button" disabled={!ready} onClick={()=>setStep(v=>v+1)}>Show me {step===0?'Training':step===1?'Trophies':step===2?'Inbox':'Ask for Help'}</button>:<a className="journey-next" href={own?`/player-portal?player=${encodeURIComponent(playerId!)}`:'/player-portal/preview'}>{own?'Explore my Player Space':'Explore the sample space'}</a>}</div>
  </NovaGuide></div>
  <div className="nova-tour-window"><div className="nova-tour-window-label"><strong>{own?'YOUR PLAYER SPACE':'SAMPLE PLAYER SPACE'}</strong><span>{ready?stop.focus:'Opening Player Space…'}</span></div>{!own&&<p className="nova-tour-sample-note">This preview uses STAR’s sample player. Your own space will show your details and progress.</p>}<iframe ref={frame} src={base+'#home'} title={own?'Your actual Player Space':'The actual Player Space sample'} allow="autoplay"/>{slow&&!ready&&<p role="status">Player Space is taking a little longer. <a href={base}>Open it directly</a> or <button type="button" onClick={()=>{setSlow(false);setReady(false);if(frame.current)frame.current.src=base+'#home';}}>Try loading again</button>.</p>}</div>
 </section>;
}
