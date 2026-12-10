import Link from 'next/link';

export const metadata = { title: 'Nova’s voice · Sineád', robots: { index: false, follow: false } };

export default function NovaVoices() {
  return (
    <main style={{ maxWidth: 760, margin: 'auto', padding: '40px 20px 70px', color: '#081c3a' }}>
      <p style={{ fontWeight: 800, letterSpacing: 2, color: '#9b6b1f' }}>MEET NOVA</p>
      <h1 style={{ fontSize: 'clamp(40px,7vw,70px)', lineHeight: 1.1 }}>Sineád is Nova’s voice.</h1>
      <p style={{ fontSize: 18, lineHeight: 1.7 }}>Hear Nova’s welcome in Sineád’s Irish voice. She guides families through signup and the Player Space tour.</p>
      <section aria-label="Sineád voice sample" style={{ border: '1px solid #cda850', borderRadius: 16, padding: 24, background: '#fffdf7', margin: '30px 0' }}>
        <h2 style={{ fontSize: 32, margin: '0 0 14px' }}>Meet Nova</h2>
        <audio controls preload="metadata" aria-label="Listen to Nova’s welcome in Sineád’s voice" src="/nova/audio/sinead-v1/583d6974.mp3" style={{ width: '100%' }} />
        <p style={{ fontSize: 16, lineHeight: 1.7 }}>“Hi, I’m Nova. Welcome to STAR! I’ll help you and your daughter take your first step together. We’ll start with you. What’s your name?”</p>
        <p style={{ fontSize: 14, lineHeight: 1.6 }}>AI narration using ElevenLabs’ Sineád voice.</p>
      </section>
      <Link href="/onboarding/preview" style={{ display: 'inline-block', padding: '15px 22px', background: '#081c3a', color: '#fff', borderRadius: 8, fontWeight: 800 }}>Try Nova’s journey</Link>
    </main>
  );
}
