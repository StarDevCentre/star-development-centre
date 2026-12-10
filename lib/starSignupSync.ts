import type {SupabaseClient} from '@supabase/supabase-js';
import type {Intake} from './playerOnboarding';
import {journeyPositionProfile} from './starSignupJourney';
/** Runs only after guardian submission, through the existing family RLS. */
export async function syncJourneyCard(db:SupabaseClient,p:Intake,userId:string){
 if(!p.portal_player_id||p.guardian_id!==userId||p.details.journey_version!=='nova-v1')return;
 const id=p.portal_player_id,source=p.details.journey_card_photo;
 let photoPath:string|null=null;
 if(source){if(!source.startsWith(p.id+'/')||!/^[-0-9a-f]{36}\/[-0-9a-f]{36}\.jpg$/i.test(source))throw Error('Please choose the player-card photo again.');photoPath=id+'/'+source.split('/')[1];const existing=await db.storage.from('player-card-photos').download(photoPath);if(!existing.data){const download=await db.storage.from('player-intake-photos').download(source);if(download.error||!download.data)throw Error('The assessment request is saved, but her card photo could not be read. Please retry her card.');const upload=await db.storage.from('player-card-photos').upload(photoPath,download.data,{contentType:'image/jpeg',upsert:false});if(upload.error&&String((upload.error as {statusCode?:string}).statusCode)!=='409')throw Error('The assessment request is saved, but her card photo could not be saved. Please retry her card.');}}
 const r=await db.from('player_space_profiles').update({shirt_name:(p.details.preferred_name||p.first_name).slice(0,30),stronger_foot:['Right','Left','Both'].includes(p.details.stronger_foot)?p.details.stronger_foot:'',preferred_positions:journeyPositionProfile(p.details.positions||''),playing_teams:(p.details.current_teams||'').slice(0,200),ambition:(p.details.ambitions||p.details.goals||'').slice(0,500),photo_path:photoPath,portrait_mode:'photo_initials',builder_on_card:false,updated_by:userId,updated_at:new Date().toISOString()}).eq('player_id',id).select('player_id').single();
 if(r.error||!r.data)throw Error('Your assessment request is saved. Her player card could not finish saving; please retry the card below.');
}
