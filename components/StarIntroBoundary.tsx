'use client';

import {useCallback, useEffect, useRef, useState, type ReactNode} from 'react';
import {unlockNovaAudio} from './useNovaSpeech';

const SEEN_KEY = 'star-cinematic-intro-v4';
type IntroControls = {complete: () => void; reducedMotion: boolean};

/** Keep Nova unmounted until the opening film has completed or been skipped. */
export function StarIntroBoundary({children, intro, forceReplay = false, enabled = true}: {
  children: ReactNode;
  intro: (controls: IntroControls) => ReactNode;
  forceReplay?: boolean;
  enabled?: boolean;
}) {
  const [phase, setPhase] = useState<'checking' | 'intro' | 'journey'>(enabled ? 'checking' : 'journey');
  const [reducedMotion, setReducedMotion] = useState(false);
  const completed = useRef(false);
  const journey = useRef<HTMLDivElement>(null);
  const shouldFocus = useRef(false);

  useEffect(() => {
    if (!enabled) {setPhase('journey'); return;}
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(preference.matches);
    let seen = false;
    try {seen = window.sessionStorage.getItem(SEEN_KEY) === 'seen';} catch {}
    setPhase(!forceReplay && seen ? 'journey' : 'intro');
    const update = () => setReducedMotion(preference.matches);
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, [enabled, forceReplay]);

  const complete = useCallback(() => {
    if (completed.current) return;
    completed.current = true;
    shouldFocus.current = true;
    try {window.sessionStorage.setItem(SEEN_KEY, 'seen');} catch {}
    setPhase('journey');
  }, []);

  useEffect(() => {
    if (phase !== 'intro') return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const escape = (event: KeyboardEvent) => {if (event.key === 'Escape') complete();};
    window.addEventListener('keydown', escape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', escape);
    };
  }, [phase, complete]);

  useEffect(() => {
    if (phase !== 'journey' || !shouldFocus.current) return;
    const root = journey.current;
    if (!root) return;
    // Account checks can finish after the film. Wait for the actual screen
    // instead of losing the focus request on its temporary loading message.
    const focusJourney = () => {
      if (!shouldFocus.current) return true;
      const target = root.querySelector<HTMLElement>('.journey-question')
        ?? root.querySelector<HTMLElement>('h1, h2, input, button');
      if (!target) return false;
      shouldFocus.current = false;
      if (!target.matches('input, button, [tabindex]')) target.tabIndex = -1;
      target.focus({preventScroll: true});
      (target.closest<HTMLElement>('.journey-conversation') ?? target).scrollIntoView({block: 'start', behavior: 'auto'});
      return true;
    };
    if (focusJourney()) return;
    const observer = new MutationObserver(() => {if (focusJourney()) observer.disconnect();});
    observer.observe(root, {childList: true, subtree: true});
    return () => observer.disconnect();
  }, [phase]);

  if (phase === 'checking') return <div role="status" aria-label="Opening your STAR journey" style={{minHeight:'100svh', background:'#030a17'}} />;
  if (phase === 'intro') return <div onPointerDownCapture={unlockNovaAudio} onKeyDownCapture={unlockNovaAudio}>{intro({complete, reducedMotion})}</div>;
  return <div ref={journey}>{children}</div>;
}
