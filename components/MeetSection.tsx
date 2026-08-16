'use client';
// Repurposed as Overview Section with Apple-style scroll-pinned feature reveal
import { useEffect, useRef, useState } from 'react';

const features = [
  {
    tag: 'The Project',
    title: 'A new benchmark\nin luxury living.',
    body: '162 premium apartments across 4 residential blocks, rising S+18 floors above Gomti Nagar Extension — Lucknow\'s most coveted address. Every detail has been designed for those who expect the extraordinary.',
    highlight: '162 Luxury Apartments',
  },
  {
    tag: 'Sky Villas',
    title: 'Six residences\nabove the clouds.',
    body: 'At the crown of The Royal Retreat, 6 exclusive Sky Villas offer panoramic views of Lucknow\'s skyline. Double-height ceilings, wraparound terraces, and premium VRF air conditioning throughout.',
    highlight: '6 Sky Villas',
  },
  {
    tag: 'Sky Garden',
    title: 'Your garden\non the 14th floor.',
    body: 'A lush Sky Garden at the 14th level provides a private sanctuary above the city. Aromatic zen gardens, jogging trails, reflexology paths — all within your building.',
    highlight: '14th Floor',
  },
  {
    tag: 'Clubhouses',
    title: 'Two grand\nclubhouses await.',
    body: 'Two thoughtfully designed grand clubhouses anchor the community. Banquet hall, business lounge, indoor kids\' zone, entertainment area, yoga studio — every lifestyle need, curated.',
    highlight: '2 Grand Clubhouses',
  },
];

function FeatureBlock({ f, active }: { f: typeof features[0]; active: boolean }) {
  return (
    <div style={{
      opacity: active ? 1 : 0,
      transform: active ? 'translateY(0)' : 'translateY(20px)',
      transition: 'opacity 0.5s ease, transform 0.5s ease',
      position: 'absolute', top: 0, left: 0, right: 0,
      pointerEvents: active ? 'auto' : 'none',
    }}>
      <div className="section-tag">{f.tag}</div>
      <h2 className="section-title" style={{ whiteSpace: 'pre-line', marginBottom: 20 }}>{f.title}</h2>
      <div className="divider-gold" />
      <p style={{ fontSize: 16, lineHeight: 1.8, color: 'rgba(255,255,255,0.60)', marginBottom: 32, maxWidth: 440 }}>{f.body}</p>
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 12,
        background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)', borderRadius: 2, padding: '12px 20px',
      }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#c9a84c' }} />
        <span style={{ fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.92)', letterSpacing: '0.05em' }}>{f.highlight}</span>
      </div>
    </div>
  );
}

export default function OverviewSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const total = sectionRef.current.offsetHeight - window.innerHeight;
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / total));
      setActiveIdx(Math.min(features.length - 1, Math.floor(progress * features.length)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const progress = activeIdx / (features.length - 1);

  return (
    <section id="overview" ref={sectionRef} style={{ height: `${features.length * 100}vh`, position: 'relative' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', background: '#09100f' }}>
        <div style={{
          maxWidth: 1200, margin: '0 auto', padding: '0 40px',
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80,
          height: '100%', alignItems: 'center',
        }}>

          {/* Left: rotating text */}
          <div style={{ position: 'relative', minHeight: 380 }}>
            {features.map((f, i) => (
              <FeatureBlock key={i} f={f} active={activeIdx === i} />
            ))}

            {/* Progress dots */}
            <div style={{ position: 'absolute', bottom: -60, left: 0, display: 'flex', gap: 8 }}>
              {features.map((_, i) => (
                <div key={i} style={{
                  width: i === activeIdx ? 28 : 6, height: 6,
                  borderRadius: 9999, background: i === activeIdx ? '#c9a84c' : 'rgba(255,255,255,0.15)',
                  transition: 'all 0.4s ease',
                }} />
              ))}
            </div>
          </div>

          {/* Right: animated building card */}
          <div style={{ position: 'relative' }}>
            {/* Main card */}
            <div style={{
              borderRadius: 4, overflow: 'hidden',
              background: `linear-gradient(${135 + progress * 45}deg, #1a2744 0%, #2e4a7a ${40 + progress * 20}%, #1a3560 100%)`,
              height: 520,
              transition: 'background 0.6s ease',
              position: 'relative',
              boxShadow: '0 40px 80px rgba(26,39,68,0.25)',
            }}>
              {/* Window grid */}
              <div style={{ padding: '40px 32px', display: 'flex', flexDirection: 'column', gap: 8, height: '100%' }}>
                {Array.from({ length: 12 }).map((_, row) => (
                  <div key={row} style={{ display: 'flex', gap: 8 }}>
                    {Array.from({ length: 6 }).map((_, col) => {
                      const lit = (row + col + activeIdx) % 3 !== 0;
                      return (
                        <div key={col} style={{
                          flex: 1, height: 22, borderRadius: 1,
                          background: lit ? `rgba(255,210,80,${0.15 + (row / 12) * 0.25})` : 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(201,168,76,0.12)',
                          transition: 'background 0.5s ease',
                        }} />
                      );
                    })}
                  </div>
                ))}
              </div>

              {/* Overlay label */}
              <div style={{
                position: 'absolute', bottom: 24, left: 24, right: 24,
                background: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 3, padding: '16px 20px',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <div>
                  <div style={{ fontSize: 11, color: '#c9a84c', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 700 }}>The Royal Retreat</div>
                  <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>Shalimar OneWorld · Lucknow</div>
                </div>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#c9a84c', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ color: '#fff', fontSize: 16, fontWeight: 700 }}>↗</span>
                </div>
              </div>
            </div>

            {/* Floating accent card */}
            <div style={{
              position: 'absolute', top: -24, right: -24,
              background: '#c9a84c', color: '#fff', borderRadius: 3,
              padding: '16px 20px', textAlign: 'center',
              boxShadow: '0 16px 40px rgba(201,168,76,0.4)',
            }}>
              <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 28, fontWeight: 700, lineHeight: 1 }}>S+18</div>
              <div style={{ fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', marginTop: 4, opacity: 0.85 }}>Floors</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
