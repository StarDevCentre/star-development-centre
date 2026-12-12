"use client";

import {usePlayerDraftGuard,playerMayNavigate} from "./usePlayerDraftGuard";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { achievementDate, badgeById, todayInLondon, type PlayerAchievement } from "../lib/achievementBadges";
import { addDays, cosmetics, defaultProfile, weekOf, type PracticeInput, type SpaceActions, type SpaceData } from "../lib/playerSpace";
import { PracticeRating, PracticeRatingSummary } from "./PlayerPracticeRatings";
import { PracticeHistory, PlayerJourneyTimeline } from "./PlayerProgress";
import { PlayerSpaceStyle } from "./PlayerSpaceStyle";
import { NextSessionHero, PlayerSessions } from "./PlayerSessions";
import {PlayerSafeguardingHelp} from './PlayerSafeguardingHelp';
import {safeguarding} from '../lib/safeguarding';
import { PlayerMessages } from "./PlayerMessages";
import {QuickPracticeCheckIn} from "./QuickPracticeCheckIn";
import { PlayerMatchday } from "./PlayerMatchday";
import {PlayerLearningCollection} from './PlayerLearningCollection';
import {learningRewards,learningHairstyles,extraKey,badgeKey} from '../lib/learningRewards';
import {PlayerSquadBuilder} from './PlayerSquad';
import {PlayerFootballHistory,type HistorySnapshot} from "./PlayerFootballHistory";
import {PlayerBootLocker} from './PlayerBootLocker';
import {illustratedScenes} from '../lib/playerScenes';
import {collectibleBoots,bootKey} from '../lib/bootChallenges';
import { PlayerLearning } from "./PlayerLearning";
import { PlayerSharing } from "./PlayerSharing";
import { PlayerNotifications } from "./PlayerNotifications";
import { PlayerAccountSetup } from "./PlayerAccountSetup";
import { PlayerInstall } from "./PlayerInstall";
import {PlayerWelcome} from "./PlayerWelcome";
import {PlayerPhoneAlerts} from "./PlayerPhoneAlerts";
import type { PortalFeatureActions } from "../lib/playerPortalFeatures";
import { PlayerWeekHighlights,PlayerNextUnlock } from "./PlayerWeekHighlights";
import { PlayerPracticeSaved } from "./PlayerPracticeSaved";
import { savePracticeMoment,type SavedPracticeMoment } from "../lib/playerSpaceHighlights";
import { PlayerCard } from "./PlayerCard";
import { PlayerTrophyCabinet } from "./PlayerTrophyCabinet";
import { PlayerPersonalGoals } from "./PlayerPersonalGoals";
import { SpaceIcon, type SpaceIconName } from "./PlayerSpaceIcons";

import {tourStops} from '../lib/novaNarration';
import {PlayerSpaceHeader,nav,type Tab} from "./PlayerSpaceChrome";
export {PlayerSpaceHeader,PlayerSpaceHero} from "./PlayerSpaceChrome";
const playerTabs:Tab[]=["home","training","journey","trophies","sessions","messages","learn","matchday","sharing","updates","squad","boots","builder","history"];

function AwardDetails({ award, onClose }: { award: PlayerAchievement | undefined; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (award && dialog.current && !dialog.current.open) dialog.current.showModal(); if (!award && dialog.current?.open) dialog.current.close(); }, [award]);
  const badge = award?.badge_id ? badgeById.get(award.badge_id) : undefined;
  return <dialog ref={dialog} className="ps-award-dialog" onClose={onClose} aria-labelledby="ps-award-title"><button autoFocus className="ps-dialog-close" aria-label="Close badge details" onClick={() => { dialog.current?.close(); onClose(); }}>×</button>{award && <>{badge ? <Image src={badge.image} alt={badge.title + " badge"} width={260} height={260}/> : <SpaceIcon name="trophy"/>}<span className="ps-eyebrow">{badge?.collection || "COACH RECOGNITION"}</span><h2 id="ps-award-title">{award.title}</h2><time dateTime={award.awarded_on}>{achievementDate(award.awarded_on)}</time><div className="ps-coach-note"><strong>Your coach noticed…</strong><p>{award.description}</p></div></>}</dialog>;
}

