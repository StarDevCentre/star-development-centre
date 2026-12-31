"use client";

import {useState, useRef, useEffect} from "react";
import {Jet, Wings} from "./Plane";
import skills from "./skills.json";

const stages=["Take-off","Climb","Cruise","Landing"];

function Drill({activity,onPlay}:{activity:(typeof skills)[number]["stops"][number];onPlay:()=>void}){
  const [run,setRun]=useState(0);
  const route=useRef<SVGPathElement>(null);
  const ball=useRef<SVGGElement>(null);
  const [startX,startY]=activity.path.slice(1).split(/\s+/).map(Number);
  useEffect(()=>{
    const line=route.current;
    const player=ball.current;
    if(!line||!player||!run) return;
    const length=line.getTotalLength();
    function position(fraction:number) {
      const point=line!.getPointAtLength(length*fraction);
      player!.setAttribute("transform","translate("+point.x+" "+point.y+") rotate("+fraction*540+")");
    }
    // A step-by-step diagram keeps the same activity available without animation.
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      position((run%5)/4);
      return;
    }
    const start=performance.now();
    let frame=0;
    function advance(now:number){
      const progress=Math.min(1,Math.max(0,(now-start)/2200));
      position(progress);
      if(progress<1)frame=requestAnimationFrame(advance);
    }
    advance(start);
    return ()=>cancelAnimationFrame(frame);
  },[run]);
  return <div className="ff-demo">
    <svg className="ff-pitch" viewBox="0 0 320 198" role="img" aria-label={activity.title+". "+activity.try}>
      <defs>
        <pattern id="ff-grass" width="75" height="198" patternUnits="userSpaceOnUse">
          <rect width="37.5" height="198" fill="#fff" opacity=".05"/>
        </pattern>
      </defs>
      <rect width="320" height="198" fill="url(#ff-grass)"/>
      <g fill="none" stroke="#c2f2ff" strokeWidth="1.25" opacity=".55">
        <rect x="11" y="11" width="298" height="176" rx="2"/>
        <circle cx="160" cy="99" r="29"/>
        <path d="M160 11v176M11 61h39v76H11M309 61h-39v76h39"/>
      </g>
      <path d={activity.path} stroke="#002f57" strokeWidth="6" fill="none" opacity=".27"/>
      <path d={activity.path} ref={route} stroke="#fff" strokeWidth="3.3" fill="none" strokeLinecap="round" strokeDasharray="4 8"/>
      {activity.cones.map(([x,y])=><g key={x+"-"+y} transform={"translate("+x+" "+y+")"}>
        <ellipse cy="7" rx="12" ry="3" fill="#063b55" opacity=".6"/>
        <path d="M-10 6 -3-9H3L10 6Q0 10-10 6" stroke="white" strokeWidth="1.4" strokeLinejoin="round" fill="#ff5032"/>
        <path d="M-6 -1h12" stroke="white" strokeWidth="3"/>
      </g>)}
      <g ref={ball} transform={"translate("+startX+" "+startY+")"}>
          <circle r="12" fill="white" stroke="#03234d" strokeWidth="1.7"/>
          <path d="M0-5 5-1 3 4H-3L-5-1ZM-5-11 0-8 5-11M-12 0-7 3-8 8M12 0 7 3 8 8M-3 11 0 8 3 11" fill="#082854"/>
          <path d="M0 -8V-4M-8 3-4 1M8 3 4 1M0 8 3 4M0 8-3 4" stroke="#082854" strokeWidth="1"/>
      </g>
    </svg>
    <button type="button" className="ff-replay" onClick={()=>{setRun(n=>n+1);onPlay()}}>
      <span aria-hidden="true">{run?"↻":"▶"}</span>
      <span className="ff-motion">{run?"Play again":"Play the move"}</span>
      <span className="ff-step">{run%5===4?"Back to start":"Step through the move"}</span>
    </button>
  </div>;
}

