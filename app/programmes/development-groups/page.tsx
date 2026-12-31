import type {Metadata} from "next";
import Link from "next/link";
import Image from "next/image";
import {StructuredData} from "../../../components/StructuredData";
import {pageMetadata,siteOrigin} from "../../../lib/siteMetadata";
import {development as slot} from "../../../lib/siteData";
import {groupSessions,programmeEnquiryHref} from "../../../lib/programmeOptions";
import MatchBoard from "./MatchBoard";
import "./development.css";

const url=siteOrigin+slot.path;
const base=pageMetadata(slot.path);
const title="Girls’ Football Development Groups in Taunton | STAR";
const image={url:siteOrigin+"/images/development/groups-social.jpg",width:1200,height:630,alt:"STAR Development Groups. Girls’ football for ages 11–16 in Taunton."};
export const metadata:Metadata={
  ...base,title:{absolute:title},
  openGraph:{...base.openGraph,title,images:[image]},
  twitter:{...base.twitter,title,images:[image]}
};
const groups=groupSessions.filter(g=>g.slug==="development");
const directions="https://www.google.com/maps/dir/?api=1&destination=Galmington+Recreation+Ground%2C+Taunton%2C+Somerset";
const schema={
  "@context":"https://schema.org",
  "@graph":[
    {"@type":"BreadcrumbList",itemListElement:[
      {"@type":"ListItem",position:1,name:"STAR",item:siteOrigin+"/"},
      {"@type":"ListItem",position:2,name:"Development Groups",item:url}
    ]},
    {"@type":"Service","@id":url+"#service",url,name:"STAR Development Groups",serviceType:"Girls’ small-group football coaching",
      description:base.description,image:image.url,provider:{"@id":siteOrigin+"/#organisation"},
      audience:{"@type":"PeopleAudience",suggestedMinAge:11,suggestedMaxAge:16},
      areaServed:{"@type":"City",name:slot.town},
      availableChannel:{"@type":"ServiceChannel",name:slot.day+"s · "+slot.time,serviceLocation:{
        "@type":"Place",name:slot.venue,address:{"@type":"PostalAddress",addressLocality:slot.town,addressRegion:"Somerset",addressCountry:"GB"}
      }},
      offers:groups.map(group=>({"@type":"Offer",price:slot.fee,priceCurrency:"GBP",
        name:slot.minutes+" minutes · Ages "+group.minAge+"–"+group.maxAge,url:url+"#"+group.id}))
    }
  ]
};

function Drawing(){
  return <svg className="dg-drawing" viewBox="0 0 170 105" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M17 64C-2 79 6 98 23 94 43 91 44 61 26 64L15 68M75 15l20 24M97 14 72 38M98 72l20 22M119 68l-24 27"/>
    <path d="M48 74Q80 56 111 54" strokeDasharray="7 10"/>
    <path d="M119 53Q147 47 151 13M135 25 153 8 163 30"/>
  </svg>;
}