export function PlayerSpace({ data, userKey, onSavePractice, onRefresh, onSignOut, onUpdateProfile, onSaveGoal, onCelebrate, actorRole="player", linkedPlayerIds = [], syncError="", demo = false, readOnlyPreview=false, ownerHistory, ...featureActions }: SpaceActions & PortalFeatureActions & { actorRole?:"player"|"guardian"; linkedPlayerIds?:string[]; syncError?:string; readOnlyPreview?:boolean; ownerHistory?:HistorySnapshot; data: SpaceData; userKey: string; onSavePractice: (value: PracticeInput) => Promise<void>; onRefresh?: () => void; onSignOut?: () => Promise<void>; demo?: boolean }) {
  const [savedMoment,setSavedMoment]=useState<SavedPracticeMoment|null>(null);
  const [styleRequest,setStyleRequest]=useState(0);
  const [cardRequest,setCardRequest]=useState(0);
  const cardRequestPlayer=useRef("");
  const [learningBoot,setLearningBoot]=useState<string|null>(null);
  const [newExtrasArea,setNewExtrasArea]=useState<'style'|'boots'>('style');
  const [week, setWeek] = useState(() => weekOf(todayInLondon()));
  const [tab, setTab] = useState<Tab>("home");
  const activeTab=useRef<Tab>("home");
  const [playerId, setPlayerId] = useState(data.players[0]?.id || "");
  const linkedPlayerRequest=useRef('');
  useEffect(()=>{
    if(linkedPlayerRequest.current===userKey)return;
    const requested=new URLSearchParams(window.location.search).get('player');
    if(data.players.length){linkedPlayerRequest.current=userKey;if(requested&&data.players.some(p=>p.id===requested))setPlayerId(requested);}
  },[userKey,data.players]);
  const [more,setMore] = useState(false);
  const [account, setAccount] = useState(false);
  const [newExtras,setNewExtras] = useState<string[]>([]);
  const seenExtras = useRef<{playerId:string;keys:string[]}>({playerId:"",keys:[]});
  const [selectedAward, setSelectedAward] = useState<string | null>(null);
  const [activeAssignment, setActiveAssignment] = useState<string | null>(null);
  const [date, setDate] = useState(todayInLondon);
  const [minutes, setMinutes] = useState("15");
  const [confidence, setConfidence] = useState<number | null>(null);
  const [enjoyment, setEnjoyment] = useState<number | null>(null);
  const [reflection, setReflection] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const saving = useRef(false);
  const pageHeading = useRef<HTMLHeadingElement>(null);
  const player = data.players.find(value => value.id === playerId) || data.players[0];
  const id = player?.id || "";
  const helpPreview = demo || readOnlyPreview;
  const canMessagePrivately = !helpPreview && linkedPlayerIds.includes(id);
  const awards = data.awards.filter(value => value.player_id === id);
  const assignments = data.assignments.filter(value => value.player_id === id);
  const diary = data.diary.filter(value => assignments.some(item => item.id === value.assignment_id));
  const goals = data.goals.filter(value => value.player_id === id);
  const sessions = data.sessions.filter(value => value.player_id === id);
  const assessments = data.assessments.filter(value => value.player_id === id);
  const reports = data.reports.filter(value => value.player_id === id);
  const feedback = data.feedback.filter(value => diary.some(item => item.id === value.diary_id));
  const nextGoal = goals.find(value => value.status !== "achieved");
  const achieved = goals.filter(value => value.status === "achieved").length;
  const latestFeedback = [...feedback].sort((a, b) => b.reviewed_at.localeCompare(a.reviewed_at))[0];
  const notifications=data.notifications.filter(n=>n.player_id===id);
  const unread=notifications.filter(n=>!data.notificationReads.includes(n.id)).length;
  const coachNotes=data.coachNotes.filter(n=>n.player_id===id);
  const profile = data.profiles.find(value => value.player_id === id);
  const personalGoals = data.personalGoals.filter(value => value.player_id === id);
  const unlocks = data.unlocks.filter(value=>value.player_id===id);
  const goalEvents = data.goalEvents.filter(value=>value.player_id===id);
  const weekly = assignments.filter(value => !value.is_optional && value.week_start === week);
  const ongoing = assignments.filter(value => !value.is_optional && !value.week_start);
  const extras = assignments.filter(value => value.is_optional && (!value.week_start || value.week_start === week));
  const visibleAssignments = [...weekly.sort((a,b)=>(a.practice_day??7)-(b.practice_day??7)), ...ongoing, ...extras];
  useEffect(() => { setSavedMoment(null); setStyleRequest(0); setCardRequest(0); setSelectedAward(null); setActiveAssignment(null); setReflection(""); setConfidence(null); setEnjoyment(null); setError(""); setMessage(""); }, [id]);

  useEffect(()=>{
    const keys=data.unlocks.filter(u=>u.player_id===id).map(u=>u.cosmetic);
    if(seenExtras.current.playerId===id){
      const added=keys.filter(key=>!seenExtras.current.keys.includes(key));
      if(added.length){setNewExtrasArea(added.some(key=>collectibleBoots.some(b=>bootKey(b.id)===key))?'boots':'style');setNewExtras(added.map(key=>{const lr=learningRewards.find(r=>extraKey(r)===key||badgeKey(r.id)===key),hair=learningHairstyles.find(h=>'hair-'+h.key===key);const boot=collectibleBoots.find(b=>bootKey(b.id)===key);if(boot)return boot.name+' boots';if(lr)return key.startsWith('learning-badge-')?`${lr.title} badge`:`${lr.extra} ${lr.kind==='theme'?'background':lr.kind}`;if(hair)return `${hair.label} hairstyle`;const c=cosmetics.find(c=>c.key===key);return c?`${c.title} ${key.startsWith('avatar-')?'avatar':key.startsWith('ball-')?'ball':'decoration'}`:key;}));}
    }else setNewExtras([]);
    seenExtras.current={playerId:id,keys};
  },[id,data.unlocks]);

  usePlayerDraftGuard(!!activeAssignment&&(!!reflection.trim()||confidence!==null||enjoyment!==null));
  function navigate(value: Tab) { if(value!==tab&&!playerMayNavigate())return false; const url=new URL(window.location.href);url.hash=value;if(window.location.hash!==url.hash)window.history.pushState(null,"",url); if(value!=='learn')setLearningBoot(null); if(value!=="home"){setStyleRequest(0);setCardRequest(0);} activeTab.current=value;setTab(value); setAccount(false); setMore(false); setMessage(""); setError(""); requestAnimationFrame(() => { pageHeading.current?.focus({ preventScroll: true }); if(new URLSearchParams(window.location.search).get("novaTour")!=="1")pageHeading.current?.scrollIntoView({ block: "start", behavior: "auto" }); }); return true; }
  useEffect(()=>{const read=(event?:Event)=>{const requested=window.location.hash.slice(1) as Tab;const value=playerTabs.includes(requested)?requested:'home';if(event&&value!==activeTab.current&&!playerMayNavigate()){const url=new URL(window.location.href);url.hash=activeTab.current;window.history.pushState(null,'',url);return;}activeTab.current=value;setTab(value);setAccount(false);setMore(false);};read();window.addEventListener('popstate',read);window.addEventListener('hashchange',read);return()=>{window.removeEventListener('popstate',read);window.removeEventListener('hashchange',read);};},[]);
  useEffect(()=>{if(!window.location.hash&&new URLSearchParams(window.location.search).get('updates')==='1')setTab('updates');},[]);
  useEffect(()=>{if(!demo||window.location.hash)return;const showcase=new URLSearchParams(window.location.search).get('showcase');if(showcase==='training'||showcase==='trophies'||showcase==='home'||showcase==='learn'||showcase==='squad'||showcase==='boots'||showcase==='builder')setTab(showcase);if(showcase==='boot-challenges'){setTab('learn');setLearningBoot('first-touch');}},[demo]);

  useEffect(()=>{
    if(new URLSearchParams(window.location.search).get('novaTour')!=='1'||window.parent===window)return;
    const receive=(event:MessageEvent)=>{
      if(event.origin!==window.location.origin||event.source!==window.parent||event.data?.type!=='nova-tour:navigate')return;
      const step=event.data.step;if(!Number.isInteger(step)||step<0||step>=tourStops.length)return;
      const stop=tourStops[step];navigate(stop.tab);
      requestAnimationFrame(()=>{requestAnimationFrame(()=>{
        document.querySelectorAll('.nova-tour-highlight').forEach(el=>el.classList.remove('nova-tour-highlight'));
        const target=document.querySelector(stop.target)||document.querySelector('.ps-content');
        target?.classList.add('nova-tour-highlight');if(target)window.scrollTo({top:target.getBoundingClientRect().top+window.scrollY-(step===4?Math.max(20,(window.innerHeight-target.getBoundingClientRect().height)/2):20),behavior:'smooth'});
      });});
    };
    window.addEventListener('message',receive);window.parent.postMessage({type:'nova-tour:ready'},window.location.origin);
    return()=>window.removeEventListener('message',receive);
  },[]);
  function openStyle(){if(navigate("home"))setStyleRequest(v=>v+1);}
  function openCard(){if(navigate("home")){cardRequestPlayer.current=id;setCardRequest(v=>v+1);}}
  function startPractice(assignmentId: string) { if(activeAssignment&&!playerMayNavigate())return;setReflection("");setSavedMoment(null); setDate(todayInLondon()); const task=assignments.find(a=>a.id===assignmentId); setWeek(task?.week_start || weekOf(todayInLondon())); setMinutes(String(task?.suggested_minutes || 15)); setConfidence(null); setEnjoyment(null); setActiveAssignment(assignmentId); navigate("training"); }
  async function recordPractice(event: React.FormEvent) {
    event.preventDefault();
    if (!activeAssignment || !assignments.some(value => value.id === activeAssignment) || saving.current || !reflection.trim()) return;
    saving.current = true; setBusy(true); setError(""); setMessage("");
    try {
      const moment=await savePracticeMoment(data,id,{ assignment_id:activeAssignment,practice_date:date,minutes:Number(minutes),reflection:reflection.trim(),confidence,enjoyment },onSavePractice);
      setConfidence(null); setEnjoyment(null); setReflection(""); setActiveAssignment(null); setSavedMoment(moment);
    }
    catch (value) { setError(value instanceof Error ? value.message : "Could not save your practice. Please try again."); }
    finally { saving.current = false; setBusy(false); }
  }
  const trophyPreview = <PlayerTrophyCabinet key={`trophies-${id}`} awards={awards} celebrated={data.celebrated} lights={profile?.cabinet_lights ?? defaultProfile.cabinet_lights} compact={tab === "home"} onOpen={() => navigate("trophies")} onSelect={setSelectedAward} onLights={value => onUpdateProfile(id, { cabinet_lights: value })} onCelebrate={onCelebrate}/>;
  const playerCard = <PlayerCard lastName={player?.last_name} key={`card-${id}`} name={player?.first_name || "YOUR NAME"} playerId={id} userKey={userKey} profile={profile} unlocks={unlocks} onUpdateProfile={onUpdateProfile} demo={demo} openRequest={cardRequestPlayer.current===id?cardRequest:0}/>;

  function guardPreviewClick(event:React.MouseEvent<HTMLDivElement>){
    if(!readOnlyPreview)return;
    const target=event.target as HTMLElement;
    const control=target.closest('button,input,select,textarea,label');
    if(!control)return;
    if(control.closest('.ps-desktop-nav,.ps-mobile-dock,.ps-more-menu,.ps-feature-links,.ps-history,.ps-week-controls,.ps-customise-actions,.ps-help-entry'))return;
    if(control.closest('.ps-header-end')&&control.getAttribute('aria-label')?.startsWith('Open updates'))return;
    event.preventDefault();event.stopPropagation();
  }
  function guardPreviewSubmit(event:React.FormEvent<HTMLDivElement>){
    if(readOnlyPreview){event.preventDefault();event.stopPropagation();}
  }
  return <div onClickCapture={guardPreviewClick} onSubmitCapture={guardPreviewSubmit} className={`player-space-shell ps-scene-${profile?.theme || "midnight"} ${illustratedScenes.some(s=>s.key===profile?.theme)?'ps-illustrated-scene':''}`}><a className="ps-skip" href="#ps-content">Skip to your player space</a><div className="ps-shell-inner"><PlayerSpaceHeader tab={tab} onNavigate={navigate} onAccount={readOnlyPreview?undefined:() => {setAccount(value => !value);setMore(false);}} onUpdates={()=>navigate("updates")} unread={unread} demo={demo}/>
    {demo && !readOnlyPreview && <div className="ps-demo-banner"><strong>Take a look around.</strong> This is a sample player space. <Link href="/player-portal">Sign in to your own →</Link></div>}
    {account && <section className="ps-account ps-paper" aria-label="Account options"><h2 className="ps-label">YOUR ACCOUNT</h2><p>{demo ? "You’re exploring a sample space." : actorRole==="player"?"Signed in with your own linked player account.":"Viewing through your approved family account."}</p><div>{actorRole==="guardian"&&<Link href="/parent-portal">Parent dashboard ↗</Link>}<Link href="/">STAR home ↗</Link><Link href="/privacy">Privacy ↗</Link>{onRefresh && <button onClick={onRefresh}><SpaceIcon name="refresh"/>Refresh</button>}{onSignOut && <button disabled={busy} onClick={async () => { setBusy(true); try { await onSignOut(); } catch { setError("Could not sign out. Please try again."); } finally { setBusy(false); } }}><SpaceIcon name="exit"/>Sign out</button>}</div><PlayerInstall/>{actorRole==="guardian"&&!demo&&<PlayerAccountSetup players={data.players} userId={userKey}/>}</section>}
    {more&&<section id="ps-more" className="ps-more-menu ps-paper" aria-label="More player areas"><h2>MORE OF YOUR SPACE.</h2>{([{id:"trophies",label:"Trophy cabinet",icon:"trophy"},{id:"builder",label:"Build my player",icon:"settings"},{id:"squad",label:"Create your squad",icon:"captain"},{id:"boots",label:"Boot locker",icon:"boot"},{id:"learn",label:"Football learning",icon:"book"},{id:"history",label:"Football history collection",icon:"book"},{id:"sessions",label:"Session preparation",icon:"calendar"},{id:"matchday",label:"Matchday and reflections",icon:"ball"},{id:"sharing",label:"Teammate achievements",icon:"star"}] as const).map(item=><button key={item.id} onClick={()=>navigate(item.id)}><SpaceIcon name={item.icon}/>{item.label}<SpaceIcon name="arrow"/></button>)}</section>}
    {data.players.length > 1 && <label className="ps-player-select">Your player space<select value={id} disabled={busy} onChange={event => {if(playerMayNavigate())setPlayerId(event.target.value)}}>{data.players.map(value => <option key={value.id} value={value.id}>{value.first_name} {value.last_name}</option>)}</select></label>}
    <div id="ps-content" className={`ps-content${tab==="home"?" ps-home-content":""}`}>{false&&<p className="ps-child-help"><SpaceIcon name="star"/>This is your football space. Try a game, see your badges or ask a grown-up to explore with you.</p>}<h2 ref={pageHeading} tabIndex={-1} className="ps-view-heading">{tab === "home" ? "My space" : tab === "training" ? "My training" : tab === "journey" ? "My journey" : tab === "trophies"?"My trophies":({sessions:"My sessions",messages:"My inbox",learn:"My football learning",matchday:"My matchday",sharing:"Teammate achievements",updates:"My updates",squad:"My squad",boots:"My boot locker",builder:"Build my player",history:"Football history collection"} as Record<string,string>)[tab]}</h2>{syncError&&<p className="ps-error" role="alert">{syncError}</p>}{message && <p className="ps-notice" role="status">{message}</p>}{error && <p className="ps-error" role="alert">{error}</p>}{newExtras.length>0&&<div className="ps-unlock-notice" role="status"><SpaceIcon name="star"/><div><strong>NEW EXTRAS UNLOCKED!</strong><p>{newExtras.join(" + ")}. {newExtrasArea==='boots'?'Find your new pair in the Boot Locker.':'Find them in “Style my space”.'}</p></div><button onClick={()=>newExtrasArea==='boots'?navigate('boots'):openStyle()}>See my {newExtrasArea==='boots'?'boots':'extras'} →</button><button aria-label="Dismiss new extras notice" onClick={()=>setNewExtras([])}>×</button></div>}
      {tab==="training"&&savedMoment?.playerId===id&&<PlayerPracticeSaved moment={savedMoment} profile={profile} demo={demo} onJourney={()=>{setSavedMoment(null);navigate("journey")}} onHome={()=>{setSavedMoment(null);navigate("home")}} onDismiss={()=>setSavedMoment(null)}/>}
      {tab==="home"&&<PlayerSpaceStyle key={`style-${id}`} openRequest={styleRequest} onEditCard={openCard} playerId={id} profile={profile} unlocks={unlocks} onUpdateProfile={onUpdateProfile} demo={demo} progress={data.learningProgress.filter(p=>p.player_id===id)} onUnlockHairstyle={featureActions.onUnlockHairstyle} attendedSessions={data.ballProgress.find(p=>p.player_id===id)?.attended_sessions||0}/>}
      {!readOnlyPreview&&<PlayerWelcome key={`welcome-${id}`} playerId={id} name={player?.first_name||'PLAYER'} userKey={userKey} actorRole={actorRole} profile={profile} unlocks={unlocks} goals={personalGoals} attendedSessions={data.ballProgress.find(p=>p.player_id===id)?.attended_sessions||0} demo={demo} visible={tab==='home'} onUpdateProfile={onUpdateProfile} onSaveGoal={onSaveGoal}/>}
      {tab === "home" && <><NextSessionHero session={sessions[0]} onOpen={()=>navigate("sessions")} appearance={profile}/><PlayerWeekHighlights data={data} playerId={id} name={player?.first_name||"PLAYER"} today={todayInLondon()} onPractice={startPractice} onOpen={navigate}/><div className="ps-feature-links">{([{id:'sessions',label:'Session ready',icon:'calendar'},{id:'matchday',label:'Matchday',icon:'ball'},{id:'builder',label:'Build my player',icon:'settings'},{id:'squad',label:'Create your squad',icon:'captain'},{id:'boots',label:'Boot locker',icon:'boot'},{id:'learn',label:'Learn the game',icon:'book'},{id:'history',label:'Football history collection',icon:'book'},{id:'messages',label:'My coach inbox',icon:'chat'}] as const).map(item=><button key={item.id} onClick={()=>navigate(item.id)}><SpaceIcon name={item.icon}/>{item.label}<SpaceIcon name="arrow"/></button>)}</div>{coachNotes[0]&&<section className="ps-home-coach-note ps-paper"><div><span className="ps-eyebrow">A PERSONAL MESSAGE FROM YOUR COACH</span><p>{coachNotes[0].body.slice(0,200)}{coachNotes[0].body.length>200?'…':''}</p></div><button className="ps-text-link" onClick={()=>navigate('messages')}>Open my inbox →</button></section>}<div className="ps-home-grid">{playerCard}{trophyPreview}<section className="ps-next-step ps-paper"><h2 className="ps-label">MY NEXT STEP</h2><h3>{nextGoal?.goal || (goals.length ? "Look how far you’ve come." : "Your journey is just beginning.")}</h3><div className="ps-goal-dots" aria-hidden="true">{[0, 1, 2].map(value => <span key={value} className={achieved / Math.max(goals.length, 1) > value / 3 ? "complete" : ""}>{achieved / Math.max(goals.length, 1) > value / 3 && <SpaceIcon name="check"/>}</span>)}</div><p>{goals.length ? `${achieved} of ${goals.length} coach goals achieved` : "Set your next goal with your coach."}</p><button className="ps-text-link" onClick={() => navigate("journey")}>See my journey <SpaceIcon name="arrow"/></button><div className="ps-coach-note"><strong>{latestFeedback ? "Coach says…" : "A little reminder…"}</strong><p>{latestFeedback?.feedback || "Keep showing up. Keep being you."}</p></div></section></div><section className="ps-session-strip ps-paper"><SpaceIcon name="calendar"/><div><strong>YOUR NEXT SESSION</strong><p>{sessions[0] ? `${sessions[0].title} · ${new Date(sessions[0].starts_at).toLocaleString("en-GB", { timeZone: "Europe/London", weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}` : "Your next shared session will appear here."}</p>{sessions[0] && <small>{sessions[0].venue}</small>}</div><button className="ps-text-link" onClick={() => navigate("sessions")}>View all <SpaceIcon name="arrow"/></button></section><PlayerNextUnlock data={data} playerId={id} onStyle={openStyle} onRefresh={onRefresh} demo={demo}/></>}
      {tab === "training" && <section className="ps-training-view"><div className="ps-title-paper ps-paper"><span className="ps-tape">{"ONE SMALL STEP AT A TIME"}</span><h1>{<>PUT YOUR<br/><em>GAME IN MOTION.</em></>}</h1><p>{"Your coach’s challenges. Your practice. Your progress."}</p><span className="ps-stat">{diary.length} practice {diary.length === 1 ? "session" : "sessions"} logged · {diary.reduce((sum, entry) => sum + entry.minutes, 0)} minutes</span></div><section className="ps-week-plan ps-paper"><span className="ps-label">{"MY WEEKLY PRACTICE PLAN"}</span><div className="ps-week-controls"><button aria-label="Previous practice week" onClick={() => setWeek(addDays(week,-7))}>←</button><h2>{achievementDate(week)} – {achievementDate(addDays(week,6))}</h2><button aria-label="Next practice week" onClick={() => setWeek(addDays(week,7))}>→</button></div><button className="ps-text-link" onClick={()=>setWeek(weekOf(todayInLondon()))}>Back to this week</button><div className="ps-week-days">{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((day,index) => { const tasks=weekly.filter(a=>a.practice_day===index); return <div key={day}><strong>{day}</strong><small>{new Date(addDays(week,index)+'T12:00:00Z').getUTCDate()}</small><span>{tasks.length ? `${tasks.length} practice${tasks.length>1?'s':''}` : 'Free day'}</span></div>; })}</div><p>{weekly.length ? `${weekly.length} coach-planned practices this week. Take breaks and move at your own pace.` : 'Your coach hasn’t posted a plan for this week yet.'}</p><p className="ps-fineprint">Extra challenges are optional. You choose whether to give them a go.</p></section>{visibleAssignments.length ? visibleAssignments.map(assignment => { const entries = diary.filter(value => value.assignment_id === assignment.id); return <article key={assignment.id} className="ps-training-card ps-paper"><div className="ps-section-top"><span className="ps-label">{assignment.is_optional ? "OPTIONAL EXTRA CHALLENGE" : assignment.week_start ? assignment.practice_day === null ? "THIS WEEK · FLEXIBLE DAY" : ["MONDAY","TUESDAY","WEDNESDAY","THURSDAY","FRIDAY","SATURDAY","SUNDAY"][assignment.practice_day] + " · WEEKLY PLAN" : "ONGOING COACH CHALLENGE"}</span>{assignment.due_date && <span className="ps-small-chip">Due {achievementDate(assignment.due_date)}</span>}</div><h2>{assignment.title}</h2>{(assignment.suggested_minutes || assignment.equipment) && <p className="ps-practice-kit">{assignment.suggested_minutes && <span><SpaceIcon name="clock"/>{assignment.suggested_minutes} min suggested</span>}{assignment.equipment && <span><SpaceIcon name="ball"/>{assignment.equipment}</span>}</p>}<div className="ps-written-practice"><h3>{"HOW TO PRACTISE"}</h3><p className="ps-preserve-lines">{assignment.instructions}</p></div>{assignment.coaching_points && <aside className="ps-coaching-points"><h3>{"COACH’S KEY POINTS"}</h3><ul>{assignment.coaching_points.split("\n").filter(line=>line.trim()).map((line,index)=><li key={index}>{line.replace(/^[-•]\s*/,"")}</li>)}</ul></aside>}{assignment.target && <p><strong>Aim for:</strong> {assignment.target}</p>}{actorRole==="player"&&!demo&&!readOnlyPreview&&<QuickPracticeCheckIn key={assignment.id} assignmentId={assignment.id} saved={entries.some(entry=>entry.quick_check_in)} onSaved={()=>onRefresh?.()}/>}{assignment.goal_id && goals.find(value => value.id === assignment.goal_id) && <p><strong>Your goal:</strong> {goals.find(value => value.id === assignment.goal_id)?.goal}</p>}<button className="ps-action" onClick={() => { if(activeAssignment&&!playerMayNavigate())return;setSavedMoment(null); setDate(todayInLondon()); setActiveAssignment(activeAssignment === assignment.id ? null : assignment.id); setMinutes(String(assignment.suggested_minutes || 15)); setConfidence(null); setEnjoyment(null); setReflection(""); setError(""); }} aria-expanded={activeAssignment === assignment.id}>{activeAssignment === assignment.id ? "CLOSE DIARY" : "LOG MY PRACTICE"}<SpaceIcon name="arrow"/></button>{activeAssignment === assignment.id && <form onSubmit={recordPractice} className="ps-practice-form"><h3>How did you get on?</h3><p>Choose a thought or write your own. A parent or guardian can help if you’d like.</p><div className="ps-form-pair"><label>Practice date<input type="date" required max={todayInLondon()} value={date} onChange={event => setDate(event.target.value)}/></label><label>Minutes practised<input type="number" required min={0} max={360} value={minutes} onChange={event => setMinutes(event.target.value)}/></label></div><div className="ps-quick-reflection" role="group" aria-label="Choose a practice reflection">{([{text:"I tried something new.",icon:"star"},{text:"It felt tricky.",icon:"shield"},{text:"I want to try again.",icon:"refresh"}] as const).map(thought=><button type="button" key={thought.text} disabled={busy} aria-pressed={reflection===thought.text} onClick={()=>setReflection(thought.text)}><SpaceIcon name={thought.icon}/><span>{thought.text}</span></button>)}</div><label>{"My reflection · choose above or add my own words"}<textarea required maxLength={1500} rows={3} value={reflection} onChange={event => setReflection(event.target.value)}/></label><div className="ps-practice-checkins"><PracticeRating kind="confidence" value={confidence} onChange={setConfidence} disabled={busy}/><PracticeRating kind="enjoyment" value={enjoyment} onChange={setEnjoyment} disabled={busy}/></div><p className="ps-fineprint">{"Keep this about football. Speak to a trusted adult about private or safeguarding concerns."}</p><button className="ps-action" type="submit" disabled={busy || !reflection.trim()}>{busy ? "SAVING…" : "SAVE MY PRACTICE"}<SpaceIcon name="check"/></button></form>}<div className="ps-diary"><h3>My practice diary <span>({entries.length})</span></h3>{entries.length ? entries.map(entry => { const note = feedback.find(value => value.diary_id === entry.id); return <div key={entry.id} className="ps-diary-entry"><strong>{achievementDate(entry.practice_date)} · {entry.quick_check_in?"Quick check-in":entry.minutes+" min"}</strong><PracticeRatingSummary confidence={entry.confidence} enjoyment={entry.enjoyment}/><p className="ps-preserve-lines">{entry.reflection}</p>{note ? <div className="ps-coach-note"><strong>Coach says…</strong><p>{note.feedback}</p></div> : <small>Your coach can see this entry.</small>}</div>; }) : <p>Your first practice entry will go here.</p>}</div></article>; }) : <div className="ps-empty ps-paper"><SpaceIcon name="train"/><h2>Your next move is coming.</h2><p>Your coach hasn’t assigned a challenge yet. Check back after your next session.</p></div>}</section>}
      {tab === "journey" && <section className="ps-journey-view"><div className="ps-title-paper ps-paper"><span className="ps-tape">{"YOUR PROGRESS. YOUR PACE."}</span><h1>{<>LOOK HOW FAR<br/><em>YOU’RE GOING.</em></>}</h1><p>{"Every little improvement counts."}</p></div><PracticeHistory key={`history-${id}`} diary={diary} assignments={assignments}/><PlayerJourneyTimeline key={`timeline-${id}`} events={goalEvents} awards={awards} onAward={setSelectedAward}/><PlayerPersonalGoals key={id} playerId={id} goals={personalGoals} onSaveGoal={onSaveGoal}/><div className="ps-journey-grid"><section className="ps-goals-panel ps-paper"><h2 className="ps-label"><SpaceIcon name="journey"/>{" COACH DEVELOPMENT GOALS"}</h2>{goals.length ? goals.map(goal => <div className="ps-goal-item" key={goal.id}><span className={goal.status === "achieved" ? "ps-goal-check done" : "ps-goal-check"}>{goal.status === "achieved" ? <SpaceIcon name="check"/> : <SpaceIcon name="star"/>}</span><div><h3>{goal.goal}</h3><p>{goal.status === "achieved" ? "Achieved — be proud!" : "Working on it"}</p></div></div>) : <p>Your coach will help you find your next personal goal.</p>}</section><section className="ps-feedback-panel ps-paper"><h2 className="ps-label">FROM YOUR COACH</h2>{feedback.length ? feedback.slice(0, 5).map(note => <div className="ps-coach-note" key={note.diary_id}><p>{note.feedback}</p><small>{new Date(note.reviewed_at).toLocaleDateString("en-GB", { timeZone: "Europe/London" })}</small></div>) : <p>Your practice feedback will appear here.</p>}</section><section className="ps-assessment-panel ps-paper"><h2 className="ps-label">MY DEVELOPMENT</h2><p className="ps-fineprint">Your coach’s view of your development, rated 1–5. Everyone develops at their own pace.</p>{["Technical", "Tactical", "Physical", "Psychological", "Social"].map(category => { const assessment = [...assessments].sort((a, b) => b.assessed_on.localeCompare(a.assessed_on)).find(value => value.category === category); return <div className="ps-development-line" key={category}><div><strong>{category}</strong><span>{assessment ? `${assessment.rating}/5` : "Not assessed"}</span></div><div className="ps-development-track" aria-hidden="true"><i style={{ width: assessment ? `${assessment.rating * 20}%` : "0%" }}/></div></div>; })}</section><section className="ps-sessions-panel ps-paper"><h2 className="ps-label"><SpaceIcon name="calendar"/> COMING UP</h2>{sessions.length ? sessions.map(session => <div className="ps-session-item" key={session.id}><h3>{session.title}</h3><p>{new Date(session.starts_at).toLocaleString("en-GB", { timeZone: "Europe/London", dateStyle: "medium", timeStyle: "short" })} – {new Date(session.ends_at).toLocaleTimeString("en-GB", { timeZone: "Europe/London", timeStyle: "short" })}</p><p>{session.venue}</p></div>) : <p>Your next shared session will appear here.</p>}</section></div>{reports.length > 0 && <section className="ps-reports ps-paper"><h2 className="ps-label">MY PROGRESS REPORTS</h2>{reports.map(report => <details key={report.id}><summary>{new Date(report.review_month + "T12:00:00").toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</summary><p><strong>Your strengths:</strong> {report.strengths}</p><p><strong>Keep developing:</strong> {report.development_areas}</p><p><strong>Next steps:</strong> {report.next_steps}</p></details>)}</section>}</section>}
      {tab==="sessions"&&<PlayerSessions key={id} sessions={sessions} preparations={data.preparations.filter(p=>p.player_id===id)} onSavePreparation={featureActions.onSavePreparation}/>}
      {tab==="messages"&&<PlayerMessages key={id} playerId={id} userKey={userKey} notes={coachNotes} messages={data.messages.filter(m=>m.player_id===id)} onSendMessage={featureActions.onSendMessage} readOnOpen={!demo&&!readOnlyPreview}/>}
      {tab==="builder"&&<section aria-labelledby="builder-coming-soon" style={{position:'relative',overflow:'hidden',border:'1px solid #cba24c',borderRadius:24,padding:'clamp(24px, 6vw, 64px)',background:'radial-gradient(ellipse at top right, #173a61, #061a34 70%)',color:'#fff',textAlign:'center',boxShadow:'0 20px 60px #0003'}}><div style={{width:148,margin:'0 auto 28px',padding:12,background:'#fff',borderRadius:12}}><Image src="/images/star-logo.jpg" alt="STAR Development Centre" width={124} height={110} style={{width:'100%',height:'auto'}}/></div><span style={{display:'inline-block',padding:'7px 16px',border:'1px solid #d6b463',borderRadius:999,color:'#f5d389',fontWeight:800,letterSpacing:3,fontSize:12}}>BUILD MY PLAYER</span><h1 id="builder-coming-soon" style={{fontFamily:'Barlow Condensed, sans-serif',fontSize:'clamp(48px, 10vw, 88px)',lineHeight:1,margin:'24px 0',color:'#fff'}}>COMING <span style={{color:'#f5d389'}}>SOON.</span></h1><p style={{maxWidth:440,margin:'0 auto 16px',fontSize:18,lineHeight:1.6,color:'#fff'}}>We’re making a few improvements to Build My Player so it’s ready for you to enjoy.</p><p style={{maxWidth:440,margin:'0 auto 28px',lineHeight:1.6,color:'#d7e2f0'}}>Your saved player and earned rewards are safe. Check back here for its return.</p><button type="button" className="ps-action" onClick={()=>navigate('home')} style={{display:'inline-flex',background:'#f5d389',color:'#061a34',borderRadius:10,padding:'14px 22px'}}>BACK TO MY SPACE <SpaceIcon name="arrow"/></button><p style={{margin:'32px 0 0',paddingTop:24,borderTop:'1px solid #d6b46355',fontWeight:800,letterSpacing:2,fontSize:12,color:'#f5d389'}}>BELIEVE. DEVELOP. ACHIEVE.</p></section>}
      {tab==="squad"&&<PlayerSquadBuilder key={id} playerId={id} saved={data.squads.find(s=>s.player_id===id)} profile={profile} name={player?.first_name||"My player"} onBuild={()=>navigate("builder")} onSaveSquad={featureActions.onSaveSquad} demo={demo}/>}
      {tab==="history"&&<PlayerFootballHistory key={id} playerId={id} preview={demo||(readOnlyPreview&&!ownerHistory)} ownerHistory={ownerHistory}/>}
      {tab==="boots"&&<PlayerBootLocker key={id} playerId={id} progress={data.learningProgress} unlocks={unlocks} onChallenge={challenge=>{setLearningBoot(challenge);navigate('learn');}}/>}
      {tab==="learn"&&<PlayerLearning key={id} playerId={id} progress={data.learningProgress.filter(p=>p.player_id===id)} onLearningProgress={featureActions.onLearningProgress} onLearningAnswer={featureActions.onLearningAnswer} unlocks={unlocks} onCollection={()=>navigate('trophies')} onBootAnswer={featureActions.onBootAnswer} onLocker={()=>navigate('boots')} initialBoot={learningBoot}/>}
      {tab==="matchday"&&<PlayerMatchday key={id} playerId={id} plans={data.matchPlans.filter(p=>p.player_id===id)} journal={data.matchJournal.filter(j=>j.player_id===id)} onSaveMatchPlan={featureActions.onSaveMatchPlan} onSaveMatch={featureActions.onSaveMatch}/>}
      {tab==="sharing"&&<PlayerSharing key={id} playerId={id} awards={awards} shared={data.sharedAwards.filter(s=>s.player_id===id)} showcase={data.showcases.find(s=>s.player_id===id)} feed={data.sharingFeed[id]||[]} groups={data.sharingGroups.filter(g=>g.player_ids?.includes(id)).map(g=>g.name)} onShareAward={featureActions.onShareAward} onSaveAlias={featureActions.onSaveAlias}/>}
      {tab==="updates"&&<><PlayerNotifications key={id} notifications={notifications} read={data.notificationReads} onReadNotifications={featureActions.onReadNotifications} onOpen={navigate}/><div className="ps-phone-panel ps-paper"><PlayerPhoneAlerts key={`phone-${userKey}`} userKey={userKey} demo={demo}/></div></>}
      {tab === "trophies" && <><div className="ps-title-paper ps-paper"><span className="ps-tape">{"EFFORT LOOKS GOOD ON YOU"}</span><h1>{<>YOUR MOMENTS.<br/><em>YOUR TROPHIES.</em></>}</h1><p>Tap a badge to see what your coach noticed.</p><button className="ps-text-link" onClick={()=>navigate("sharing")}>Choose awards to share with teammates →</button></div>{trophyPreview}<PlayerLearningCollection key={`learning-${id}`} playerId={id} profile={profile} progress={data.learningProgress.filter(p=>p.player_id===id)} unlocks={unlocks} onUpdateProfile={onUpdateProfile} onUnlockHairstyle={featureActions.onUnlockHairstyle} onLearn={()=>navigate('learn')}/></>}
      {(tab==='home'||tab==='messages')&&<section className="ps-help-entry ps-paper" aria-label="Private help"><div><span className="ps-tape">HERE FOR YOU</span><p>Something worrying you? Get help here.</p></div><PlayerSafeguardingHelp key={id} playerId={canMessagePrivately?id:undefined} preview={helpPreview} onExit={()=>navigate('home')} onSubmit={!canMessagePrivately?undefined:input=>safeguarding('submit',{player_id:id,body:input.body,parent_requested:input.parentContactRequested,request_id:input.requestId})}/></section>}
    </div><footer className="ps-footer"><span>BELIEVE. DEVELOP. ACHIEVE.</span>{actorRole==="guardian"&&<Link href="/parent-portal">Parent area ↗</Link>}<Link href="/privacy">Privacy & support ↗</Link></footer>
    <nav className="ps-mobile-dock" aria-label="Player Space mobile">{nav.filter(item=>['home','training','journey','messages'].includes(item.id)).map(item=><button key={item.id} aria-current={tab===item.id?'page':undefined} onClick={()=>navigate(item.id)}><SpaceIcon name={item.icon}/><span>{item.mobile}</span></button>)}<button aria-expanded={more} onClick={()=>{setMore(v=>!v);setAccount(false);requestAnimationFrame(()=>document.getElementById('ps-more')?.scrollIntoView({block:'center'}));}}><SpaceIcon name="more"/><span>More</span></button></nav><AwardDetails award={awards.find(value => value.id === selectedAward)} onClose={() => setSelectedAward(null)}/>
  </div></div>;
}

