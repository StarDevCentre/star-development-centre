'use client';
import {useState,useEffect,useRef,type CSSProperties} from 'react';
import Link from 'next/link';
import {OrganisationPortal} from '../../../components/OrganisationPortal';
import {OrganisationDevelopment} from '../../../components/OrganisationDevelopment';
import {OrganisationSchedule} from '../../../components/OrganisationSchedule';
import {OrganisationInbox} from '../../../components/OrganisationInbox';
import {OrganisationInboxSummary} from '../../../components/OrganisationInboxSummary';
import {DirectBooking} from '../../../components/DirectBooking';
import {organisationLogo,type Organisation} from '../../../lib/organisationPortal';
import {organisationTheme} from '../../../lib/organisationTheme';
import {bookingCall,bookingMoney,bookingTime,type BookingCatalogue} from '../../../lib/directBooking';
import {scheduleCall,type OrganisationScheduleData} from '../../../lib/organisationSchedule';
import {organisationResources} from '../../../lib/organisationResources';
import {useDraft} from '../Pricing';
import s from '../star-pro.module.css';
import d from './dashboard.module.css';

type Identity={name:string;colour:string;logo:string;id?:string;team?:string;format?:string};
type Visit={id:string;title:string;venue:string;starts_at:string;coach_name:string};
const labels=['Overview','My teams','Book coaching','Schedule','Session reports','Match analysis','Finance','Messages','Resources'];
const icons=['M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z','M4 21v-3a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v3M10 3a4 4 0 1 0 .1 0M17 5q6 4 0 7M19 14q3 1 3 6','M12 5v14M5 12h14M12 2a10 10 0 1 0 .1 0','M3 5h18v16H3zM7 3v5M17 3v5M3 11h18M7 15h3M14 15h3','M5 3h14v18H5zM9 8h6M9 12h6M9 16h3','M3 20V4M3 20h18M7 16v-5M13 16V5M19 16V8','M2 5h20v14H2zM2 10h20M6 15h4','M3 4h18v13H9l-6 4zM7 9h10M7 13h6','M3 5h6l3 2 3-2h6v14h-6l-3 2-3-2H3zM12 7v14'];
function Icon({i}:{i:number}){return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={icons[i]}/></svg>}

