"use client";

import {useState} from "react";

const roles=[
  {name:"Defender",cue:"Check the striker’s run before the keeper passes.",target:"Find a way through the first press.",moves:[
    ["Escape the press","Take the keeper’s pass across your body. Use your first touch to get outside the striker’s run.","M40 100 L89 133 Q100 143 120 141 L170 141"],
    ["Break a line","Draw the striker towards you. Pass through the inside gate to a midfielder as the lane opens.","M75 127 L106 120 L213 67"],
    ["Carry out","Drive towards the striker, drop a shoulder and accelerate through the gate on the open side.","M62 114 Q110 95 119 112 T175 122 L213 80"]
  ]},
  {name:"Midfielder",cue:"Look over both shoulders while the ball travels.",target:"Receive where you can see the next pass.",moves:[
    ["Receive on the turn","Start side-on between two gates. Check behind you and guide the pass into the free gate with your back foot.","M46 142 L145 98 Q161 90 178 98 L212 112"],
    ["Change the angle","Bounce a pass back to the coach, move off the line and receive again. Can the next pass go forward?","M62 144 L141 105 L68 138 L169 64 L253 83"],
    ["Turn away","Let the coach close one shoulder. Shield the ball, roll it away from pressure and drive into space.","M58 76 L168 80 C205 85 176 146 142 129 L104 113"]
  ]},
  {name:"Winger",cue:"Watch the full-back’s front foot before you commit.",target:"Create room for a cross or a pass inside.",moves:[
    ["Touch down the line","Start wide and check towards the pass. Push your first touch beyond the coach into the channel.","M64 90 L161 52 Q179 42 201 40 L256 38"],
    ["Pick the cutback","Carry to the byline. Look up and pass back towards a target arriving near the penalty spot.","M154 36 L284 37 L246 100"],
    ["Beat the full-back","Slow down as you approach the coach. Sell a run down the line, cut inside and accelerate.","M118 44 Q184 20 201 41 T249 102"]
  ]},
  {name:"Striker",cue:"Check where the defender is before the pass comes in.",target:"Create a shooting chance before the defender recovers.",moves:[
    ["Set up the finish","Meet a diagonal pass and take your first touch away from the defender. Finish through a corner gate.","M138 149 L230 112 L251 91 L306 76"],
    ["Link and spin","Set the pass back to the coach. Spin off the defender and meet the return ball in the box.","M110 89 L209 114 L146 94 L270 66"],
    ["Shift and shoot","Draw the coach to one side, shift the ball across your body and find a low finish on the other side.","M187 109 Q219 127 238 107 L257 80 L305 122"]
  ]}
];
const focuses=["First touch","Passing","1v1"];
export default function Lab(){
  const [role,pick]=useState(1);
  const [focus,choose]=useState(0);
  const [play,replay]=useState(0);
  const player=roles[role];
  const [title,exercise,path]=player.moves[focus];
  const [x,y]=path.slice(1).split(" ");
  return <section className="pl-builder" id="session-builder" aria-labelledby="plan-title">
    <div className="pl-width">
      <p className="pl-tag">Performance Lab / Session builder</p>
      <h2 id="plan-title">Build your <em>60 minutes.</em></h2>
      <p>Pick your position and one thing you want to improve. Change either to try another example.</p>
      <div className="pl-controls">
        <fieldset><legend>01 / Position</legend>{roles.map((r,i)=><button key={r.name} type="button" aria-pressed={i===role} onClick={()=>{pick(i);replay(0)}}>{r.name}</button>)}</fieldset>
        <fieldset><legend>02 / Focus</legend>{focuses.map((f,i)=><button key={f} type="button" aria-pressed={i===focus} onClick={()=>{choose(i);replay(0)}}>{f}</button>)}</fieldset>
      </div>
      <div className="pl-result">
        <div>
          <div className="pl-readout"><span>{player.name}</span><span>{focuses[focus]}</span></div>
          <svg className="pl-pitch" viewBox="0 0 320 200" role="img" aria-label={title+". "+exercise}>
            <g fill="none" stroke="#5cb1bc" strokeWidth="1.2">
              <rect x="10" y="10" width="300" height="180"/>
              <path d="M160 10V190M10 48H59V152H10M310 48H261V152H310M10 79H29V121H10M310 79H291V121H310"/>
              <circle cx="160" cy="100" r="29"/>
            </g>
            <path d={path} fill="none" stroke="#41f5ff" strokeWidth="3" strokeDasharray="5 5"/>
            <circle cx={x} cy={y} r="5" fill="#41f5ff"/>
            <g key={role+"-"+focus+"-"+play} className={play?"pl-running":""} style={{offsetPath:'path("'+path+'")'}}>
              <circle r="8" fill="white" stroke="#061f26" strokeWidth="2"/><path d="M0-4 4-1 2 3H-2L-4-1Z" fill="#072c36"/>
            </g>
          </svg>
          <button className="pl-play" onClick={()=>replay(n=>n+1)} type="button">{play?"↻  Replay":"▶  Play ball path"}</button>
          <p className="pl-small">The dotted line shows the ball’s path. Attack towards the right.</p>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <h3>{title}</h3>
          <ol>
            <li><b>10 min</b><span>Get moving with the ball. {player.cue}</span></li>
            <li><b>20 min</b><span>{exercise}</span></li>
            <li><b>20 min</b><span>Now the coach changes the angle and speed of pressure. {player.target}</span></li>
            <li><b>10 min</b><span>Repeat the move without a prompt, cool down and choose a moment to try it at your club.</span></li>
          </ol>
          <p className="pl-small">Match challenge / {player.target} What did you see that helped you decide?</p>
        </div>
      </div>
      <p className="pl-note">This is a sample plan. Your coach will adapt the activities, intensity and breaks with you. Take a screenshot to bring your choices to the session.</p>
    </div>
  </section>;
}
