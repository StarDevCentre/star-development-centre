'use client';
import {DirectBooking} from './DirectBooking';
import {useEffect,useRef,useState} from 'react';
import dynamic from "next/dynamic";
const OrganisationSchedule=dynamic(()=>import("./OrganisationSchedule").then(m=>m.OrganisationSchedule),{loading:()=> <p role="status">Loading coaching schedule…</p>});
import {OrganisationDevelopment} from './OrganisationDevelopment';
import {OrganisationUpcoming} from './OrganisationUpcoming';
import {OrganisationInbox} from './OrganisationInbox';
import {OrganisationInboxSummary} from './OrganisationInboxSummary';
import {OrganisationBrand} from './OrganisationBrand';
import {organisationTheme} from '../lib/organisationTheme';
import {OrganisationPromotion} from './OrganisationPromotion';
import type {User} from '@supabase/supabase-js';
import {supabaseBrowser} from '../lib/supabaseBrowser';
import {organisationCall,services,orgDate,type Organisation,type SharedPlayer,type Referral,type SessionRequest,type Observation,type OrganisationSummary} from '../lib/organisationPortal';
import {organisationResources} from '../lib/organisationResources';
import {Field,TextField,PortalForm,ReferralFields,ReferralList,RequestList,useOrganisationData} from './OrganisationPortalShared';
type ClubView={renderClub?:(org:Organisation)=>React.ReactNode};
export function OrganisationPortal({renderClub}:ClubView={}){
 const client=supabaseBrowser;
 const[user,setUser]=useState<User|null>(null),[ready,setReady]=useState(false),[mode,setMode]=useState('login'),[busy,setBusy]=useState(false),[error,setError]=useState(''),[notice,setNotice]=useState('');
 const[email,setEmail]=useState(''),[password,setPassword]=useState(''),[showPassword,setShowPassword]=useState(false),[resendSeconds,setResendSeconds]=useState(0);
 useEffect(()=>{const requested=new URLSearchParams(window.location.search).get('mode');if(requested==='register'||requested==='login'||requested==='reset')setMode(requested);const hash=new URLSearchParams(window.location.hash.slice(1));if(hash.get('error')){setError('This email link has expired or has already been used. Sign in with your password, or ask STAR to resend your unused invitation.');window.history.replaceState(null,'',window.location.pathname+'?mode=login')}},[]);
 useEffect(()=>{if(resendSeconds<=0)return;const timer=window.setTimeout(()=>setResendSeconds(v=>v-1),1000);return()=>window.clearTimeout(timer)},[resendSeconds]);
 // This user-editable flag controls password-setup presentation only; the server verifies organisation permissions.
 useEffect(()=>{if(!client){setReady(true);return}let alive=true,revision=0;client.auth.getUser().then(({data})=>{if(alive&&revision===0){setUser(data.user);if(data.user?.user_metadata?.organisation_password_setup===true)setMode('update')}}).catch(()=>{if(alive)setError('We could not check your account. Refresh and try again.')}).finally(()=>{if(alive)setReady(true)});const{data:{subscription}}=client.auth.onAuthStateChange((event,session)=>{revision++;if(alive){setUser(session?.user||null);setReady(true);if(event==='PASSWORD_RECOVERY'||session?.user.user_metadata?.organisation_password_setup===true){setMode('update');setError('');setNotice('')}}});return()=>{alive=false;subscription.unsubscribe()}},[client]);
 const confirmationUrl=()=>window.location.origin+'/school-club-portal?mode=login';
 function authError(cause:unknown){
  const code=typeof cause==='object'&&cause!==null&&'code' in cause?String(cause.code):'';
  if(code==='over_email_send_rate_limit'){setResendSeconds(60);return 'Account emails are temporarily unavailable because the email service has reached its sending limit. If you already received a confirmation email, use that link. Otherwise wait before requesting another email, or contact STAR. Your invitation has not been used.'}
  if(code==='over_request_rate_limit')return 'Too many attempts. Please wait a few minutes and try again.';
  if(code==='email_not_confirmed'){setMode('confirm');return 'Please confirm your email before signing in. Check your inbox and junk folder, or request another confirmation below.'}
  if(code==='invalid_credentials')return 'The email or password was not recognised. If you already have a STAR account, use its existing password or choose Forgot password.';
  if(code==='weak_password')return 'Choose a stronger password of at least 12 characters.';
  if(code==='user_already_exists'||code==='email_exists')return 'This email already has a STAR account. Choose Already have an account? Sign in, or reset your password.';
  return 'We could not complete this request. Check your connection and try again. If it continues, contact STAR.';
 }
 async function resendConfirmation(){if(!client||busy||resendSeconds)return;setBusy(true);setError('');setNotice('');try{const{error}=await client.auth.resend({type:'signup',email:email.trim().toLowerCase(),options:{emailRedirectTo:confirmationUrl()}});if(error)throw error;setResendSeconds(60);setNotice('If confirmation is needed, a new email is on its way. Check your inbox and junk folder.')}catch(cause){setError(authError(cause))}finally{setBusy(false)}}
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();if(!client||busy)return;setBusy(true);setError('');setNotice('');
  try{
   const address=email.trim().toLowerCase();
   if(mode==='register'){
    const result=await client.auth.signUp({email:address,password,options:{emailRedirectTo:confirmationUrl()}});
    if(result.error)throw result.error;setPassword('');setShowPassword(false);
    if(result.data.session){setUser(result.data.session.user)}else{setMode('confirm');setResendSeconds(60);setNotice('Check your inbox and junk folder for the confirmation link. If you already have a confirmed STAR account, sign in with your existing password.')}
   }else if(mode==='reset'){
    const{error}=await client.auth.resetPasswordForEmail(address,{redirectTo:confirmationUrl()});if(error)throw error;setNotice('If this account is registered, password recovery instructions have been sent. Check your inbox and junk folder.');
   }else if(mode==='update'){
    const{error}=await client.auth.updateUser({password,data:{organisation_password_setup:false}});if(error)throw error;setPassword('');setShowPassword(false);setMode('login');setNotice('Your password has been updated.');
   }else{
    const{error}=await client.auth.signInWithPassword({email:address,password});if(error)throw error;setPassword('');
   }
  }catch(cause){setError(authError(cause))}finally{setBusy(false)}
 }
 function changeMode(next:string){setMode(next);setPassword('');setShowPassword(false);setError('');setNotice('')}
 if(!ready)return <p role="status">Checking your account…</p>;
 if(!client)return <p>Portal sign-in is currently unavailable. Please contact STAR.</p>;
 if(user&&mode!=='update')return <OrganisationAccess renderClub={renderClub} key={user.id} onSignOut={()=>void client.auth.signOut()} email={user.email||''}/>;
 return <section className="org-card org-auth"><p className="org-eyebrow">INVITATION ONLY</p><h2>{mode==='register'?'Activate your invited account':mode==='confirm'?'Confirm your email':mode==='reset'?'Reset your password':mode==='update'?'Choose your password':renderClub?'Club sign in':'School & club sign in'}</h2><p>{mode==='update'?'Your email link has verified your address. Choose a password to continue into your organisation.':'Use the email address invited by STAR. New invitees should open their personal invitation email. Each staff member has their own account.'}</p>
 {mode==='confirm'?<><p>Open the confirmation link sent to <strong>{email}</strong>, then return here to sign in. Your organisation invitation is accepted after your email is verified.</p><button type="button" className="org-secondary" disabled={busy||resendSeconds>0} onClick={()=>void resendConfirmation()}>{busy?'Please wait…':resendSeconds>0?'Resend available in '+resendSeconds+'s':'Resend confirmation email'}</button></>:
 <form className="org-form" onSubmit={submit}><fieldset disabled={busy}>
 {mode!=='update'&&<label>Invited email address<input name="email" type="email" required maxLength={254} autoComplete="email" autoCapitalize="none" spellCheck={false} value={email} onChange={e=>setEmail(e.target.value)}/></label>}
 {mode!=='reset'&&<label>Password<input name="password" type={showPassword?'text':'password'} required minLength={mode==='login'?1:12} autoComplete={mode==='login'?'current-password':'new-password'} value={password} onChange={e=>setPassword(e.target.value)}/><button type="button" className="org-text" aria-pressed={showPassword} onClick={()=>setShowPassword(v=>!v)}>{showPassword?'Hide password':'Show password'}</button>{mode!=='login'&&<span className="org-hint">Use at least 12 characters.</span>}</label>}
 <button className="org-primary" type="submit">{busy?'Please wait…':mode==='register'?'Create invited account':mode==='reset'?'Send password reset':mode==='update'?'Save password':'Sign in'}</button></fieldset></form>}
 <div className="org-buttons">{mode!=='update'&&['login','register','reset'].filter(x=>x!==mode).map(x=><button type="button" className="org-text" key={x} onClick={()=>changeMode(x)}>{x==='login'?'Already have an account? Sign in':x==='register'?'Activate an invitation':'Forgot password?'}</button>)}</div>{error&&<p role="alert" className="org-error">{error}</p>}{notice&&<p role="status">{notice}</p>}</section>;
}

