export function Plane() {
  return <svg viewBox="0 0 72 62" fill="none" aria-hidden="true" className="ff-plane">
    <path d="m4 26 65-22-21 53-16-14-12 10-2-18Z" fill="#fff" stroke="white" strokeWidth="5" strokeLinejoin="round"/>
    <path d="m4 26 65-22-21 53-16-14-12 10-2-18Z" fill="#06356e" stroke="#06356e" strokeWidth="2" strokeLinejoin="round"/>
    <path d="m4 26 65-22-51 31Z" fill="#67dcff"/>
    <path d="m18 35 51-31-44 33-5 16Z" fill="#1670cf"/>
    <path d="m25 37 44-33-21 53Z" fill="#00a9f3"/>
    <path d="m25 37 44-33-35 40Z" fill="#b4f1ff"/>
  </svg>;
}

export function Jet(){
  return <svg className="ff-jet" viewBox="0 0 164 100" fill="none" stroke="#062856" strokeWidth="3" strokeLinejoin="round" aria-hidden="true">
    <path fill="#52c7ff" d="M83 40 53 6h16l49 34"/>
    <path fill="#0755b6" d="M17 51 5 12h17l34 33"/>
    <path fill="#ffda56" stroke="none" d="m20 18 2 5 6 .4-4.5 3.4 2 5.5-5.5-3.1-5 3.1 1.7-5.5-4-3.4 5.4-.4Z"/>
    <path fill="#fff" d="M12 43h29q7 0 14-4 7-4 18-4h46q19 0 28 11c8 1 13 7 13 12q0 11-28 11H73Q34 69 12 49Z"/>
    <path fill="#009dec" stroke="none" d="M28 58h130q0 9-27 9H71Q50 67 28 58"/>
    <path d="M150 65H71Q52 65 37 61" stroke="#004ca4" strokeWidth="4"/>
    <path fill="#f83e54" d="m34 52-21-9H4l10 9Z"/>
    <path fill="#053567" stroke="none" d="M123 39h8q8 2 14 8l-16 2q-5 0-6-10"/>
    <path d="M55 49h61" strokeDasharray="5 6" strokeWidth="7"/>
    <path fill="#ebfcff" d="m98 57-32 36H46l18-36Z"/>
    <path fill="#159bed" stroke="none" d="M93 59 65 91H53l25-32Z"/>
    <path fill="#0761c8" d="M82 65h24v15H82l-6-2V67Z"/>
    <path d="M83 69h16" stroke="#6eddff"/>
    <ellipse cx="106" cy="72.5" rx="6" ry="8" fill="#ffda56"/>
    <ellipse cx="107" cy="72.5" rx="2.3" ry="4.5" fill="#072957" stroke="none"/>
  </svg>;
}

export function Wings(){
  return <svg className="ff-wings" viewBox="0 0 120 46" fill="currentColor" aria-hidden="true">
    <path d="M40 9H1l7 7h29zm-4 11H12l7 7h17zm1 11H23l7 7h12zM80 9h39l-7 7H83zm4 11h24l-7 7H84zm-1 11h14l-7 7H78z"/>
    <circle cx="60" cy="23" r="19.5" fill="#062753" stroke="currentColor" strokeWidth="3"/>
    <path d="m60 8 4 10 11 1-8 7 2 11-9-6-9 6 2-11-8-7 11-1Z"/>
  </svg>;
}
