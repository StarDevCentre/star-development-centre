import type {Metadata} from "next";
import Image from "next/image";
import Link from "next/link";
import {StructuredData} from "../../../components/StructuredData";
import {pageMetadata, siteOrigin} from "../../../lib/siteMetadata";
import {sparksFee} from "../../../lib/programmeOptions";
import {GroupChooser, SparkStriker} from "./SparksPlay";
import "./sparks.css";

const path = "/programmes/sparks-bridgwater";
const url = siteOrigin + path;
const base = pageMetadata(path);
const title = "Girls’ Football Coaching in Bridgwater | STAR Sparks";
const image = {url: siteOrigin + "/images/sparks/bridgwater-social.jpg", width: 1200, height: 630, alt: "STAR Sparks Bridgwater. Small boots. Big energy."};
export const metadata: Metadata = {
  ...base, title: {absolute: title},
  openGraph: {...base.openGraph, title, images: [image]},
  twitter: {...base.twitter, title, images: [image]}
};

const venue = "Pawlett Pavilion";
const directions = "https://www.google.com/maps/dir/?api=1&destination=Pawlett+Pavilion%2C+38+Gaunts+Road%2C+Pawlett%2C+TA6+4SB";
const service = {
  "@context": "https://schema.org",
  "@graph": [
    {"@type":"BreadcrumbList", itemListElement:[
      {"@type":"ListItem", position:1, name:"STAR", item:siteOrigin+"/"},
      {"@type":"ListItem", position:2, name:"Programmes", item:siteOrigin+"/programmes"},
      {"@type":"ListItem", position:3, name:"STAR Sparks Bridgwater", item:url}
    ]},
    {"@type":"Service", "@id":url+"#service", name:"STAR Sparks Bridgwater", url,
      description:base.description, image:image.url, serviceType:"Girls’ football coaching",
      provider:{"@id":siteOrigin+"/#organisation"}, areaServed:["Bridgwater","Pawlett"],
      audience:{"@type":"PeopleAudience",suggestedMinAge:5,suggestedMaxAge:10},
      availableChannel:{"@type":"ServiceChannel", serviceLocation:{"@type":"Place", name:venue,
        address:{"@type":"PostalAddress", streetAddress:"38 Gaunts Road", addressLocality:"Pawlett", addressRegion:"Somerset", postalCode:"TA6 4SB", addressCountry:"GB"}}},
      offers:{"@type":"Offer", name:"One 60-minute session", price:sparksFee, priceCurrency:"GBP", url:url+"#groups"}
    }
  ]
};

const facts = [
  ["M8 2v4m8-4v4M3 10h18M5 4h14q2 0 2 2v13q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM8 15h2m4 0h2", "Mondays", "From 18 January 2027"],
  ["M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2", "4–5pm", "Both age groups"],
  ["M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z", venue, "Pawlett, near Bridgwater"],
  ["M3 5h18v4a3 3 0 0 0 0 6v4H3v-4a3 3 0 0 0 0-6ZM15 5v2m0 4v2m0 4v2", "£"+sparksFee+" a session", "Pay as you go"]
];

