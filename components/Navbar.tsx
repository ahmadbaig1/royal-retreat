'use client';
import { useEffect, useState } from 'react';

const links = [
  { label: 'Overview', href: '#overview' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Floor Plans', href: '#floor-plans' },
  { label: 'Location', href: '#location' },
  { label: 'About', href: '#about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      transition: 'background 0.4s, box-shadow 0.4s',
      background: scrolled ? 'rgba(9,16,15,0.95)' : 'transparent',
      boxShadow: scrolled ? '0 1px 0 rgba(255,255,255,0.06)' : 'none',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto', padding: '0 40px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 72,
      }}>
        <a href="#" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
          <img
            src="/images/logo-hdr.png"
            alt="KSMB The Royal Retreat"
            style={{
              height: 48, width: 'auto', display: 'block',
              mixBlendMode: 'screen',
              filter: 'brightness(1.05)',
            }}
          />
        </a>

        <div style={{ display: 'flex', alignItems: 'center', gap: 34 }}>
          {links.map(l => (
            <a key={l.href} href={l.href} style={{
              fontSize: 11, fontWeight: 600, letterSpacing: '0.12em',
              textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)',
              textDecoration: 'none', transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
            >{l.label}</a>
          ))}
          <a
            href="/brochure.pdf"
            download="Royal_Retreat_Brochure.pdf"
            style={{
              fontSize: 11, fontWeight: 600, letterSpacing: '0.12em',
              textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)',
              textDecoration: 'none', transition: 'color 0.2s',
              display: 'flex', alignItems: 'center', gap: 5,
            }}
            onMouseEnter={e => (e.currentTarget.style.color = '#c9a84c')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
          >
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" style={{ flexShrink: 0 }}>
              <path d="M6 1v7M3 6l3 3 3-3M1 10h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Brochure
          </a>
          <a href="#contact" className="btn-gold" style={{ padding: '10px 22px', fontSize: 11 }}>
            Enquire Now
          </a>
        </div>
      </div>
    </nav>
  );
}
