'use client';

import {createContext, useContext, useEffect, useState, type ReactNode} from 'react';
import Link from 'next/link';
import s from './star-pro.module.css';

type Plan = {summary:string; recurring:boolean; away:boolean};
export const PlanContext=createContext<{plan:Plan|null; setPlan:(value:Plan|null)=>void}>({plan:null,setPlan:()=>{}});
function useClubState(){
 const [step,go]=useState(0);
 const [fields,save]=useState<Record<string,string>>({});
 const [colour,tint]=useState('#ff702b');
 const [badge,show]=useState('');
 const [versions,setVersions]=useState<string[]>([]);
 const [shape,pick]=useState('4-2-3-1');
  const [kind,choose]=useState(0);
  const [duration,select]=useState(0);
  const [count,setCount]=useState('1');
  const [away,setAway]=useState(false);
  const [postcode,setPostcode]=useState('');

 return {step,go,fields,save,colour,tint,badge,show,versions,setVersions,shape,pick,kind,choose,duration,select,count,setCount,away,setAway,postcode,setPostcode};
}
const Draft=createContext<ReturnType<typeof useClubState>|null>(null);
export function useDraft(){return useContext(Draft)!}
export function PlanProvider({children}:{children:ReactNode}){
  const [plan,setPlan]=useState<Plan|null>(null);
  const draft=useClubState();
  return <Draft.Provider value={draft}><PlanContext.Provider value={{plan,setPlan}}>{children}</PlanContext.Provider></Draft.Provider>;
}

const packages=[
  {name:'Outfield',rates:[40,50,75],description:'Work on team shape, playing through pressure or creating chances with your squad.'},
  {name:'Goalkeeper',rates:[25,30,40],description:'Build handling, positioning and distribution. Ideal for one or two keepers, with a maximum of four.'}
];
const durations=[60,90,120];
const money=(pence:number)=>'£'+(pence/100).toFixed(pence%100?2:0);

