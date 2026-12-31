"use client";

import {useEffect, useRef, useState, type ReactNode} from "react";

// Each current has two moving banks. Thin bands between them catch the light
// at different angles, like folds in the surface of poured metal.
function paint(canvas:HTMLCanvasElement, seconds:number, offset:number){
  const ctx=canvas.getContext("2d");
  if(!ctx) return;
  const w=canvas.width,h=canvas.height, t=seconds*.215+offset;
  const {sin,cos}=Math;
  ctx.clearRect(0,0,w,h);
  const n=88;
  const sections=Array.from({length:n+1},(_,i)=>{
    const u=i/n;
    const y=.55+.141*sin(u*6.25-t*.63)+.082*cos(u*9.6+t*.79)+.035*sin(15*u-t);
    const size=.044+.070*(1+cos(u*10.5-.81*t))+.035*sin(13*u-1.32*t);
    return {x:u*w,mid:h*y,depth:h*size*.84,eddy:h*(.08*sin(12*u-t*1.25)+.073*cos(u*4.7+t*.38))};
  });
  function edge(i:number,k:number,twist:number){
    const s=sections[i];
    // Ease the outer filaments back inside the canvas, even at a wave crest.
    const y=(s.mid+k*s.depth+twist*s.eddy)/h;
    if(y<.14)return h*(.02+.12*Math.exp((y-.14)/.12));
    if(y>.86)return h*(.98-.12*Math.exp((.86-y)/.12));
    return h*y;
  }
  // Oscillating stops model moving reflections without pixel filters or a video.
  function band(low:number,high:number,a:number,b:number,colours:string[],phase:number){
    if(!ctx)return;
    const grad=ctx.createLinearGradient(0,0,w,0);
    colours.forEach((c,i)=>{
      const p=i/(colours.length-1);
      grad.addColorStop(p+.076*sin(p*Math.PI)*sin(phase+p*5.3),c);
    });
    ctx.fillStyle=grad;
    ctx.beginPath();
    for(let i=0;i<=n;i++) ctx.lineTo(sections[i].x,edge(i,low,a));
    for(let i=n;i>=0;i--) ctx.lineTo(sections[i].x,edge(i,high,b));
    ctx.closePath();
    ctx.fill();
  }
  const gold=["#9b551e","#ffe89e","#bd752a","#713307","#f9d681","#fff6ce","#b36a1d","#efc163","#864410"];
  const light=["#ffe496","#fffbe6","#ffcf63","#cc7b26","#ffefb3","#fff6c5","#e99835","#ffefa4"];
  const shade=["#7a3b0d","#cb7922","#501a05","#a65c20","#5b2106","#cd8429","#713507"];
  const fine=(k:number,f:number,alpha:number)=>{
    if(!ctx)return;
    ctx.globalAlpha=alpha;
    band(k,k+.009,f,f+.045,light,t+f);
  };
  ctx.globalAlpha=.48;
  band(-1.22,-.9,-1.2,.58,shade,-t);
  band(.45,1.25,.27,1.12,gold,t+.84);
  fine(-1.42,-1.68,.69);
  fine(-1.31,-1.37,.45);
  fine(1.5,1.47,.83);
  ctx.globalAlpha=1;
  band(-.91,.92,.14,.41,shade,t);
  band(-.96,-.32,.14,.39,gold,t*.84);
  band(-.94,-.87,.14,.17,light,-t);
  band(-.38,.56,.38,.16,gold,2.9+t);
  band(-.35,-.25,.39,.37,light,t*1.2);
  band(.05,.51,.39,.23,shade,t*1.1);
  band(.59,.9,.2,.41,gold,-t*.81);
  band(.84,.93,.4,.41,light,1.8+t);
  fine(-.8,1.33,.8);
  fine(.25,-1.94,.8);
  fine(.58,-1.65,.42);
  ctx.globalAlpha=1;
}

export default function LiquidGold({children}:{children:ReactNode}){
  const root=useRef<HTMLDivElement>(null);
  const [motion,setMotion]=useState(false);
  const clock=useRef(0);
  useEffect(()=>{
    const preference=window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync=()=>setMotion(!preference.matches);
    sync();
    preference.addEventListener("change",sync);
    return ()=>preference.removeEventListener("change",sync);
  },[]);
  useEffect(()=>{
    const canvases=Array.from(root.current!.querySelectorAll<HTMLCanvasElement>(".pg-gold"));
    const visible=new Set<HTMLCanvasElement>();
    let frame=0,previous=0;
    const draw=(canvas:HTMLCanvasElement)=>paint(canvas,clock.current,canvases.indexOf(canvas)*2.7);
    const tick=(now:number)=>{
      if(now-previous>=1000/24){
        if(previous)clock.current+=Math.min(.1,(now-previous)/1000);
        previous=now;
        visible.forEach(draw);
      }
      frame=requestAnimationFrame(tick);
    };
    function sync(){
      if(motion&&!document.hidden&&visible.size){
        if(!frame)frame=requestAnimationFrame(tick);
      }else{
        cancelAnimationFrame(frame);frame=0;previous=0;
      }
    }
    const resize=new ResizeObserver(entries=>{
      for(const entry of entries){
        const canvas=entry.target as HTMLCanvasElement;
        const scale=Math.min(2,window.devicePixelRatio||1);
        canvas.width=Math.min(2800,Math.round(entry.contentRect.width*scale));
        canvas.height=Math.round(entry.contentRect.height*scale);
        draw(canvas);
      }
    });
    const view=new IntersectionObserver(entries=>{
      for(const entry of entries){
        const canvas=entry.target as HTMLCanvasElement;
        if(entry.isIntersecting){visible.add(canvas);draw(canvas)}
        else visible.delete(canvas);
      }
      sync();
    });
    canvases.forEach(canvas=>{resize.observe(canvas);view.observe(canvas)});
    document.addEventListener("visibilitychange",sync);
    return ()=>{
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange",sync);
      view.disconnect();
      resize.disconnect();
    };
  },[motion]);
  return <div className="pg" ref={root}>
    <button type="button" className="pg-motion" onClick={()=>setMotion(v=>!v)}
      aria-label={motion?"Pause liquid gold animation":"Play liquid gold animation"}>
      <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
        <path d={motion?"M2 1h3v10H2zM7 1h3v10H7z":"M2 0l9 6-9 6Z"}/>
      </svg><span>{motion?"Pause motion":"Play motion"}</span>
    </button>
    {children}
  </div>;
}
