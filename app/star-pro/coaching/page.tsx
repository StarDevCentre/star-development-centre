import type {Metadata} from 'next';
import Link from 'next/link';
import styles from '../star-pro.module.css';

export const metadata:Metadata={
 title:{absolute:"Team & Goalkeeper Coaching | STAR Pro"},
 description:"Explore guest coaching, regular sessions and specialist goalkeeper training at STAR or your own ground.",
 alternates:{canonical:'/star-pro/coaching'},
};
export default function Page(){
 return <><section className={styles.section} aria-labelledby="services-heading">
        <p className={styles.eyebrow}>01 / THE COACHING</p>
        <h1 id="services-heading">Coaching that fits your club.</h1>
<p className={styles.lead}>Choose outfield coaching for the squad or specialist training for up to four goalkeepers. Sessions run for 60, 90 or 120 minutes for women’s and girls’ teams aged 7+.</p>
        <div className={styles.services}>
          <article><h3>Guest coaching</h3><p>Bring a fresh perspective to an individual training session with a focus agreed with your regular coaches.</p></article>
          <article><h3>Ongoing development</h3><p>Arrange a recurring programme of supplementary team sessions around your club’s existing training commitments.</p></article>
          <article><h3>Coach collaboration</h3><p>Your coaches are welcome to participate, share insights and work alongside STAR during the sessions.</p></article>
        </div>
      </section>
      
      <section className={styles.venue}>
        <div className={styles.section}>
          <p className={styles.eyebrow}>02 / THE VENUE</p><h2>At your ground or ours.</h2>
          <div className={styles.services}>
            <article><h3>Come to STAR</h3><p>Arrange a visit to an agreed STAR coaching venue, subject to availability.</p></article>
            <article><h3>We come to you</h3><p>Host a STAR coaching session at your club’s own training facility, by arrangement.</p></article>
          </div>
          <p className={styles.promise}>Your players remain with your club. Our coaches work alongside yours.</p><br/><div className={styles.actions}><Link className={styles.primary} href="/star-pro/pricing">Calculate session costs ↗</Link><Link className={styles.secondary} href="/star-pro/contact">Discuss your team ↗</Link></div>
        </div>
      </section>
      </>
}
