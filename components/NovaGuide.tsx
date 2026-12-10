'use client';
import {useId} from 'react';
import './star-signup-journey.css';
import '../app/player-portal/player-space.css';
import {useNovaSpeech,unlockNovaAudio} from './useNovaSpeech';

// Keep Nova exactly as approved: a still image with no deformation or movement.
export function NovaCharacter(){
 return <div className="nova-character"><img src="/nova/nova-master.webp" alt="Nova, your STAR journey guide" width={1024} height={1536}/><span className="nova-name">NOVA <small>Your STAR guide</small></span></div>;
}
export function NovaGuide({question,copy,children,player=false,stage='Your STAR journey',welcome=false,narration,narrationActive=true}:{question:string;copy?:string;children?:React.ReactNode;player?:boolean;stage?:string;welcome?:boolean;narration?:string;narrationActive?:boolean}){
 const id=useId();
 const voice=useNovaSpeech(narration||[question,copy].filter(Boolean).join(' '),narrationActive);
 return <div className={player?'player-space-shell journey-player-shell':''}><section onPointerDownCapture={()=>unlockNovaAudio()} className={`star-journey ${player?'star-journey-player':'star-journey-parent'} ${welcome?'nova-arrival':''}`} aria-labelledby={id}>
 <aside className="journey-guide"><div className="journey-guide-top"><img src="/images/star-colour-transparent.webp" width={130} height={68} alt="STAR Development Centre"/><span>{player?'Your game. Your journey.':'Believe. Develop. Achieve.'}</span></div><NovaCharacter/></aside>
 <div className={`journey-conversation ${player?'ps-paper':''}`}><p className={`journey-eyebrow ${player?'ps-tape':''}`}>{stage}</p><div className="journey-nova-label"><span aria-hidden="true">✦</span> NOVA <span className={`nova-voice-bars ${voice.speaking?'is-speaking':''}`} aria-hidden="true"><i/><i/><i/><i/></span></div><h2 id={id} tabIndex={-1} className="journey-question">{question}</h2>{copy&&<p className="journey-copy">{copy}</p>}
 <div className="nova-speech-status">{!narrationActive?<span>Opening Player Space…</span>:voice.speaking?<><span>Nova’s speaking</span><button type="button" onClick={voice.stop}>Stop speech</button></>:voice.blocked?<button type="button" onClick={()=>void voice.play()}>Tap to hear Nova</button>:<button type="button" onClick={()=>void voice.play()}>Replay Nova</button>}{voice.unavailable&&<small role="status">Audio couldn’t load. You can keep going or replay.</small>}</div>{children}</div>
 </section></div>;
}
