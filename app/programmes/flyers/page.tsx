import type {Metadata} from "next";
import Image from "next/image";
import Link from "next/link";
import {StructuredData} from "../../../components/StructuredData";
import {pageMetadata,siteOrigin} from "../../../lib/siteMetadata";
import {flyers} from "../../../lib/siteData";
import {programmeEnquiryHref} from "../../../lib/programmeOptions";
import FlightPlan from "./FlightPlan";
import {Plane, Jet, Wings} from "./Plane";
import "./flyers.css";

const url=siteOrigin+flyers.path;
const base=pageMetadata(flyers.path);
const title="STAR Flyers | One-to-One Football for Girls Aged 7–10 in Somerset";
const image={url:siteOrigin+"/images/flyers/flyers-social.jpg",width:1200,height:630,alt:"STAR Flyers. One-to-one football coaching for girls aged 7–10 in Somerset."};
export const metadata:Metadata={
  ...base,title:{absolute:title},
  openGraph:{...base.openGraph,title,images:[image]},
  twitter:{...base.twitter,title,images:[image]}
};
const enquiry=programmeEnquiryHref("flyers")+"#enquiry";
const schema={
  "@context":"https://schema.org",
  "@graph":[
    {"@type":"BreadcrumbList",itemListElement:[
      {"@type":"ListItem",position:1,name:"STAR",item:siteOrigin+"/"},
      {"@type":"ListItem",position:2,name:"STAR Flyers",item:url}
    ]},
    {"@type":"Service","@id":url+"#service",url,name:"STAR Flyers",
      description:base.description,image:image.url,serviceType:"One-to-one girls’ football coaching",
      provider:{"@id":siteOrigin+"/#organisation"},areaServed:{"@type":"AdministrativeArea",name:"Somerset"},
      audience:{"@type":"PeopleAudience",suggestedMinAge:7,suggestedMaxAge:10},
      offers:[
        {"@type":"Offer",price:flyers.upfront,priceCurrency:"GBP",name:"16 sessions paid upfront",url:url+"#fees"},
        {"@type":"Offer",price:flyers.instalments,priceCurrency:"GBP",name:"16 sessions paid in three instalments, total cost",url:url+"#fees"}
      ]
    }
  ]
};

const experience=[
  ["Start with her game","What does she love doing with the ball? What would she like to try? The first session includes an assessment unless she already has a relevant one with STAR."],
  ["Make a plan together","Her coach builds an Individual Development Plan around her answers and what they see on the pitch. A goal like “I want to beat a defender” might start with a change of pace."],
  ["Try it under pressure","She has an hour each week to experiment. Once she can change speed around a marker, the coach might step in as a defender so she can decide when to go."],
  ["See what’s changed","You’ll get monthly reports and regular reviews. She can talk about what she’s tried in a game, show you a move she’s proud of and help choose the next goal."]
];

