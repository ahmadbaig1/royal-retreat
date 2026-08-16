'use client';

export default function StickyLogo() {
  return (
    <div style={{
      position: 'fixed',
      top: 80,
      left: 24,
      zIndex: 90,
      pointerEvents: 'none',
    }}>
      <img
        src="/images/logo-hdr-white.png"
        alt="KSMB The Royal Retreat"
        style={{ width: 220, height: 'auto', display: 'block' }}
      />
    </div>
  );
}
