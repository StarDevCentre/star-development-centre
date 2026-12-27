import Link from "next/link";
import {pageMetadata,siteOrigin,siteName} from "../../lib/siteMetadata";
import {StructuredData} from "../../components/StructuredData";
import "./safeguarding.css";

export const metadata=pageMetadata("/safeguarding");

const documents=[
 {title:"Full Club Assurance Pack",file:"star-club-assurance-pack-v1.0.pdf",detail:"43 pages · PDF · 751 KB",description:"Our complete due-diligence pack for grassroots football clubs, schools, organisations and families, including the full approved policy suite."},
 {title:"Safeguarding & Operating Policies",file:"star-safeguarding-and-operating-policies-v1.0.pdf",detail:"37 pages · PDF · 618 KB",description:"The complete set of 13 approved policies, with procedures, reporting contacts and operational record templates."},
 {title:"Club Assurance Summary",file:"star-club-assurance-summary-v1.0.pdf",detail:"6 pages · PDF · 456 KB",description:"A shorter overview of coaching credentials, safer recruitment, insurance, safeguarding and inclusion for clubs and families."}
];

const policies=[
 ["Child safeguarding and protection","Welfare, responsibilities, reporting and responding to concerns."],
 ["Safer recruitment and coach clearance","Qualifications, suitability checks, safeguarding training and coach clearance."],
 ["Anti-bullying","Recognising and responding to bullying, including online behaviour."],
 ["Equality, diversity and inclusion","Respect, accessibility and individual support for players."],
 ["Coaches’ code of conduct","Professional boundaries, safe behaviour and player-centred coaching."],
 ["Photography and video consent","Consent, appropriate images and safe sharing."],
 ["One-to-one coaching safeguards","Safe one-to-one delivery and parent or authorised adult supervision within sight."],
 ["Venue and session risk assessments","Identifying and managing risks before and during sessions."],
 ["Emergency action plans","Preparedness, responsibilities and responding to emergencies."],
 ["Accident and incident reporting","Recording and reviewing accidents, incidents and near misses."],
 ["Complaints and whistleblowing","Accessible routes for raising concerns and complaints, without fear of retaliation."],
 ["Data protection and privacy","Handling personal information responsibly and securely."],
 ["Online and digital safeguarding","Safe use of digital services, reporting and protecting young players online."]
];

