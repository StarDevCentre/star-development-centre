"use client";

import {useState, type CSSProperties} from "react";

type Point = [number, number];
type Frame = {eight: Point; seven: Point; nine: Point; press: Point; cover: Point; third: Point; ball: Point};
type Choice = {label: string; response: string; end: Partial<Frame>};
type Scene = {question:string; cue:string; description:string; start:Frame; choices:Choice[]};

const scenes: Scene[] = [
  {
    question:"Who’s free?",
    cue:"You’re number 8. Look past the first defender. Who could receive the ball facing goal?",
    description:"You have the ball in midfield. A defender blocks the pass to 9 on your right. Number 7 is unmarked on your left.",
    start:{eight:[208,183], seven:[337,66], nine:[410,238], press:[299,201], cover:[439,200], third:[161,113], ball:[231,182]},
    choices:[
      {label:"Pass to 7", response:"7 can turn towards goal. The nearest defender has to change direction, so you’ve got time to move up and support her.",
        end:{eight:[273,155],seven:[355,73],ball:[376,84],press:[318,143],cover:[419,152],nine:[437,218]}},
      {label:"Play into 9", response:"The defender steps into the passing lane. Could you move her first with a touch towards the other side?",
        end:{press:[319,186],ball:[309,208],nine:[373,238],cover:[411,217],eight:[230,183]}},
      {label:"Carry it wide", response:"You keep the ball, but the defender follows you towards the touchline. Look across the pitch. Is 7 still free?",
        end:{eight:[284,264],ball:[306,273],press:[332,239],third:[204,177],nine:[418,267],seven:[374,79]}}
    ]
  },
  {
    question:"Can you drive?",
    cue:"You’re on the ball again. Both teammates have a marker. What might make a defender leave her player?",
    description:"You have open space ahead, with a defender behind you. Number 7 and number 9 are closely marked on opposite sides.",
    start:{eight:[177,167], seven:[323,78], nine:[334,254], press:[360,104], cover:[365,232], third:[111,220], ball:[200,166]},
    choices:[
      {label:"Pass early to 7", response:"7 receives under pressure and has to protect the ball. Move into the space you spotted so she can pass it straight back.",
        end:{seven:[315,78],ball:[296,92],press:[345,102],third:[144,191],eight:[219,158]}},
      {label:"Drive through the middle", response:"The defender steps away from 7 to stop you. That’s your cue to slip the ball into the space ahead of her.",
        end:{eight:[275,167],ball:[298,162],press:[326,138],cover:[364,208],third:[176,206],seven:[363,71],nine:[366,264]}},
      {label:"Turn back", response:"You keep possession, but now the defender behind you can close in. A quick look over your shoulder could help you spot her sooner.",
        end:{eight:[152,137],ball:[130,130],third:[118,171],press:[319,115],cover:[302,236],seven:[282,85],nine:[264,258]}}
    ]
  },
  {
    question:"Where can you help?",
    cue:"7 has the ball. You’re still number 8. Move so she can see your shirt and play a pass.",
    description:"Number 7 has the ball near the top touchline. One defender is closing her down, another is marking 9. You are behind 7 with space across the pitch.",
    start:{eight:[202,218], seven:[242,77], nine:[399,163], press:[312,98], cover:[432,180], third:[152,120], ball:[263,87]},
    choices:[
      {label:"Run close to 7", response:"You’ve got close enough for a short pass, but the same defender can now pressure both of you. Try giving 7 a wider angle.",
        end:{eight:[236,132],ball:[257,142],press:[294,112],third:[178,120],nine:[403,198],cover:[438,200]}},
      {label:"Run up beside 9", response:"You’ve taken a defender with you, but the lane from 7 is blocked. Can you change your angle so the ball can reach you?",
        end:{eight:[354,208],press:[297,123],cover:[392,205],ball:[257,92],third:[211,146],nine:[417,148]}},
      {label:"Pull wide on the right", response:"You’ve made a clear diagonal for 7. As the ball travels, check your shoulder. Can your first touch take you forward?",
        end:{eight:[302,274],press:[291,82],cover:[398,210],ball:[316,255],third:[203,148],nine:[425,162]}}
    ]
  }
];

function movement(start: Point, end: Point, delay=0) {
  return {
    "--x":start[0]+"px","--y":start[1]+"px",
    "--dx":end[0]+"px","--dy":end[1]+"px",
    animationDelay:delay+"ms"
  } as CSSProperties;
}

