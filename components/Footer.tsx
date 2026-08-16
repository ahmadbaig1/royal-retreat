'use client';

export default function Footer() {
  const cols = [
    {
      title: 'The Royal Retreat',
      items: ['Overview', 'Floor Plans', 'Amenities', 'Sky Villas', 'Gallery'],
    },
    {
      title: 'Location',
      items: ['Gomti Nagar Extension', 'Shalimar OneWorld', 'Connectivity', 'Map'],
    },
    {
      title: 'KSMB Group',
      items: ['About Us', 'Portfolio', 'Infrastructure', 'Real Estate', 'Contact'],
    },
  ];

  return (
    <footer style={{ background: '#111827', padding: '64px 0 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, paddingBottom: 48, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{ width: 36, height: 36, borderRadius: 2, background: '#1a2744', border: '1px solid rgba(201,168,76,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: '#c9a84c', fontWeight: 900, fontSize: 14 }}>K</span>
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#fff', letterSpacing: '0.08em' }}>KSMB Group</div>
                <div style={{ fontSize: 9, color: '#c9a84c', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Building Trust Since 1948</div>
              </div>
            </div>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)', lineHeight: 1.8, maxWidth: 280, marginBottom: 20 }}>
              3rd Floor, 38/22, Payagpur Towers,<br />
              Mira Bai Marg, Hazratganj,<br />
              Lucknow – 226001, Uttar Pradesh
            </p>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', lineHeight: 1.8 }}>
              <div>📞 +91 9044441265</div>
              <div>✉️ info@ksmb.in</div>
              <div>✉️ sales@ksmb.in</div>
            </div>
          </div>

          {/* Link columns */}
          {cols.map(col => (
            <div key={col.title}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a84c', marginBottom: 16 }}>{col.title}</div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {col.items.map(item => (
                  <li key={item}>
                    <a href="#" style={{ fontSize: 13, color: 'rgba(255,255,255,0.38)', textDecoration: 'none', transition: 'color 0.2s' }}
                      onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.75)')}
                      onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.38)')}>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{ padding: '20px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.22)', lineHeight: 1.6 }}>
            © 2026 Z.M. Enterprises Pvt. Ltd. (KSMB Group). All rights reserved.
            &nbsp;·&nbsp; RERA: UPRERAPRJ957933/10/2025
          </div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.22)' }}>
            This is a marketing communication. All images are for representational purposes only.
          </div>
        </div>
      </div>
    </footer>
  );
}
