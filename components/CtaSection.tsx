'use client';
// Location Section

const landmarks = [
  { name: 'Ekana Cricket Stadium & Phoenix Palassio', time: '4 min', dir: 'Drive' },
  { name: 'Shaheed Path', time: '2 min', dir: 'Drive' },
  { name: 'Jaipuriya School', time: '2 min', dir: 'Drive' },
  { name: 'Janeshwar Mishra Park', time: '6 min', dir: 'Drive' },
  { name: 'Lulu Mall', time: '7 min', dir: 'Drive' },
  { name: 'Medanta Hospital', time: '7 min', dir: 'Drive' },
  { name: 'Ayodhya Road', time: '15 min', dir: 'Drive' },
  { name: 'Lucknow Airport', time: '20 min', dir: 'Drive' },
  { name: 'Hazratganj', time: '25 min', dir: 'Drive' },
  { name: 'Charbagh Railway Station', time: '30 min', dir: 'Drive' },
];

export default function LocationSection() {
  return (
    <section id="location" style={{ background: '#09100f', padding: '100px 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>

          {/* Left: text + landmarks */}
          <div>
            <div className="section-tag">Prime Location</div>
            <h2 className="section-title" style={{ marginBottom: 8 }}>
              At the heart of<br />
              <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>Lucknow's finest.</em>
            </h2>
            <div className="divider-gold" />
            <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.55)', lineHeight: 1.8, marginBottom: 40, maxWidth: 420 }}>
              Situated off Amar Shaheed Path inside Shalimar OneWorld Township, Gomti Nagar Extension — Lucknow's fastest-growing premium residential corridor.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {landmarks.map((l, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '14px 20px',
                  background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 2,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#c9a84c', flexShrink: 0 }} />
                    <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.85)', fontWeight: 500 }}>{l.name}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                    <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.40)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{l.dir}</span>
                    <span style={{
                      fontSize: 12, fontWeight: 700, color: '#c9a84c',
                      background: 'rgba(201,168,76,0.10)', border: '1px solid rgba(201,168,76,0.20)',
                      borderRadius: 2, padding: '3px 10px',
                    }}>{l.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: real map image */}
          <div style={{
            borderRadius: 4, overflow: 'hidden',
            height: 560, position: 'relative',
            boxShadow: '0 24px 60px rgba(0,0,0,0.40)',
            border: '1px solid rgba(255,255,255,0.07)',
          }}>
            <img
              src="/images/map.webp"
              alt="The Royal Retreat Location Map"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
            />
            <div style={{
              position: 'absolute', bottom: 20, left: 20,
              background: 'rgba(9,16,15,0.90)', backdropFilter: 'blur(8px)',
              borderRadius: 2, padding: '10px 16px',
              fontSize: 11, fontWeight: 600, color: '#fff',
              letterSpacing: '0.08em', textTransform: 'uppercase',
              border: '1px solid rgba(201,168,76,0.3)',
            }}>
              <span style={{ color: '#c9a84c' }}>●</span> &nbsp;GH-07, Shalimar OneWorld · Gomti Nagar Extension
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