function Pitch({scene,choice}:{scene:Scene; choice?:Choice}) {
  const start=scene.start;
  const finish={...start,...choice?.end};
  const offBall=scene===scenes[2];
  const from=offBall?start.eight:start.ball;
  const to=offBall?finish.eight:finish.ball;
  return <svg viewBox="0 0 540 334" role="img" aria-label={scene.description+(choice?" "+choice.response:"")} className="dg-pitch">
    <defs>
      <pattern id="dg-grass" patternUnits="userSpaceOnUse" width="104" height="334">
        <rect width="52" height="334" fill="#ffffff" opacity=".045"/>
      </pattern>
      <marker id="dg-arrow" markerWidth="5" markerHeight="5" refX="4.1" refY="2.5" orient="auto">
        <path d="M0 0 5 2.5 0 5Z" fill="#ffda60"/>
      </marker>
    </defs>
    <rect width="540" height="334" fill="url(#dg-grass)"/>
    <g fill="none" stroke="#afdadd" opacity=".65" strokeWidth="1.8">
      <path d="M15 14h510v306H15zM270 14v306"/>
      <circle cx="270" cy="167" r="48"/>
      <circle cx="270" cy="167" r="2.5" fill="#afdadd"/>
      {[false,true].map(flip=><g key={String(flip)} transform={flip?"translate(540 0) scale(-1 1)":undefined}>
        <path d="M15 73h83v188H15M15 126h34v82H15M15 144H5v46h10M98 131q39 36 0 72M15 25q11 0 11-11M15 309q11 0 11 11"/>
        <circle cx="72" cy="167" r="2" fill="#afdadd"/>
      </g>)}
    </g>
    {choice && <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke="#ffda60" strokeWidth="3" strokeDasharray="7 6" markerEnd="url(#dg-arrow)"/>}
    {(["press","cover","third"] as const).map(id=><g key={id} className="dg-piece" style={movement(start[id],finish[id],140)}>
      <rect x="-15" y="-15" width="30" height="30" rx="6" fill="#cf253f" stroke="white" strokeWidth="2.4"/>
      <path d="M-5 -5 5 5M5 -5 -5 5" stroke="white" strokeWidth="3" strokeLinecap="round"/>
    </g>)}
    {(["seven","nine","eight"] as const).map((id,i)=><g key={id} className="dg-piece" style={movement(start[id],finish[id])}>
      {id==="eight" && <circle r="24" fill="none" stroke="#ffda60" strokeWidth="1.7" strokeDasharray="4 4"/>}
      <circle r="17" stroke="#001d34" strokeWidth="2" fill={id==="eight"?"#ffda60":"#fff"}/>
      <text textAnchor="middle" y="7" fill="#041933" fontFamily="Arial,sans-serif" fontSize="20" fontWeight="bold">{[7,9,8][i]}</text>
    </g>)}
    <g className="dg-piece dg-ball" style={movement(start.ball,finish.ball,offBall?370:0)}>
      <circle r="9" fill="white" stroke="#041933" strokeWidth="2"/>
      <path d="M0 -4 4 -1 2 3H-2L-4 -1Z M-8 0 -5 4 -6 6 M5 4 8 0 6 6 M-4 -8 0 -6 4 -8" fill="#041933"/>
    </g>
  </svg>;
}

export default function MatchBoard(){
  const [round,setRound]=useState(0);
  const [answer,setAnswer]=useState<number|null>(null);
  const [replay,setReplay]=useState(0);
  const scene=scenes[round];
  const choice=answer===null?undefined:scene.choices[answer];
  function go(index:number) {setRound(index);setAnswer(null)}
  return <section className="dg-game" aria-labelledby="dg-game-heading" id="play">
    <div className="dg-wrap">
      <div className="dg-game-head">
        <div><p className="dg-kicker">Tactics board · 3 v 3</p>
          <h2 id="dg-game-heading">Your <em>move.</em></h2></div>
        <div className="dg-rounds" role="group" aria-label="Choose a scenario">
          {scenes.map((item,i)=><button key={item.question} type="button" aria-label={"Play "+(i+1)+". "+item.question}
            aria-pressed={i===round} onClick={()=>go(i)}>0{i+1}</button>)}
        </div>
      </div>
      <div className="dg-board">
        <div className="dg-monitor">
          <div className="dg-hud"><span>Play 0{round+1} / 03</span><span>Attack <span aria-hidden="true">⟶</span><span className="dg-sr">to the right</span></span></div>
          <Pitch key={round+"-"+answer+"-"+replay} scene={scene} choice={choice}/>
          <div className="dg-legend"><span><b>8</b>You</span><span><b>7</b>Teammate</span><span><b>×</b>Defender</span></div>
        </div>
        <div className="dg-decide">
          <h3 aria-live="polite">{scene.question}</h3>
          <p>{scene.cue}</p>
          <div className="dg-picks" role="group" aria-label="Pick a move">
            {scene.choices.map((move,i)=><button key={i} type="button" aria-pressed={i===answer}
              onClick={()=>{setAnswer(i);setReplay(r=>r+1)}}><span>{["A","B","C"][i]}</span>{move.label}<span aria-hidden="true">↗</span></button>)}
          </div>
          <div className="dg-reaction" role="status" aria-atomic="true">
            {choice && <><strong>Coach’s view</strong><p>{choice.response}</p></>}
          </div>
          {choice && <div className="dg-tools">
            <button type="button" onClick={()=>setAnswer(null)}>↺ Reset play</button>
            <button type="button" onClick={()=>go((round+1)%scenes.length)}>{round===scenes.length-1?"Back to play 01":"Next play"} →</button>
          </div>}
        </div>
      </div>
    </div>
  </section>;
}
