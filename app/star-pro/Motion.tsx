'use client';

import {useEffect,useRef,useState,type ReactNode} from 'react';
import s from './star-pro.module.css';

export function Motion({children}:{children:ReactNode}){
  const root=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.animate([{opacity:0,transform:'translateY(28px)'},{opacity:1,transform:'none'}],{duration:560,easing:'cubic-bezier(.16,1,.3,1)'});
        observer.unobserve(e.target);
      }
    }));
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
      root.current?.querySelectorAll('article,h2,form').forEach(el=>observer.observe(el));
    return ()=>observer.disconnect();
  },[]);
  return <div ref={root} className={s.page} onClickCapture={event=>{
    if(!(event.target instanceof Element))return;
    const el=event.target.closest('a,button');
    if(!el)return;
    navigator.vibrate?.(el.matches('button[type=submit]')?[12,38,12]:10);
    el.animate([{transform:'scale(.94)'},{transform:'scale(1.025)'},{transform:'scale(1)'}],{duration:230});
  }}>{children}</div>
}

const patterns=[
 {name:'Overlap',line:'Draw the full-back inside. Release the runner down the line.',points:[[260,398],[392,294],[341,226],[461,128],[258,94],[260,34]]},
 {name:'Switch',line:'Attract pressure on one side. Find the spare player on the other.',points:[[78,246],[155,337],[266,285],[451,166],[318,111],[260,34]]},
 {name:'Cutback',line:'Get to the byline. Pick out the late arrival near the penalty spot.',points:[[287,361],[175,277],[73,164],[98,66],[227,137],[282,34]]}
];
const defenders=[[261,58],[144,148],[210,175],[316,166],[388,141],[203,254],[300,230],[363,321]];

export function Board(){
  const [choice,select]=useState(0);
  const {points,line}=patterns[choice];
  const box=useRef<HTMLDivElement>(null);
  const path=useRef<SVGPolylineElement>(null);
  const ball=useRef<SVGGElement>(null);
  useEffect(()=>{
    const board=box.current!, track=path.current!, marker=ball.current!;
    const length=track.getTotalLength();
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let start=0,frame=0;
    function tick(time:number){
      if(!start)start=time;
      const progress=reduced.matches?1:Math.min(1,((time-start)%5800)/4850);
      const distance=length*progress;
      const p=track.getPointAtLength(distance);
      marker.setAttribute('transform','translate('+p.x+' '+p.y+')');
      track.style.strokeDasharray=distance+' '+(length+2);
      if(!reduced.matches)frame=requestAnimationFrame(tick);
    }
    let visible=false;
    function sync(){
      cancelAnimationFrame(frame);
      if(visible&&!document.hidden)frame=requestAnimationFrame(tick);
    }
    const watch=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});
    watch.observe(board);
    document.addEventListener('visibilitychange',sync);
    reduced.addEventListener('change',sync);
    return ()=>{cancelAnimationFrame(frame);watch.disconnect();document.removeEventListener('visibilitychange',sync);reduced.removeEventListener('change',sync)};
  },[choice]);
  const route=points.map(p=>p.join(',')).join(' ');
  return <div className={s.board} ref={box} role="group" aria-label="Explore attacking patterns">
    <div className={s.label}><span>TACTICAL VIEW</span><span>0{choice+1} / 03</span></div>
    <div className={s.stage} onPointerMove={e=>{
      if(e.pointerType!=='mouse')return;
      const b=e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty('--turn',((e.clientX-b.left)/b.width-.5)*12+'deg');
    }} onPointerLeave={e=>e.currentTarget.style.removeProperty('--turn')}>
      <svg viewBox="0 0 520 462" aria-hidden="true">
        <defs>
          <pattern id="proGrid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#ccdeee" strokeOpacity=".13"/></pattern>
          <radialGradient id="proLight"><stop stopColor="#ff601a" stopOpacity=".47"/><stop offset="1" stopColor="#ff4500" stopOpacity="0"/></radialGradient>
          <linearGradient id="proTurf" x2="0" y2="1"><stop stopColor="#39424a"/><stop offset="1" stopColor="#101316"/></linearGradient>
        </defs>
        <rect x="10" y="28" width="500" height="410" fill="url(#proTurf)"/>
        <rect x="10" y="28" width="500" height="410" fill="url(#proGrid)"/>
        <g fill="none" stroke="#ccdae4" strokeWidth="1.7" opacity=".65">
          <path d="M10 28H510V438H10Z M110 28V152H410V28 M193 28V72H327V28 M233 28V10H287V28 M204 152Q260 210 316 152 M190 438a70 70 0 0 1 140 0"/>
          <circle cx="260" cy="111" r="2"/>
        </g>
        {defenders.map(([x,y],i)=><g key={i} className={s.rival} style={{animationDelay:-i*.65+'s'}}><circle cx={x} cy={y} r="11" fill="#181c22" stroke="#a4afba" strokeWidth="2"/><circle cx={x} cy={y} r="4" fill="#d7e3ee"/></g>)}
        <polyline points={route} fill="none" stroke="#ffe4cb" strokeWidth="2" strokeDasharray="5 7"/>
        <polyline ref={path} points={route} fill="none" stroke="#ff722a" strokeWidth="4" strokeLinejoin="round" className={s.glow}/>
        {points.slice(0,-1).map(([x,y],i)=><g key={i} className={s.player} style={{transform:'translate('+x+'px,'+y+'px)'}}><circle r="24" fill="#ff5e0022" stroke="#ff782966"/><circle r="13" fill="#ff621a" stroke="#ffb68d" strokeWidth="2"/><text y="5" textAnchor="middle" fontSize="15" fontWeight="900">{i+1}</text></g>)}
        <g ref={ball}><circle r="95" fill="url(#proLight)"/><circle r="17" fill="none" stroke="white" className={s.pulse}/><circle r="7" fill="white"/></g>
      </svg>
    </div>
    <div className={s.choices}>{patterns.map(({name},i)=><button type="button" key={name} aria-pressed={choice===i} onClick={()=>select(i)}>{name}</button>)}</div>
    <p aria-live="polite">{line}</p>
  </div>
}