export default function DevelopmentGroups(){
  return <div className="dg-page">
    <StructuredData data={schema}/>
    <section aria-labelledby="dg-title" className="dg-hero">
      <div className="dg-shell">
        <div className="dg-art">
          <Image src="/images/development/team.webp" alt="Illustration of a player looking for a pass as a defender closes her down" priority width={1536} height={1024}
            sizes="(max-width: 760px) 100vw, (min-width: 1680px) 1080px, 66vw"/>
        </div>
        <div className="dg-copy">
          <p className="dg-kicker">Girls’ football <span>/</span> Taunton</p>
          <h1 id="dg-title"><span>Development</span> <span>Groups<Drawing/></span></h1>
          <p className="dg-intro">A defender steps out. A teammate makes a run. Does she pass or take the space herself? Girls aged 11–16 get to try both in small-sided games.</p>
          <div className="dg-actions">
            <a href="#sessions" className="dg-button">Find her group <span aria-hidden="true">↓</span></a>
            <a href="#play" className="dg-play"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M9 6.5 18 12 9 17.5z" fill="currentColor"/></svg>Try the tactics board</a>
          </div>
        </div>
      </div>
    </section>
    <div className="dg-fixture">
      <dl className="dg-wrap">
        <div><dt>Training day</dt><dd>{slot.day}s</dd></div>
        <div><dt>Kick-off</dt><dd>{slot.time}</dd></div>
        <div><dt>{slot.town}</dt><dd><a href={directions}>{slot.venue} ↗</a></dd></div>
        <div><dt>Pay as you go</dt><dd>£{slot.fee} a session</dd></div>
      </dl>
    </div>
    <MatchBoard/>
    <section className="dg-sessions dg-wrap" id="sessions" aria-labelledby="dg-sessions-title">
      <div className="dg-location">
        <p className="dg-kicker">Join a session</p>
        <h2 id="dg-sessions-title">Find her<br/><em>group.</em></h2>
        <p>Both age groups train on {slot.day}s from <strong>{slot.time}</strong> at <strong>{slot.venue}, {slot.town}</strong>. Each session lasts {slot.minutes} minutes and costs £{slot.fee} per player.</p>
        <a className="dg-link" href={directions}>Get directions to {slot.venue} ↗</a>
      </div>
      <div className="dg-list">
        {groups.map(g=><article key={g.id} id={g.id} aria-labelledby={g.id+"-name"}>
          <h3 id={g.id+"-name"}>Ages {g.minAge}–{g.maxAge}</h3>
          <p className="dg-slot">{slot.day}s · {slot.time} · {slot.venue}</p>
          <p>{g.minAge===11
            ? "She might practise looking over her shoulder before a pass arrives, then taking her first touch away from a defender."
            : "She might draw a defender towards her, release a teammate with a pass, then move to give her a way back out."}</p>
          <a className="dg-button" href={programmeEnquiryHref(g.slug,undefined,g.id)+"#enquiry"}>Enquire for ages {g.minAge}–{g.maxAge} <span aria-hidden="true">→</span></a>
        </article>)}
        <p className="dg-note">STAR will confirm availability and where to meet before she attends. An enquiry alone doesn’t reserve a place.</p>
      </div>
    </section>
    <section className="dg-parents" aria-labelledby="dg-help-title"><div className="dg-wrap">
      <div><p className="dg-kicker">For parents</p><h2 id="dg-help-title">Off the <em>pitch.</em></h2>
        <div className="dg-links"><Link href="/coaches">Meet the coaches →</Link><Link href="/safeguarding">Safeguarding at STAR →</Link></div>
      </div>
      <div className="dg-questions">
        <details open><summary>How does she get individual feedback?</summary><p>We might pause a game and ask what she saw before she received the ball. She can try the same move again with a different defender or less space and work out what helps her.</p></details>
        <details><summary>Can she keep playing for her club?</summary><p>Yes. Tell us where she plays and what she finds difficult in matches. A winger might want to beat a defender, while a midfielder might want more time to turn. Both can work on those decisions in the same game.</p></details>
        <details><summary>What if she’s nervous about joining?</summary><p>Tell us what would make her first session easier. We can talk through the group, show her how a practice works and give her time to settle in. <Link href="/inclusion">Read about individual support.</Link></p></details>
        <details><summary>What should she bring?</summary><p>Bring a drink, comfortable sports kit and an extra layer. Check the playing surface, footwear and shin pad requirements with STAR before buying anything. <Link href="/first-session">Preparing for a first session.</Link></p></details>
        <details><summary>Do we need to pay for a full term?</summary><p>No. Sessions are £{slot.fee} each, pay as you go. If cost is a barrier, <Link href="/scholarships">explore coaching support</Link>.</p></details>
      </div>
    </div></section>
    <nav className="dg-wrap dg-foot" aria-label="More coaching options"><Link href="/programmes/sparks">Ages 5–10? Explore STAR Sparks →</Link><Link href="/find-your-programme">Find another programme →</Link></nav>
  </div>;
}
