import Image from "next/image";
import Link from "next/link";
import {StructuredData} from "../../../components/StructuredData";
import {siteOrigin,pageMetadata} from "../../../lib/siteMetadata";
import {programmeEnquiryHref} from "../../../lib/programmeOptions";
import {oneToOneFee} from "../../../lib/siteData";
import "./lab.css";

const path="/programmes/one-to-one";
const url=siteOrigin+path;
const base=pageMetadata(path);
const title="One-to-One Girls’ Football Coaching in Somerset | STAR";
export const metadata={...base,title:{absolute:title},openGraph:{...base.openGraph,title},twitter:{...base.twitter,title}};
const enquiry=programmeEnquiryHref("one-to-one")+"#enquiry";
const data={
  "@context":"https://schema.org","@graph":[
    {"@type":"BreadcrumbList",itemListElement:[
      {"@type":"ListItem",position:1,name:"STAR",item:siteOrigin+"/"},
      {"@type":"ListItem",position:2,name:"One-to-One Coaching",item:url}
    ]},
    {"@type":"Service","@id":url+"#service",url,name:"STAR One-to-One Coaching",
      serviceType:"Individual girls’ football coaching",description:base.description,
      provider:{"@id":siteOrigin+"/#organisation"},image:siteOrigin+"/images/star-player-individual.webp",
      areaServed:["Taunton","Bridgwater","Wellington"].map(name=>({"@type":"City",name})),
      audience:{"@type":"PeopleAudience",suggestedMinAge:11,suggestedMaxAge:18},offers:{"@type":"Offer",name:"One 60-minute session",price:oneToOneFee,priceCurrency:"GBP",url:url+"#fees"}}
  ]
};
export default function Page(){
  return <div className="pl">
    <StructuredData data={data}/>
    <section className="pl-hero">
      <div className="pl-visual">
        <Image src="/images/star-player-individual.webp" width={850} height={1366} alt="STAR player with a football at a floodlit pitch" sizes="(max-width:740px) 100vw, 50vw" priority/>
        <div className="pl-scan" aria-hidden="true"/>
        <span aria-hidden="true">STAR / 01 &nbsp; + &nbsp; PLAYER FOCUS</span>
      </div>
      <div className="pl-width">
        <div className="pl-lead">
          <p className="pl-tag">STAR / Performance Lab</p>
          <h1>One-to-one <em>coaching</em></h1>
          <p>Individual football coaching for girls aged 11–18 in Somerset. Bring a moment from your last match and spend an hour working on it with a STAR coach.</p>
          <div className="pl-actions"><Link className="pl-primary" href={enquiry}>Enquire now ↗</Link></div>
        </div>
      </div>
    </section>
    <section className="pl-width pl-info" id="coaching">
      <div><p className="pl-tag">On the pitch</p><h2>One player. <em>One focus.</em></h2>
      <Link href="/coaches">Meet the coaching team ↗</Link></div>
      <div><h3>Start with her game</h3><p>Perhaps she’s comfortable passing in training but rushes when a defender closes her down. Her coach listens to what she’s noticing, then recreates that pressure at a pace she can handle.</p>
      <h3>Build confidence through practice</h3><p>She can stop, ask questions and try again. Changing the time, space or angle of a pass helps her recognise when to turn, protect the ball or find a team-mate.</p>
      <h3>Take it into a match</h3><p>She leaves with a specific challenge for club training or match day. That might be checking her shoulder before receiving and spotting a pass she’d usually miss.</p></div>
    </section>
    <section className="pl-book" id="fees"><div className="pl-width pl-info">
      <div><p className="pl-tag">For parents and carers</p><h2>Plan her <em>session.</em></h2>
      <p><strong>£{oneToOneFee} per 60-minute session</strong> in Taunton, Wellington and Bridgwater. Book one hour at a time. There’s no full programme commitment. New to STAR? Start with a free 30-minute assessment and introduction.</p>
      <div className="pl-actions"><Link className="pl-primary" href={enquiry}>Ask about availability ↗</Link><Link href="/register">Free assessment ↗</Link></div></div>
      <div><details open><summary>Where and when can she train?</summary><p>We arrange sessions individually in <Link href="/football-coaching-taunton">Taunton</Link>, <Link href="/where-we-coach">Bridgwater</Link> and <Link href="/football-coaching-wellington">Wellington</Link>. Tell us your preferred town and days. We’ll confirm the venue and time before booking. The price is £{oneToOneFee} per session in every location.</p></details>
      <details><summary>Does she need to play for a club?</summary><p>No. She can start with a skill she wants to learn. Tell us about her experience and <Link href="/inclusion">what helps her feel comfortable</Link>.</p></details>
      <details><summary>What’s included after five sessions?</summary><p>She receives the <Link href="/#home-members-pack">STAR members’ pack</Link>, including a training top, bag and water bottle.</p></details>
      <details><summary>How is this different from Prestige?</summary><p>One-to-one sessions are flexible and last 60 minutes. <Link href="/prestige">STAR Prestige</Link> includes 24 weekly 90-minute sessions, a development plan and monthly reports. For ages 7–10, see <Link href="/programmes/flyers">STAR Flyers</Link>.</p></details>
      <details><summary>How does STAR support player welfare?</summary><p>Read our <Link href="/safeguarding">safeguarding policies and coaching standards</Link> or ask us about any support she needs before her first session.</p></details></div>
    </div></section>
  </div>;
}
