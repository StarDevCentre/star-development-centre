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
const title="Elite Girls’ Football Coaching in Somerset | STAR Prestige";
const image={url:siteOrigin+"/images/prestige/prestige-elite.jpg",width:1200,height:630,alt:"STAR Prestige. Elite football coaching for girls aged 11–18 in Somerset."};
export const metadata:Metadata={
  ...base,title:{absolute:title},
  openGraph:{...base.openGraph,title,images:[image]},
  twitter:{...base.twitter,title,images:[image]}
};
const enquiry=programmeEnquiryHref("prestige")+"#enquiry";
const schema={
  "@context":"https://schema.org",
  "@graph":[
    {"@type":"WebPage","@id":url+"#page",url,name:title,inLanguage:"en-GB",
      description:base.description,image:image.url,mainEntity:{"@id":url+"#service"},
      breadcrumb:{"@id":url+"#breadcrumb"},publisher:{"@id":siteOrigin+"/#organisation"}},
    {"@type":"BreadcrumbList","@id":url+"#breadcrumb",itemListElement:[
      {"@type":"ListItem",position:1,name:"STAR",item:siteOrigin+"/"},
      {"@type":"ListItem",position:2,name:"STAR Prestige",item:url}
    ]},
    {"@type":"Service","@id":url+"#service",url,name:"STAR Prestige",
      description:base.description,image:image.url,serviceType:"Elite individual football coaching for girls",
      provider:{"@id":siteOrigin+"/#organisation"},
      areaServed:[{"@type":"AdministrativeArea",name:"Somerset"},...["Taunton","Bridgwater","Wellington"].map(name=>({"@type":"City",name}))],
      audience:{"@type":"PeopleAudience",suggestedMinAge:11,suggestedMaxAge:18},
      offers:prestige.payments.map(({count,amount})=>({
        "@type":"Offer",price:count*amount,priceCurrency:"GBP",url:url+"#fees",
        name:count===1?"24 weeks paid upfront":"Total for 24 weeks in "+count+" instalments"
      }))
    }
  ]
};

