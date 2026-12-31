"use client";

import {useEffect, useState} from "react";
import Image from "next/image";
import {sparksVenues, sparksTime, sparksGroups, sparksHref, programmeEnquiryHref} from "../../../lib/programmeOptions";
import {ProgrammePrice} from "../../../components/ProgrammePricing";

const ideas = [
  {
    title: "Through the gates",
    intro: "Start with a ball each. Can she take tiny touches through a pair of cones and stop the ball with her foot?",
    game: "Then try it with a friend. One chooses a gate and the other follows. Swap leaders before a small team game."
  },
  {
    title: "Find the free goal",
    intro: "Start by dribbling and looking up. Can she spot an open goal before a defender gets there?",
    game: "Next, add a teammate. Does she turn into space or pass? In a small match she gets to try both and see what works."
  }
];

function trackEnquiry(location: string) {
  // STAR loads its tag manager only after analytics consent. Send no age or form data.
  const browser = window as Window & {dataLayer?: Record<string, unknown>[]};
  browser.dataLayer?.push({event:"sparks_enquiry_click", programme:"sparks_"+location});
}

export function SparksSessions() {
  const [venue, setVenue] = useState<(typeof sparksVenues)[number]>(sparksVenues[0]);
  const [selected, setSelected] = useState(0);
  const groups = sparksGroups.filter(group => group.venue.id === venue.id);
  const group = groups[selected];
  const directions = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(venue.destination);

  useEffect(() => {
    function restore() {
      const params = new URLSearchParams(window.location.search);
      setVenue(sparksVenues.find(v => v.id === params.get("location")) ?? sparksVenues[0]);
      setSelected(params.get("group") === "8-10" ? 1 : 0);
    }
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);

  function choose(next: typeof venue, index: number) {
    setVenue(next);
    setSelected(index);
    const url = new URL(window.location.href);
    const selection = new URL(sparksHref(next.id, groups[index].minAge), url);
    selection.searchParams.forEach((value, key) => url.searchParams.set(key, value));
    url.hash = selection.hash;
    window.history.replaceState(null, "", url);
  }

  return <>
    <section id="groups" className="sp-wrap sp-split sp-space" aria-labelledby="sp-groups-title">
      <div>
        <p className="sp-tag">Find a session</p>
        <h2 id="sp-groups-title">Where will<br/>she <em>play?</em></h2>
        <div className="sp-venues" role="group" aria-label="Choose a location">
          {sparksVenues.map(v => <button type="button" key={v.id} aria-pressed={v.id === venue.id}
            aria-controls="sp-session visit" onClick={() => choose(v, selected)}>
            <span>{v.day}s</span>
            <strong>{v.town}</strong>
            <span>{v.name}</span>
          </button>)}
        </div>
        <div id="sp-session" aria-live="polite" aria-atomic="true">
          <strong>{venue.name} · {venue.day}s · {sparksTime}</strong>
          {venue.start && <span>From {venue.start}</span>}
          <a className="sp-text" href={directions}>Directions to {venue.town} <span aria-hidden="true">↗</span></a>
        </div>
        <p>Both groups play from {sparksTime}, with a coach and up to ten girls in each. Choose her age group to try a game.</p>
        <div className="sp-chooser">
          <div className="sp-ages" role="group" aria-label="Choose an age group">
            {groups.map((g,i)=><button type="button" key={g.minAge} aria-pressed={selected===i}
              aria-controls="sp-example" onClick={()=>choose(venue,i)}>Ages {g.minAge}–{g.maxAge}</button>)}
          </div>
          <div id="sp-example" className="sp-example">
            <p className="sp-mini">A game she could try · Ages {group.minAge}–{group.maxAge}</p>
            <h3 aria-live="polite">{ideas[selected].title}</h3>
            <p>{ideas[selected].intro} {ideas[selected].game}</p>
            <ProgrammePrice slug="sparks"/>
            <a className="sp-btn" href={programmeEnquiryHref(group.slug, undefined, group.id)+"#enquiry"} onClick={()=>trackEnquiry(venue.id)}>
              Enquire for {venue.town} · Ages {group.minAge}–{group.maxAge} <span aria-hidden="true">→</span>
            </a>
          </div>
          <p className="sp-small">We’ll confirm availability and your place separately.</p>
        </div>
      </div>
      <figure className="sp-team">
        <Image src="/images/sparks/high-five.webp" alt="Illustration of young teammates sharing a high five" width={770} height={962} sizes="(max-width: 760px) 90vw, 495px"/>
        <figcaption>The game is hers.</figcaption>
      </figure>
    </section>
    <SparkStriker/>
    <section className="sp-wrap sp-space sp-split sp-visit" id="visit" aria-labelledby="sp-visit-title">
      <div>
        <p className="sp-tag">Your first {venue.day}</p>
        <h2 id="sp-visit-title">See you in<br/><em>{venue.town}.</em></h2>
        <p>Once STAR confirms her place, we’ll let you know exactly where to meet the coach at {venue.name}. Please check the footwear and shin pad requirements with us before buying new kit.</p>
        <div className="sp-address">
          <strong>{venue.name} · {venue.day}s {sparksTime}</strong>
          <address>{venue.address}</address>
          <a href={directions} className="sp-text">Get directions <span aria-hidden="true">↗</span></a> <a className="sp-text sp-change" href="#groups">Change venue ↑</a>
        </div>
      </div>
      <div className="sp-ticket">
        <strong className="sp-stub">STAR Sparks <span>{venue.town.toUpperCase()}</span></strong>
        <h3>Pack your kit bag</h3>
        <p>Tick each one as you pack together.</p>
        {["Comfortable sports kit","Water bottle","Footwear and shin pads checked with STAR","An extra layer for chilly days"].map(item=>
          <label key={item}><input type="checkbox"/><span>{item}</span></label>)}
        <strong className="sp-ready">All packed. Let’s play!</strong>
      </div>
    </section>
  </>;
}

const targets = ["Left", "Middle", "Right"];
const missions = [
  ["The magic gate", "Use two jumpers as goalposts. Can you roll the ball through with each foot? Ask a grown-up to move the gate for the next go."],
  ["Freeze frame", "Dribble while a grown-up counts down from five. When they say “freeze”, stop the ball. Can you start again in a different direction?"],
  ["Follow the leader", "Take your ball on a winding path with a friend following behind. Try a turn, then swap and follow their moves."]
];

function Goal() {
  return <svg className="sp-field" viewBox="0 0 600 380" aria-hidden="true">
    <defs>
      <linearGradient id="sp-sky" x2="0" y2="1"><stop stopColor="#101947"/><stop offset="1" stopColor="#335eba"/></linearGradient>
      <linearGradient id="sp-grass" x2="0" y2="1"><stop stopColor="#057064"/><stop offset="1" stopColor="#0b9980"/></linearGradient>
      <pattern id="sp-net" width="23" height="23" patternUnits="userSpaceOnUse"><path d="M0 0L23 23M23 0L0 23" stroke="#c0faff" strokeOpacity=".27" fill="none"/></pattern>
      <pattern id="sp-fans" width="37" height="27" patternUnits="userSpaceOnUse">
        <circle cx="6" cy="6" r="3" fill="#faf9d9"/><circle cx="28" cy="12" r="4" fill="#ffb928"/><circle cx="16" cy="22" r="3" fill="#f04c5d"/>
      </pattern>
    </defs>
    <path fill="url(#sp-sky)" d="M0 0h600v235H0z"/>
    <path fill="url(#sp-fans)" opacity=".65" d="M0 85Q300 185 600 85v135H0Z"/>
    <path d="M0 79Q300 175 600 79" fill="none" stroke="#78beff" strokeWidth="5"/>
    {[0,1].map(i=><g key={i} transform={i?"translate(600 0) scale(-1 1)":undefined}>
      <path d="M43 39v76" stroke="#151d48" strokeWidth="6"/>
      <path fill="#fffaea" opacity=".18" d="M18 34L54 173 269 208 69 33Z"/>
      <g transform="rotate(-13 44 42)">{Array.from({length:12},(_,j)=>
        <rect key={j} x={16+j%6*10} y={31+Math.floor(j/6)*10} width="8" height="8" rx="2" fill="#fffde4"/>)}</g>
    </g>)}
    <path d="M0 208h600v172H0z" fill="url(#sp-grass)"/>
    <path fill="#032d57" opacity=".2" d="M0 231h600v23H0zM0 290h600v46H0z"/>
    <path d="M0 223h600M59 223L5 275h590l-54-52M0 355h600" stroke="#b9ffdf" strokeWidth="3" opacity=".72" fill="none"/>
    <path fill="#0b1d43" opacity=".79" d="M89 49h422v174H89z"/>
    <path fill="url(#sp-net)" d="M89 49h422v174H89z"/>
    <path d="M89 223l27-28h368l27 28M116 195V72h368v123M89 49l27 23m368 0 27-23" fill="none" stroke="#8dc8eb" strokeWidth="2" opacity=".6"/>
    <path d="M88 224V49h424v175" stroke="#fff" strokeWidth="11" fill="none" strokeLinejoin="round"/>
    <ellipse cx="300" cy="340" rx="47" ry="8" fill="#062446" opacity=".38"/>
  </svg>;
}

export function SparkStriker() {
  const [scored,setScored] = useState<number[]>([]);
  const [shot,setShot] = useState<number | null>(null);
  const [round,setRound] = useState(0);
  const won = scored.length === targets.length;
  const mission = missions[round % missions.length];
  useEffect(()=>{
    if(shot===null) return;
    const timer = window.setTimeout(()=>{
      setScored(previous=>[...previous,shot]);
      setShot(null);
    },window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 510);
    return ()=>window.clearTimeout(timer);
  },[shot]);
  return <section className="sp-game" id="shootout" aria-labelledby="sp-game-title">
    <div className="sp-wrap sp-split">
      <div>
        <p className="sp-tag">For the player</p>
        <h2 id="sp-game-title">Spark<br/><em>Striker!</em></h2>
        <p>It’s your turn on the pitch. Tap each star to shoot. Hit all three to unlock a football challenge to try with a grown-up.</p>
        <div className="sp-score" aria-live="polite" aria-atomic="true">
          {won ? "Hat-trick! Challenge unlocked." : scored.length+" of 3 stars hit"}
        </div>
      </div>
      <div className="sp-arcade">
        <div className="sp-pitch" role="group" aria-label="Shoot at three stars">
          <Goal/>
          {targets.map((side,i)=>{
            const hit = scored.includes(i);
            return <button key={side} type="button" className={"sp-target sp-pos-"+i+(hit?" sp-hit":"")}
              aria-label={hit?side+" star scored":"Shoot at "+side.toLowerCase()+" star"}
              aria-disabled={hit||shot!==null}
              onClick={()=>{if(!hit&&shot===null)setShot(i)}}>
              <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 3 41 22 62 25 47 40 50 61 32 51 14 61 17 40 2 25 23 22Z" fill="currentColor" stroke="#fff" strokeWidth="3" strokeLinejoin="round"/>
                {hit&&<path d="m20 33 9 9 15-17" fill="none" stroke="#06142e" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>}
              </svg>
            </button>;
          })}
          <svg viewBox="0 0 60 60" aria-hidden="true" className={"sp-ball"+(shot===null?"":" sp-flying sp-pos-"+shot)}>
            <circle cx="30" cy="30" r="28" fill="#fff" stroke="#06142e" strokeWidth="2"/>
            <path d="m30 17 12 9-5 14H23l-5-14ZM30 2 21 4l9 5 9-5ZM3 21 10 23l-2 10-6-5ZM57 21l-7 2 2 10 6-5ZM11 50l5-9 8 6-1 10ZM49 50l-5-9-8 6 1 10Z" fill="#0c1c43"/>
            <path d="M30 8v10M9 22l11 5m20 0 11-5M19 46l5-7m12 0 5 7" stroke="#0c1c43" strokeWidth="2"/>
          </svg>
        </div>
        {won&&<div className="sp-reward">
          <h3>{mission[0]}</h3>
          <p>{mission[1]}</p>
          <button type="button" className="sp-btn" onClick={()=>{setRound(r=>r+1);setScored([])}}>Play for another challenge ↻</button>
        </div>}
      </div>
    </div>
  </section>;
}