export default function SparksBridgwater() {
  return <div className="sp-page">
    <StructuredData data={service}/>
    <section className="sp-hero" aria-labelledby="sparks-heading">
      <div className="sp-poster">
        <Image className="sp-photo" src="/images/sparks/pawlett.webp" alt="" width={1440} height={960} priority sizes="(max-width: 700px) 116vw, (min-width: 1680px) 1440px, 88vw"/>
        <div className="sp-copy">
          <div className="sp-brand">
            <Image alt="STAR Sparks" src="/images/sparks/wordmark.webp" width={302} height={164} unoptimized/>
            <span>Bridgwater</span>
          </div>
          <h1 id="sparks-heading"><span className="sp-sr">STAR Sparks girls’ football in Bridgwater. </span>
            Small boots.<br/><em>Big energy.</em>
            <svg viewBox="0 0 440 34" aria-hidden="true"><path d="M2 28 30 18 9 21Q136 -1 419 3L389 7 438 9 392 13 408 15Q208 12 38 33L75 24Z" fill="currentColor"/></svg>
          </h1>
          <p>Girls-only football for ages 5–10 at Pawlett Pavilion. First time kicking a ball? Come and join in.</p>
          <div className="sp-actions">
            <a className="sp-btn" href="#groups">Find her group <span aria-hidden="true">↓</span></a>
            <a className="sp-play-link" href="#shootout"><svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="13" fill="none" stroke="currentColor" strokeWidth="2.5"/><path fill="currentColor" d="M12 9v12l9-6z"/></svg>Play Spark Striker</a>
          </div>
        </div>
      </div>
    </section>
    <div className="sp-strip">
      <ul className="sp-wrap">{facts.map(([icon,label,caption])=><li key={label}>
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d={icon}/></svg>
        <div><strong>{label}</strong><span>{caption}</span></div>
      </li>)}</ul>
    </div>
    <section id="groups" className="sp-wrap sp-split sp-space" aria-labelledby="sp-groups-title">
      <div>
        <p className="sp-tag">Two groups · One kick-off</p>
        <h2 id="sp-groups-title">Which group<br/>is <em>hers?</em></h2>
        <p>Choose her age group to see what she could try. Both groups play at the same time with separate coaches and up to ten girls in each.</p>
        <GroupChooser/>
      </div>
      <figure className="sp-team">
        <Image src="/images/sparks/high-five.webp" alt="Illustration of young teammates sharing a high five" width={770} height={962} sizes="(max-width: 760px) 90vw, 495px"/>
        <figcaption>The game is hers.</figcaption>
      </figure>
    </section>
    <SparkStriker/>
    <section className="sp-wrap sp-space sp-split sp-visit" id="visit" aria-labelledby="sp-visit-title">
      <div>
        <p className="sp-tag">Your first Monday</p>
        <h2 id="sp-visit-title">See you at<br/><em>Pawlett.</em></h2>
        <p>Once STAR confirms her place, we’ll let you know exactly where to meet the coach at Pawlett Pavilion. Please check the footwear and shin pad requirements with us before buying new kit.</p>
        <div className="sp-address">
          <strong>Pawlett Pavilion</strong>
          <address>38 Gaunts Road, Pawlett, Bridgwater<br/>Somerset TA6 4SB</address>
          <a href={directions} className="sp-text">Get directions <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="sp-ticket">
        <strong className="sp-stub">STAR Sparks <span>BRIDGWATER</span></strong>
        <h3>Pack your kit bag</h3>
        <p>Tick each one as you pack together.</p>
        {["Comfortable sports kit","Water bottle","Footwear and shin pads checked with STAR","An extra layer for chilly days"].map(item=>
          <label key={item}><input type="checkbox"/><span>{item}</span></label>)}
        <strong className="sp-ready">All packed. Let’s play!</strong>
      </div>
    </section>
    <aside className="sp-voice">
      <div className="sp-wrap">
        <blockquote>“She’s not the loudest kid and sometimes gets a bit lost in big groups. Here she gets proper attention and it’s helped her confidence loads.”</blockquote>
        <p>James &amp; Harper <span> / </span> STAR parent feedback</p>
      </div>
    </aside>
    <section className="sp-wrap sp-space sp-split sp-help" aria-labelledby="sp-help-title">
      <div>
        <p className="sp-tag">For parents &amp; carers</p>
        <h2 id="sp-help-title">Before<br/><em>kick-off.</em></h2>
        <p>STAR’s head coach Dean Parkinson holds the UEFA C Diploma. Our coaches have current DBS checks. Get to know the people behind STAR and how we support players.</p>
        <div className="sp-people">
          <Link href="/coaches#dean"><Image src="/images/team-dean-portrait.webp" width={56} height={56} alt=""/>Dean Parkinson</Link>
          <Link href="/coaches#becky"><Image src="/images/team-becky-portrait.webp" width={56} height={56} alt=""/>Becky Briggs</Link>
        </div>
        <Link className="sp-text" href="/safeguarding">Our safeguarding policies →</Link>
      </div>
      <div className="sp-questions">
        <details open><summary>Can she come if she’s never played?</summary><p>Yes. Complete beginners are welcome at Sparks. If she’s nervous, let us know in advance so we can plan a gentle introduction and give her time to settle in.</p></details>
        <details><summary>What might the hour look like?</summary><p>She might start with a movement game, practise a turn with her own ball, then use it in a small match. We show her the move, give her time to experiment and ask what she noticed. The coach adapts the games to the group.</p></details>
        <details><summary>What if she already plays for a club?</summary><p>She can keep playing with her team. We can give her a new challenge in the same game, such as looking up before she turns or finding a teammate in space.</p></details>
        <details><summary>How do you support different needs?</summary><p>Tell us privately what helps her join in. That might be seeing a game demonstrated, having a clear routine or getting a little more time to try a skill. <Link href="/inclusion">Explore our approach to inclusion.</Link></p></details>
        <details><summary>Who will she play with?</summary><p>She’ll play with girls in her age group. Keeping the groups small means plenty of turns on the ball and chances to get to know the other girls, whether she comes with a friend or on her own.</p></details>
        <details><summary>Do I need to pay for a whole term?</summary><p>No. Each one-hour session costs £{sparksFee} per player, pay as you go. If cost is a barrier, <Link href="/scholarships">explore coaching support</Link>.</p></details>
        <details><summary>How do I get a place?</summary><p>Choose her group and send an enquiry. STAR will confirm availability and the next steps. An enquiry alone doesn’t reserve a place. Already with STAR? Check released dates and spaces in the <Link prefetch={false} href="/parent-portal">Parent Portal</Link>.</p></details>
      </div>
    </section>
    <div className="sp-end"><div className="sp-wrap">
      <h2>Ready to <em>play?</em></h2>
      <a className="sp-btn" href="#groups">Choose her group <span aria-hidden="true">↑</span></a>
    </div></div>
    <nav className="sp-wrap sp-crumbs" aria-label="Breadcrumb">
      <Link href="/">STAR</Link> / <Link href="/programmes">Programmes</Link> / <span aria-current="page">Sparks Bridgwater</span>
    </nav>
  </div>;
}