const session=[
  ["0–15","Set the challenge","As she warms up with the ball, she describes a moment when she lost possession. Her coach recreates the angle of the pass and watches what she checks before it arrives."],
  ["15–35","Refine the first touch","She checks her shoulder, opens her body and takes the ball through one of two gates. The coach varies the pace and angle of the pass so she has to adjust her feet."],
  ["35–70","Add a defender","The coach closes from different angles. She can turn into space, shield the ball or set it back. Between attempts, they discuss which clue helped her decide."],
  ["70–90","Take it back to her club","She tries the situation again with less prompting. As they cool down, she chooses a cue to use at club training and a moment to look out for in her next match."]
];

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
          <Image className="pg-mark" src="/images/prestige/crest.webp" alt="STAR Prestige" width={890} height={394} priority unoptimized/>
          <h1 id="pg-title">Elite football <em>coaching for girls</em></h1>
          <p>STAR Prestige is a 24-week individual development programme for girls aged 11–18 in Somerset. Train for the decisions you face on match day.</p>
          <div className="pg-actions"><Assessment/><a href="#what-is-prestige" className="pg-link">Explore Prestige ↓</a></div>
        </div>
      </div>
    </section>
    <dl className="pg-facts pg-wrap">
      <div><dt>Programme</dt><dd>24 weeks</dd></div>
      <div><dt>Each week</dt><dd>90 minutes</dd></div>
      <div><dt>Coaching time</dt><dd>36 hours</dd></div>
      <div><dt>Full programme</dt><dd><a href="#fees">£{prestige.payments[0].amount} upfront <span aria-hidden="true">↓</span></a></dd></div>
    </dl>
    <section id="what-is-prestige" className="pg-standard" aria-labelledby="pg-standard-title">
      <div className="pg-wrap pg-space">
        <div className="pg-split">
          <div>
            <p className="pg-kicker">STAR Prestige · Somerset</p>
            <h2 id="pg-standard-title">What makes <em>Prestige elite?</em></h2>
          </div>
          <div>
            <p>A midfielder can turn perfectly in a drill and still lose the ball on Sunday. Was her first touch too heavy? Did she see the defender? Was turning even the right choice?</p>
            <p>Prestige gives her coach 24 weeks to explore those questions with her. Most coaching is one-to-one. Each session builds on what she noticed in her club football and what her coach saw on the pitch.</p>
          </div>
        </div>
        <div className="pg-principles">
          <div><h3>Position-specific coaching</h3><p>A centre-back works on the angle of her first pass. A striker learns when to leave a defender’s sight. Her role shapes the detail of the practice.</p></div>
          <div><h3>Decisions under pressure</h3><p>Once she can execute a skill, the coach changes the space, speed or opposition. She learns when to use it and when a simpler option helps her team.</p></div>
          <div><h3>Progress she can explain</h3><p>Her Individual Development Plan links each goal to something she can recognise in a game. Monthly reports help her and her family see what’s changing.</p></div>
        </div>
        <nav className="pg-jump" aria-label="Explore STAR Prestige">
          <a href="#positions">Try a match decision ↓</a>
          <a href="#session">Inside a session ↓</a>
          <a href="#progress">Sample report ↓</a>
          <a href="#fees">Programme fees ↓</a>
        </nav>
      </div>
    </section>
    <section className="pg-focus" id="positions" aria-labelledby="pg-study-title">
      <div className="pg-wrap pg-space">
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
    <section id="session" className="pg-wrap pg-space pg-session" aria-labelledby="pg-session-title">
      <div className="pg-split">
        <div>
          <p className="pg-kicker">An example from midfield</p>
          <h2 id="pg-session-title">Inside a <em>90-minute session.</em></h2>
        </div>
        <p>Imagine a midfielder who wants more time on the ball. Here’s how one session could help her spot pressure earlier. The timings are illustrative. Her coach adapts the work and breaks to her age, energy and club commitments.</p>
      </div>
      <ol>{session.map(([mins,name,copy])=><li key={mins}>
        <span>{mins} min</span><h3>{name}</h3><p>{copy}</p>
      </li>)}</ol>
    </section>
    <section className="pg-wrap pg-space pg-split pg-journey" id="journey" aria-labelledby="pg-journey-title">
      <div>
        <p className="pg-kicker">Inside Prestige</p>
        <h2 id="pg-journey-title">Her plan, <em>week by week.</em></h2>
        <p>A coach can see the quality of a pass. Only she can say what she saw before she played it. Both shape her next session.</p>
        <Link href="/coaches" className="pg-link">Meet the coaches ↗</Link>
        <aside className="pg-report" id="progress" aria-labelledby="pg-report-title">
          <p className="pg-kicker">Sample monthly report</p>
          <h3 id="pg-report-title">Receiving in midfield</h3>
          <dl>
            <div><dt>Her goal</dt><dd>Know whether she can turn before the ball reaches her.</dd></div>
            <div><dt>What changed</dt><dd>She checked behind her as the pass travelled. With a defender close, she set the ball back and moved to receive again.</dd></div>
            <div><dt>Next challenge</dt><dd>Check both shoulders when the ball comes from the opposite side.</dd></div>
            <div><dt>A question for home</dt><dd>When did a quick look help you make a different decision today?</dd></div>
          </dl>
        </aside>
      </div>
      <ol>{journey.map(([heading,body],index)=><li key={heading}>
        <span aria-hidden="true">0{index+1}</span><div><h3>{heading}</h3><p>{body}</p></div>
      </li>)}</ol>
    </section>
    <section className="pg-pathway" id="trial-preparation" aria-labelledby="pg-path-title">
      <div className="pg-wrap pg-space pg-split">
        <div>
          <p className="pg-kicker">Club football and elite pathways</p>
          <h2 id="pg-path-title">Preparing for <em>an academy trial</em></h2>
          <Link href="/pathways" className="pg-link">Explore girls’ football pathways ↗</Link>
        </div>
        <div>
          <p>For a player preparing for a trial, the coach starts with what she knows about the assessment and the role she hopes to play. Together they pick actions she can control, such as showing for the ball early or recovering her position after a mistake.</p>
          <p>They practise those actions under pressure, talk through how to respond to feedback and agree what she wants to show on the day. If her goal is a stronger season at her current club, that can be the focus for all 24 weeks.</p>
          <p>STAR is independent. Prestige offers preparation and guidance. We can’t guarantee trials, selection or academy places.</p>
        </div>
      </div>
    </section>
    <section className="pg-fees" id="fees" aria-labelledby="pg-fees-title">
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
        <p>STAR’s founder and head coach, <Link href="/coaches#dean">Dean Parkinson</Link>, holds the UEFA C Diploma. His experience spans girls’ youth development, individual coaching and women’s football.</p>
        <Link className="pg-link" href="/safeguarding">Safeguarding at STAR ↗</Link>
      </div>
      <div>
        <details open><summary>Who is Prestige for?</summary><p>Girls aged 11–18 who want to work on their game consistently. She doesn’t need an academy place. The free assessment helps her decide whether the 24-week commitment suits her. We also offer <Link href="/find-your-programme#one-to-one">individual sessions without a full programme</Link>.</p></details>
        <details open><summary>Where in Somerset can she train?</summary><p>STAR coaches in <Link href="/where-we-coach">Taunton and Bridgwater</Link> or <Link href="/football-coaching-wellington">Wellington</Link>. Tell us which town and days suit your family. We’ll check Prestige availability and agree a weekly time and venue before she starts.</p></details>
        <details><summary>How does Prestige fit around her club?</summary><p>She keeps training and playing with her team. Tell the coach about her usual training days, fixtures and any trials coming up so they can plan the individual work around her week.</p></details>
        <details><summary>What will her coach work on?</summary><p>Her plan combines technique, reading the game, movement and confidence. For example, a defender might practise how to slow down an attacker, adjust her body position and choose when to challenge. The coach adapts the difficulty and physical demands to her stage of development.</p></details>
        <details><summary>Does she need a trial to join Prestige?</summary><p>No academy trial is required. The <Link href="/first-session">free 30-minute introduction</Link> gives her time with a coach to try a challenge and talk about her goals. You can ask questions before making a decision.</p></details>
        <details><summary>Will her coach watch her play?</summary><p>Video feedback or a club visit can help when a particular match situation keeps coming up. Visits depend on club permission, timing and coach availability. There’s no fixed number included.</p></details>
        <details><summary>Is help with fees available?</summary><p>Families can <Link href="/scholarships">enquire privately about coaching support</Link>. Applications are considered individually.</p></details>
        <details id="influences"><summary>What influences the coaching?</summary>
          <p>We draw ideas from these programmes. STAR is independent. None of these organisations runs or endorses Prestige.</p>
          <p><Link href="/articles/prestige-programme-inac-kobe-player-development">How elite player development influences Prestige</Link></p>
          <ul>{influences.map(([name,focus,href])=><li key={name}><a href={href} target="_blank" rel="noopener noreferrer">{name} ↗</a> · {focus}</li>)}</ul>
        </details>
      </div>
    </section>
    <section className="pg-finale" aria-labelledby="pg-start">
      <p className="pg-kicker">A free 30-minute introduction</p>
      <h2 id="pg-start">Start with <em>her game.</em></h2>
      <p>Meet her coach and see whether Prestige feels right. There’s no commitment to join.</p>
      <div className="pg-actions"><Assessment/><Link className="pg-link" href={enquiry}>Ask a question ↗</Link></div>
    </section>
  </LiquidGold>;
}
