import type {Metadata} from "next";
import Image from "next/image";
import Link from "next/link";
import {pageMetadata,siteOrigin} from "../../lib/siteMetadata";
import {oneToOneFee,flyers,prestige} from "../../lib/siteData";
import {StructuredData} from "../../components/StructuredData";
import {WellingtonAction} from "./WellingtonAction";
import "./wellington.css";

const path="/football-coaching-wellington";
const url=siteOrigin+path;
const assessment="/register";
export const metadata:Metadata=pageMetadata(path);
const options=[
 {name:"One-to-One Coaching",age:"Ages 11–18",price:"£"+oneToOneFee+" per session",time:"60 minutes · Flexible appointments in Wellington",copy:"Dedicated time with a coach to improve first touch, passing, finishing, positional play or decisions under pressure. Sessions are built around her individual football goals, with no full programme commitment.",href:"/programmes/one-to-one"},
 {name:"STAR Prestige",age:"Ages 11–18",price:"£"+prestige.payments[0].amount+" upfront",time:"24 weekly 90-minute sessions",copy:"Our elite individual development programme. A personal development plan, monthly reports and regular reviews connect her coaching to the demands of club football and her longer-term ambitions.",href:prestige.path},
 {name:"STAR Flyers",age:"Ages 7–10",price:"£"+flyers.upfront+" upfront",time:"16 weekly 60-minute sessions",copy:"Structured individual coaching for younger players. Develop technique, confidence and understanding at an appropriate pace, with individual goals and progress reviews.",href:flyers.path}
];
export default function WellingtonPage(){
 return <div className="star-home wellington-page">
  <StructuredData data={{"@context":"https://schema.org","@graph":[
    {"@type":"Service","@id":url+"#service",url,name:"Football coaching in Wellington, Somerset for girls",serviceType:"Individual girls’ football coaching",description:"One-to-one football coaching and structured individual development programmes for girls aged 7–18 in Wellington, Somerset.",provider:{"@id":siteOrigin+"/#organisation"},areaServed:{"@type":"City",name:"Wellington",containedInPlace:{"@type":"AdministrativeArea",name:"Somerset"}},audience:{"@type":"PeopleAudience",suggestedMinAge:7,suggestedMaxAge:18},hasOfferCatalog:{"@type":"OfferCatalog",name:"STAR individual coaching programmes in Wellington",itemListElement:options.map(o=>({"@type":"Offer",itemOffered:{"@type":"Service",name:o.name,url:siteOrigin+o.href}}))}},
    {"@type":"BreadcrumbList",itemListElement:[{name:"Home",item:siteOrigin+"/"},{name:"Where we coach",item:siteOrigin+"/where-we-coach"},{name:"Football coaching in Wellington",item:url}].map((v,i)=>({"@type":"ListItem",position:i+1,...v}))}
  ]}}/>
  <section className="wn-hero" aria-labelledby="wn-title">
    <div className="wn-photo"><Image src="/images/star-player-individual.webp" width={850} height={1366} alt="STAR player with a football at a floodlit pitch" sizes="(max-width: 760px) 100vw, 55vw" priority/><div className="wn-shimmer" aria-hidden="true"/></div>
    <div className="home-width wn-hero-content">
      <nav className="wn-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/where-we-coach">Where we coach</Link><span aria-hidden="true">/</span><span aria-current="page">Wellington</span></nav>
      <p className="home-eyebrow">STAR DEVELOPMENT CENTRE · WELLINGTON, SOMERSET</p>
      <h1 id="wn-title">Football coaching in <em>Wellington</em> for girls.</h1>
      <p className="wn-lead">Personal coaching. Purposeful development. Individual football training for girls aged 7–18, designed around her game in Wellington, Somerset.</p>
      <div className="home-actions"><WellingtonAction href={assessment}>Request a free assessment</WellingtonAction><a className="home-button home-button-outline" href="#coaching">Compare programmes</a></div>
      <p className="home-helper">Free 30-minute introduction and assessment. No commitment to join.</p>
    </div>
  </section>
  <section className="wn-proof" aria-label="Coaching at a glance"><div className="home-width wn-proof-grid"><div><strong>7–18</strong><span>Girls’ age range</span></div><div><strong>1-to-1</strong><span>Individual football development</span></div><div><strong>UEFA C</strong><span>Head coach qualification</span></div><div><strong>Wellington</strong><span>Local appointments</span></div></div></section>
  <section id="coaching" className="home-section home-width wn-section"><p className="home-eyebrow">FIND THE RIGHT FIT</p><h2>Three routes to individual football development.</h2><p className="wn-intro">Whether she wants help with a specific skill or a structured programme to support her progress over a season, choose the right level of commitment. All three programmes can be arranged in Wellington.</p>
   <div className="wn-grid">{options.map(o=><article className="wn-card" key={o.name}><p className="wn-age">{o.age}</p><h3>{o.name}</h3><p className="wn-price">{o.price}</p><p className="wn-time">{o.time}</p><p>{o.copy}</p><Link className="home-link" href={o.href}>Explore {o.name} →</Link></article>)}</div>
  </section>
  <section className="wn-dark home-section"><div className="home-width wn-two"><div><p className="home-eyebrow">INDIVIDUAL SESSIONS</p><h2>Private football training in Wellington.</h2><p>STAR focuses on individual coaching in Wellington rather than weekly group sessions. We agree the venue and session time with your family, taking her football commitments, school and availability into account.</p><h3>Wellington coaching venues</h3><ul style={{paddingLeft:20,lineHeight:1.9,color:"#d5dfed",margin:"12px 0 20px"}}><li>Wellington Football Club</li><li>Wellington Leisure Centre (indoor)</li><li>Wellington Recreational Park</li></ul><p>We select the most suitable venue for each session. We do not operate a fixed public walk-in venue. Before her first session, STAR will confirm the meeting point, playing surface and suitable footwear.</p><Link href="/where-we-coach" className="wn-text-link">See all STAR coaching locations →</Link></div><div className="wn-schedule"><h3>How to get started</h3><dl><dt>Free assessment</dt><dd>Meet the coach, discuss her football and try a little individual practice.</dd><dt>Choose her programme</dt><dd>Flexible one-to-one coaching, Flyers or Prestige, depending on age, experience and goals.</dd><dt>Agree a local appointment</dt><dd>Confirm the Wellington venue, session time and suitable arrangements with STAR.</dd></dl><WellingtonAction href={assessment}>Request her free assessment</WellingtonAction></div></div></section>
  <section className="home-section home-width wn-two"><div><p className="home-eyebrow">SPECIALIST GIRLS’ FOOTBALL</p><h2>Her game. Her ambitions.</h2><p>Individual football coaching gives a player time to practise a skill, ask questions and try decisions that matter in real matches. We build sessions around her strengths and development needs, and support her existing grassroots club football.</p><p>Head Coach Dean Parkinson holds the UEFA C Diploma. Our coaching is designed specifically for girls, with safeguarding and inclusion central to the experience.</p><div className="wn-links"><Link className="home-link" href="/coaches">Meet the coaching team →</Link><Link className="home-link" href="/safeguarding">Safeguarding and club assurance →</Link><Link className="home-link" href="/inclusion">Inclusive coaching →</Link></div></div><div className="wn-feature-photo"><Image src="/images/star-player-grass.webp" width={1200} height={800} alt="STAR player holding a football on the pitch" sizes="(max-width: 760px) 100vw, 45vw" loading="lazy"/></div></section>
  <section className="home-section wn-faq"><div className="home-width"><h2>Questions about football coaching in Wellington.</h2><div className="wn-faq-grid">
   <details><summary>What ages can train with STAR in Wellington?</summary><p>STAR Flyers supports girls aged 7–10. Flexible one-to-one coaching and STAR Prestige are for girls aged 11–18.</p></details>
   <details><summary>How much does individual football coaching cost?</summary><p>Flyers is £{flyers.upfront} upfront or £{flyers.instalments} total in instalments. Prestige is £{prestige.payments[0].amount} upfront with instalment options. Flexible one-to-one coaching costs £{oneToOneFee} per 60-minute session.</p></details>
   <details><summary>Does she need to play for a football club?</summary><p>No. We discuss her experience, ambitions and skill level during her assessment to help choose the most suitable programme.</p></details>
   <details><summary>Does STAR run group football sessions in Wellington?</summary><p>No. Wellington offers individual coaching through one-to-one, Prestige and Flyers. For group sessions, explore <Link href="/football-coaching-taunton">football coaching in Taunton</Link> or our <Link href="/programmes/sparks">STAR Sparks programme</Link> at the listed group venues.</p></details>
   <details><summary>Can STAR adapt coaching for girls with additional needs?</summary><p>Yes. Tell us how she learns, communicates and what helps her feel comfortable. Find out about our <Link href="/inclusion">inclusive coaching approach</Link>.</p></details>
   <details><summary>Where in Wellington do football coaching sessions take place?</summary><p>We use Wellington Football Club, Wellington Leisure Centre (indoor) and Wellington Recreational Park, depending on the suitability of the session. STAR confirms the venue and meeting point before you attend.</p></details>
   <details><summary>How do I book a football coaching session in Wellington?</summary><p>Request a free 30-minute assessment, tell us you prefer Wellington and discuss her needs with STAR. We will confirm a suitable venue and appointment. Read <Link href="/first-session">what to expect</Link> or <Link href="/contact">contact STAR</Link>.</p></details>
  </div></div></section>
  <section className="wn-finish home-section"><div className="home-width"><h2>Start her next chapter.</h2><p>Tell us what she wants to achieve through football. Begin with a free assessment in Wellington.</p><div className="home-actions"><WellingtonAction href={assessment}>Request her free assessment</WellingtonAction><Link className="home-button home-button-outline" href="/contact">Ask about availability</Link></div></div></section>
 </div>;
}
