import type {Metadata} from "next";
import Image from "next/image";
import Link from "next/link";
import {pageMetadata,siteOrigin,siteName} from "../../lib/siteMetadata";
import {oneToOneFee,development,flyers,prestige} from "../../lib/siteData";
import {sparksFee,sparksTime,sparksVenues,sparksHref} from "../../lib/programmeOptions";
import {StructuredData} from "../../components/StructuredData";
import {TauntonAction} from "./TauntonAction";
import "./taunton.css";

const path="/football-coaching-taunton";
const url=siteOrigin+path;
const spark=sparksVenues.find(v=>v.id==="taunton")!;
const assessment="/register";
export const metadata:Metadata=pageMetadata(path);
const options=[
 {name:"STAR Sparks",age:"Ages 5–10",price:"£"+sparksFee+" / session",time:spark.day+" · "+sparksTime+" · Galmington Park",copy:"A welcoming start for girls learning the game. Separate groups for ages 5–7 and 8–10 build ball skills and confidence through enjoyable practice.",href:sparksHref("taunton")},
 {name:"Development Groups",age:"Ages 11–16",price:"£"+development.fee+" / session",time:development.day+" · "+development.time+" · "+development.venue,copy:"Small-group football training focused on technique, awareness, decision-making and applying skills with other players. Groups for ages 11–13 and 14–16.",href:development.path},
 {name:"One-to-One Coaching",age:"Ages 11–18",price:"£"+oneToOneFee+" per session",time:"60 minutes · Flexible appointments · Taunton",copy:"Private football coaching shaped around her goals, position, skills and match situations. Ask about availability before booking.",href:"/programmes/one-to-one"},
 {name:"STAR Flyers",age:"Ages 7–10",price:"£"+flyers.upfront+" upfront",time:"16 weekly 60-minute sessions",copy:"A structured individual programme with a development plan and regular progress reviews for younger players.",href:flyers.path},
 {name:"STAR Prestige",age:"Ages 11–18",price:"£"+prestige.payments[0].amount+" upfront",time:"24 weekly 90-minute sessions",copy:"Elite individual development alongside club football, with personal goals, monthly reports and pathway preparation where appropriate.",href:prestige.path}
];
export default function TauntonPage(){
 return <div className="star-home taunton-page">
  <StructuredData data={{"@context":"https://schema.org","@graph":[
    {"@type":"Service","@id":url+"#service",url,name:"Football coaching in Taunton for girls",serviceType:"Girls’ football coaching",description:"Group and individual football coaching for girls aged 5–18 in Taunton, Somerset.",provider:{"@id":siteOrigin+"/#organisation"},areaServed:{"@type":"City",name:"Taunton",containedInPlace:{"@type":"AdministrativeArea",name:"Somerset"}},audience:{"@type":"PeopleAudience",suggestedMinAge:5,suggestedMaxAge:18},hasOfferCatalog:{"@type":"OfferCatalog",name:"STAR coaching programmes in Taunton",itemListElement:options.map(o=>({"@type":"Offer",itemOffered:{"@type":"Service",name:o.name,url:siteOrigin+o.href.split("?")[0]}}))}},
    {"@type":"BreadcrumbList",itemListElement:[{name:"Home",item:siteOrigin+"/"},{name:"Where we coach",item:siteOrigin+"/where-we-coach"},{name:"Football coaching in Taunton",item:url}].map((v,i)=>({"@type":"ListItem",position:i+1,...v}))}
  ]}}/>
  <section className="tn-hero" aria-labelledby="tn-title">
    <div className="tn-photo"><Image src="/images/star-player-grass.webp" width={1200} height={800} alt="STAR football player holding a football beside a goal" sizes="(max-width: 760px) 100vw, 55vw" priority/><div className="tn-shimmer" aria-hidden="true"/></div>
    <div className="home-width tn-hero-content">
      <nav className="tn-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/where-we-coach">Where we coach</Link><span aria-hidden="true">/</span><span aria-current="page">Taunton</span></nav>
      <p className="home-eyebrow">STAR DEVELOPMENT CENTRE · SOMERSET</p>
      <h1 id="tn-title">Football coaching in <em>Taunton</em> for girls.</h1>
      <p className="tn-lead">Personal football development for girls aged 5–18. From her first touch to her next challenge, train in a supportive environment built around her skills, confidence and ambition.</p>
      <div className="home-actions"><TauntonAction href={assessment}>Request a free assessment</TauntonAction><a className="home-button home-button-outline" href="#coaching">Compare local coaching</a></div>
      <p className="home-helper">Free 30-minute introduction and assessment. No commitment to join.</p>
    </div>
  </section>
  <section className="tn-proof" aria-label="Coaching at a glance"><div className="home-width tn-proof-grid"><div><strong>5–18</strong><span>Girls of all abilities</span></div><div><strong>£{sparksFee}</strong><span>Group sessions from</span></div><div><strong>UEFA C</strong><span>Head coach qualification</span></div><div><strong>Taunton</strong><span>Local coaching</span></div></div></section>
  <section id="coaching" className="home-section home-width tn-section"><p className="home-eyebrow">FIND HER NEXT STEP</p><h2>Football training in Taunton, built around her.</h2><p className="tn-intro">Choose weekly group training, flexible individual football coaching or a structured development programme. Beginners and experienced club players are welcome. We confirm availability and the right starting point with your family.</p>
   <div className="tn-grid">{options.map(o=><article className="tn-card" key={o.name}><p className="tn-age">{o.age}</p><h3>{o.name}</h3><p className="tn-price">{o.price}</p><p className="tn-time">{o.time}</p><p>{o.copy}</p><Link className="home-link" href={o.href}>Explore {o.name} →</Link></article>)}</div>
  </section>
  <section className="tn-dark home-section"><div className="home-width tn-two"><div><p className="home-eyebrow">LOCAL SESSIONS</p><h2>Where we coach in Taunton.</h2><p>STAR Sparks and Development Groups meet at Galmington Park, Taunton. Sessions are organised in age groups and run for an hour. For individual coaching, we agree a suitable Taunton venue and time with your family before booking.</p><p>We do not operate a fixed public walk-in venue. Please request a session before attending and we will confirm the exact meeting point and footwear.</p><Link href="/where-we-coach" className="tn-text-link">Explore all STAR locations →</Link></div><div className="tn-schedule"><h3>Weekly group coaching</h3><dl><dt>{spark.day} · {sparksTime}</dt><dd>STAR Sparks · ages 5–7 and 8–10</dd><dt>{development.day} · {development.time}</dt><dd>Development Groups · ages 11–13 and 14–16</dd></dl><p>Galmington Park · £{sparksFee} per group session</p><Link className="home-button home-button-red" href={sparksHref("taunton")}>See Sparks groups →</Link></div></div></section>
  <section className="home-section home-width tn-two"><div><p className="home-eyebrow">SPECIALIST GIRLS’ FOOTBALL</p><h2>More than another training session.</h2><p>STAR is an independent girls’ football development centre. We work alongside grassroots clubs, not as a replacement for them. Sessions develop the technical skills, decisions and confidence a player can take into her own team.</p><p>Head Coach Dean Parkinson holds the UEFA C Diploma. Read about our coaching team, safeguarding standards and inclusive coaching before choosing a programme.</p><div className="tn-links"><Link className="home-link" href="/coaches">Meet the coaching team →</Link><Link className="home-link" href="/safeguarding">Safeguarding and club assurance →</Link><Link className="home-link" href="/inclusion">Inclusive coaching →</Link></div></div><div className="tn-feature-photo"><Image src="/images/star-player-individual.webp" width={850} height={1366} alt="STAR player with a football at a floodlit pitch" sizes="(max-width: 760px) 100vw, 45vw" loading="lazy"/></div></section>
  <section className="home-section tn-faq"><div className="home-width"><h2>Questions about football coaching in Taunton.</h2><div className="tn-faq-grid">
   <details><summary>Can my daughter join if she has never played football?</summary><p>Yes. We welcome girls of all abilities. We will discuss her experience and choose a group or individual starting point that suits her.</p></details>
   <details><summary>How much does football coaching cost?</summary><p>STAR Sparks and Development Groups cost £{sparksFee} per session. Flexible one-to-one coaching costs £{oneToOneFee} per 60-minute session. Flyers and Prestige are longer programmes with payment options on their own pages.</p></details>
   <details><summary>Can she train with STAR as well as her football club?</summary><p>Yes. STAR provides independent development coaching alongside her existing team and adapts sessions to her goals, experience and football commitments.</p></details>
   <details><summary>Can STAR support autistic players and girls with additional needs?</summary><p>We discuss how your daughter learns and communicates, and explore practical adjustments with your family. See our <Link href="/inclusion">inclusive football coaching</Link> guidance.</p></details>
   <details><summary>How do we get started?</summary><p>Request a free 30-minute assessment, meet the coach and try some football. We will confirm the location and discuss the most suitable coaching option. Read <Link href="/first-session">what to expect</Link> or <Link href="/contact">contact STAR</Link>.</p></details>
  </div><p className="tn-guide">Still comparing options? Read our <Link className="home-link" href="/articles/girls-football-coaching-taunton-how-to-choose">guide to choosing girls’ football coaching in Taunton</Link>.</p></div></section>
  <section className="tn-finish home-section"><div className="home-width"><h2>Make her next move.</h2><p>Start with a free assessment in Taunton and tell us what she wants from football.</p><div className="home-actions"><TauntonAction href={assessment}>Request her free assessment</TauntonAction><Link className="home-button home-button-outline" href="/contact">Ask about availability</Link></div></div></section>
 </div>;
}