export default function FlyersPage(){
  return <div className="ff-page">
    <StructuredData data={schema}/>
    <section className="ff-hero" aria-labelledby="ff-title">
      <div className="ff-sky">
        <div className="ff-photo">
          <Image src="/images/flyers/touch.webp" alt="Illustration of a young footballer taking a touch past a blue marker" priority width={1536} height={1024} sizes="(max-width: 720px) 100vw, (min-width: 1650px) 1270px, 79vw"/>
        </div>
        <div className="ff-lead">
          <h1 id="ff-title">
            <Image className="ff-logo" src="/images/flyers/star-flyers.webp" width={1080} height={480} priority unoptimized alt="STAR Flyers"/>
            One-to-one football<br/>for <em>girls aged 7–10.</em>
          </h1>
          <p>Sixteen weeks of individual coaching in Somerset, built around what she wants to do with the ball.</p>
          <div className="ff-actions">
            <a href="#flight-plan" className="ff-button ff-blue"><Plane/>Try a flight plan</a>
            <Link href={enquiry} className="ff-button ff-outline">Enquire <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <div className="ff-air" aria-hidden="true">
          <svg viewBox="0 0 240 145" fill="none">
            <path d="M5 136C109 116 102 24 57 64S94 142 188 48" stroke="white" strokeWidth="9" opacity=".68"/>
            <path d="M5 136C109 116 102 24 57 64S94 142 188 48" stroke="#12589e" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 10"/>
          </svg>
          <Jet/>
        </div>
      </div>
    </section>
    <div className="ff-band"><div className="ff-wrap ff-ticket">
      <div className="ff-boarding"><Wings/><span>Boarding pass</span><b>SF 016</b><i aria-hidden="true"/></div>
      <dl>
        <div><dt>Programme</dt><dd>16 weeks</dd></div>
        <div><dt>Each week</dt><dd>60 minutes</dd></div>
        <div><dt>Start dates</dt><dd>Rolling starts</dd></div>
        <div><dt>Full course</dt><dd><a href="#fees">£{flyers.upfront} upfront <span aria-hidden="true">↓</span></a></dd></div>
      </dl>
    </div></div>
    <FlightPlan/>
    <section className="ff-wrap ff-course" aria-labelledby="ff-how-title" id="how-it-works">
      <div className="ff-course-head">
        <p className="ff-label">Pre-flight briefing for families</p>
        <h2 id="ff-how-title">What happens <span>over <em>16 weeks?</em></span></h2>
        <p>Flyers gives her time to work on a skill with a coach, try it in a game and come back with questions.</p>
        <Link className="ff-text" href="/coaches">Meet the coaches →</Link>
      </div>
      <ol>{experience.map(([heading,copy],i)=><li key={heading}>
        <span className="ff-count" aria-hidden="true">{i+1}</span><div><h3>{heading}</h3><p>{copy}</p></div>
      </li>)}</ol>
    </section>
    <section id="fees" className="ff-fees" aria-labelledby="ff-fees-title">
      <div className="ff-wrap">
        <div><p className="ff-label">Fees and enrolment</p>
          <h2 id="ff-fees-title">All 16 sessions<span>.</span></h2>
          <p>Both payment options include one-to-one coaching, her individual plan, progress reports and the <Link href="/#home-members-pack">STAR members’ pack</Link> when she joins.</p>
          <p>Starts are arranged throughout the year. Tell us which days and locations suit your family and we’ll check availability.</p>
        </div>
        <div className="ff-fares">
          <dl>
            <div><dt>Pay upfront</dt><dd>£{flyers.upfront}</dd></div>
            <div><dt>Three payments</dt><dd>£{flyers.instalments} <small>total</small></dd></div>
          </dl>
          <p>Paying upfront saves £{flyers.instalments-flyers.upfront}. If you choose instalments, we’ll agree the payment dates with you.</p>
          <Link className="ff-button ff-blue" href={enquiry}>Enquire about STAR Flyers <span aria-hidden="true">→</span></Link>
          <small>Enquiring doesn’t commit you to a payment.</small>
        </div>
      </div>
    </section>
    <section className="ff-wrap ff-questions" aria-labelledby="ff-help-title">
      <div><p className="ff-label">Before you join</p><h2 id="ff-help-title">Good to <em>know.</em></h2>
        <Link className="ff-text" href="/safeguarding">Safeguarding at STAR →</Link>
      </div>
      <div>
        <details open><summary>Is Flyers right for her?</summary><p>Flyers suits girls aged 7–10 who’d enjoy working one-to-one on their own goals. If she’d like to play with other girls each week, <Link href="/programmes/sparks">STAR Sparks</Link> offers group sessions for ages 5–10.</p></details>
        <details><summary>Where and when will she train?</summary><p>We agree the weekly time and venue with your family. Let us know if you prefer Taunton, Bridgwater or <Link href="/football-coaching-wellington">Wellington</Link>. We’ll confirm where to meet and what to bring before her first session.</p></details>
        <details><summary>Does she need to play for a club?</summary><p>No. Her starting point can be a skill she wants to try in the playground or something she’s finding tricky in a match. Tell us what she enjoys and <Link href="/inclusion">what helps her learn</Link>.</p></details>
        <details><summary>What’s in the members’ pack?</summary><p>She gets a STAR training top, drawstring bag, water bottle, grip socks, resistance bands, hair bands, stickers, a notebook and pens. <Link href="/#home-members-pack">See the pack.</Link></p></details>
        <details><summary>Is there help with the cost?</summary><p>Families can <Link href="/scholarships">ask about coaching support</Link>. STAR reviews each application individually.</p></details>
      </div>
    </section>
    <nav className="ff-end" aria-label="Flyers next steps"><div className="ff-wrap">
      <Link href="/find-your-programme">← Find another programme</Link>
      <Link className="ff-button ff-blue" href={enquiry}>Ask about Flyers →</Link>
    </div></nav>
  </div>;
}
