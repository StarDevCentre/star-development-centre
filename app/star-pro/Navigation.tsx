'use client';
import Link from 'next/link';
import {usePathname,useRouter} from 'next/navigation';
import {useEffect} from 'react';
import s from './star-pro.module.css';

const links=[['','Home'],['/coaching','Coaching'],['/pricing','Pricing'],['/register','Register'],['/contact','Contact']];
export function Navigation({footer=false}:{footer?:boolean}){
 const path=usePathname();
 const router=useRouter();
 useEffect(()=>{
   if(footer||path!=='/star-pro')return;
   function redirect(){
     const target:Record<string,string>={'#pricing':'pricing','#enquire':'contact','#register':'register','#services-heading':'coaching'};
     const route=target[window.location.hash];
     if(route)router.replace('/star-pro/'+route);
   }
   redirect();window.addEventListener('hashchange',redirect);
   return ()=>window.removeEventListener('hashchange',redirect);
 },[path,footer,router]);
 const index=<nav aria-label={footer?'STAR Pro site index':'STAR Pro'}>{links.map(([suffix,name])=><Link key={suffix} href={'/star-pro'+suffix} aria-current={path==='/star-pro'+suffix?'page':undefined}>{name}</Link>)}</nav>;
 if(footer)return <footer className={s.bottom}><div><b>STAR PRO / SITE INDEX</b>{index}<a href="/privacy">Privacy</a><a href="/">STAR Development Centre ↗</a></div></footer>;
 return <header className={s.top}><div><Link href="/star-pro" className={s.brand} aria-label="STAR Pro"><svg aria-hidden="true" viewBox="0 0 60 52" width="54"><path fill="currentColor" d="M34 1l5 18h21L29 42l7-15H5L0 19h22zM22 31h7L9 52zM42 36l8 16-15-11z"/></svg> STAR <span>PRO</span></Link>{index}<Link className={s.secondary} href="/star-pro/dashboard" aria-current={path.startsWith("/star-pro/dashboard")?"page":undefined}>Club dashboard ↗</Link></div></header>
}
