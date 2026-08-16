'use client';

// Repurposed as a "strip" showing project highlights / RERA / key facts
export default function HighlightStrip() {
  const items = [
    'RERA Registered · UPRERAPRJ957933/10/2025',
    '75+ Years of Trust · KSMB Group',
    'Shalimar OneWorld Township · Gomti Nagar Extension',
    '500+ Projects Delivered Across India',
    'Launched 23rd January 2026',
    'Sky Garden on 14th Level',
    '20+ Rooftop Amenities',
    'EV Charging · Smart Security · VRF Air Conditioning',
  ];

  return (
    <div style={{
      background: '#1a2744', color: 'rgba(255,255,255,0.55)',
      padding: '14px 0', overflow: 'hidden', fontSize: 11,
      letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 600,
      borderTop: '1px solid rgba(201,168,76,0.2)',
      borderBottom: '1px solid rgba(201,168,76,0.2)',
    }}>
      <div style={{ display: 'flex', animation: 'scroll-left 40s linear infinite', width: 'max-content' }}>
        {[...items, ...items].map((item, i) => (
          <span key={i} style={{ whiteSpace: 'nowrap', paddingRight: 64, color: i % 2 === 0 ? 'rgba(255,255,255,0.5)' : '#c9a84c' }}>
            {item}
            <span style={{ marginLeft: 64, color: 'rgba(201,168,76,0.4)' }}>·</span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes scroll-left {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
