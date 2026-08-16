'use client';
import { useState } from 'react';

const plans = [
  { id: 'fp1', label: '3 BHK — Type A', src: '/images/floor-plan-1.webp', beds: 3, baths: 3, balcony: 2 },
  { id: 'fp2', label: '3 BHK — Type B', src: '/images/floor-plan-2.webp', beds: 3, baths: 3, balcony: 2 },
  { id: 'fp3', label: '4 BHK — Type A', src: '/images/floor-plan-3.webp', beds: 4, baths: 4, balcony: 3 },
  { id: 'fp4', label: '4 BHK — Type B', src: '/images/floor-plan-4.webp', beds: 4, baths: 4, balcony: 3 },
];

export default function FloorPlansSection() {
  const [active, setActive] = useState(0);
  const plan = plans[active];

  return (
    <section id="floor-plans" style={{ background: '#09100f', padding: '100px 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px' }}>

        <div style={{ marginBottom: 52 }}>
          <div className="section-tag">Floor Plans</div>
          <h2 className="section-title">
            Designed for how<br />
            <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>you live.</em>
          </h2>
          <div className="divider-gold" />
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.55)', maxWidth: 480, lineHeight: 1.8, marginTop: 4 }}>
            Premium 3 &amp; 4 BHK configurations with large balconies, double-height entrance lobbies, and VRF air conditioning throughout.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 48, alignItems: 'start' }}>

          {/* Left: tabs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {plans.map((p, i) => (
              <button
                key={p.id}
                onClick={() => setActive(i)}
                style={{
                  textAlign: 'left', padding: '18px 20px',
                  background: active === i ? 'rgba(201,168,76,0.12)' : 'rgba(255,255,255,0.04)',
                  border: active === i ? '1px solid rgba(201,168,76,0.35)' : '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 2, cursor: 'pointer', transition: 'all 0.2s',
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 700, color: active === i ? '#e2c97e' : 'rgba(255,255,255,0.85)', marginBottom: 4 }}>
                  {p.label}
                </div>
                <div style={{ fontSize: 11, color: active === i ? '#c9a84c' : 'rgba(255,255,255,0.40)', letterSpacing: '0.08em' }}>
                  {p.beds} Bed · {p.baths} Bath · {p.balcony} Balcon{p.balcony > 1 ? 'ies' : 'y'}
                </div>
              </button>
            ))}

            {/* Enquire callout */}
            <div style={{ marginTop: 16, padding: '20px', background: '#1a2744', borderRadius: 2 }}>
              <div style={{ fontSize: 12, color: '#c9a84c', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>Price on Request</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, marginBottom: 14 }}>
                Contact our sales team for carpet area details and payment plans.
              </div>
              <a href="#contact" className="btn-gold" style={{ fontSize: 11, padding: '10px 18px', display: 'block', textAlign: 'center' }}>
                Request Details
              </a>
            </div>

            {/* Brochure download */}
            <div style={{
              marginTop: 2, padding: '20px',
              background: 'rgba(201,168,76,0.06)',
              border: '1px solid rgba(201,168,76,0.2)',
              borderRadius: 2,
            }}>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', lineHeight: 1.6, marginBottom: 14 }}>
                Receive a digital copy of our brochure with full floor plans and pricing.
              </div>
              <a
                href="/brochure.pdf"
                download="Royal_Retreat_Brochure.pdf"
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  width: '100%', padding: '11px 18px',
                  background: 'transparent',
                  border: '1px solid rgba(201,168,76,0.5)',
                  borderRadius: 2, color: '#c9a84c',
                  fontSize: 11, fontWeight: 700, letterSpacing: '0.12em',
                  textTransform: 'uppercase', textDecoration: 'none',
                  transition: 'background 0.2s, border-color 0.2s',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(201,168,76,0.12)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,168,76,0.8)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,168,76,0.5)'; }}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M6 1v7M3 6l3 3 3-3M1 10h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Download Brochure
              </a>
            </div>
          </div>

          {/* Right: floor plan image */}
          <div>
            <div style={{
              background: '#0f1a18', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 3,
              padding: 32, display: 'flex', flexDirection: 'column', alignItems: 'center',
            }}>
              {/* Plan label */}
              <div style={{ alignSelf: 'flex-start', marginBottom: 20 }}>
                <div style={{ fontSize: 11, color: '#c9a84c', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 4 }}>
                  {plan.label}
                </div>
                <div style={{ display: 'flex', gap: 20 }}>
                  {[
                    { label: 'Bedrooms', val: plan.beds },
                    { label: 'Bathrooms', val: plan.baths },
                    { label: 'Balconies', val: plan.balcony },
                  ].map(s => (
                    <div key={s.label} style={{ textAlign: 'center' }}>
                      <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 22, fontWeight: 700, color: 'rgba(255,255,255,0.92)' }}>{s.val}</div>
                      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.42)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Image */}
              <img
                key={plan.id}
                src={plan.src}
                alt={plan.label}
                style={{ maxWidth: '100%', maxHeight: 520, objectFit: 'contain', borderRadius: 2 }}
              />

              <div style={{ marginTop: 16, fontSize: 11, color: 'rgba(255,255,255,0.30)', textAlign: 'center', lineHeight: 1.6 }}>
                Floor plan is for representational purposes only. Actual dimensions may vary slightly.
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
