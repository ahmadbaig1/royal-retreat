'use client';
import { useEffect, useRef, useState } from 'react';

const TOTAL_FRAMES = 96;

export default function SkyGardenSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const framesRef  = useRef<HTMLImageElement[]>([]);
  const loadedRef  = useRef(0);
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const imgs: HTMLImageElement[] = [];
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `/frames-garden/frame_${String(i).padStart(3, '0')}.webp`;
      img.onload = () => {
        loadedRef.current++;
        if (loadedRef.current === 1) setReady(true); // show immediately after first frame
      };
      imgs.push(img);
    }
    framesRef.current = imgs;
  }, []);

  useEffect(() => {
    if (!ready) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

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

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(currentIdx);
    };

    const onScroll = () => {
      if (!sectionRef.current) return;
      const rect  = sectionRef.current.getBoundingClientRect();
      const total = sectionRef.current.offsetHeight - window.innerHeight;
      const p = Math.max(0, Math.min(1, -rect.top / total));
      setProgress(p);
      const idx = Math.min(TOTAL_FRAMES - 1, Math.floor(p * TOTAL_FRAMES));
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

  // Text: label fades in at start, caption changes at midpoint
  const labelOpacity  = Math.min(1, progress * 6);
  const captionIdx    = progress < 0.5 ? 0 : 1;
  const captionOpacity = Math.min(1, (progress < 0.5 ? progress * 8 : (1 - progress) * 6));

  const captions = [
    { tag: 'Sky Garden · 14th Floor', headline: 'A garden above\nthe city skyline.', body: 'Step onto the 14th floor Sky Garden — an aromatic zen retreat with reflexology paths, lush landscaping, and panoramic views of Lucknow.' },
    { tag: 'Rooftop Living', headline: 'Where Lucknow\nunfolds below you.', body: '20+ rooftop amenities await. From the jogging trail to the evening garden lit by lanterns — the terrace is a world unto itself.' },
  ];
  const cap = captions[captionIdx];

  return (
    <div ref={sectionRef} style={{ height: '500vh', position: 'relative' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden' }}>

        {/* Canvas */}
        <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />

        {/* Loading */}
        {!ready && (
          <div style={{ position: 'absolute', inset: 0, background: '#1a2744' }}>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Loading Sky Garden</div>
            </div>
          </div>
        )}

        {/* Dark scrim — heavier at bottom for text legibility */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.05) 50%, rgba(0,0,0,0.7) 100%)',
          pointerEvents: 'none',
        }} />

        {/* Top label */}
        <div style={{
          position: 'absolute', top: 90, left: '50%', transform: 'translateX(-50%)',
          opacity: labelOpacity, textAlign: 'center',
        }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.35)',
            borderRadius: 2, padding: '6px 16px',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#c9a84c', display: 'inline-block' }} />
            <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c' }}>
              The Royal Retreat · Shalimar OneWorld
            </span>
          </div>
        </div>

        {/* Caption overlay — bottom left */}
        <div style={{
          position: 'absolute', bottom: 64, left: 64,
          maxWidth: 480,
          opacity: captionOpacity,
          transform: `translateY(${(1 - captionOpacity) * 20}px)`,
          transition: 'opacity 0.4s ease, transform 0.4s ease',
        }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c', marginBottom: 12 }}>
            {cap.tag}
          </div>
          <h2 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 'clamp(28px, 4vw, 52px)', fontWeight: 700,
            color: '#fff', lineHeight: 1.1, marginBottom: 16,
            whiteSpace: 'pre-line',
          }}>{cap.headline}</h2>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 1.75 }}>{cap.body}</p>
        </div>

        {/* Progress bar */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          height: 2, background: 'rgba(255,255,255,0.1)',
        }}>
          <div style={{
            height: '100%', background: '#c9a84c',
            width: `${progress * 100}%`, transition: 'width 0.05s linear',
          }} />
        </div>
      </div>
    </div>
  );
}
