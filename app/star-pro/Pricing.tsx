'use client';

import {createContext, useContext, useState, type ReactNode} from 'react';
import s from './star-pro.module.css';

type Plan = {summary:string; recurring:boolean; away:boolean};
export const PlanContext=createContext<{plan:Plan|null; setPlan:(value:Plan|null)=>void}>({plan:null,setPlan:()=>{}});
export function PlanProvider({children}:{children:ReactNode}){
  const [plan,setPlan]=useState<Plan|null>(null);
  return <PlanContext.Provider value={{plan,setPlan}}>{children}</PlanContext.Provider>;
}

const packages=[
  {name:'Outfield',rates:[40,50,75],description:'Work on team shape, playing through pressure or creating chances with your squad.'},
  {name:'Goalkeeper',rates:[25,30,40],description:'Build handling, positioning and distribution. Ideal for one or two keepers, with a maximum of four.'}
];
const durations=[60,90,120];
const money=(pence:number)=>'£'+(pence/100).toFixed(pence%100?2:0);

export function Pricing(){
  const [kind,choose]=useState(0);
  const [duration,select]=useState(0);
  const [count,setCount]=useState('1');
  const [away,setAway]=useState(false);
  const [distance,setDistance]=useState('');
  const {setPlan}=useContext(PlanContext);
  const sessions=Number(count);
  const miles=away?Number(distance):0;
  const countOK=Number.isSafeInteger(sessions)&&sessions>0;
  const milesOK=!away||(distance!==''&&miles>=0&&Number.isFinite(miles));
  const pkg=packages[kind];
  const rate=pkg.rates[duration]*100;
  const travel=Math.round(Math.max(0,miles-15)*48);
  const total=(rate+travel)*sessions;
  const valid=countOK&&milesOK&&Number.isSafeInteger(total);
  const summary=pkg.name+' • '+sessions+' × '+durations[duration]+' min at '+money(rate)+' each • '+
    (away?miles+' miles one way, '+money(travel)+' travel per visit':'At STAR')+' • Estimated total '+money(total);
  return <section id="pricing" className={s.section} aria-labelledby="prices">
    <p className={s.eyebrow}>02 / PACKAGES &amp; PRICING</p>
    <h2 id="prices">What will it cost?</h2>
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
        {away&&<label>One-way miles from STAR HQ<input type="number" min="0" step="any" inputMode="decimal" value={distance} placeholder="Enter distance" onChange={e=>{setDistance(e.target.value);setPlan(null)}}/></label>}
        <p className={s.formNote}>No venue fee. For club visits, the first 15 miles are included. Each extra one-way mile costs 48p per visit.</p>
        <div role="status" aria-atomic="true">
          {valid?<>
            <div>Coaching <b>{money(rate*sessions)}</b></div>
            <div>Travel <b>{travel?money(travel*sessions):'Included'}</b></div>
            <div>Per session <b>{money(rate+travel)}</b></div>
            <div className={s.total}>Estimated total <strong key={total}>{money(total)}</strong></div>
          </>:!countOK?'Enter a positive whole number of sessions.':!milesOK?'Enter the one-way distance to see your total.':'Check the number of sessions and miles.'}
        </div>
        {valid&&<a href="#enquire" className={s.primary} onClick={()=>setPlan({summary,away,recurring:sessions>1})}>Enquire about this package ↗</a>}
        <p className={s.formNote}>We invoice each session separately. Pay by bank transfer within 7 days.</p>
      </article>
    </div>
  </section>
}
