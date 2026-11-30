'use client';
import {useState, type FormEvent} from 'react';

const questions = [
  ['experience', 'Tell us about your experience coaching children.', 'Include the ages, setting and your responsibilities. Do not identify individual children.', 3000],
  ['interest', 'Why would you like to coach with STAR?', 'Tell us what interests you about supporting girls’ football development.', 2000],
  ['adaptation', 'How would you adapt a session for a player who is struggling or lacks confidence?', 'Describe your approach or give an anonymous example.', 2000],
  ['qualifications', 'What coaching qualifications or relevant training do you have?', 'You can write “None yet”. Include any qualifications you are working towards.', 2000],
  ['availability', 'When are you available to coach in Bridgwater?', 'Include days, times and when you could start.', 1500],
] as const;

export default function ApplicationForm() {
  const [state, setState] = useState<'idle'|'sending'|'success'|'error'>('idle');
  const [error, setError] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if(state === 'sending') return;
    const data = new FormData(event.currentTarget);
    setState('sending'); setError('');
    try {
      const response = await fetch('/api/coach-application', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({...Object.fromEntries(data), consent:data.get('consent') === 'on'}), signal:AbortSignal.timeout(25000)});
      const result = await response.json();
      if(!response.ok || result.ok !== true) throw new Error(result.error || 'We could not confirm receipt.');
      setState('success');
    } catch(e) {setError(e instanceof Error && e.name !== 'TimeoutError' ? e.message : 'We could not confirm receipt.'); setState('error');}
  }
  return <div className="careers-application" id="apply">
    <h3>Apply for this role</h3>
    <p>Complete the written application below. No CV is needed. All fields are required.</p>
    <p>Your answers will be emailed privately to STAR for recruitment. Please leave out children’s names, medical details and identity documents. <a href="/privacy">Read our privacy information</a>.</p>
    {state === 'success' ? <div role="status" className="careers-form-success"><strong>Application sent to STAR.</strong><p>Thank you for applying for Football Development Coach in Bridgwater. STAR will contact you using the details you supplied.</p></div> : <form onSubmit={submit}>
      <fieldset disabled={state === 'sending'}><legend className="careers-sr-only">Your application</legend>
        <div className="careers-form-grid">
          <label>Full name<input name="name" autoComplete="name" required minLength={2} maxLength={100}/></label>
          <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={200}/></label>
          <label>Phone number<input name="phone" type="tel" autoComplete="tel" required maxLength={40}/></label>
          <label>Town or area<input name="location" autoComplete="address-level2" required maxLength={120}/></label>
        </div>
        {questions.map(([name,label,hint,max]) => <label className="careers-answer" key={name}>{label}<span id={name+'-hint'}>{hint}</span><textarea name={name} required minLength={name==='qualifications'?2:20} maxLength={max} rows={4} aria-describedby={name+'-hint'}/></label>)}
        <div className="careers-trap" aria-hidden="true"><label>Leave empty<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
        <label className="careers-consent"><input name="consent" type="checkbox" required/><span>I confirm that these answers are accurate and agree to STAR using my details to assess this application and contact me about the role.</span></label>
        <button className="careers-button" type="submit">{state === 'sending' ? 'Sending application…' : 'Submit application'}</button>
      </fieldset>
      {state === 'error' && <div role="alert" className="careers-form-error"><strong>{error}</strong><p>Your answers are still here. You can retry or contact <a href="mailto:coachdmp7@gmail.com">coachdmp7@gmail.com</a> if the problem continues.</p></div>}
    </form>}
  </div>;
}