function Member({org}:{org:Organisation}){
 return <Dashboard name={org.name} id={org.id} logo={organisationLogo(org.logo_path)} colour={org.brand_colour||'#ff702b'}/>
}
export function ClubPortal({preview}:{preview:boolean}){
 return <div className={d.shell} data-club="">
  <div className={d.bar}><strong>STAR PRO / CLUB DASHBOARD</strong>
   {preview&&<Link href="/star-pro/dashboard/preview" className={s.secondary}>Explore sample dashboard ↗</Link>}</div>
  <div className={'org-embedded '+d.portal}><OrganisationPortal renderClub={org=><Member org={org}/>}/></div>
 </div>
}
export function Sample(){
 const {fields,badge,colour,playingFormat}=useDraft();
 const [custom,set]=useState(fields['Club name']?colour:'#36c2ef');
 return <div className={d.shell} data-club="">
  <div className={d.bar}><strong>PREVIEW / Sample data only</strong>
  <label>Club colour <input aria-label="Club colour" type="color" value={custom} onChange={e=>set(e.target.value)}/></label>
  <Link href="/star-pro/dashboard">Club sign in ↗</Link></div>
  <Dashboard name={fields['Club name']||'Test Rovers'} logo={badge} colour={custom} team={fields['Team name']||'Rovers Women'} format={playingFormat||'11v11'}/>
 </div>
}
function countdown(ms:number){
 const mins=Math.ceil(ms/60000);
 return Math.floor(mins/1440)+'d '+Math.floor(mins%1440/60)+'h '+mins%60+'m';
}
function Dashboard({id,name,colour,logo,team,format}:Identity){
 const [tab,open]=useState(0),[now,tick]=useState(0),[start,anchor]=useState(0);
 const [orders,setOrders]=useState<BookingCatalogue['orders']|null>(null);
 const [visits,update]=useState<Visit[]|null>(null);
 const [failed,fail]=useState(false),[version,reload]=useState(0);
 const [query,search]=useState(''),[broken,hide]=useState(false);
 const panel=useRef<HTMLDivElement>(null);
 useEffect(()=>{
   tick(Date.now());anchor(Date.now()+190800000);
   const timer=setInterval(()=>tick(Date.now()),30000);
   return ()=>clearInterval(timer);
 },[]);
 useEffect(()=>{
   if(!id)return;
   let active=true,seq=0;
   const refresh=async()=>{
     const generation=++seq;
     const args={organisation_id:id};
     const [catalogue,schedule]=await Promise.allSettled([bookingCall<BookingCatalogue>('catalogue',args),scheduleCall<OrganisationScheduleData>('list',args)]);
     if(!active||generation!==seq)return;
     fail(catalogue.status==='rejected'||schedule.status==='rejected');
     setOrders(catalogue.status==='fulfilled'?catalogue.value.orders:null);
     update(schedule.status==='fulfilled'?schedule.value.sessions.filter(v=>v.status==='scheduled'):null);
   };
   void refresh();
   window.addEventListener('focus',refresh);window.addEventListener('star:organisation-schedule-updated',refresh);
   return ()=>{active=false;window.removeEventListener('focus',refresh);window.removeEventListener('star:organisation-schedule-updated',refresh)};
 },[id,version]);
 const direct=(orders||[]).flatMap(o=>o.sessions.filter(v=>!v.cancelled).map(v=>({...v,title:o.title,venue:o.venue})));
 const sample=start?[0,7,14].map((days,i)=>({id:String(i),title:['Playing through pressure','Finishing from wide areas','Defending transitions'][i],venue:'Home training ground',coach_name:'STAR coach',starts_at:new Date(start+days*86400000).toISOString()})):[];
 const upcoming=(id?[...(visits||[]),...direct]:sample).filter(v=>Date.parse(v.starts_at)>now).sort((a,b)=>Date.parse(a.starts_at)-Date.parse(b.starts_at));
 const next=upcoming[0];
 const brand=/^#[0-9a-f]{6}$/i.test(colour)?colour:'#ff702b';
 const rgb=[1,3,5].map(i=>parseInt(brand.slice(i,i+2),16));
 const accent=rgb.map(x=>Math.round(x*.6+102));
 const theme={...organisationTheme(brand),'--club':brand,'--club-rgb':accent.join(','),'--hot':'rgb('+accent.join(',')+')'} as CSSProperties;
 function change(i:number){
   open(i);requestAnimationFrame(()=>{panel.current?.focus({preventScroll:true});if(panel.current&&panel.current.getBoundingClientRect().top<0)panel.current.scrollIntoView({block:'start'})});
 }
 const resources=organisationResources.filter(r=>[r.title,r.category,...r.body].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
 const button=(i:number,label=labels[i])=><button className={s.secondary} type="button" onClick={()=>change(i)}><Icon i={i}/>{label}</button>;
 const fixtures=(limit:number)=><>{failed&&<p role="alert">Some booking data is unavailable. <button className={s.secondary} onClick={()=>reload(n=>n+1)}>Retry</button></p>}
 {upcoming.slice(0,limit).map(v=><div className={d.fixture} key={v.id}><time dateTime={v.starts_at}>{bookingTime(v.starts_at)}</time><strong>{v.title}</strong><span>{v.venue} · {v.coach_name}</span></div>)}
 {!next&&!failed&&<p>{!now||(id&&(!orders||!visits))?'Checking sessions…':'No upcoming coaching sessions.'}</p>}</>;
 return <div className={d.club} style={theme}>
  <section className={d.hero}>
   <div className={d.shield}>{logo&&!broken?<img src={logo} onError={()=>hide(true)} alt={name+' badge'}/>:<span>{name.split(/\s+/).map(n=>n[0]).join('').slice(0,3).toUpperCase()}</span>}</div>
   <div><small>STAR PRO / CLUB DASHBOARD</small><h1>{name}</h1><p>{id?'Welcome back to your club.':team+' · '+format}</p></div>
   <button type="button" className={s.primary} onClick={()=>change(2)}>Book coaching ↗</button>
  </section>
  <div className={d.grid}>
   <nav aria-label="Club dashboard" className={d.tabs}>{labels.map((label,i)=><button type="button" key={label} aria-current={tab===i?'page':undefined} onClick={()=>change(i)}><Icon i={i}/>{label}</button>)}</nav>
   <div ref={panel} tabIndex={-1} className={d.panel}>
    <div className={d.enter} key={tab}>
    {tab!==0&&<h2>{labels[tab]}</h2>}
    {tab===0&&<>
     <article className={d.feature}>
      <small>NEXT SESSION</small>
      {next&&<div className={d.timer}>{countdown(Date.parse(next.starts_at)-now)}</div>}
      {fixtures(1)}{button(3,'Full schedule ↗')}
     </article>
     <div className={d.cards}>{[1,4,5,6].map(i=><button type="button" className={s.secondary} key={i} onClick={()=>change(i)}><Icon i={i}/><strong>{labels[i]}</strong><span>{({1:'Squads & progress',4:'Coaching feedback',5:'Request a review',6:'Bookings & payments'} as Record<number,string>)[i]}</span></button>)}</div>
     {id?<div className={d.module}><OrganisationInboxSummary organisationId={id} onOpen={()=>change(7)}/></div>:<article className={d.card}><small>MESSAGES / SAMPLE</small><p>STAR Coaching · Can we confirm the focus for your next session?</p>{button(7,'Open messages')}</article>}
    </>}
    {tab===1&&(id?<div className={d.module}><OrganisationDevelopment organisationId={id}/></div>:<article className={d.card}><small>YOUR SQUADS</small><h3>{team}</h3><p>{format} · First team</p><h3>Rovers U12</h3><p>9v9 · Development squad</p>{button(2)}</article>)}
    {tab===2&&(id?<div className={d.module}><DirectBooking organisationId={id} onBooked={()=>reload(n=>n+1)}/></div>:<article className={d.card}><h3>Plan a session</h3><p>Sign in with an invited club account to see available coaches and dates. You can estimate your costs first.</p><Link href="/star-pro/pricing" className={s.primary}>Calculate coaching costs ↗</Link></article>)}
    {tab===3&&<><article className={d.card}>{fixtures(12)}</article>{id&&<div className={d.module}><OrganisationSchedule organisationId={id}/></div>}</>}
    {(tab===4||tab===5)&&<article className={d.card}>
      {tab===4?<p>Request feedback from your STAR coach. Include the team, session date and the areas you want to review.</p>:<><p>Tell STAR which team and fixture you’d like reviewed and what to focus on.</p><p>Single match £40 · 6 weeks £30 · 12 weeks £60 · Full season £120</p></>}
      {id?<div className={d.module}><OrganisationInbox organisationId={id} initialSubject={tab===4?'Session report request':'Match analysis request'}/></div>:<p>Sign in to send a request and receive your coach’s reply in Messages.</p>}
    </article>}
    {tab===6&&<article className={d.card}><small>DIRECT BOOKINGS</small>
      {!id?<p>Sample · Outfield coaching · £50 · Paid</p>:orders?orders.length?orders.map(o=><div className={d.fixture} key={o.id}><strong>{o.title} · {bookingMoney(o.total_pence)}</strong><span>{o.payment} · {o.venue}</span></div>):<p>No direct bookings yet.</p>:<p>{failed?'Unable to load payment records.':'Checking payments…'}</p>}
      <p>STAR invoices are payable by bank transfer within seven days. Contact STAR for invoice copies or balance queries.</p>{button(7)}
    </article>}
    {tab===7&&(id?<div className={d.module}><OrganisationInbox organisationId={id}/></div>:<article className={d.card}><small>SAMPLE / STAR COACHING</small><p>Can we confirm the focus for your next session? We suggest working on receiving under pressure and finding the spare player.</p><Link href="/star-pro/dashboard" className={s.primary}>Sign in to message STAR ↗</Link></article>)}
    {tab===8&&<article className={d.card}><label>Search the library<input type="search" value={query} onChange={e=>search(e.target.value)} placeholder="Try passing or confidence"/></label>
      {!resources.length&&<p role="status">No matching resources. Try a different term.</p>}{resources.map(r=><details className={d.fixture} key={r.id}><summary>{r.title}</summary><small>{r.meta}</small>{r.body.map((line,i)=><p key={i}>{line}</p>)}</details>)}
    </article>}
    </div>
   </div>
  </div>
 </div>
}
