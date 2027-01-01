'use client';

import {useEffect,useRef,useState,type ReactNode} from 'react';
import {usePathname} from 'next/navigation';
import s from './star-pro.module.css';

// The motor and the visual beats use the same on/off durations in milliseconds.
const rhythms={
  enquire:[70,45,105], link:[55], option:[28,32,48],
  error:[65,55,65], draft:[40,35,65,40,115]
};
const running=new WeakMap<HTMLElement,Animation>();
export function pulse(el:HTMLElement,kind:keyof typeof rhythms){
  const rhythm=rhythms[kind];
  navigator.vibrate?.(rhythm);
  if(!el.animate)return;
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const club=getComputedStyle(el).getPropertyValue('--club-rgb').trim();
  const tint=kind==='error'?'255,94,95':kind==='draft'?'105,244,198':club||'255,126,53';
  const duration=rhythm.reduce((sum,n)=>sum+n,0)+235;
  const frames:Keyframe[]=[];
  const rest={boxShadow:'0 0 0 0 rgba('+tint+',0)',transform:'none'};
  let time=0;
  rhythm.forEach((ms,i)=>{
    if(i%2===0){
      const strength=1+i*.21;
      frames.push({...rest,offset:time/duration});
      frames.push({
        offset:(time+ms*.64)/duration,
        boxShadow:'0 0 0 '+(calm?2:3*strength)+'px rgba('+tint+',.68), 0 0 '+(calm?0:23*strength)+'px rgba('+tint+',.5)',
        transform:calm?'none':kind==='error'?'translateX('+(i===0?-4:4)+'px)':'scale('+(1-.032*strength)+')'
      });
    }
    time+=ms;
  });
  if(!calm)frames.push({...rest,offset:(time+45)/duration,transform:'scale(1.018)'});
  frames.push({...rest,offset:1});
  running.get(el)?.cancel();
  running.set(el,el.animate(frames,{duration,easing:'linear'}));
}

function light(el:HTMLElement,x:number,y:number){
  const rect=el.getBoundingClientRect();
  el.style.setProperty('--spot-x',(x-rect.left)+'px');
  el.style.setProperty('--spot-y',(y-rect.top)+'px');
}

export function Motion({children}:{children:ReactNode}){
  const path=usePathname();
  const lastError=useRef(0);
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
  },[path]);
  return <div ref={root} className={s.page} onPointerMove={event=>{
    if(event.pointerType!=='mouse'||!(event.target instanceof Element))return;
    const control=event.target.closest<HTMLElement>('a,button');
    if(control)light(control,event.clientX,event.clientY);
  }} onPointerDown={event=>{
    if(!(event.target instanceof Element))return;
    const control=event.target.closest<HTMLElement>('a,button');
    if(!control)return;
    light(control,event.clientX,event.clientY);
    if(!control.matches('button, a[href="/star-pro/register"], a[href="/star-pro/pricing"], a[href="/star-pro/contact"], a[href^="/star-pro/dashboard"]')||
      matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const wave=document.createElement('span');
    wave.className=s.wave;
    wave.setAttribute('aria-hidden','true');
    control.appendChild(wave);
    const anim=wave.animate([{transform:'translate(-50%,-50%) scale(0)',opacity:.8},
      {transform:'translate(-50%,-50%) scale(1)',opacity:0}],{duration:540,easing:'ease-out'});
    anim.onfinish=anim.oncancel=()=>wave.remove();
  }} onChangeCapture={event=>{
    if(event.target instanceof HTMLSelectElement)pulse(event.target,'option');
  }} onInvalidCapture={event=>{
    const now=Date.now();
    if(now-lastError.current>700 && event.target instanceof HTMLElement){
      pulse(event.target,'error');
      lastError.current=now;
    }
  }} onSubmitCapture={event=>{
    if(event.target instanceof HTMLFormElement&&!event.target.hasAttribute('data-registration')){
      const button=event.target.querySelector<HTMLButtonElement>('button[type="submit"]');
      if(button)pulse(button,'draft');
    }
  }} onClickCapture={event=>{
    if(!(event.target instanceof Element))return;
    const option=event.target.closest<HTMLButtonElement>('button[data-option],[data-club] button:not([type=submit]),[data-club] summary');
    if(option)pulse(option,'option');
    const link=event.target.closest('a');
    if(link)pulse(link,['/star-pro/register','/star-pro/contact'].includes(link.getAttribute('href')||'')?'enquire':'link');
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
    let last=0,elapsed=0,frame=0;
    function tick(time:number){
      if(last)elapsed+=Math.min(time-last,100);
      last=time;
      if(!reduced.matches && elapsed>=6500){
        select(i=>(i+1)%patterns.length);
        return;
      }
      const progress=reduced.matches?1:Math.max(0,Math.min(1,(elapsed-550)/4850));
      const distance=length*progress;
      const p=track.getPointAtLength(distance);
      marker.setAttribute('transform','translate('+p.x+' '+p.y+')');
      track.style.strokeDasharray=distance+' '+(length+2);
      if(!reduced.matches)frame=requestAnimationFrame(tick);
    }
    let visible=false;
    function sync(){
      last=0;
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
  return <div className={s.board} ref={box} role="figure" aria-label="Attacking patterns">
    <div className={s.label}><span>TACTICAL VIEW</span><span>0{choice+1} / 03</span></div>
    <div className={s.stage}>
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
        <g ref={ball} transform={`translate(${points[0].join(" ")})`}><circle r="95" fill="url(#proLight)"/><circle r="17" fill="none" stroke="white" className={s.pulse}/><circle r="7" fill="white"/></g>
      </svg>
    </div>
    <div className={s.caption}>{patterns[choice].name}</div>
    <p>{line}</p>
  </div>
}

