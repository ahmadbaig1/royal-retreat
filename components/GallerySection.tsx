'use client';
import { useState } from 'react';

const images = [
  { src: '/images/slider-1.webp', label: 'Aerial View — Dusk' },
  { src: '/images/slider-2.webp', label: 'Aerial View — Evening' },
  { src: '/images/gallery-1.webp', label: 'Exterior Overview' },
  { src: '/images/gallery-2.webp', label: 'Tower — Night' },
  { src: '/images/gallery-3.webp', label: 'Terraced Gardens' },
  { src: '/images/gallery-4.webp', label: 'Pool & Landscaping' },
];

export default function GallerySection() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="gallery" style={{ background: '#111827', padding: '100px 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px' }}>

        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div className="section-tag" style={{ color: '#c9a84c' }}>Gallery</div>
          <h2 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 'clamp(30px, 4vw, 50px)', fontWeight: 700, color: '#fff',
            lineHeight: 1.15,
          }}>
            Every angle,<br />
            <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>extraordinary.</em>
          </h2>
          <div className="divider-gold" style={{ margin: '20px auto' }} />
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 3 }}>
          {images.map((img, i) => (
            <div
              key={i}
              onClick={() => setActive(i)}
              style={{
                position: 'relative', aspectRatio: '16/10', overflow: 'hidden',
                cursor: 'pointer',
                gridColumn: i === 0 ? 'span 2' : 'span 1',
                gridRow: i === 0 ? 'span 1' : 'span 1',
              }}
            >
              <img
                src={img.src} alt={img.label}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.04)')}
                onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
              />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 50%)',
              }} />
              <div style={{
                position: 'absolute', bottom: 14, left: 16,
                fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.7)',
                letterSpacing: '0.12em', textTransform: 'uppercase',
              }}>{img.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {active !== null && (
        <div
          onClick={() => setActive(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 999,
            background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 40,
          }}
        >
          <div onClick={e => e.stopPropagation()} style={{ position: 'relative', maxWidth: 1100, width: '100%' }}>
            <img src={images[active].src} alt={images[active].label} style={{ width: '100%', borderRadius: 2 }} />
            <div style={{ position: 'absolute', bottom: -36, left: 0, fontSize: 12, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              {images[active].label}
            </div>
            <button onClick={() => setActive(null)} style={{
              position: 'absolute', top: -44, right: 0,
              background: 'none', border: 'none', color: '#fff',
              fontSize: 24, cursor: 'pointer', opacity: 0.6,
            }}>✕</button>
            {/* Prev / Next */}
            {active > 0 && (
              <button onClick={() => setActive(active - 1)} style={{
                position: 'absolute', left: -56, top: '50%', transform: 'translateY(-50%)',
                background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
                color: '#fff', width: 44, height: 44, borderRadius: '50%', fontSize: 18, cursor: 'pointer',
              }}>‹</button>
            )}
            {active < images.length - 1 && (
              <button onClick={() => setActive(active + 1)} style={{
                position: 'absolute', right: -56, top: '50%', transform: 'translateY(-50%)',
                background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
                color: '#fff', width: 44, height: 44, borderRadius: '50%', fontSize: 18, cursor: 'pointer',
              }}>›</button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
