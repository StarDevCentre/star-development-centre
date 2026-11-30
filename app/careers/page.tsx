import Link from 'next/link';
import ApplicationForm from './ApplicationForm';
import {pageMetadata} from '../../lib/siteMetadata';
import './careers.css';

export const metadata = pageMetadata('/careers');

const categories = [
  {id: 'coaching', title: 'Coaching', description: 'Working directly with players on their football development, confidence and enjoyment of the game.', icon: 'pitch'},
  {id: 'operations', title: 'Operations', description: 'Supporting the organisation, communication and day-to-day work that keeps STAR running for players and families.', icon: 'briefcase'},
] as const;

export default function CareersPage() {
  return <div className="careers-page">
    <section className="careers-hero" aria-labelledby="careers-title">
      <div className="home-width careers-hero-inner">
        <div>
          <p className="careers-eyebrow">WORK WITH STAR · SOMERSET</p>
          <h1 id="careers-title">CAREERS<br/><span>AT STAR.</span></h1>
          <p className="careers-intro">Be part of the work behind girls’ football development.</p>
          <p className="careers-summary">Explore opportunities with STAR Development Centre, from coaching on the pitch to supporting our work behind the scenes.</p>
          <a href="#vacancies" className="careers-button">View opportunities</a>
        </div>
        <aside className="careers-hero-note" aria-label="About working at STAR">
          <span className="careers-note-rule" aria-hidden="true"/>
          <p className="careers-eyebrow">THE WORK WE DO</p>
          <h2>Individual attention.<br/>A shared purpose.</h2>
          <p>STAR provides individual football development for girls aged 5–18 in Somerset. We listen to each player, understand her goals and build the coaching around her.</p>
          <Link href="/our-approach">Explore our approach</Link>
        </aside>
      </div>
    </section>

    <section className="home-width careers-vacancies" id="vacancies" aria-labelledby="vacancies-title">
      <div className="careers-section-heading">
        <div><p className="careers-eyebrow">OPPORTUNITIES</p><h2 id="vacancies-title">Current vacancies</h2></div>
        <p>Roles are listed under Coaching and Operations. Each advert will include its own location, working arrangements, requirements and application details.</p>
      </div>
      <div className="careers-category-grid">
        {categories.map(category => <article className={'careers-category careers-category-' + category.id} id={category.id} key={category.id} aria-labelledby={category.id + '-title'}>
          <div className="careers-category-top">
            <svg className="careers-category-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {category.icon === 'pitch' ? <><rect x="5" y="8" width="38" height="32" rx="3"/><path d="M24 8v32M5 17h7v14H5m38-14h-7v14h7"/><circle cx="24" cy="24" r="6"/></> : <><rect x="5" y="15" width="38" height="26" rx="4"/><path d="M17 15V9a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6M5 26a53 53 0 0 0 38 0M21 25h6v7h-6z"/></>}
            </svg>
            <h3 id={category.id + '-title'}>{category.title}</h3>
            <p>{category.description}</p>
          </div>
          {category.id === 'coaching' ? <div className="careers-empty"><strong>Football Development Coach</strong><p>Bridgwater · Self-employed / freelance</p><a className="careers-button" href="#football-development-coach">View role &amp; apply</a></div> : <div className="careers-empty"><strong>No current vacancies</strong><p>New operations opportunities will be posted here when available.</p></div>}
        </article>)}
      </div>

    </section>

    <section className="home-width careers-role" id="football-development-coach" aria-labelledby="role-title">
      <p className="careers-eyebrow">COACHING · APPLICATIONS OPEN</p>
      <h2 id="role-title">Football Development Coach</h2>
      <p className="careers-intro">Bridgwater · Self-employed / freelance</p>
      <p>Coach girls through one-to-one player development, small-group sessions and STAR Sparks. We are looking for someone with experience coaching children who listens to players, explains clearly and adapts the coaching to their needs.</p>
      <dl className="careers-role-facts"><div><dt>Working arrangements</dt><dd>Flexible sessions agreed around your availability. Hours increase as bookings grow; hours are not guaranteed.</dd></div><div><dt>Pay</dt><dd>Rate depends on experience.</dd></div><div><dt>Start date</dt><dd>Agreed with the successful applicant.</dd></div><div><dt>Closing date</dt><dd>Open until the position is filled.</dd></div></dl>
      <div className="careers-role-columns"><div><h3>What you will bring</h3><ul><li>Previous experience coaching children is essential.</li><li>A patient, respectful approach to girls’ football development.</li><li>Willingness to work towards coaching qualifications. No minimum coaching qualification is required to apply.</li></ul><p>STAR will help arrange any missing DBS checks, safeguarding and first-aid training before coaching begins.</p></div><div><h3>Support from STAR</h3><ul><li>Session-planning support</li><li>Coaching equipment provided</li><li>STAR coaching kit provided</li><li>Support towards coaching qualifications</li></ul></div></div>
      <ApplicationForm/>
    </section>

    <section className="careers-about" aria-labelledby="careers-about-title">
      <div className="home-width careers-about-inner">
        <div><p className="careers-eyebrow">GET TO KNOW US</p><h2 id="careers-about-title">The people.<br/>The approach.</h2></div>
        <div><p>Our work centres on listening, clear coaching and respect for each player. Learn about the people behind STAR and how we adapt our sessions to different needs.</p><div className="careers-links"><Link href="/coaches">Meet the team</Link><Link href="/inclusion">Inclusion at STAR</Link></div></div>
      </div>
    </section>
  </div>;
}
