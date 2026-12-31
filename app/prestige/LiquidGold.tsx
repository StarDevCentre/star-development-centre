"use client";

import {useEffect, useState, type ReactNode} from "react";

export default function LiquidGold({children}:{children:ReactNode}){
  // The first paint is still. Both the device preference and the pause button
  // freeze the current frame, so resuming never jumps back to the start.
  const [motion,setMotion]=useState(false);
  useEffect(()=>{
    const preference=window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync=()=>setMotion(!preference.matches);
    sync();
    preference.addEventListener("change",sync);
    return ()=>preference.removeEventListener("change",sync);
  },[]);
  return <div className="pg" data-motion={motion}>
    <div className="pg-atmosphere" aria-hidden="true">
      <div className="pg-mahogany">
        <span className="pg-mist"/><span className="pg-mist"/><span className="pg-mist"/>
      </div>
    </div>
    <button type="button" className="pg-motion" onClick={()=>setMotion(v=>!v)}
      aria-label={motion?"Pause gold shimmer":"Play gold shimmer"}>
      <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
        <path d={motion?"M2 1h3v10H2zM7 1h3v10H7z":"M2 0l9 6-9 6Z"}/>
      </svg><span>{motion?"Pause motion":"Play motion"}</span>
    </button>
    {children}
  </div>;
}