export default function FlightPlan(){
  const [skillIndex,setSkill]=useState(0);
  const [stop,setStop]=useState(0);
  // The logbook is just this visit's set of demonstrations, not a player record.
  const [played,setPlayed]=useState<string[]>([]);
  const skill=skills[skillIndex];
  const activity=skill.stops[stop];
  const counts=skills.map(item=>item.stops.filter((_,i)=>played.includes(item.id+i)).length);
  const earned=counts[skillIndex]===skill.stops.length;
  const allEarned=counts.every((count,i)=>count===skills[i].stops.length);
  function logMove(){
    const key=skill.id+stop;
    setPlayed(log=>log.includes(key)?log:[...log,key]);
  }
  return <section className="ff-flight" id="flight-plan" aria-labelledby="ff-plan-title">
    <div className="ff-wrap">
      <div className="ff-plan-intro">
        <div><p className="ff-label">You’re the pilot</p><h2 id="ff-plan-title">Your flight plan<span>.</span></h2></div>
        <p>Pick a skill and play all four moves to earn your wings. Can you collect all four pairs in one visit?</p>
      </div>
      <div className="ff-pass">
        <div className="ff-logbook" data-earned={earned}>
          <span><Wings/>Pilot’s logbook</span>
          <strong role="status" aria-atomic="true">{allEarned?"All four pairs of wings earned!":earned?skill.label+" wings earned!":skill.label+" · "+counts[skillIndex]+" of 4 played"}</strong>
        </div>
        <div className="ff-skills" role="group" aria-label="Pick a football skill">
          {skills.map((item,i)=><button type="button" key={item.id} aria-pressed={i===skillIndex} aria-controls="ff-activity"
            aria-label={item.label+(counts[i]===item.stops.length?", wings earned":", "+counts[i]+" of 4 moves played")}
            onClick={()=>{setSkill(i);setStop(0)}}>
            {counts[i]===item.stops.length?<Wings/>:<span aria-hidden="true">{i===skillIndex?"✓":"0"+(i+1)}</span>}{item.label}
          </button>)}
        </div>
        <div className="ff-stops" role="group" aria-label="Choose a four-week stage">
          <div className="ff-route" aria-hidden="true"><span style={{width:(stop/3*100)+"%"}}><Jet/></span></div>
          {skill.stops.map((s,i)=><button key={i} type="button" aria-controls="ff-activity"
            aria-pressed={stop===i} aria-label={stages[i]+", weeks "+(i*4+1)+" to "+(i*4+4)+". "+s.title+(played.includes(skill.id+i)?", played":"")} onClick={()=>setStop(i)}>
            <span className="ff-point" aria-hidden="true"/><b>{stages[i]}</b>
            <span className="ff-weeks">{played.includes(skill.id+i)?"✓ ":""}Weeks {i*4+1}–{i*4+4}</span>
          </button>)}
        </div>
        <div className="ff-activity" id="ff-activity">
          <Drill key={skill.id+stop} activity={activity} onPlay={logMove}/>
          <div className="ff-task">
            <div aria-live="polite" aria-atomic="true">
              <p className="ff-label">{skill.label} <span>/</span> {stages[stop]}</p>
              <h3>{activity.title}</h3>
              <p>{activity.try}</p>
              <p className="ff-ask"><span aria-hidden="true">?</span>{activity.ask}</p>
            </div>
            <button className="ff-next" type="button" onClick={()=>setStop((stop+1)%4)}>
              {stop===3?"Back to the first stop":"Next stop"} <span aria-hidden="true">{stop===3?"↺":"→"}</span>
            </button>
          </div>
        </div>
        <div className="ff-stub">
          <div><strong>My {skill.label.toLowerCase()} flight plan</strong><p>Four games and a tracker for all 16 sessions.</p></div>
          <a className="ff-button ff-blue" href={"/flyers/"+skill.id+".pdf"} download={"STAR-Flyers-"+skill.id+".pdf"}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/></svg>Download plan (PDF)
          </a>
        </div>
      </div>
      <p className="ff-example">This is a sample journey. Your coach will plan sessions with you. Try these games with a grown-up in a clear space.</p>
    </div>
  </section>;
}