function OrganisationAccess({onSignOut,email,renderClub}:ClubView & {onSignOut:()=>void;email:string}){
 const[state,setState]=useState<{organisations:Organisation[]}|null>(null),[error,setError]=useState(''),[selected,setSelected]=useState(''),[version,setVersion]=useState(0);
 useEffect(()=>{let alive=true;setState(null);organisationCall('accept').then(()=>organisationCall<{organisations:Organisation[]}>('workspace')).then(data=>{if(alive){setState(data);setSelected(v=>data.organisations.some(o=>o.id===v)?v:data.organisations[0]?.id||'')}}).catch(e=>{if(alive)setError(e.message)});return()=>{alive=false}},[version]);
 return <><div className="org-row org-account"><span>{email}</span><button className="org-text" onClick={onSignOut}>Sign out</button></div>{error&&<p role="alert" className="org-error">{error}</p>}{!state&&!error&&<p role="status">Verifying your invitation…</p>}{state&&!state.organisations.length&&<section className="org-card"><h2>A current STAR invitation is required</h2><p>Sign in with your invited email and confirm your email address. An unused invitation expires after 14 days. Contact STAR if it needs renewing.</p><button className="org-secondary" onClick={()=>{setError('');setVersion(v=>v+1)}}>Check invitation again</button></section>}{state&&state.organisations.length>0&&<><label className="org-picker">Your organisation<select value={selected} onChange={e=>setSelected(e.target.value)}>{state.organisations.map(o=><option key={o.id} value={o.id}>{o.name}</option>)}</select></label>{state.organisations.filter(o=>o.id===selected).map(org=>renderClub?(org.kind==='club'?<div key={org.id}>{renderClub(org)}</div>:<a key={org.id} href="/school-club-portal">Open the school portal ↗</a>):<OrganisationWorkspace key={org.id} org={org}/>)}</>}</>;
}
function OrganisationWorkspace({org}:{org:Organisation}){
 const{data,error,loading,refresh}=useOrganisationData<{players:SharedPlayer[];referrals:Referral[];requests:SessionRequest[];observations:Observation[];summary:OrganisationSummary}>('organisation',{organisation_id:org.id});
 const[referralDraft,setReferralDraft]=useState<{id:string;name:string}|null>(null);const referralHeading=useRef<HTMLHeadingElement>(null);
 const[tab,setTab]=useState(()=>typeof window!=='undefined'&&new URLSearchParams(window.location.search).get('inbox')==='1'?'Inbox':'Overview'),[search,setSearch]=useState(''),[category,setCategory]=useState('All');const tabs=['Overview','Inbox','Coaching schedule','Referrals','Players','Teams & progress','Book coaching','Session requests','Resources','Promote STAR'];
 useEffect(()=>{if(tab==='Referrals'&&referralDraft)referralHeading.current?.focus()},[tab,referralDraft]);
 return <div className="org-workspace" style={organisationTheme(org.brand_colour)}><OrganisationBrand org={org}/><div className="org-buttons"><button className="org-secondary" onClick={refresh} disabled={loading}>{loading?'Refreshing…':'Refresh organisation'}</button></div><nav className="org-tabs" aria-label="School and club portal">{tabs.map(t=><button key={t} aria-current={t===tab?'page':undefined} onClick={()=>{setReferralDraft(null);setTab(t)}}>{t}</button>)}</nav>{error&&<p className="org-error" role="alert">{error}</p>}{!data&&loading&&<p role="status">Loading your organisation…</p>}{data&&<>
 {tab==='Teams & progress'&&<OrganisationDevelopment key={org.id} organisationId={org.id} onRefer={entry=>{setReferralDraft(entry);setTab('Referrals')}}/>}
 {tab==='Promote STAR'&&<OrganisationPromotion org={org}/>}
 {tab==='Coaching schedule'&&<><DirectBooking organisationId={org.id}/><OrganisationSchedule organisationId={org.id}/></>}
 {tab==='Book coaching'&&<DirectBooking organisationId={org.id}/>}
 {tab==='Inbox'&&<OrganisationInbox organisationId={org.id}/>}
 {tab==='Overview'&&<><OrganisationUpcoming organisationId={org.id} onOpen={()=>setTab('Coaching schedule')}/><OrganisationInboxSummary organisationId={org.id} onOpen={()=>setTab('Inbox')}/><section className="org-card"><h3>Your work with STAR</h3><dl className="org-metrics"><div><dt>Referrals received</dt><dd>{data.summary?.referrals??data.referrals.length}</dd></div><div><dt>First session attended</dt><dd>{data.summary?.first_attended??0}</dd></div><div><dt>Completed coaching requests</dt><dd>{data.summary?.sessions_delivered??0}</dd></div></dl><p className="org-hint">All-time totals. Coaching requests count visits or blocks marked completed by STAR.</p></section><div className="org-stats">{[['Referrals',data.referrals.length],['Linked players',data.players.length],['Session requests',data.requests.length]].map(([label,value])=><button key={label} onClick={()=>setTab(label==='Linked players'?'Players':String(label))}><strong>{value}</strong><span>{label}</span></button>)}</div><section className="org-card"><p className="org-eyebrow">YOUR NEXT STEP</p><h3>Bring the right support together.</h3><p>Refer a player, book standard coaching or share an observation about a linked player. Standard bookings confirm immediately; bespoke requests are quoted separately.</p><div className="org-buttons"><button className="org-primary" onClick={()=>setTab('Referrals')}>Refer a player →</button><button className="org-secondary" onClick={()=>setTab('Book coaching')}>Book coaching</button></div></section><section className="org-card"><h3>Player information is shared by agreement.</h3><p>Every invited staff member in your organisation can see its linked players once a parent approves sharing. You see current goals, attendance from the last 90 days and feedback selected by STAR.</p></section></>}
 {tab==='Referrals'&&<div className="org-columns"><section className="org-card"><h3 ref={referralHeading} tabIndex={-1}>{referralDraft?'Refer '+referralDraft.name+' to STAR':'Refer a player to STAR'}</h3>{referralDraft&&<p className="org-hint">The name has been filled in from your register. Complete the referral details below. Submitting a referral does not create an account or grant access to STAR player records.</p>}<PortalForm key={referralDraft?.id||'new-referral'} action="referral" extra={{organisation_id:org.id}} onSaved={refresh} label="Submit referral"><ReferralFields playerName={referralDraft?.name}/></PortalForm><h3>Let the parent complete it</h3><p>Share this link so the parent can sign in or create a parent account and submit the referral themselves.</p><label>Parent referral link<input readOnly value={typeof window!=='undefined'?window.location.origin+'/refer/'+org.referral_code:''} onFocus={e=>e.target.select()}/></label></section><section><h3>Referral tracker</h3><ReferralList items={data.referrals}/></section></div>}
 {tab==='Players'&&<div className="org-stack">{!data.players.length&&<section className="org-card"><h3>No shared players yet</h3><p>STAR creates the connection with an existing player record. The parent then approves sharing from their Parent Portal. A referral alone does not grant access.</p></section>}{data.players.map(p=><article className="org-card" key={p.link_id}><h3>{p.name}</h3><h4>Current development goals</h4>{p.goals.length?<ul>{p.goals.map((g,i)=><li key={i}>{g.goal}</li>)}</ul>:<p>No current goals to show.</p>}<h4>Feedback & suggested support</h4>{p.updates.length?p.updates.map(u=><div className="org-response" key={u.id}><p className="org-hint">{orgDate(u.created_at)}</p><p>{u.feedback}</p>{u.suggested_support&&<p><strong>Suggested support:</strong> {u.suggested_support}</p>}</div>):<p>STAR has not shared feedback yet.</p>}<details><summary>STAR attendance · last 90 days ({p.attendance.length})</summary>{p.attendance.map((a,i)=><p key={i}>{orgDate(a.date)} · {a.title} · <strong>{a.status}</strong></p>)}</details><details><summary>Share an observation with STAR</summary><PortalForm action="observation" extra={{organisation_id:org.id,link_id:p.link_id}} onSaved={refresh} label="Share observation"><TextField label="What have you noticed in training or matches?" name="observation"/><p className="org-hint">Use football examples. For safeguarding concerns, use your organisation’s safeguarding process and contact STAR directly.</p></PortalForm></details>{data.observations.filter(o=>o.link_id===p.link_id).map(o=><div className="org-response" key={o.id}><p><strong>Your organisation:</strong> {o.observation}</p>{o.response&&<p><strong>STAR:</strong> {o.response}</p>}</div>)}</article>)}</div>}
 {tab==='Session requests'&&<div className="org-columns"><section className="org-card"><h3>Bespoke coaching · price on quotation</h3><p>Describe what you need. For priced standard services, choose Book coaching.</p><OrganisationRequestForm org={org} onSaved={refresh}/></section><section><h3>Your requests</h3><RequestList items={data.requests}/></section></div>}
 {tab==='Resources'&&<><section className="org-card"><h3>Ideas for your next session</h3><p>Practical STAR resources for schools and clubs. Adapt space, pace and challenge to your players and venue.</p><div className="org-columns"><label>Search resources<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Passing, confidence, sensory…"/></label><label>Category<select value={category} onChange={e=>setCategory(e.target.value)}>{['All',...new Set(organisationResources.map(r=>r.category))].map(c=><option key={c}>{c}</option>)}</select></label></div></section><div className="org-resource-grid">{organisationResources.filter(r=>(category==='All'||r.category===category)&&[r.title,r.category,...r.body].join(' ').toLowerCase().includes(search.toLowerCase())).map(r=><article className="org-card" key={r.id}><p className="org-eyebrow">{r.category}</p><h3>{r.title}</h3><p className="org-hint">{r.meta}</p><details><summary>Open resource</summary>{r.body.map((p,i)=><p key={i}>{p}</p>)}</details></article>)}</div></>}
 </>}</div>;
}


function OrganisationRequestForm({org,onSaved}:{org:Organisation;onSaved:()=>void}){
 const[service,setService]=useState('bespoke');
 const bespoke=service==='bespoke',individual=service==='player_observation';
 return <PortalForm action="request" extra={{organisation_id:org.id,...(bespoke?{preferred_dates:'To be discussed',venue:'To be discussed'}:{})}} onSaved={()=>{setService('bespoke');onSaved()}} label={bespoke?'Send bespoke request':'Send session request'}>
  <label>Service<select name="service" required value={service} onChange={e=>setService(e.target.value)}><option value="">Choose a service</option>{Object.entries(services).filter(([id,s])=>id==='bespoke'&&s.kinds.includes(org.kind)).map(([id,s])=><option value={id} key={id}>{s.label}</option>)}</select></label>
  {service&&<div key={service}>
   {!bespoke&&<><Field label={individual?'Match or training dates and times':'Preferred dates or times'} name="preferred_dates" maxLength={300}/><Field label={individual?'Match or training venue':'Venue / location'} name="venue" maxLength={300}/></>}
   {bespoke?<label>Your bespoke request<textarea name="details" required minLength={10} maxLength={2000} rows={12} placeholder="Describe what you have in mind in your own words. Include any preferred dates, location or other details if you have them."/></label>:individual?<label>Player’s details and observation focus<textarea name="details" required minLength={10} maxLength={2000} rows={8} placeholder="Tell us the player’s name, team and playing position, and what you would like STAR to observe. For example: movement off the ball, decision-making, confidence or a particular match situation."/></label>:<TextField label="Age group, group size and what you would like support with" name="details"/>}
  </div>}
 </PortalForm>;
}


