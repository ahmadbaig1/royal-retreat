'use client';
import { useEffect, useRef, useState } from 'react';

const TOTAL_FRAMES = 56;

export default function Hero() {
  const sectionRef  = useRef<HTMLDivElement>(null);
  const canvasRef   = useRef<HTMLCanvasElement>(null);
  const framesRef   = useRef<HTMLImageElement[]>([]);
  const loadedRef   = useRef(0);
  const [ready, setReady] = useState(false);
  const [textProgress, setTextProgress] = useState(0);

  // Preload all frames
  useEffect(() => {
    const imgs: HTMLImageElement[] = [];
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `/frames-exterior/frame_${String(i).padStart(3, '0')}.webp`;
      img.onload = () => {
        loadedRef.current++;
        if (loadedRef.current === 1) setReady(true); // show immediately after first frame
      };
      imgs.push(img);
    }
    framesRef.current = imgs;
  }, []);

  // Draw correct frame on scroll
  useEffect(() => {
    if (!ready) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(currentIdx);
    };

    let currentIdx = 0;
    const drawFrame = (idx: number) => {
      let img = framesRef.current[idx];
      if (!img || img.naturalWidth === 0) {
        for (let d = 1; d <= idx; d++) {
          const prev = framesRef.current[idx - d];
          if (prev && prev.naturalWidth > 0) { img = prev; break; }
        }
      }
      if (!img || img.naturalWidth === 0) return;
      const { width: cw, height: ch } = canvas;
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth  * scale;
      const h = img.naturalHeight * scale;
      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    };

    const onScroll = () => {
      if (!sectionRef.current) return;
      const rect  = sectionRef.current.getBoundingClientRect();
      const total = sectionRef.current.offsetHeight - window.innerHeight;
      const scrolled = Math.max(0, -rect.top);
      const progress = Math.min(1, scrolled / total);
      setTextProgress(progress);
      const idx = Math.min(TOTAL_FRAMES - 1, Math.floor(progress * TOTAL_FRAMES));
      if (idx !== currentIdx) { currentIdx = idx; drawFrame(idx); }
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
    };
  }, [ready]);

  const headlineOpacity = Math.max(0, 1 - textProgress * 4);
  const statsOpacity    = Math.max(0, textProgress * 4 - 1.5);
  const statsY          = Math.max(0, 60 - textProgress * 300);

  return (
    <div ref={sectionRef} style={{ height: '400vh', position: 'relative' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden' }}>

        {/* ── Frame canvas ── */}
        <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />

        {/* Loading state */}
        {!ready && (
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(135deg, #1a2744 0%, #0d1728 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ width: 48, height: 2, background: '#c9a84c', margin: '0 auto 16px', animation: 'pulse 1.2s ease-in-out infinite' }} />
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Loading</div>
            </div>
            <style>{`@keyframes pulse { 0%,100%{opacity:0.3} 50%{opacity:1} }`}</style>
          </div>
        )}

        {/* Dark scrim */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(10,18,38,0.4) 0%, rgba(10,18,38,0.1) 40%, rgba(10,18,38,0.65) 100%)',
          pointerEvents: 'none',
        }} />

        {/* ── Phase 1: Headline (fades out) ── */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          textAlign: 'center', padding: '0 40px',
          opacity: headlineOpacity,
          transform: `translateY(${-textProgress * 50}px)`,
          pointerEvents: headlineOpacity < 0.05 ? 'none' : 'auto',
        }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.35)',
            borderRadius: 2, padding: '6px 16px', marginBottom: 28,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#c9a84c', display: 'inline-block' }} />
            <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c' }}>
              New Launch · Gomti Nagar Extension, Lucknow
            </span>
          </div>

          <h1 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 'clamp(52px, 8vw, 110px)', fontWeight: 700,
            color: '#fff', lineHeight: 1.0, letterSpacing: '-0.02em', marginBottom: 10,
          }}>The Royal</h1>
          <h1 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 'clamp(52px, 8vw, 110px)', fontWeight: 400,
            fontStyle: 'italic', color: '#c9a84c',
            lineHeight: 1.0, letterSpacing: '-0.02em', marginBottom: 28,
          }}>Retreat</h1>

          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.65)', marginBottom: 44, letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 500 }}>
            Premium 3 &amp; 4 BHK · Shalimar OneWorld · Lucknow
          </p>

          <div style={{ display: 'flex', gap: 16 }}>
            <a href="#contact" className="btn-gold">Enquire Now</a>
            <a href="#overview" className="btn-outline-white">View Project</a>
          </div>
        </div>

        {/* ── Phase 2: Stats bar rises up ── */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          display: 'flex', justifyContent: 'center',
          opacity: statsOpacity,
          transform: `translateY(${statsY}px)`,
          pointerEvents: statsOpacity < 0.1 ? 'none' : 'auto',
          padding: '0 40px 48px', gap: 2,
        }}>
          {[
            { num: '162', label: 'Luxury Apartments' },
            { num: '4',   label: 'Residential Blocks' },
            { num: 'S+18',label: 'Floors' },
            { num: '6',   label: 'Sky Villas' },
            { num: '2',   label: 'Grand Clubhouses' },
          ].map((s, i) => (
            <div key={i} style={{
              flex: 1, textAlign: 'center', padding: '24px 16px',
              background: 'rgba(10,18,38,0.55)', backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}>
              <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(26px, 3vw, 40px)', fontWeight: 700, color: '#c9a84c', lineHeight: 1 }}>{s.num}</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', marginTop: 6, letterSpacing: '0.12em', textTransform: 'uppercase' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll cue */}
        <div style={{
          position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
          opacity: Math.max(0, 1 - textProgress * 10),
        }}>
          <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>Scroll</span>
          <div style={{ width: 1, height: 36, background: 'linear-gradient(to bottom, rgba(201,168,76,0.6), transparent)' }} />
        </div>
      </div>
    </div>
  );
}
