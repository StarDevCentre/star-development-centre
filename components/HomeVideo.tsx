'use client';

import {useRef} from 'react';
import './home-video.css';

const film = '/video/how-star-works.mp4';

export default function HomeVideo() {
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);

  function open() {
    dialog.current!.showModal();
    const video = player.current!;
    video.src = film;
    // Native controls remain usable when a browser declines playback.
    void video.play().catch(() => {});
  }

  // Skip the withdrawn service in the existing film, including when seeking.
  function skipRetiredOffer() {
    const video = player.current;
    if (video && video.currentTime >= 214.75 && video.currentTime < 219.81) video.currentTime = 219.81;
  }

  function stop() {
    const video = player.current!;
    video.pause();
    video.removeAttribute('src');
    video.load();
  }

  return <>
    <button className="home-button star-video-trigger" type="button" aria-haspopup="dialog" onClick={open}>
      <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10.5" stroke="currentColor" strokeWidth="1.7" fill="none"/>
        <path fill="currentColor" d="M9.5 6.8 18 12l-8.5 5.2z"/>
      </svg>
      Watch how STAR works
      <small>4 min</small>
    </button>
    <dialog ref={dialog} className="star-film" aria-label="How STAR works" onClose={stop}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="star-film-bar">
        <strong>How STAR works</strong>
        <button type="button" onClick={() => void player.current?.requestFullscreen?.()}>Full screen</button>
        <button type="button" onClick={() => dialog.current?.close()} aria-label="Close video">×</button>
      </div>
      <video onTimeUpdate={skipRetiredOffer} onSeeking={skipRetiredOffer} ref={player} controls playsInline preload="none" aria-label="How STAR works">
        <track kind="captions" src="/video/how-star-works.vtt" srcLang="en" label="English"/>
      </video>
    </dialog>
  </>;
}
