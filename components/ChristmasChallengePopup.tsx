"use client";

import {useCallback,useEffect,useRef,useState} from "react";
import styles from "./ChristmasChallengePopup.module.css";

const CLOSES_AT = Date.parse("2027-01-04T00:00:00Z");
const SEEN = "star-christmas-challenge-seen-2026";

export default function ChristmasChallengePopup(){
  const dialog = useRef<HTMLDialogElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const [available,setAvailable] = useState(false);
  const [open,setOpen] = useState(false);

  const show = useCallback(() => {
    if(Date.now()>=CLOSES_AT || !dialog.current || dialog.current.open)return;
    dialog.current.showModal();
    setOpen(true);
    try{sessionStorage.setItem(SEEN,"1")}catch{}
  },[]);

  const dismiss = useCallback(() => {
    if(dialog.current?.open)dialog.current.close();
  },[]);

  useEffect(()=>{
    let mounted = true;
    let autoOpen:ReturnType<typeof setTimeout>|undefined;
    if(Date.now()>=CLOSES_AT)return;
    (async()=>{
      try{
        const response = await fetch("/api/christmas-challenge/status",{cache:"no-store"});
        const data = await response.json();
        if(!mounted || !response.ok || !data.enabled)return;
        setAvailable(true);
        let seen=false;
        try{seen=sessionStorage.getItem(SEEN)==="1"}catch{}
        if(!seen)autoOpen=setTimeout(show,1200);
      }catch{}
    })();
    const closeTimer=setTimeout(()=>{
      dismiss();setAvailable(false);
    },Math.max(0,CLOSES_AT-Date.now()));
    return()=>{mounted=false;clearTimeout(autoOpen);clearTimeout(closeTimer)};
  },[show,dismiss]);

  if(!available)return null;
  return <>
    <button ref={launcher} type="button" className={styles.launcher} onClick={show}>
      <span aria-hidden="true">🎄</span> Play the Christmas Challenge
    </button>
    <dialog ref={dialog} className={styles.modal} aria-labelledby="christmas-popup-title" onClose={()=>{setOpen(false);launcher.current?.focus()}} onClick={event=>{if(event.target===dialog.current)dismiss()}}>
      <div className={styles.bar}>
        <h2 id="christmas-popup-title">STAR Christmas Challenge</h2>
        <button type="button" className={styles.close} onClick={dismiss} aria-label="Close Christmas challenge">✕</button>
      </div>
      {open&&<iframe src="/christmas-challenge.html" title="STAR Christmas Challenge game" className={styles.frame}/>}
    </dialog>
  </>;
}
