import type {Metadata} from "next";
import Image from "next/image";
import Link from "next/link";
import {StructuredData} from "../../components/StructuredData";
import {programmeEnquiryHref} from "../../lib/programmeOptions";
import {prestige} from "../../lib/siteData";
import {pageMetadata,siteOrigin} from "../../lib/siteMetadata";
import LiquidGold from "./LiquidGold";
import PositionStudy from "./PositionStudy";
import "./prestige.css";

const base=pageMetadata(prestige.path);
const url=siteOrigin+prestige.path;
const title="STAR Prestige | Individual Girls’ Football Coaching in Somerset";
const image={url:siteOrigin+"/images/prestige/prestige.jpg",width:1200,height:630,alt:"STAR Prestige. Individual football coaching for girls aged 11–18 in Somerset."};
export const metadata:Metadata={
  ...base,title:{absolute:title},
  openGraph:{...base.openGraph,title,images:[image]},
  twitter:{...base.twitter,title,images:[image]}
};
const enquiry=programmeEnquiryHref("prestige")+"#enquiry";
const schema={
  "@context":"https://schema.org",
  "@graph":[
    {"@type":"BreadcrumbList",itemListElement:[
      {"@type":"ListItem",position:1,name:"STAR",item:siteOrigin+"/"},
      {"@type":"ListItem",position:2,name:"STAR Prestige",item:url}
    ]},
    {"@type":"Service","@id":url+"#service",url,name:"STAR Prestige",
      description:base.description,image:image.url,serviceType:"Individual girls’ football coaching",
      provider:{"@id":siteOrigin+"/#organisation"},areaServed:{"@type":"AdministrativeArea",name:"Somerset"},
      audience:{"@type":"PeopleAudience",suggestedMinAge:11,suggestedMaxAge:18},
      offers:prestige.payments.map(({count,amount})=>({
        "@type":"Offer",price:count*amount,priceCurrency:"GBP",url:url+"#fees",
        name:count===1?"24 weeks paid upfront":"Total for 24 weeks in "+count+" instalments"
      }))
    }
  ]
};

const journey=[
  ["Meet her coach","The free 30-minute introduction gives her time on the ball. We ask where she likes to play and which moments in a match she’d like to handle differently."],
  ["Set her priorities","She and her coach agree a few goals for her Individual Development Plan. If she wants to play forward more often, the starting point might be a look over her shoulder before she receives."],
  ["Take it onto the pitch","Each week she has 90 minutes of coaching, mainly one-to-one. Her coach changes the pace, space and pressure as she progresses. A short task between sessions helps her try it for herself."],
  ["Look back together","She brings examples from matches. Monthly reports and regular reviews with her family show what’s changed. Her coach updates the plan as new priorities emerge."],
  ["Prepare for what’s next","That might mean taking on a new role at her club or preparing for a trial. If she’s interested in a talent pathway, we can discuss the level and practise what an assessment may ask of her."]
];

const influences=[
  ["INAC Kobe Leonessa","Long-term development","https://inac-kobe.com/academy"],
  ["Future Matildas","Preparation for higher-level football","https://www.footballaustralia.com.au/"],
  ["Ajax · De Toekomst","Technique and decision-making","https://english.ajax.nl/club/youth-academy/"],
  ["U.S. Soccer","Player-centred learning","https://www.ussoccer.com/us-way/player-development"],
  ["England FA","Future Lioness characteristics","https://www.englandfootball.com/england/youth/womens-talent-pathway/discover-my-talent/Future-Lioness-Characteristics"]
];

function Assessment(){
  return <Link prefetch={false} href="/onboarding" className="pg-cta">Request a free assessment <span aria-hidden="true">↗</span></Link>;
}

