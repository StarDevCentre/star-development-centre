'use client';
import {useEffect,useState} from 'react';
import type {Intake} from '../lib/playerOnboarding';
import {supabaseBrowser as db} from '../lib/supabaseBrowser';
import {NovaGuide} from './NovaGuide';
import {PlayerSpaceTour} from './PlayerSpaceTour';
export function JourneyPortrait({path,name,lastName='',card=true}:{path:string|null;name:string;lastName?:string;card?:boolean}){
 const[url,setUrl]=useState(''),[failed,setFailed]=useState(false);
 useEffect(()=>{let active=true,object='';setUrl('');setFailed(false);if(path&&db)void db.storage.from('player-intake-photos').download(path).then(r=>{if(!active)return;if(r.data){object=URL.createObjectURL(r.data);setUrl(object);}else setFailed(true);});return()=>{active=false;if(object)URL.revokeObjectURL(object);};},[path]);
 return <div className={`journey-portrait ${card?'':'journey-identification'}`}>{url?<img src={url} alt={card?`${name}’s private player-card portrait`:'Private identification photograph'} onError={()=>{setUrl('');setFailed(true);}}/>:<span aria-label={path&&!failed?'Loading photograph':`${name} ${lastName} initials`}>{path&&!failed?'…':((name[0]||'S')+(lastName[0]||'')).toUpperCase()}</span>}{failed&&<small role="status">Photo unavailable. Your initials are shown.</small>}</div>;
}
export function StarSignupWelcome({intake,submitted=true,preview=false,cardError='',onRetry}:{intake:Intake;submitted?:boolean;preview?:boolean;cardError?:string;onRetry?:()=>Promise<void>}){
 const[part,setPart]=useState(-1),[retrying,setRetrying]=useState(false);const name=intake.details.preferred_name||intake.first_name||'STAR player',url=intake.portal_player_id?`/player-portal?player=${encodeURIComponent(intake.portal_player_id)}`:'/player-portal';
 const welcomeCopy=preview?'This is a fictional welcome preview. No player details or assessment request have been sent to STAR.':submitted?'Your details are with STAR. We’ll contact your parent to arrange your free assessment. Here’s your first STAR player card.':'Your answers are saved. Your parent or guardian needs to review them and send the assessment request.';
 if(part>=0)return <PlayerSpaceTour playerId={submitted?intake.portal_player_id:null} preview={preview||!submitted} onBack={()=>setPart(-1)}/>;
 return <div className="star-journey-root"><NovaGuide player stage="Your STAR welcome" question={`Welcome to STAR, ${name}!`} copy={welcomeCopy} narration={`Welcome to STAR! ${welcomeCopy}`}>
 <article className="journey-player-card"><div className="journey-card-top"><img src="/images/star-colour-transparent.webp" alt="STAR" width={100} height={55}/><span>MY FIRST CHAPTER</span></div><JourneyPortrait path={intake.details.journey_card_photo||null} name={intake.first_name} lastName={intake.last_name}/><h3>{name}</h3><p>{intake.details.positions||'My football. My journey.'}</p><strong>Believe. Develop. Achieve.</strong></article>{cardError&&<div className="journey-error" role="alert"><p>{cardError}</p><button type="button" disabled={retrying} onClick={async()=>{setRetrying(true);try{await onRetry?.();}finally{setRetrying(false);}}}>{retrying?'Saving card…':'Retry saving her card'}</button></div>}<button className="journey-next" type="button" onClick={()=>setPart(0)}>Nova, show me my Player Space</button>
 </NovaGuide></div>;
}
