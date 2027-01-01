import {Registration} from './Registration';
import {Pricing, PlanProvider} from './Pricing';
import {Motion,Board} from './Motion';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CoachingEnquiry } from './CoachingEnquiry';
import styles from './star-pro.module.css';

export const metadata: Metadata = {
  title: 'STAR Pro | Club & Team Coaching',
  description: 'Supplementary football coaching for clubs and teams. One-off sessions or ongoing development, at STAR or your own venue.',
};

export default function StarProPage() {
  return (
    <Motion><PlanProvider>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div>
            <div className={styles.wordmark} aria-label="STAR Pro"><svg aria-hidden="true" viewBox="0 0 60 52" width="54"><path fill="currentColor" d="M34 1l5 18h21L29 42l7-15H5L0 19h22zM22 31h7L9 52zM42 36l8 16-15-11z"/></svg> STAR <span>PRO</span></div>
            <p className={styles.eyebrow}>CLUB &amp; TEAM COACHING</p>
            <h1>Stronger teams.<br/><em>Better together.</em></h1>
            <p className={styles.lead}>Specialist football coaching for women’s and girls’ teams in Somerset. Bring a STAR coach into your next training session.</p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#pricing">Packages &amp; pricing ↓</a>
              <a className={styles.secondary} href="#register">Register your club ↗</a>
              <Link className={styles.secondary} href="/school-club-portal">Partner sign in</Link>
            </div>
          </div>
          <Board/>
        </div>
      </section>
      <section className={styles.section} aria-labelledby="services-heading">
        <p className={styles.eyebrow}>01 / THE COACHING</p>
        <h2 id="services-heading">Coaching that fits your club.</h2>
        <div className={styles.services}>
          <article><h3>Guest coaching</h3><p>Bring a fresh perspective to an individual training session with a focus agreed with your regular coaches.</p></article>
          <article><h3>Ongoing development</h3><p>Arrange a recurring programme of supplementary team sessions around your club’s existing training commitments.</p></article>
          <article><h3>Coach collaboration</h3><p>Your coaches are welcome to participate, share insights and work alongside STAR during the sessions.</p></article>
        </div>
      </section>
      <Pricing/>
      <section className={styles.venue}>
        <div className={styles.section}>
          <p className={styles.eyebrow}>03 / THE VENUE</p><h2>At your ground or ours.</h2>
          <div className={styles.services}>
            <article><h3>Come to STAR</h3><p>Arrange a visit to an agreed STAR coaching venue, subject to availability.</p></article>
            <article><h3>We come to you</h3><p>Host a STAR coaching session at your club’s own training facility, by arrangement.</p></article>
          </div>
          <p className={styles.promise}>Your players remain with your club. Our coaches work alongside yours.</p>
        </div>
      </section>
      <Registration preview={process.env.VERCEL_ENV!=='production'}/>
      <section className={styles.section} id="enquire" aria-labelledby="enquiry-heading">
        <div className={styles.enquiry}>
          <div><p className={styles.eyebrow}>05 / GET IN TOUCH</p><h2 id="enquiry-heading">Tell us about your team.</h2><p>Share your coaching requirements so we can discuss session content, availability and a quote. A request is not a confirmed booking.</p><p>Already working with STAR? <Link href="/school-club-portal">Sign in to your existing partner account.</Link></p></div>
          <CoachingEnquiry/>
        </div>
      </section>
    </PlanProvider></Motion>
  );
}
