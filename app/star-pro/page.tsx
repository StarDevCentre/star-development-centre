import type {Metadata} from 'next';
import Link from 'next/link';
import styles from './star-pro.module.css';
import {Board} from './Motion';
export const metadata:Metadata={
 title:{absolute:"Women’s & Girls’ Club Coaching in Somerset | STAR Pro"},
 description:"Specialist outfield and goalkeeper coaching for women’s and girls’ teams in Somerset. Explore sessions, calculate costs and register your club.",
 alternates:{canonical:'/star-pro'},
};
export default function Page(){
 return <><section className={styles.hero}>
        <div className={styles.heroInner}>
          <div>
            
            <p className={styles.eyebrow}>STAR PRO / CLUB &amp; TEAM COACHING</p>
            <h1>Stronger teams.<br/><em>Better together.</em></h1>
            <p className={styles.lead}>Specialist football coaching for women’s and girls’ teams in Somerset. Bring a STAR coach into your next training session.</p>
            <div className={styles.actions}>
              <Link className={styles.primary} href="/star-pro/pricing">Packages &amp; pricing ↗</Link>
              <Link className={styles.secondary} href="/star-pro/register">Register your club ↗</Link>
              
            </div>
          </div>
          <Board/>
        </div>
      </section>
      <section className={styles.paths} aria-label="Explore STAR Pro">
 <Link href="/star-pro/coaching"><small>01 / COACHING</small>Explore the sessions ↗</Link>
 <Link href="/star-pro/pricing"><small>02 / PRICING</small>Calculate your cost ↗</Link>
 <Link href="/star-pro/contact"><small>03 / CONTACT</small>Talk to a coach ↗</Link>
</section></>
}