export default function Safeguarding(){
 const pageUrl=siteOrigin+"/safeguarding";
 return <div className="assurance-page">
  <StructuredData data={{"@context":"https://schema.org","@type":"CollectionPage","@id":pageUrl+"#webpage",url:pageUrl,name:"Football Safeguarding & Club Assurance in Somerset",description:"STAR Development Centre’s safeguarding policies, coaching standards and club assurance documents.",inLanguage:"en-GB",publisher:{"@id":siteOrigin+"/#organisation"},dateModified:"2026-12-27",hasPart:documents.map(d=>({"@type":"DigitalDocument",name:d.title,description:d.description,encodingFormat:"application/pdf",url:siteOrigin+"/documents/"+d.file,version:"1.0",publisher:{"@id":siteOrigin+"/#organisation"}}))}}/>
  <StructuredData data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:siteName,item:siteOrigin},{"@type":"ListItem",position:2,name:"Safeguarding & Club Assurance",item:pageUrl}]}}/>
  <section className="assurance-hero">
   <div className="home-width">
    <nav aria-label="Breadcrumb" className="assurance-breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>Safeguarding &amp; Club Assurance</span></nav>
    <div className="assurance-hero-grid">
     <div>
      <h1>Safeguarding &amp;<br/><span>Club Assurance.</span></h1>
      <p className="assurance-intro">Safe, inclusive and responsible girls’ football coaching in Somerset. Our safeguarding policies, coaching standards and assurance documents are publicly available for parents, grassroots clubs, schools and community partners.</p>
      <div className="assurance-actions"><a className="assurance-button" href="#documents">View the assurance documents <span aria-hidden="true">↓</span></a><a className="assurance-inline-link" href="#raise-a-concern">Raise a safeguarding concern</a></div>
     </div>
     <div className="assurance-facts" aria-label="STAR assurance at a glance">
      <div><strong>UEFA C</strong><span>Head coach qualification</span></div>
      <div><strong>13</strong><span>Approved operating policies</span></div>
      <div><strong>{'£'}2m</strong><span>Public liability insurance</span></div>
      <div><strong>DBS</strong><span>Current, satisfactory coach checks</span></div>
     </div>
    </div>
   </div>
  </section>
  <section className="assurance-section assurance-documents" id="documents" aria-labelledby="assurance-doc-title">
   <div className="home-width">
    <div className="assurance-section-heading"><div><h2 id="assurance-doc-title">Our documents.</h2><p>Version 1.0 consolidates the safeguarding and operating arrangements STAR has followed for approximately two years. Policies effective 12 September 2026; formally approved 27 December 2026.</p></div><p className="assurance-review">Next scheduled policy review<br/><strong>By 12 September 2027</strong></p></div>
    <div className="assurance-document-grid">
     {documents.map((doc,i)=><article className={"assurance-document"+(i===0?" assurance-document-primary":"")} key={doc.file}>
      <div className="assurance-doc-format">{doc.detail}</div><h3>{doc.title}</h3><p>{doc.description}</p><a className="assurance-download" href={"/documents/"+doc.file} aria-label={"Open "+doc.title+" PDF"}>Open PDF <span aria-hidden="true">↗</span></a>
     </article>)}
    </div>
    <p className="assurance-note">The documents contain organisational assurances provided by STAR. They do not imply FA affiliation, independent accreditation or endorsement by a football club. Supporting evidence can be requested directly from STAR.</p>
   </div>
  </section>
  <section className="assurance-section assurance-standards" aria-labelledby="assurance-standards-title">
   <div className="home-width">
    <h2 id="assurance-standards-title">The standards behind our coaching.</h2>
    <p className="assurance-section-lead">STAR is an independent girls’ football development provider for ages 5–18 in Somerset, including Taunton, Wellington and Bridgwater. We complement existing grassroots football and put player welfare ahead of performance.</p>
    <div className="assurance-standard-grid">
     <article><h3>Qualified coaches</h3><p>Dean Parkinson, Founder, Head Coach and Designated Safeguarding Lead, holds the UEFA C Diploma along with football safeguarding, first aid, coaching and talent identification qualifications. He is also Staplegrove Ladies Team Manager.</p><p>Rebecca Briggs, Coach and Assistant Safeguarding Lead, holds Introduction to Coaching Football, EE Playmaker, Safeguarding Children and First Aid in Football.</p><Link href="/coaches">Meet our coaching team →</Link></article>
     <article><h3>Safer recruitment &amp; insurance</h3><p>All current STAR coaches hold satisfactory, in-date DBS certificates through First Advantage. Visiting and occasional coaches must meet STAR’s minimum qualification and safeguarding requirements before working with players.</p><p>STAR holds public liability insurance with cover of two million pounds.</p></article>
     <article><h3>Inclusive football &amp; SEND</h3><p>STAR is an approved special educational needs and disabilities (SEND) provider with Somerset Council and Somerset Activity &amp; Sports Partnership (SASP).</p><p>We discuss individual communication, accessibility and support needs with players and families, and agree appropriate arrangements.</p><Link href="/inclusion">Explore our inclusive coaching approach →</Link></article>
     <article><h3>Digital safeguarding</h3><p>The Ask for Help feature in Player Space sends an alert directly to STAR Safeguarding. Our dedicated safeguarding suite supports the prompt, secure recording and processing of concerns.</p><p>These services are not emergency services or continuously monitored reporting channels.</p></article>
    </div>
   </div>
  </section>
  <section className="assurance-section assurance-policy-index" aria-labelledby="assurance-policy-title">
   <div className="home-width">
    <h2 id="assurance-policy-title">Our 13 safeguarding and operating policies.</h2>
    <p className="assurance-section-lead">Find the full approved wording and practical procedures in the <a href="/documents/star-safeguarding-and-operating-policies-v1.0.pdf">Safeguarding &amp; Operating Policies PDF</a>.</p>
    <ol className="assurance-policy-list">{policies.map(([title,description])=><li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol>
   </div>
  </section>
  <section className="assurance-section assurance-report" id="raise-a-concern" aria-labelledby="assurance-report-title">
   <div className="home-width assurance-report-grid">
    <div>
     <h2 id="assurance-report-title">Raise a safeguarding concern.</h2>
     <p>Children, parents and other adults can raise concerns with STAR. Concerns are taken seriously and handled securely.</p>
     <p><strong>Dean Parkinson</strong> — Designated Safeguarding Lead<br/><strong>Rebecca Briggs</strong> — Assistant Safeguarding Lead</p>
     <p>Contact STAR directly: <a href="tel:+447902594064">07902 594064</a> or <a href="mailto:dean@starfootball.uk">dean@starfootball.uk</a>. Players may also use Ask for Help in Player Space.</p>
     <p>Please do not put sensitive safeguarding information in a general public enquiry form. If a safeguarding lead is implicated, use the alternative lead or contact external services directly.</p>
    </div>
    <aside className="assurance-emergency">
     <h3>Immediate danger or emergency?</h3><p>Call <a href="tel:999">999</a>. Do not wait for a response from STAR or the player portal.</p>
     <p>External reporting routes, including Somerset Children’s Social Care, the Local Authority Designated Officer, NSPCC and Childline, are set out in our <a href="/documents/star-safeguarding-and-operating-policies-v1.0.pdf#page=2">policy reporting contacts</a>.</p>
    </aside>
   </div>
  </section>
  <section className="assurance-section assurance-clubs"><div className="home-width assurance-club-grid"><div><h2>Working with grassroots clubs.</h2><p>We welcome due diligence and questions from clubs considering signposting families to STAR. Download the assurance pack and contact us to discuss coaching standards or request supporting evidence.</p></div><div className="assurance-actions"><a className="assurance-button" href="/documents/star-club-assurance-pack-v1.0.pdf">Full Club Assurance Pack <span aria-hidden="true">↗</span></a><Link className="assurance-inline-link" href="/contact">Contact STAR</Link></div></div></section>
 </div>
}
