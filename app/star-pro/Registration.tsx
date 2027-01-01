'use client';
import {useContext,useRef,useState,type CSSProperties,type FormEvent} from 'react';
import Link from 'next/link';
import {PlanContext,useDraft} from './Pricing';
import {groups,optional,shapes,validField} from './clubFields';
import {pulse} from './Motion';
import s from './star-pro.module.css';

const stages=['Club identity','Club contacts','Your team','Review application'];


export function Registration({preview}:{preview:boolean}){
 const {plan}=useContext(PlanContext);
 const {step,go,fields,save,colour,tint,badge,show,versions,setVersions,shape,pick}=useDraft();
 const [error,warn]=useState('');
 const [busy,wait]=useState(false);
 const [reading,read]=useState(false);
 const head=useRef<HTMLHeadingElement>(null);
 const key=useRef('');
 function move(n:number){
   warn('');go(n);
   requestAnimationFrame(()=>{head.current?.focus({preventScroll:true});head.current?.scrollIntoView({block:'start'})});
 }
 async function upload(file?:File){
   if(!file)return;
   read(true);warn('');show('');setVersions([]);
   try{
     if(file.size>3000000||!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error();
     const img=await createImageBitmap(file);
     const canvas=document.createElement('canvas');canvas.width=canvas.height=300;
     try{
       const ctx=canvas.getContext('2d')!;
       function render(fit:boolean){
         ctx.clearRect(0,0,300,300);
         ctx.save();
         ctx.beginPath();
         ctx.arc(150,150,150,0,2*Math.PI);
         ctx.clip();
         if(fit){ctx.fillStyle='#fff';ctx.fillRect(0,0,300,300)}
         const scale=fit?288/Math.hypot(img.width,img.height):300/Math.min(img.width,img.height);
         const w=img.width*scale,h=img.height*scale;
         ctx.drawImage(img,(300-w)/2,(300-h)/2,w,h);
         ctx.restore();
         return canvas.toDataURL('image/png');
       }
       const crops=[render(false),render(true)];
       setVersions(crops);show(crops[0]);
     }finally{img.close()}
   }catch{warn('Choose a valid PNG, JPG or WebP up to 3 MB.')}
   finally{read(false)}
 }
 async function next(e:FormEvent<HTMLFormElement>){
   e.preventDefault();if(busy||reading)return;
   const button=e.currentTarget.querySelector<HTMLButtonElement>('button[type=submit]')!;
   if(step<3){
     for(const name of groups[step]){
       if(!validField(name,(fields[name]||'').trim())){
         warn('Check '+name.toLowerCase()+'.');e.currentTarget.querySelector<HTMLInputElement>('[name="'+name+'"]')?.focus();pulse(button,'error');return;
       }
     }
     pulse(button,'option');move(step+1);return;
   }
   wait(true);warn('');
   try{
     if(!preview&&!key.current)key.current=crypto.randomUUID();
     if(!preview){
       const res=await fetch('/api/star-pro/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({fields,badge,shape,colour,estimate:plan?.summary||'',consent:true,id:key.current})});
       if(!res.ok||!(await res.json()).ok)throw Error();
     }
     move(4);requestAnimationFrame(()=>{if(head.current)pulse(head.current,'draft')});
   }catch{warn('Submission could not be confirmed. Please retry or contact STAR.');pulse(button,'error')}
   finally{wait(false)}
 }
 const name=fields['Club name']||'Your club';
 const lines=shape.includes('/')?[]:[1,...shape.split('-').map(Number)];
 return <section className={s.section} id="register" style={{'--club':colour} as CSSProperties}>
   <p className={s.eyebrow}>STAR PRO / CLUB REGISTRATION</p>
   <h1 tabIndex={-1} ref={head} className={s.regTitle}>{step===4?'Welcome, '+name:stages[step]}</h1>
   <div className={s.reg}>
    <aside>
      <div className={s.crest} key={badge}>{badge?<img src={badge} alt="Club badge"/>:<strong>{name.slice(0,3).toUpperCase()}</strong>}</div>
      <h3>{name}</h3><p>{fields['Team name']||'STAR PRO'} · {fields['Age group']||'Women & girls'}</p>
      {step>=3&&lines.length>0&&<div className={s.pitch} key={shape} aria-label={'Formation '+shape}>{lines.map((n,i)=><div key={i}>{Array.from({length:n},(_,j)=><i key={j} style={{animationDelay:(i*60+j*35)+'ms'}}/>)}</div>)}</div>}
      {step<4&&<p>{plan?.summary||'You can apply without choosing a package.'} <Link href="/star-pro/pricing">View pricing</Link></p>}
    </aside>
    {step===4?<article className={s.form}><h3>{preview?'Preview complete':'Application submitted'}</h3><p>{preview?'Nothing was sent or saved. On the live site, STAR will review your application before inviting you to the partner portal.':'STAR will review your club details and contact you about portal access. Coaching dates still need to be agreed.'}</p>{preview&&<button className={s.secondary} data-option="" onClick={()=>move(0)}>Return to application</button>}</article>:
    <form className={s.form} onSubmit={next} data-registration="">
     <div>Step {step+1} of 4 · {stages[step]}</div>
     <div className={s.track}><i style={{width:(step+1)*25+'%'}}/></div>
     {preview&&<small>Preview only. Use sample details. Nothing will be submitted.</small>}
     <div key={step} className={s.slide}>
      {step<3?<><p className={s.formNote}>{['For women’s and girls’ teams aged 7+. STAR reviews each application before inviting clubs to the portal.','Use adult club contacts only.','Add your first team. Leave out individual player details.'][step]}</p>
      <div className={s.inputs}>{groups[step].map(n=><label key={n}>{n}{optional.includes(n)?' (optional)':''}
       <input name={n} type={n.includes('email')?'email':n.includes('phone')?'tel':'text'} maxLength={240} required={!optional.includes(n)} value={fields[n]||''} onChange={e=>{save({...fields,[n]:e.target.value});warn('')}}/>
      </label>)}</div>
      {step===0&&<>
       <label>Club badge (optional, up to 3 MB)<input type="file" accept="image/png,image/jpeg,image/webp" disabled={reading} onChange={e=>{upload(e.target.files?.[0]);e.target.value=''}}/></label>
       {badge&&<div className={s.actions}>
         {['Fill circle','Fit whole logo'].map((label,i)=><button key={label} type="button" data-option="" className={badge===versions[i]?s.primary:s.secondary} aria-pressed={badge===versions[i]} onClick={()=>show(versions[i])}>{label}</button>)}
         <button type="button" data-option="" className={s.secondary} onClick={()=>{show('');setVersions([])}}>Remove badge</button>
       </div>}
       <label>Club colour · {colour}<input type="color" value={colour} onChange={e=>tint(e.target.value)}/></label>
      </>}
      {step===2&&<>{step===2&&lines.length>0&&<div className={s.pitch} key={shape} aria-label={'Formation '+shape}>{lines.map((n,i)=><div key={i}>{Array.from({length:n},(_,j)=><i key={j} style={{animationDelay:(i*60+j*35)+'ms'}}/>)}</div>)}</div>}<strong>Preferred formation · {shape}</strong><div className={s.actions}>{shapes.map(v=><button type="button" data-option="" key={v} className={shape===v?s.primary:s.secondary} aria-pressed={shape===v} onClick={()=>pick(v)}>{v}</button>)}</div></>}
      </>:<>
       {groups.map((group,i)=><div key={i}><button type="button" disabled={busy} className={s.secondary} data-option="" onClick={()=>{key.current='';move(i)}}>Edit {stages[i].toLowerCase()}</button>
       <dl>{group.map(n=><div key={n}><dt>{n}</dt><dd>{fields[n]||'—'}</dd></div>)}</dl></div>)}
       <b>Formation · {shape}</b>
       <label className={s.confirm}><input type="checkbox" required/>I’m authorised to apply for this club and share these details with STAR for review and follow-up.</label>
       <a href="/privacy" target="_blank" rel="noopener">Privacy notice</a>
      </>}
     </div>
     {error&&<p role="alert">{error}</p>}
     <div className={s.actions}>{step>0&&<button type="button" className={s.secondary} data-option="" disabled={busy} onClick={()=>{key.current='';move(step-1)}}>Back</button>}
     <button type="submit" className={s.primary} disabled={reading||busy}>{busy?'Submitting…':step<3?'Continue →':preview?'Complete preview':'Submit application'}</button></div>
    </form>}
   </div>
 </section>
}