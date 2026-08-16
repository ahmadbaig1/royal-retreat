'use client';
// Amenities Section

const amenities = [
  { icon: '🏊', title: 'Swimming Pool', desc: 'Temperature-controlled pool with a dedicated children\'s section' },
  { icon: '💪', title: 'Fitness Centre', desc: 'Fully equipped gym with premium Technogym equipment' },
  { icon: '🧘', title: 'Yoga & Meditation', desc: 'Dedicated studio for yoga, meditation, and wellness practices' },
  { icon: '🎾', title: 'Sports Courts', desc: 'Pickleball, badminton, and a cricket practice pitch' },
  { icon: '🌿', title: 'Zen Garden', desc: 'Aromatic zen garden with reflexology path and jogging trail' },
  { icon: '🏢', title: 'Business Lounge', desc: 'Professional co-working space with high-speed connectivity' },
  { icon: '🎉', title: 'Banquet Hall', desc: 'Multipurpose party and banquet hall for celebrations' },
  { icon: '🧒', title: 'Kids\' Zones', desc: 'Indoor kids\' zone and outdoor play area with safe equipment' },
  { icon: '🏡', title: 'Sky Garden', desc: 'Lush rooftop garden on the 14th floor with panoramic city views' },
  { icon: '⚡', title: 'EV Charging', desc: 'EV charging provisions at dedicated parking bays' },
  { icon: '🔒', title: '24×7 Security', desc: 'Multi-tier CCTV surveillance and smart access control' },
  { icon: '🎮', title: 'Entertainment Area', desc: 'Card room, indoor games, and community entertainment lounge' },
];

export default function AmenitiesSection() {
  return (
    <section id="amenities" style={{ background: '#09100f', padding: '100px 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="section-tag">World-Class Amenities</div>
          <h2 className="section-title">Every luxury,<br /><em style={{ fontStyle: 'italic', color: '#c9a84c' }}>curated for you.</em></h2>
          <div className="divider-gold" style={{ margin: '20px auto' }} />
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.55)', maxWidth: 560, margin: '0 auto', lineHeight: 1.7 }}>
            20+ world-class amenities designed to elevate every aspect of your lifestyle — from sunrise workouts to rooftop evenings.
          </p>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 2,
        }}>
          {amenities.map((a, i) => (
            <div key={i} className="amenity-card">
              <div style={{ fontSize: 28, marginBottom: 12 }}>{a.icon}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'rgba(255,255,255,0.92)', marginBottom: 6 }}>{a.title}</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{a.desc}</div>
            </div>
          ))}
        </div>

        {/* Bottom callout */}
        <div style={{
          marginTop: 48, padding: '32px 40px',
          background: '#1a2744', borderRadius: 3,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 24,
        }}>
          <div>
            <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 24, fontWeight: 700, color: '#fff' }}>
              20+ Rooftop Amenities
            </div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>
              Including a dedicated sky garden, jogging trail, and panoramic viewing deck
            </div>
          </div>
          <a href="#contact" className="btn-gold">Schedule a Site Visit</a>
        </div>
      </div>
    </section>
  );
}
