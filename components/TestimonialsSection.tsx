'use client';
import { useState } from 'react';

export default function AboutAndContact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', interest: '3 BHK Apartment', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '',
          subject: `Royal Retreat Enquiry — ${form.interest}`,
          from_name: form.name,
          name: form.name,
          phone: form.phone,
          email: form.email,
          interest: form.interest,
          message: form.message || '—',
        }),
      });
      const data = await res.json();
      setStatus(data.success ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  };

  const stats = [
    { num: '75+', label: 'Years of Legacy' },
    { num: '500+', label: 'Projects Delivered' },
    { num: '30', label: 'Cities Covered' },
    { num: '7', label: 'Major States' },
  ];

  return (
    <>
      {/* ── About Section ─────────────────────────────── */}
      <section id="about" style={{ background: '#1a2744', padding: '100px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>

            <div>
              <div className="section-tag" style={{ color: '#c9a84c' }}>The Builder</div>
              <h2 style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 'clamp(30px, 4vw, 50px)',
                fontWeight: 700, color: '#fff', lineHeight: 1.15, marginBottom: 8,
              }}>
                Building trust<br />
                <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>since 1948.</em>
              </h2>
              <div className="divider-gold" />
              <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.55)', lineHeight: 1.9, marginBottom: 24, maxWidth: 440 }}>
                KSMB Group has been a pioneer in infrastructure development for over 75 years, serving multinational companies, government agencies, and corporate clients across Northern India and beyond.
              </p>
              <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.55)', lineHeight: 1.9, maxWidth: 440 }}>
                From metro rail depots to national institutions — INOX Riverside Mall to Kanpur Metro Depot — KSMB's legacy of excellence now elevates luxury residential living with The Royal Retreat.
              </p>
            </div>

            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                {stats.map((s, i) => (
                  <div key={i} style={{
                    background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 2, padding: '32px 28px',
                  }}>
                    <div style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: 48, fontWeight: 700, color: '#c9a84c', lineHeight: 1,
                    }}>{s.num}</div>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginTop: 8, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Notable projects */}
              <div style={{ marginTop: 2, padding: '24px 28px', background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 2 }}>
                <div style={{ fontSize: 11, color: '#c9a84c', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 700, marginBottom: 12 }}>Notable Projects</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {['INOX Riverside Mall', 'Kanpur Metro Depot', 'NIFT Raebareli', 'NBCC Complex', 'Rajiv Gandhi Aviation University'].map(p => (
                    <span key={p} style={{
                      fontSize: 11, color: 'rgba(255,255,255,0.5)', background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)', borderRadius: 2, padding: '4px 10px',
                    }}>{p}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact / Enquiry Section ────────────────── */}
      <section id="contact" style={{ background: '#09100f', padding: '100px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80 }}>

            {/* Left: contact info */}
            <div>
              <div className="section-tag">Get in Touch</div>
              <h2 className="section-title" style={{ marginBottom: 8 }}>
                Your dream home<br />
                <em style={{ fontStyle: 'italic', color: '#c9a84c' }}>starts here.</em>
              </h2>
              <div className="divider-gold" />
              <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.55)', lineHeight: 1.8, marginBottom: 40, maxWidth: 380 }}>
                Speak to our sales team for pricing, floor plans, and to schedule a personalised site visit.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {[
                  { label: 'Sales Enquiry', value: '+91 9076565900', icon: '📞' },
                  { label: 'Corporate', value: '+91 9044441265', icon: '☎️' },
                  { label: 'Email', value: 'sales@ksmb.in', icon: '✉️' },
                  { label: 'Office', value: '3rd Floor, 38/22, Payagpur Towers,\nHazratganj, Lucknow – 226001', icon: '📍' },
                ].map((c, i) => (
                  <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: 2,
                      background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0,
                    }}>{c.icon}</div>
                    <div>
                      <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#c9a84c', marginBottom: 2 }}>{c.label}</div>
                      <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.85)', fontWeight: 500, whiteSpace: 'pre-line', lineHeight: 1.5 }}>{c.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 32, padding: '14px 20px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 2, fontSize: 11, color: 'rgba(255,255,255,0.45)', lineHeight: 1.6 }}>
                <span style={{ fontWeight: 700, color: 'rgba(255,255,255,0.75)' }}>RERA: </span>UPRERAPRJ957933/10/2025 &nbsp;|&nbsp;
                <span style={{ fontWeight: 700, color: 'rgba(255,255,255,0.75)' }}>Launched: </span>23rd January 2026
              </div>
            </div>

            {/* Right: enquiry form */}
            <div style={{ background: '#0f1a18', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 3, padding: '40px' }}>
              <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 22, fontWeight: 700, color: 'rgba(255,255,255,0.92)', marginBottom: 28 }}>
                Request a Callback
              </h3>

              {status === 'sent' ? (
                <div style={{ textAlign: 'center', padding: '60px 0' }}>
                  <div style={{ fontSize: 36, marginBottom: 16 }}>✓</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: '#c9a84c', fontFamily: "'Playfair Display', Georgia, serif", marginBottom: 10 }}>
                    Thank you!
                  </div>
                  <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', lineHeight: 1.7 }}>
                    Your enquiry has been sent to our sales team.<br />
                    We'll call you back within 24 hours.
                  </div>
                </div>
              ) : (
                <form style={{ display: 'flex', flexDirection: 'column', gap: 16 }} onSubmit={handleSubmit}>
                  {[
                    { label: 'Full Name', field: 'name', type: 'text', placeholder: 'Your full name', required: true },
                    { label: 'Phone Number', field: 'phone', type: 'tel', placeholder: '+91 XXXXX XXXXX', required: true },
                    { label: 'Email Address', field: 'email', type: 'email', placeholder: 'your@email.com', required: false },
                  ].map(f => (
                    <div key={f.field}>
                      <label style={{ display: 'block', fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', marginBottom: 6 }}>{f.label}</label>
                      <input
                        type={f.type}
                        placeholder={f.placeholder}
                        required={f.required}
                        value={form[f.field as keyof typeof form]}
                        onChange={set(f.field)}
                        style={{
                          width: '100%', padding: '12px 16px', fontSize: 14,
                          border: '1px solid rgba(255,255,255,0.10)', borderRadius: 2,
                          background: 'rgba(255,255,255,0.04)',
                          color: 'rgba(255,255,255,0.85)', outline: 'none', boxSizing: 'border-box',
                        }}
                      />
                    </div>
                  ))}

                  <div>
                    <label style={{ display: 'block', fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', marginBottom: 6 }}>Interested In</label>
                    <select
                      value={form.interest}
                      onChange={set('interest')}
                      style={{
                        width: '100%', padding: '12px 16px', fontSize: 14,
                        border: '1px solid rgba(255,255,255,0.10)', borderRadius: 2,
                        background: '#0f1a18',
                        color: 'rgba(255,255,255,0.85)', outline: 'none',
                      }}
                    >
                      <option style={{ background: '#0f1a18' }}>3 BHK Apartment</option>
                      <option style={{ background: '#0f1a18' }}>4 BHK Apartment</option>
                      <option style={{ background: '#0f1a18' }}>Sky Villa</option>
                      <option style={{ background: '#0f1a18' }}>General Enquiry</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', marginBottom: 6 }}>Message (optional)</label>
                    <textarea
                      placeholder="Any specific requirements or questions..."
                      rows={3}
                      value={form.message}
                      onChange={set('message')}
                      style={{
                        width: '100%', padding: '12px 16px', fontSize: 14,
                        border: '1px solid rgba(255,255,255,0.10)', borderRadius: 2,
                        background: 'rgba(255,255,255,0.04)',
                        color: 'rgba(255,255,255,0.85)', outline: 'none', resize: 'vertical', boxSizing: 'border-box',
                      }}
                    />
                  </div>

                  {status === 'error' && (
                    <div style={{ fontSize: 13, color: '#e07070', padding: '10px 14px', background: 'rgba(224,112,112,0.08)', border: '1px solid rgba(224,112,112,0.2)', borderRadius: 2 }}>
                      Something went wrong. Please try calling us directly at +91 9076565900.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-navy"
                    style={{ width: '100%', justifyContent: 'center', padding: '15px', marginTop: 4, opacity: status === 'sending' ? 0.6 : 1 }}
                  >
                    {status === 'sending' ? 'Sending…' : 'Send Enquiry'}
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