export function Pricing(){
  const {kind,choose,duration,select,count,setCount,away,setAway,postcode,setPostcode}=useDraft();
  const [retry,refresh]=useState(0);
  const [lookup,update]=useState<{code:string;miles?:number;error?:string}|null>(null);
  const code=postcode.toUpperCase().replace(/\s/g,'');
  const formatted=code.slice(0,-3)+' '+code.slice(-3);
  const complete=/^([A-Z]{1,2}\d[A-Z\d]?|GIR)\d[A-Z]{2}$/.test(code);
  const result=lookup?.code===code?lookup:null;
  useEffect(()=>{
    if(!away||!complete)return;
    const controller=new AbortController();
    const timer=setTimeout(async()=>{
      try{
        const response=await fetch('/api/star-pro/mileage?postcode='+code,{signal:controller.signal});
        const data=await response.json();
        if(controller.signal.aborted)return;
        if(response.ok&&Number.isFinite(data.miles))update({code,miles:data.miles});
        else update({code,error:data.error||'Please try again.'});
      }catch{
        if(!controller.signal.aborted)update({code,error:'Could not check this postcode. Please try again.'});
      }
    },450);
    return ()=>{clearTimeout(timer);controller.abort()};
  },[code,complete,away,retry]);
  const {setPlan}=useContext(PlanContext);
  const sessions=Number(count);
  const miles=away?(result?.miles??0):0;
  const countOK=Number.isSafeInteger(sessions)&&sessions>0;
  const milesOK=!away||result?.miles!==undefined;
  const pkg=packages[kind];
  const rate=pkg.rates[duration]*100;
  const travel=Math.round(Math.max(0,miles-15)*48);
  const total=(rate+travel)*sessions;
  const valid=countOK&&milesOK&&Number.isSafeInteger(total);
  const summary=pkg.name+' • '+sessions+' × '+durations[duration]+' min at '+money(rate)+' each • '+
    (away?formatted+' · approx. '+miles+' miles one way, '+money(travel)+' travel per visit':'At STAR')+' • Estimated total '+money(total);
  return <section id="pricing" className={s.section} aria-labelledby="prices">
    <p className={s.eyebrow}>STAR PRO / PACKAGES &amp; PRICING</p>
    <h1 id="prices">What will it cost?</h1>
    <p>For women’s and girls’ teams aged 7+. Choose a price to calculate your team’s cost per session and across multiple visits.</p>
    <div className={s.pricing}>
      <div className={s.rates}>
        {packages.map((item,i)=><article key={item.name}>
          <h3>{item.name}</h3><p>{item.description}</p>
          <div className={s.options}>{item.rates.map((price,j)=>{
            const on=i===kind&&j===duration;
            return <button type="button" data-option="" className={on?s.primary:s.secondary} key={j}
              aria-label={item.name+' '+durations[j]+' minutes £'+price} aria-pressed={on}
              onClick={()=>{choose(i);select(j);setPlan(null)}}>
              <span>{durations[j]} min</span><strong>{on?'✓ ':''}£{price}</strong>
            </button>
          })}</div>
        </article>)}
      </div>
      <article className={s.form+' '+s.estimate}>
        <h3>Cost calculator</h3>
        <b>{pkg.name} · {durations[duration]} min · {money(rate)} per session</b>
        <div className={s.formRow}>
          <label>Number of sessions<input type="number" min="1" step="1" inputMode="numeric" value={count} aria-invalid={!countOK} onChange={e=>{setCount(e.target.value);setPlan(null)}}/></label>
          <label>Venue<select value={away?'club':'star'} onChange={e=>{setAway(e.target.value==='club');setPlan(null)}}>
            <option value="star">At STAR</option><option value="club">At your club</option>
          </select></label>
        </div>
        {away&&<>
          <label>Club venue postcode<input type="text" autoComplete="postal-code" maxLength={10} placeholder="e.g. TA6 3BL" value={postcode}
            onChange={e=>{const value=e.target.value.toUpperCase();if(value.replace(/\s/g,'')!==code)update(null);setPostcode(value);setPlan(null)}}
            onBlur={()=>{if(complete)setPostcode(formatted)}}/></label>
          {milesOK&&<b aria-live="polite">TA1 5LB → {formatted} · approx. {miles} miles one way</b>}
          {result?.error&&<button type="button" data-option="" className={s.secondary} onClick={()=>{update(null);refresh(v=>v+1)}}>Retry lookup</button>}
          <p className={s.formNote}>Road mileage from STAR HQ (TA1 5LB) is estimated between postcode areas. We’ll confirm travel before booking. Postcode lookup by Postcodes.io. Contains Ordnance Survey data © Crown copyright and database right 2026.</p>
        </>}
        <p className={s.formNote}>No venue fee. For club visits, the first 15 miles are included. Each extra one-way mile costs 48p per visit.</p>
        <div role="status" aria-atomic="true">
          {valid?<>
            <div>Coaching <b>{money(rate*sessions)}</b></div>
            <div>Travel <b>{travel?money(travel*sessions):'Included'}</b></div>
            <div>Per session <b>{money(rate+travel)}</b></div>
            <div className={s.total}>Estimated total <strong key={total}>{money(total)}</strong></div>
          </>:!countOK?'Enter a positive whole number of sessions.':!milesOK?(result?.error||(complete?'Checking road mileage…':'Enter the full venue postcode to see your total.')):'Check the number of sessions and miles.'}
        </div>
        {valid&&<Link href="/star-pro/register" className={s.primary} onClick={()=>setPlan({summary,away,recurring:sessions>1})}>Register with this package ↗</Link>}
        {valid&&<Link href="/star-pro/contact" className={s.secondary} onClick={()=>setPlan({summary,away,recurring:sessions>1})}>Enquire about this package ↗</Link>}
        <p className={s.formNote}>We invoice each session separately. Pay by bank transfer within 7 days.</p>
      </article>
    </div>
  </section>
}
