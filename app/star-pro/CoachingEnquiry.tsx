'use client';

import {PlanContext} from './Pricing';
import { useContext, useState, type FormEvent } from 'react';
import { buildCoachingEnquiry, formats, venues, type CoachingEnquiryData } from './enquiry';
import styles from './star-pro.module.css';

export function CoachingEnquiry() {
  const {plan,setPlan}=useContext(PlanContext);
  const [prepared, setPrepared] = useState(false);
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const data = {
      club: String(form.get('club') ?? ''),
      contact: String(form.get('contact') ?? ''),
      email: String(form.get('email') ?? ''),
      team: String(form.get('team') ?? ''),
      format: String(form.get('format')) as CoachingEnquiryData['format'],
      venue: String(form.get('venue')) as CoachingEnquiryData['venue'],
      details: (plan ? plan.summary+'\n' : '') + String(form.get('details') ?? ''),
    };
    window.location.href = buildCoachingEnquiry(data);
    setPrepared(true);
  }
  return (
    <form className={styles.form} onSubmit={prepare}>
      <label>Club or team name<input name="club" required maxLength={120} autoComplete="organization"/></label>
      <label>Your name<input name="contact" required maxLength={100} autoComplete="name"/></label>
      <label>Contact email<input name="email" type="email" required maxLength={254} autoComplete="email"/></label>
      <label>Team / age group<input name="team" required maxLength={80} placeholder="e.g. U14"/></label>
      {plan&&<div><p>{plan.summary}</p><button type="button" data-option="" className={styles.secondary} onClick={()=>setPlan(null)}>Remove estimate</button></div>}
      <div key={plan?.summary??'general'} className={styles.formRow} hidden={!!plan} style={plan?{display:'none'}:undefined}>
        <label>Coaching format<select name="format" defaultValue={formats[plan?.recurring?1:0]}>{formats.map(format => <option key={format}>{format}</option>)}</select></label>
        <label>Venue preference<select name="venue" defaultValue={venues[plan?.away?1:0]}>{venues.map(venue => <option key={venue}>{venue}</option>)}</select></label>
      </div>
      <label>What would you like to work on? <span>(optional)</span><textarea name="details" rows={4} maxLength={800} placeholder="e.g. team shape, finishing or possession"/></label>
      <p className={styles.formNote}>Please do not include individual player names, health details or other sensitive information. This form opens your email app; nothing is sent automatically.</p>
      <button className={styles.primary} type="submit">Prepare enquiry email</button>
      {prepared && <p role="status">Your email draft has been requested. Review and send it in your email app, or email <a href="mailto:coachdmp7@gmail.com">coachdmp7@gmail.com</a> directly.</p>}
    </form>
  );
}
