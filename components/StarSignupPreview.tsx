'use client';
import {useState} from 'react';
import type {Intake} from '../lib/playerOnboarding';
import {StarSignupJourney} from './StarSignupJourney';
import {StarSignupWelcome} from './StarSignupWelcome';
const sample:Intake={id:'preview',creator_id:'preview',guardian_id:'preview',player_user_id:null,portal_player_id:null,first_name:'',last_name:'',date_of_birth:null,details:{},photo_path:null,version:1,staff_accepted_at:null,completed_at:null,guardian_reviewed_at:null,assessment_status:'not_requested',assessment_requested_at:null,assessment_starts_at:null,assessment_venue:null,assessment_message:null,updated_at:''};
export function StarSignupPreview(){const[draft,setDraft]=useState(sample),[done,setDone]=useState(false);return done?<StarSignupWelcome intake={draft} preview/>:<StarSignupJourney draft={draft} preview onChange={setDraft} onSave={async p=>setDraft(p)} onReview={()=>setDone(true)} onExit={()=>{setDraft(sample);}} onPhoto={async()=>{throw Error('Photo uploads are available in signed-in signup. This preview does not upload or save photographs.');}}/>;}