export default function PrestigePage(){
  return <LiquidGold>
    <StructuredData data={schema}/>
    <section className="pg-hero" aria-labelledby="pg-title">
      <div className="pg-photo">
        <Image src="/images/prestige/night.webp" width={1536} height={1024} priority sizes="(max-width:740px) 110vw, (min-width:1600px) 1200px, 80vw" alt="Illustration of a STAR player controlling the ball under floodlights"/>
      </div>
      <div className="pg-wrap">
        <div className="pg-intro">
          <h1 id="pg-title"><Image className="pg-mark" src="/images/prestige/emblem.webp" alt="STAR Prestige" width={890} height={395} priority unoptimized/>Built for <em>what’s next.</em></h1>
          <p>24 weeks of individual football coaching for girls aged 11–18 in Somerset, shaped around the way she plays.</p>
          <div className="pg-actions"><Assessment/><a href="#what-is-prestige" className="pg-link">Explore Prestige ↓</a></div>
        </div>
      </div>
      <canvas aria-hidden="true" className="pg-gold"/>
    </section>
    <dl className="pg-facts pg-wrap">
      <div><dt>Programme</dt><dd>24 weeks</dd></div>
      <div><dt>Each week</dt><dd>90 minutes</dd></div>
      <div><dt>Coaching time</dt><dd>36 hours</dd></div>
      <div><dt>Full programme</dt><dd><a href="#fees">£{prestige.payments[0].amount} upfront <span aria-hidden="true">↓</span></a></dd></div>
    </dl>
    <section className="pg-focus" id="what-is-prestige" aria-labelledby="pg-study-title">
      <div className="pg-wrap pg-space" id="positions">
        <div className="pg-split">
          <div>
            <p className="pg-kicker">The player’s perspective</p>
            <h2 id="pg-study-title">Read <em>the game.</em></h2>
          </div>
          <p>Choose a position on the pitch, then decide what you’d do in a match. Try both options to see how a Prestige coach could work on each decision with you.</p>
        </div>
        <PositionStudy/>
      </div>
    </section>
    <section className="pg-wrap pg-space pg-split pg-journey" id="journey" aria-labelledby="pg-journey-title">
      <div>
        <p className="pg-kicker">Inside Prestige</p>
        <h2 id="pg-journey-title">Her plan, <em>week by week.</em></h2>
        <p>A coach can see the quality of a pass. Only she can say what she saw before she played it. Both shape her next session.</p>
        <Link href="/coaches" className="pg-link">Meet the coaches ↗</Link>
      </div>
      <ol>{journey.map(([heading,body],index)=><li key={heading}>
        <span aria-hidden="true">0{index+1}</span><div><h3>{heading}</h3><p>{body}</p></div>
      </li>)}</ol>
    </section>
    <section className="pg-fees" id="fees" aria-labelledby="pg-fees-title">
      <canvas aria-hidden="true" className="pg-gold"/>
      <div className="pg-wrap pg-space pg-split">
        <div>
          <p className="pg-kicker">Fees and enrolment</p>
          <h2 id="pg-fees-title">One programme. <em>Three ways to pay.</em></h2>
          <p>Every option covers all 24 sessions, her individual plan, independent practice, monthly reports and reviews. She also receives the <Link href="/#home-members-pack">STAR members’ pack</Link> when she joins.</p>
        </div>
        <div className="pg-invoice">
          <dl>{prestige.payments.map(({count,amount})=><div key={count}>
            <dt>{count===1?"Pay upfront":count+" payments of £"+amount}</dt>
            <dd>£{count*amount} <small>total</small></dd>
          </div>)}</dl>
          <p>Paying upfront saves £{3*prestige.payments[1].amount-prestige.payments[0].amount} compared with three payments or £{6*prestige.payments[2].amount-prestige.payments[0].amount} compared with six.</p>
          <Link href={enquiry} className="pg-cta">Enquire about Prestige <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
    <section className="pg-wrap pg-space pg-split pg-faq" aria-labelledby="pg-details">
      <div>
        <p className="pg-kicker">For families</p>
        <h2 id="pg-details">Before <em>she starts.</em></h2>
        <Link className="pg-link" href="/safeguarding">Safeguarding at STAR ↗</Link>
      </div>
      <div>
        <details open><summary>Who is Prestige for?</summary><p>Girls aged 11–18 who want to work on their game consistently. She doesn’t need an academy place. The free assessment helps her decide whether the 24-week commitment suits her. We also offer <Link href="/find-your-programme#one-to-one">individual sessions without a full programme</Link>.</p></details>
        <details><summary>Where and when will we meet?</summary><p>We agree a weekly time and venue with you. Tell us which days and <Link href="/where-we-coach">locations in Somerset</Link> work for your family and we’ll check availability.</p></details>
        <details><summary>What will her coach work on?</summary><p>Her plan combines technique, reading the game, movement and confidence. For example, a defender might practise how to slow down an attacker, adjust her body position and choose when to challenge. The coach adapts the difficulty and physical demands to her stage of development.</p></details>
        <details><summary>Can STAR help with trials?</summary><p>We can help her understand the <Link href="/pathways">pathways available</Link> and prepare for an assessment. We can’t guarantee a trial, selection or a place at an academy.</p></details>
        <details><summary>Will her coach watch her play?</summary><p>Video feedback or a club visit can help when a particular match situation keeps coming up. Visits depend on club permission, timing and coach availability. There’s no fixed number included.</p></details>
        <details><summary>Is help with fees available?</summary><p>Families can <Link href="/scholarships">enquire privately about coaching support</Link>. Applications are considered individually.</p></details>
        <details id="influences"><summary>What influences the coaching?</summary>
          <p>We draw ideas from these programmes. STAR is independent. None of these organisations runs or endorses Prestige.</p>
          <ul>{influences.map(([name,focus,href])=><li key={name}><a href={href} target="_blank" rel="noopener noreferrer">{name} ↗</a> · {focus}</li>)}</ul>
        </details>
      </div>
    </section>
    <section className="pg-finale" aria-labelledby="pg-start">
      <p className="pg-kicker">A free 30-minute introduction</p>
      <h2 id="pg-start">Start with <em>her game.</em></h2>
      <p>Meet her coach and see whether Prestige feels right. There’s no commitment to join.</p>
      <div className="pg-actions"><Assessment/><Link className="pg-link" href={enquiry}>Ask a question ↗</Link></div>
      <canvas aria-hidden="true" className="pg-gold"/>
    </section>
  </LiquidGold>;
}
