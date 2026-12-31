"use client";

import {useState} from "react";

const positions=[
  {
    name:"Midfielder",x:50,y:50,title:"The half-turn",
    moment:"Your centre-back plays into your feet. A midfielder is closing from behind. What do you do?",
    options:[
      ["Turn towards goal","A glance over your shoulder tells you if there’s space. We’d practise letting the ball run across you, then taking your first touch away from pressure."],
      ["Set it back","A first-time pass can draw your marker out. We’d practise changing angle straight after the pass so you can receive again, facing forward."]
    ]
  },
  {
    name:"Centre-back",x:17,y:40,title:"The first pass",
    moment:"Your keeper rolls you the ball. Their striker curves her run to block the pass inside. Where do you go?",
    options:[
      ["Carry the ball","Watch the striker’s hips. If she commits inside, your first touch can take you beyond her. We’d work on when to release the ball as the next player steps out."],
      ["Find the full-back","Check the winger’s distance from your full-back. We’d practise playing to the foot that lets your team-mate move forward before the press arrives."]
    ]
  },
  {
    name:"Full-back",x:29,y:79,title:"The overlap",
    moment:"Your winger receives in a wide position. Their full-back has followed her inside. Which run do you make?",
    options:[
      ["Run beyond her","The space outside is yours if your team can cover behind you. We’d work on the timing of your run so you’re moving at speed when the pass comes."],
      ["Offer support behind","If your winger is under pressure, an angle behind the ball gives her a way out. We’d work on receiving side-on so you can switch play quickly."]
    ]
  },
  {
    name:"Winger",x:65,y:16,title:"The isolated defender",
    moment:"You’re one against one out wide. A team-mate is running into the box. How do you create the chance?",
    options:[
      ["Attack the line","Look at the defender’s front foot. We’d practise a change of pace past it and a glance up before choosing between a low cross and a cutback."],
      ["Cut inside","If the defender is protecting the line, a touch inside can open a passing lane. We’d work on disguising that touch and releasing the ball before cover arrives."]
    ]
  },
  {
    name:"Striker",x:83,y:51,title:"The blind side",
    moment:"Your winger looks up to cross. The centre-back has turned to watch the ball. How do you lose her?",
    options:[
      ["Dart to the near post","Start just out of the defender’s sight. We’d practise accelerating across her as the winger sets the ball, then finishing with one touch."],
      ["Hold for the cutback","If the back line drops towards goal, a pause can open a pocket of space. We’d work on stopping short and adjusting your feet for a pass behind you."]
    ]
  }
];

export default function PositionStudy(){
  const [index,select]=useState(0);
  const [choice,answer]=useState<number|null>(null);
  const role=positions[index];
  return <div className="pg-study">
    <div className="pg-field" role="group" aria-label="Choose a position on the pitch">
      <svg viewBox="0 0 500 340" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
        <rect x="10" y="10" width="480" height="320" rx="2"/>
        <path d="M250 10v320M10 78h80v184H10m480 0h-80V78h80M10 129h33v82H10m480 0h-33v-82h33M90 136a42 42 0 0 1 0 68m320 0a42 42 0 0 1 0-68"/>
        <circle cx="250" cy="170" r="50"/>
        <path d="M10 21a11 11 0 0 0 11-11M479 10a11 11 0 0 0 11 11M490 319a11 11 0 0 0-11 11M21 330a11 11 0 0 0-11-11"/>
        <path d="M64 170h1m370 0h1m-187 0h2" strokeWidth="4" strokeLinecap="round"/>
      </svg>
      {positions.map((p,i)=><button type="button" key={p.name} aria-controls="pg-moment"
        style={{left:p.x+"%",top:p.y+"%"}} aria-pressed={index===i}
        onClick={()=>{if(i!==index){select(i);answer(null)}}}>
        <span aria-hidden="true"/><b>{p.name}</b>
      </button>)}
    </div>
    <div className="pg-moment" id="pg-moment">
      <div aria-live="polite" aria-atomic="true">
        <p className="pg-kicker">{role.name}</p>
        <h3>{role.title}</h3>
        <p>{role.moment}</p>
      </div>
      <div className="pg-choices" role="group" aria-label="Choose your move">
        {role.options.map(([name],i)=><button key={i} type="button" aria-pressed={choice===i}
          aria-controls="pg-response" onClick={()=>answer(i)}>{name}<span aria-hidden="true">{choice===i?"✓":"↗"}</span></button>)}
      </div>
      <div id="pg-response" aria-live="polite" aria-atomic="true">
        {choice!==null&&<p><strong>Your coaching focus</strong>{role.options[choice][1]}</p>}
      </div>
    </div>
  </div>;
}
