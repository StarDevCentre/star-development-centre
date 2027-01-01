import type {Metadata} from 'next';
import Link from 'next/link';
import styles from '../star-pro.module.css';
import {CoachingEnquiry} from '../CoachingEnquiry';
export const metadata:Metadata={
 title:{absolute:"Contact the Coaching Team | STAR Pro"},
 description:"Discuss coaching dates, requirements and availability with STAR Pro.",
 alternates:{canonical:'/star-pro/contact'},
};
export default function Page(){
 return <><section className={styles.section} id="enquire" aria-labelledby="enquiry-heading">
        <div className={styles.enquiry}>
          <div><p className={styles.eyebrow}>STAR PRO / GET IN TOUCH</p><h1 id="enquiry-heading">Tell us about your team.</h1><p>Share your coaching requirements so we can discuss session content, availability and a quote. A request is not a confirmed booking.</p><p>Already working with STAR? <Link href="/star-pro/dashboard">Sign in to your existing partner account.</Link></p></div>
          <CoachingEnquiry/>
        </div>
      </section>
    </>
}

