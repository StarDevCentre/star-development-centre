'use client';
import {useEffect,useRef,useState} from 'react';
import {novaClipKey} from '../lib/novaNarration';

let channel:HTMLAudioElement|null=null;
let unlocked=false;
let manifest:Promise<Record<string,string>>|null=null;
let envelopes:Promise<Record<string,number[]>>|null=null;
let levels:number[]=[];
export function novaSpeechLevel(){return channel&&!channel.paused?(levels[Math.floor(channel.currentTime*24)]||0):0;}
const SILENCE='data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==';
function audio(){return channel||(channel=new Audio());}
export function unlockNovaAudio(){
 if(typeof window==='undefined'||unlocked)return;
 const a=audio();a.src=SILENCE;
 void a.play().then(()=>{unlocked=true;window.dispatchEvent(new Event('nova-audio-ready'));}).catch(()=>{});
}
export function useNovaSpeech(transcript:string,enabled=true){
 const[speaking,setSpeaking]=useState(false),[blocked,setBlocked]=useState(false),[unavailable,setUnavailable]=useState(false);
 const current=useRef(0),started=useRef(false),active=useRef(false),url=useRef('');
 function stop(){current.current++;started.current=false;const a=audio();a.pause();a.onplay=a.onended=a.onerror=null;setSpeaking(false);}
 async function play(){
  const request=++current.current;setUnavailable(false);setBlocked(false);
  try{
   manifest??=fetch('/nova/audio/manifest.json').then(r=>{if(!r.ok)throw Error();return r.json();});
   envelopes??=fetch('/nova/audio/envelopes.json').then(r=>r.ok?r.json():{});
   const [clips,volume]=await Promise.all([manifest,envelopes]);if(!active.current||request!==current.current)return;
   const path=clips[novaClipKey(transcript)];if(!path)throw Error('Missing narration');
   levels=volume[novaClipKey(transcript)]||[];url.current=path;const a=audio();a.pause();a.src=path;a.preload='auto';
   a.onplay=()=>{if(active.current&&request===current.current){started.current=true;setSpeaking(true);setBlocked(false);}};
   a.onended=()=>{if(active.current&&request===current.current){setSpeaking(false);started.current=true;}};
   a.onerror=()=>{if(active.current&&request===current.current){setSpeaking(false);setUnavailable(true);}};
   await a.play();unlocked=true;
  }catch(e){if(!active.current||request!==current.current)return;setSpeaking(false);if(e instanceof DOMException&&e.name==='NotAllowedError')setBlocked(true);else setUnavailable(true);}
 }
 const playRef=useRef(play);playRef.current=play;
 useEffect(()=>{
  if(!enabled){active.current=false;setSpeaking(false);return;}
  active.current=true;started.current=false;void playRef.current();
  const begin=()=>{if(!started.current)void playRef.current();};
  const hide=()=>{if(document.hidden){audio().pause();setSpeaking(false);}};
  window.addEventListener('nova-audio-ready',begin);document.addEventListener('visibilitychange',hide);
  return()=>{active.current=false;current.current++;const a=audio();a.pause();a.onplay=a.onended=a.onerror=null;window.removeEventListener('nova-audio-ready',begin);document.removeEventListener('visibilitychange',hide);};
 },[transcript,enabled]);
 return{speaking,blocked,unavailable,play,stop};
}
