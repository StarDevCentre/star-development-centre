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
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div>
            <div className={styles.wordmark} aria-label="STAR Pro">STAR <span>PRO</span></div>
            <p className={styles.eyebrow}>CLUB &amp; TEAM COACHING</p>
            <h1>Stronger teams.<br/><em>Better together.</em></h1>
            <p className={styles.lead}>Specialist football coaching that works alongside your club, develops your players and supports your coaching team.</p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#enquire">Enquire about coaching</a>
              <Link className={styles.secondary} href="/school-club-portal">Existing partner sign in</Link>
            </div>
          </div>
          <div className={styles.photo} role="img" aria-label="STAR football player on the pitch" />
        </div>
      </section>
      <section className={styles.section} aria-labelledby="services-heading">
        <p className={styles.eyebrow}>YOUR TEAM, YOUR NEEDS</p>
        <h2 id="services-heading">Coaching that fits your club.</h2>
        <div className={styles.services}>
          <article><h3>Guest coaching</h3><p>Bring a fresh perspective to an individual training session with a focus agreed with your regular coaches.</p></article>
          <article><h3>Ongoing development</h3><p>Arrange a recurring programme of supplementary team sessions around your club’s existing training commitments.</p></article>
          <article><h3>Coach collaboration</h3><p>Your coaches are welcome to participate, share insights and work alongside STAR during the sessions.</p></article>
        </div>
      </section>
      <section className={styles.venue}>
        <div className={styles.section}>
          <h2>At your ground or ours.</h2>
          <div className={styles.services}>
            <article><h3>Come to STAR</h3><p>Arrange a visit to an agreed STAR coaching venue, subject to availability.</p></article>
            <article><h3>We come to you</h3><p>Host a STAR coaching session at your club’s own training facility, by arrangement.</p></article>
          </div>
          <p className={styles.promise}>Your players remain with your club. STAR is here to complement your coaching, not replace it.</p>
        </div>
      </section>
      <section className={styles.section} id="enquire" aria-labelledby="enquiry-heading">
        <div className={styles.enquiry}>
          <div><p className={styles.eyebrow}>LET’S WORK TOGETHER</p><h2 id="enquiry-heading">Tell us about your team.</h2><p>Share your coaching requirements so we can discuss session content, availability and a quote. A request is not a confirmed booking.</p><p>Already working with STAR? <Link href="/school-club-portal">Sign in to your existing partner account.</Link></p></div>
          <CoachingEnquiry/>
        </div>
      </section>
    </div>
  );
}
