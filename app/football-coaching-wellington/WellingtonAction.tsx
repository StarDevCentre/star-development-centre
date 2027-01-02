"use client";
import Link from "next/link";
import type {ReactNode} from "react";
export function WellingtonAction({href,children}:{href:string;children:ReactNode}){
 return <Link href={href} className="home-button home-button-red wn-action" onClick={()=>{if(typeof navigator.vibrate==="function"&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches)navigator.vibrate(18)}}>{children}<span aria-hidden="true">→</span></Link>;
}
