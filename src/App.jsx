import React, { useState, useEffect } from 'react';

// ============================================================================
// BRAND TOKENS
// ============================================================================
const BLACK = '#0A0705';
const IVORY = '#FAF5E8';
const GOLD = '#C9A84C';
const GOLD_SOFT = '#E8C97A';
const GOLD_DARK = '#8B6914';
const CHARCOAL = '#1A1208';
const CREAM = '#FDFAF4';

// ============================================================================
// SEED DATA — some mock restaurants and reservations for demo
// ============================================================================
const SEED_RESTAURANTS = [
  { id: 'r1', name: 'Dimitri Atelier', category: 'Tradizione', password: 'prioli' },
  { id: 'r2', name: 'Da Biasio', category: 'Tradizione', password: 'biasio2026' },
  { id: 'r3', name: 'Moretta', category: 'Tradizione', password: 'moretta2026' },
  { id: 'r4', name: 'Benetti', category: 'Tradizione', password: 'benetti2026' },
  { id: 'r5', name: 'Venizza', category: 'Tradizione', password: 'venizza2026' },
];

const SEED_RESERVATIONS = [
  { id: 'rv001', surname: 'Benetton', email: 'fam.benetton@email.it', phone: '+39 348 1234567', guests: 4, source: 'online', restaurant_id: null, payment_status: 'paid_online', amount: 480, created: '2026-04-15T14:22:00' },
  { id: 'rv002', surname: 'Marzotto', email: 'marzotto@email.it', phone: '+39 340 9988776', guests: 2, source: 'online', restaurant_id: null, payment_status: 'paid_online', amount: 240, created: '2026-04-16T09:15:00' },
  { id: 'rv003', surname: 'Zanon', email: 'zanon@email.it', phone: '+39 347 2233445', guests: 6, source: 'restaurant', restaurant_id: 'r1', payment_status: 'paid_venue', amount: 720, created: '2026-04-17T11:30:00' },
  { id: 'rv004', surname: 'Carraro', email: 'carraro@email.it', phone: '+39 333 4455667', guests: 2, source: 'restaurant', restaurant_id: 'r3', payment_status: 'payment_link_sent', amount: 240, created: '2026-04-18T16:45:00' },
];

// ============================================================================
// STORAGE HELPERS — localStorage for standalone deployment
// ============================================================================
const STORAGE_KEY_RESTAURANTS = 'iat_restaurants';
const STORAGE_KEY_RESERVATIONS = 'iat_reservations';

const loadData = async () => {
  try {
    const rst = localStorage.getItem(STORAGE_KEY_RESTAURANTS);
    const rsv = localStorage.getItem(STORAGE_KEY_RESERVATIONS);
    return {
      restaurants: rst ? JSON.parse(rst) : SEED_RESTAURANTS,
      reservations: rsv ? JSON.parse(rsv) : SEED_RESERVATIONS,
    };
  } catch {
    return { restaurants: SEED_RESTAURANTS, reservations: SEED_RESERVATIONS };
  }
};

const saveReservations = async (data) => {
  try { localStorage.setItem(STORAGE_KEY_RESERVATIONS, JSON.stringify(data)); } catch {}
};

const saveRestaurants = async (data) => {
  try { localStorage.setItem(STORAGE_KEY_RESTAURANTS, JSON.stringify(data)); } catch {}
};

// ============================================================================
// LOGO COMPONENT (inline SVG — same design as final logo)
// ============================================================================
const Logo = ({ size = 200, strokeColor = GOLD, textColor = IVORY, bgColor = BLACK }) => (
  <div style={{
    width: size, height: size, borderRadius: '50%',
    background: bgColor, position: 'relative',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    border: `2.5px solid ${strokeColor}`,
    flexShrink: 0,
  }}>
    <div style={{
      position: 'absolute', inset: size * 0.025, borderRadius: '50%',
      border: `1px solid ${strokeColor}88`, pointerEvents: 'none',
    }} />

    {/* Top arch */}
    <div style={{
      position: 'absolute', top: size * 0.11, left: 0, right: 0, textAlign: 'center',
      fontFamily: "'Cinzel', serif", color: strokeColor, fontWeight: 600, textTransform: 'uppercase',
    }}>
      <div style={{ fontSize: size * 0.045, letterSpacing: size * 0.012, marginBottom: size * 0.011 }}>
        LA CUCINA ITALIANA
      </div>
      <div style={{ fontSize: size * 0.035, letterSpacing: size * 0.010, opacity: 0.90, fontWeight: 500 }}>
        PATRIMONIO UNESCO
      </div>
    </div>

    {/* Center: basilica + title + date */}
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: size * 0.06 }}>
      <svg width={size * 0.38} height={size * 0.20} viewBox="0 0 280 150" style={{ marginBottom: size * 0.01 }}>
        <rect x="14" y="32" width="16" height="108" fill="none" stroke={strokeColor} strokeWidth="2" />
        <polygon points="14,32 22,18 30,32" fill={strokeColor} />
        <line x1="22" y1="18" x2="22" y2="8" stroke={strokeColor} strokeWidth="1.5" />
        <path d="M 46 62 L 140 30 L 234 62 Z" fill="none" stroke={strokeColor} strokeWidth="2" />
        <line x1="46" y1="62" x2="234" y2="62" stroke={strokeColor} strokeWidth="1.2" />
        <circle cx="72" cy="42" r="2.5" fill={strokeColor} />
        <circle cx="106" cy="37" r="2.5" fill={strokeColor} />
        <circle cx="140" cy="33" r="3" fill={strokeColor} />
        <circle cx="174" cy="37" r="2.5" fill={strokeColor} />
        <circle cx="208" cy="42" r="2.5" fill={strokeColor} />
        <rect x="46" y="68" width="188" height="30" fill="none" stroke={strokeColor} strokeWidth="1" />
        <path d="M 68 98 Q 74 88 80 98" fill="none" stroke={strokeColor} strokeWidth="0.8" />
        <path d="M 104 98 Q 110 88 116 98" fill="none" stroke={strokeColor} strokeWidth="0.8" />
        <path d="M 164 98 Q 170 88 176 98" fill="none" stroke={strokeColor} strokeWidth="0.8" />
        <path d="M 200 98 Q 206 88 212 98" fill="none" stroke={strokeColor} strokeWidth="0.8" />
        <rect x="46" y="98" width="188" height="38" fill="none" stroke={strokeColor} strokeWidth="1" />
        <path d="M 56 136 Q 80 102 104 136" fill="none" stroke={strokeColor} strokeWidth="1.2" />
        <path d="M 110 136 Q 140 102 170 136" fill="none" stroke={strokeColor} strokeWidth="1.2" />
        <path d="M 176 136 Q 200 102 224 136" fill="none" stroke={strokeColor} strokeWidth="1.2" />
        <line x1="8" y1="136" x2="252" y2="136" stroke={strokeColor} strokeWidth="2" />
      </svg>

      <div style={{
        fontFamily: "'Cinzel', serif", fontSize: size * 0.085, fontWeight: 700,
        color: textColor, lineHeight: 1, textAlign: 'center', letterSpacing: size * 0.006,
        marginTop: size * 0.01, marginBottom: size * 0.02,
      }}>
        L'ITALIA<br />A TAVOLA
      </div>

      <div style={{
        fontFamily: "'Cormorant Garamond', serif", fontSize: size * 0.038, fontStyle: 'italic',
        color: GOLD_SOFT, fontWeight: 500, marginTop: size * 0.015,
      }}>Piazza dei Signori</div>
      <div style={{
        fontFamily: "'Cormorant Garamond', serif", fontSize: size * 0.040, fontStyle: 'italic',
        color: strokeColor, fontWeight: 600, marginTop: size * 0.003,
      }}>16 settembre 2026</div>
    </div>

    {/* Bottom arch */}
    <div style={{
      position: 'absolute', bottom: size * 0.10, left: 0, right: 0, textAlign: 'center',
      fontFamily: "'Cinzel', serif", color: strokeColor, textTransform: 'uppercase', fontWeight: 600,
    }}>
      <div style={{ fontSize: size * 0.045, letterSpacing: size * 0.025 }}>VICENZA</div>
      <div style={{ fontSize: size * 0.033, letterSpacing: size * 0.020, marginTop: size * 0.010, opacity: 0.90 }}>MMXXVI</div>
    </div>
  </div>
);

// ============================================================================
// SHARED UI
// ============================================================================
const BRAND_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Cinzel:wght@400;500;600;700;900&display=swap');
  
  * { box-sizing: border-box; }
  body { margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; }
  
  .iat-input {
    width: 100%;
    padding: 14px 16px;
    background: rgba(250,245,232,0.06);
    border: 1px solid rgba(201,168,76,0.35);
    color: ${IVORY};
    font-family: 'Cormorant Garamond', serif;
    font-size: 17px;
    outline: none;
    transition: border-color 0.2s, background 0.2s;
  }
  .iat-input:focus-visible { border-color: ${GOLD}; background: rgba(250,245,232,0.10); box-shadow: 0 0 0 3px rgba(201,168,76,0.35); }
  .iat-input.light {
    background: rgba(26,18,8,0.04);
    border-color: rgba(139,105,20,0.35);
    color: ${CHARCOAL};
  }
  .iat-input.light:focus-visible { border-color: ${GOLD_DARK}; background: rgba(26,18,8,0.08); box-shadow: 0 0 0 3px rgba(139,105,20,0.30); }
  label.iat-label { display: block; cursor: pointer; }
  
  .iat-label {
    font-family: 'Cinzel', serif;
    font-size: 10px;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: ${GOLD};
    margin-bottom: 8px;
    font-weight: 500;
  }
  .iat-label.dark { color: ${GOLD_DARK}; }
  
  .iat-btn {
    font-family: 'Cinzel', serif;
    font-size: 12px;
    letter-spacing: 3px;
    text-transform: uppercase;
    padding: 16px 32px;
    background: ${GOLD};
    color: ${BLACK};
    border: none;
    cursor: pointer;
    font-weight: 600;
    transition: all 0.2s;
  }
  .iat-btn:hover:not(:disabled) { background: ${GOLD_SOFT}; transform: translateY(-1px); }
  .iat-btn:disabled { opacity: 0.4; cursor: not-allowed; }
  .iat-btn.outline {
    background: transparent;
    color: ${GOLD};
    border: 1px solid ${GOLD};
  }
  .iat-btn.outline:hover:not(:disabled) { background: ${GOLD}; color: ${BLACK}; }
  .iat-btn.dark-bg { background: ${CHARCOAL}; color: ${IVORY}; }
  .iat-btn.dark-bg:hover:not(:disabled) { background: ${BLACK}; }
  .iat-btn.link-send { background: ${GOLD_DARK}; color: ${IVORY}; }
  .iat-btn.link-send:hover:not(:disabled) { background: ${CHARCOAL}; }
  .iat-btn:focus-visible, .iat-icon-btn:focus-visible {
    outline: 2px solid ${GOLD_SOFT}; outline-offset: 2px;
  }

  .iat-card-select { cursor: pointer; }
  .iat-card-select:focus-visible {
    outline: 2px solid ${GOLD_SOFT}; outline-offset: 3px;
  }

  .iat-card {
    background: rgba(250,245,232,0.04);
    border: 1px solid rgba(201,168,76,0.25);
    padding: 24px;
  }
  .iat-card.light {
    background: #fff;
    border: 1px solid rgba(139,105,20,0.25);
  }
  
  .iat-stat {
    font-family: 'Cinzel', serif;
    font-size: 32px;
    font-weight: 700;
    color: ${IVORY};
    line-height: 1;
  }
  .iat-stat.light { color: ${CHARCOAL}; }
  .iat-stat.accent { color: ${GOLD}; }
  .iat-stat.accent.light { color: ${GOLD_DARK}; }
  
  .iat-stat-label {
    font-family: 'Cinzel', serif;
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: ${GOLD};
    margin-top: 6px;
    font-weight: 500;
  }
  .iat-stat-label.light { color: ${GOLD_DARK}; }
  
  .iat-row-hover:hover { background: rgba(201,168,76,0.06); }
  .iat-row-hover.light:hover { background: rgba(139,105,20,0.05); }
  
  .ornament { display: flex; align-items: center; justify-content: center; gap: 10px; margin: 16px 0; }
  .ornament .line { width: 60px; height: 1px; background: ${GOLD}; opacity: 0.6; }
  .ornament .line.dark { background: ${GOLD_DARK}; }
  .ornament .dot { width: 5px; height: 5px; background: ${GOLD}; transform: rotate(45deg); }
  .ornament .dot.dark { background: ${GOLD_DARK}; }
  
  .status-pill {
    display: inline-block;
    padding: 4px 10px;
    font-family: 'Cinzel', serif;
    font-size: 9px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    font-weight: 500;
    border: 1px solid;
  }
  .status-paid-online { color: #6BB26B; border-color: #6BB26B; }
  .status-paid-venue { color: ${GOLD}; border-color: ${GOLD}; }
  .status-payment-link { color: #7BA3D9; border-color: #7BA3D9; }
  .status-pending { color: #D97B6B; border-color: #D97B6B; }
  
  @keyframes fadein { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
  .fadein { animation: fadein 0.4s ease-out; }
`;

// ============================================================================
// BACK BUTTON — reusable component
// ============================================================================
const BackButton = ({ onClick, label = 'Indietro', theme = 'dark' }) => {
  const isDark = theme === 'dark';
  return (
    <button onClick={onClick} style={{
      display: 'inline-flex', alignItems: 'center', gap: 8,
      background: 'transparent',
      border: `1px solid ${isDark ? 'rgba(201,168,76,0.50)' : 'rgba(139,105,20,0.50)'}`,
      color: isDark ? GOLD : GOLD_DARK,
      padding: '8px 16px',
      fontFamily: "'Cinzel', serif",
      fontSize: 10,
      letterSpacing: '2px',
      textTransform: 'uppercase',
      fontWeight: 500,
      cursor: 'pointer',
      transition: 'all 0.2s',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.background = isDark ? 'rgba(201,168,76,0.10)' : 'rgba(139,105,20,0.08)';
      e.currentTarget.style.borderColor = isDark ? GOLD : GOLD_DARK;
    }}
    onMouseLeave={e => {
      e.currentTarget.style.background = 'transparent';
      e.currentTarget.style.borderColor = isDark ? 'rgba(201,168,76,0.50)' : 'rgba(139,105,20,0.50)';
    }}>
      <span style={{ fontSize: 14, lineHeight: 1 }}>←</span>
      <span>{label}</span>
    </button>
  );
};

// ============================================================================
// FOOTER
// ============================================================================
const Footer = ({ theme = 'dark' }) => {
  const isDark = theme === 'dark';
  return (
    <div style={{
      textAlign: 'center',
      padding: '24px 20px',
      borderTop: `1px solid ${isDark ? 'rgba(201,168,76,0.20)' : 'rgba(139,105,20,0.25)'}`,
      marginTop: 40,
      fontFamily: "'Cinzel', serif",
      fontSize: 9,
      letterSpacing: '2.5px',
      textTransform: 'uppercase',
      color: isDark ? GOLD : GOLD_DARK,
      opacity: 0.75,
    }}>
      Powered by DHG Srl · Dimitri Hospitality Group
    </div>
  );
};

// ============================================================================
// PUBLIC RESERVATION VIEW
// ============================================================================
const PublicView = ({ reservations, onAddReservation, onBack }) => {
  const [step, setStep] = useState('form'); // form | review | payment | confirmed
  const [form, setForm] = useState({
    surname: '', email: '', phone: '', guests: 2, notes: '',
  });
  const [confirmationCode, setConfirmationCode] = useState('');

  const PRICE_PER_PERSON = 120;
  const totalAmount = form.guests * PRICE_PER_PERSON;
  const totalConfirmed = reservations.reduce((sum, r) => sum + r.guests, 0);
  const MAX_CAPACITY = 1000;
  const seatsAvailable = MAX_CAPACITY - totalConfirmed;

  const canSubmit = form.surname.trim() && form.email.trim() && form.phone.trim() && form.guests > 0;

  const handleConfirm = async () => {
    const code = 'IAT' + String(Math.floor(Math.random() * 900000) + 100000);
    const newRes = {
      id: 'rv' + Date.now(),
      surname: form.surname.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      guests: parseInt(form.guests),
      source: 'online',
      restaurant_id: null,
      payment_status: 'paid_online',
      amount: totalAmount,
      notes: form.notes.trim(),
      created: new Date().toISOString(),
      confirmation_code: code,
    };
    await onAddReservation(newRes);
    setConfirmationCode(code);
    setStep('confirmed');
  };

  return (
    <div style={{ minHeight: '100vh', background: BLACK, color: IVORY }}>
      <div style={{ maxWidth: 720, margin: '0 auto', padding: '24px 24px 20px' }}>
        
        {/* Back button */}
        <div style={{ marginBottom: 24 }}>
          <BackButton onClick={onBack} label="Torna alla Demo" theme="dark" />
        </div>
        
        {/* Logo */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 30 }}>
          <Logo size={260} />
        </div>
      </div>

      <div style={{ maxWidth: 620, margin: '0 auto', padding: '0 24px 40px' }}>
        {step === 'form' && (
          <div className="fadein">
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: 14, letterSpacing: '4px',
                textTransform: 'uppercase', color: GOLD, marginBottom: 12, fontWeight: 500 }}>
                Prenotazione Online
              </div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontStyle: 'italic',
                color: GOLD_SOFT, lineHeight: 1.5, maxWidth: 480, margin: '0 auto' }}>
                Una serata di gala per celebrare la cucina italiana,<br />
                patrimonio immateriale dell'umanità UNESCO
              </div>
              <div className="ornament">
                <div className="line" /><div className="dot" /><div className="line" />
              </div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 16, color: IVORY, opacity: 0.75 }}>
                Posti disponibili: <strong style={{ color: GOLD }}>{seatsAvailable}</strong> su {MAX_CAPACITY}
              </div>
            </div>

            <div style={{ display: 'grid', gap: 20 }}>
              <div>
                <label className="iat-label" htmlFor="pub-surname">Cognome *</label>
                <input className="iat-input" id="pub-surname" type="text" value={form.surname}
                  onChange={e => setForm({ ...form, surname: e.target.value })}
                  placeholder="Il cognome della prenotazione" />
              </div>
              <div>
                <label className="iat-label" htmlFor="pub-email">Email *</label>
                <input className="iat-input" id="pub-email" type="email" value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="nome@email.it" />
              </div>
              <div>
                <label className="iat-label" htmlFor="pub-phone">Telefono *</label>
                <input className="iat-input" id="pub-phone" type="tel" value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                  placeholder="+39 ..." />
              </div>
              <div>
                <div className="iat-label" id="pub-guests-label">Numero di partecipanti *</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <button type="button" className="iat-icon-btn" aria-label="Diminuisci numero di partecipanti"
                    onClick={() => setForm({ ...form, guests: Math.max(1, form.guests - 1) })}
                    style={{ background: 'transparent', border: `1px solid ${GOLD}`, color: GOLD,
                      width: 42, height: 42, fontSize: 24, cursor: 'pointer' }}>−</button>
                  <div role="status" aria-live="polite" aria-labelledby="pub-guests-label" style={{ fontFamily: "'Cinzel', serif", fontSize: 36, color: IVORY,
                    minWidth: 60, textAlign: 'center', fontWeight: 700 }}>{form.guests}</div>
                  <button type="button" className="iat-icon-btn" aria-label="Aumenta numero di partecipanti"
                    onClick={() => setForm({ ...form, guests: Math.min(20, form.guests + 1) })}
                    style={{ background: 'transparent', border: `1px solid ${GOLD}`, color: GOLD,
                      width: 42, height: 42, fontSize: 24, cursor: 'pointer' }}>+</button>
                  <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                    <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 14,
                      color: GOLD_SOFT, fontStyle: 'italic' }}>Totale</div>
                    <div style={{ fontFamily: "'Cinzel', serif", fontSize: 24, color: GOLD,
                      fontWeight: 700 }}>€ {totalAmount}</div>
                  </div>
                </div>
              </div>
              <div>
                <label className="iat-label" htmlFor="pub-notes">Note (facoltativo)</label>
                <textarea className="iat-input" id="pub-notes" rows={3} value={form.notes}
                  onChange={e => setForm({ ...form, notes: e.target.value })}
                  placeholder="Allergie, intolleranze, richieste particolari..." />
              </div>

              <button className="iat-btn" disabled={!canSubmit}
                onClick={() => setStep('review')} style={{ marginTop: 12 }}>
                Procedi al pagamento
              </button>
            </div>
          </div>
        )}

        {step === 'review' && (
          <div className="fadein">
            <div style={{ textAlign: 'center', marginBottom: 30 }}>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: 14, letterSpacing: '4px',
                textTransform: 'uppercase', color: GOLD, fontWeight: 500 }}>
                Riepilogo della prenotazione
              </div>
            </div>

            <div className="iat-card" style={{ marginBottom: 24 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 12, fontSize: 18 }}>
                <div className="iat-label" style={{ margin: 0, alignSelf: 'center' }}>Cognome</div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif" }}>{form.surname}</div>
                <div className="iat-label" style={{ margin: 0, alignSelf: 'center' }}>Email</div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif" }}>{form.email}</div>
                <div className="iat-label" style={{ margin: 0, alignSelf: 'center' }}>Telefono</div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif" }}>{form.phone}</div>
                <div className="iat-label" style={{ margin: 0, alignSelf: 'center' }}>Ospiti</div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  {form.guests} {form.guests === 1 ? 'persona' : 'persone'} × € 120
                </div>
              </div>
              <div style={{ borderTop: `1px solid ${GOLD}55`, marginTop: 20, paddingTop: 20,
                display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <div className="iat-label" style={{ margin: 0 }}>Totale</div>
                <div style={{ fontFamily: "'Cinzel', serif", fontSize: 32, color: GOLD, fontWeight: 700 }}>
                  € {totalAmount}
                </div>
              </div>
            </div>

            <div style={{ background: 'rgba(250,245,232,0.04)', padding: '20px 24px',
              border: `1px solid rgba(201,168,76,0.25)`, marginBottom: 24 }}>
              <div className="iat-label" style={{ marginBottom: 12 }}>Metodo di pagamento</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                <div style={{ width: 20, height: 20, border: `2px solid ${GOLD}`, borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: 10, height: 10, background: GOLD, borderRadius: '50%' }} />
                </div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18 }}>
                  Carta di credito
                </div>
              </div>
              <div style={{ fontSize: 13, fontStyle: 'italic', color: GOLD_SOFT, marginTop: 12,
                fontFamily: "'Cormorant Garamond', serif", lineHeight: 1.5 }}>
                → In produzione, qui si aprirà il modulo di pagamento Stripe con la carta di credito.<br />
                Per questa demo, il pagamento viene simulato al click.
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <button className="iat-btn outline" onClick={() => setStep('form')} style={{ flex: 1 }}>
                ← Modifica
              </button>
              <button className="iat-btn" onClick={handleConfirm} style={{ flex: 2 }}>
                Paga € {totalAmount}
              </button>
            </div>
          </div>
        )}

        {step === 'confirmed' && (
          <div className="fadein" style={{ textAlign: 'center', paddingTop: 20 }}>
            <div style={{
              fontFamily: "'Cinzel', serif", fontSize: 40, fontWeight: 700, color: IVORY,
              marginBottom: 12, letterSpacing: '1px',
            }}>Grazie!</div>
            <div style={{
              fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontStyle: 'italic',
              color: GOLD_SOFT, marginBottom: 30, lineHeight: 1.5,
            }}>
              La sua prenotazione è confermata<br />
              per la serata del 16 settembre 2026
            </div>

            <div className="iat-card" style={{ textAlign: 'left', marginBottom: 30 }}>
              <div className="iat-label" style={{ marginBottom: 6 }}>Codice Prenotazione</div>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: 28, color: GOLD,
                fontWeight: 700, letterSpacing: '3px', marginBottom: 20 }}>
                {confirmationCode}
              </div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 17, lineHeight: 1.7 }}>
                <div style={{ marginBottom: 8 }}>
                  <strong style={{ color: GOLD_SOFT }}>Ospite:</strong> {form.surname}
                </div>
                <div style={{ marginBottom: 8 }}>
                  <strong style={{ color: GOLD_SOFT }}>Persone:</strong> {form.guests}
                </div>
                <div style={{ marginBottom: 8 }}>
                  <strong style={{ color: GOLD_SOFT }}>Importo pagato:</strong> € {totalAmount}
                </div>
                <div>
                  <strong style={{ color: GOLD_SOFT }}>Luogo:</strong> Piazza dei Signori, Vicenza
                </div>
              </div>
            </div>

            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 15,
              fontStyle: 'italic', color: IVORY, opacity: 0.7, marginBottom: 30 }}>
              Una email di conferma con tutti i dettagli è stata inviata a {form.email}
            </div>

            <button className="iat-btn outline" onClick={() => {
              setForm({ surname: '', email: '', phone: '', guests: 2, notes: '' });
              setStep('form');
            }}>
              Nuova prenotazione
            </button>
          </div>
        )}
      </div>

      <Footer theme="dark" />
    </div>
  );
};

// ============================================================================
// RESTAURANT VIEW (login + dashboard + insert)
// ============================================================================
const RestaurantView = ({ restaurants, reservations, onAddReservation, onBack }) => {
  const [loggedIn, setLoggedIn] = useState(null); // restaurant object
  const [view, setView] = useState('dashboard'); // dashboard | insert | inserted
  const [loginForm, setLoginForm] = useState({ restaurant: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [form, setForm] = useState({ surname: '', email: '', phone: '', guests: 2, notes: '' });
  const [lastInserted, setLastInserted] = useState(null);
  const [paymentLink, setPaymentLink] = useState('');
  const [copied, setCopied] = useState(false);

  // LOGIN
  if (!loggedIn) {
    const handleLogin = () => {
      const r = restaurants.find(x => x.id === loginForm.restaurant);
      if (!r) { setLoginError('Seleziona un ristorante'); return; }
      if (r.password !== loginForm.password) { setLoginError('Password errata'); return; }
      setLoggedIn(r);
      setLoginError('');
    };

    return (
      <div style={{ minHeight: '100vh', background: BLACK, color: IVORY,
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
        <div style={{ width: '100%', maxWidth: 460 }}>
          <div style={{ marginBottom: 24 }}>
            <BackButton onClick={onBack} label="Torna alla Demo" theme="dark" />
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 30 }}>
            <Logo size={180} />
          </div>

          <div style={{ textAlign: 'center', marginBottom: 30 }}>
            <div style={{ fontFamily: "'Cinzel', serif", fontSize: 14, letterSpacing: '4px',
              textTransform: 'uppercase', color: GOLD, fontWeight: 500, marginBottom: 6 }}>
              Area Ristoratori
            </div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 16, fontStyle: 'italic',
              color: GOLD_SOFT }}>Accedi con le credenziali del tuo ristorante</div>
          </div>

          <div style={{ display: 'grid', gap: 16 }}>
            <div>
              <label className="iat-label" htmlFor="rv-login-restaurant">Ristorante</label>
              <select className="iat-input" id="rv-login-restaurant" value={loginForm.restaurant}
                onChange={e => setLoginForm({ ...loginForm, restaurant: e.target.value })}>
                <option value="" style={{ background: BLACK }}>Seleziona il tuo ristorante...</option>
                {restaurants.map(r => (
                  <option key={r.id} value={r.id} style={{ background: BLACK }}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="iat-label" htmlFor="rv-login-password">Password</label>
              <input className="iat-input" id="rv-login-password" type="password" value={loginForm.password}
                onChange={e => setLoginForm({ ...loginForm, password: e.target.value })}
                placeholder="La password fornita dall'organizzazione" />
            </div>
            {loginError && (
              <div role="alert" style={{ color: '#D97B6B', fontFamily: "'Cormorant Garamond', serif",
                fontSize: 15, fontStyle: 'italic', textAlign: 'center' }}>{loginError}</div>
            )}
            <button className="iat-btn" onClick={handleLogin}>Accedi</button>

            <div style={{ fontSize: 13, fontFamily: "'Cormorant Garamond', serif",
              fontStyle: 'italic', color: GOLD_SOFT, textAlign: 'center',
              marginTop: 16, lineHeight: 1.6, opacity: 0.7 }}>
              Per la demo, prova con:<br />
              <strong>Dimitri Atelier</strong> · password: <strong>prioli</strong>
            </div>
          </div>
        </div>

        <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0 }}>
          <Footer theme="dark" />
        </div>
      </div>
    );
  }

  // RESTAURANT DASHBOARD
  const myReservations = reservations.filter(r => r.restaurant_id === loggedIn.id);
  const totalGuests = myReservations.reduce((s, r) => s + r.guests, 0);
  const totalRevenue = myReservations.reduce((s, r) => s + r.amount, 0);
  const toCollect = myReservations.filter(r => r.payment_status === 'paid_venue')
    .reduce((s, r) => s + r.amount, 0);

  if (view === 'inserted') {
    return (
      <div style={{ minHeight: '100vh', background: BLACK, color: IVORY }}>
        <div style={{ maxWidth: 720, margin: '0 auto', padding: '24px 24px 40px' }}>
          <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between',
            alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <BackButton onClick={() => { setView('dashboard'); setPaymentLink(''); setLastInserted(null); }}
              label="Dashboard" theme="dark" />
            <BackButton onClick={onBack} label="Demo" theme="dark" />
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 30 }}>
            <Logo size={140} />
          </div>

          <div className="fadein" style={{ textAlign: 'center', marginBottom: 30 }}>
            <div style={{ fontFamily: "'Cinzel', serif", fontSize: 36, fontWeight: 700,
              color: IVORY, marginBottom: 8 }}>Prenotazione registrata</div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18,
              fontStyle: 'italic', color: GOLD_SOFT }}>
              Codice: <strong style={{ color: GOLD }}>{lastInserted?.confirmation_code}</strong>
            </div>
          </div>

          <div className="iat-card" style={{ marginBottom: 24 }}>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, lineHeight: 1.8 }}>
              <div><strong style={{ color: GOLD_SOFT }}>Cognome:</strong> {lastInserted?.surname}</div>
              <div><strong style={{ color: GOLD_SOFT }}>Telefono:</strong> {lastInserted?.phone}</div>
              <div><strong style={{ color: GOLD_SOFT }}>Persone:</strong> {lastInserted?.guests}</div>
              <div><strong style={{ color: GOLD_SOFT }}>Importo:</strong> € {lastInserted?.amount}</div>
              <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${GOLD}33` }}>
                <strong style={{ color: GOLD_SOFT }}>Stato pagamento:</strong>{' '}
                {lastInserted?.payment_status === 'paid_venue' && (
                  <span className="status-pill status-paid-venue" style={{ marginLeft: 8 }}>
                    Incassato al ristorante
                  </span>
                )}
                {lastInserted?.payment_status === 'payment_link_sent' && (
                  <span className="status-pill status-payment-link" style={{ marginLeft: 8 }}>
                    Link di pagamento inviato
                  </span>
                )}
              </div>
            </div>
          </div>

          {paymentLink && (
            <div className="iat-card" style={{ marginBottom: 24,
              background: 'rgba(201,168,76,0.08)', borderColor: GOLD }}>
              <div className="iat-label" style={{ marginBottom: 8 }}>Link di pagamento</div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 14,
                marginBottom: 12, lineHeight: 1.5, fontStyle: 'italic', opacity: 0.85 }}>
                Copia questo link e invialo al cliente via WhatsApp, SMS o email.
                Il cliente potrà pagare online e la prenotazione verrà automaticamente saldata.
              </div>
              <div style={{
                background: 'rgba(10,7,5,0.5)', padding: 14,
                border: `1px dashed ${GOLD}55`, wordBreak: 'break-all',
                fontFamily: "'Courier New', monospace", fontSize: 13, color: GOLD_SOFT,
                marginBottom: 12,
              }}>{paymentLink}</div>
              <button className="iat-btn outline" onClick={() => {
                navigator.clipboard?.writeText(paymentLink).catch(() => {});
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}>
                {copied ? '✓ Copiato' : 'Copia link'}
              </button>
            </div>
          )}

          <button className="iat-btn" style={{ width: '100%' }}
            onClick={() => { setView('dashboard'); setPaymentLink(''); setLastInserted(null); }}>
            Torna alla dashboard
          </button>
        </div>

        <Footer theme="dark" />
      </div>
    );
  }

  if (view === 'insert') {
    const amount = form.guests * 120;
    const canSubmit = form.surname.trim() && form.phone.trim() && form.guests > 0;

    const doInsert = async (mode) => {
      const code = 'IAT' + String(Math.floor(Math.random() * 900000) + 100000);
      const newRes = {
        id: 'rv' + Date.now(),
        surname: form.surname.trim(),
        email: form.email.trim() || '—',
        phone: form.phone.trim(),
        guests: parseInt(form.guests),
        source: 'restaurant',
        restaurant_id: loggedIn.id,
        payment_status: mode === 'venue' ? 'paid_venue' : 'payment_link_sent',
        amount,
        notes: form.notes.trim(),
        created: new Date().toISOString(),
        confirmation_code: code,
      };
      await onAddReservation(newRes);
      setLastInserted(newRes);
      if (mode === 'link') {
        setPaymentLink(`https://litaliaatavola.it/pagamento/${code}`);
      }
      setForm({ surname: '', email: '', phone: '', guests: 2, notes: '' });
      setView('inserted');
    };

    return (
      <div style={{ minHeight: '100vh', background: BLACK, color: IVORY }}>
        <div style={{ maxWidth: 640, margin: '0 auto', padding: '24px 24px 40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
            <BackButton onClick={() => setView('dashboard')} label="Dashboard" theme="dark" />
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 14,
              fontStyle: 'italic', color: GOLD_SOFT }}>{loggedIn.name}</div>
            <BackButton onClick={onBack} label="Demo" theme="dark" />
          </div>

          <div style={{ textAlign: 'center', marginBottom: 30 }}>
            <div style={{ fontFamily: "'Cinzel', serif", fontSize: 14, letterSpacing: '4px',
              textTransform: 'uppercase', color: GOLD, fontWeight: 500, marginBottom: 8 }}>
              Nuova Prenotazione
            </div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18,
              fontStyle: 'italic', color: GOLD_SOFT }}>
              Inserisci i dati del cliente che porti all'evento
            </div>
          </div>

          <div style={{ display: 'grid', gap: 16 }}>
            <div>
              <label className="iat-label" htmlFor="rv-ins-surname">Cognome del cliente *</label>
              <input className="iat-input" id="rv-ins-surname" value={form.surname}
                onChange={e => setForm({ ...form, surname: e.target.value })} />
            </div>
            <div>
              <label className="iat-label" htmlFor="rv-ins-phone">Telefono *</label>
              <input className="iat-input" id="rv-ins-phone" type="tel" value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
                placeholder="+39 ..." />
            </div>
            <div>
              <label className="iat-label" htmlFor="rv-ins-email">Email (facoltativa)</label>
              <input className="iat-input" id="rv-ins-email" type="email" value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                placeholder="Per invio link pagamento" />
            </div>
            <div>
              <div className="iat-label" id="rv-ins-guests-label">Persone *</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <button type="button" className="iat-icon-btn" aria-label="Diminuisci numero di persone"
                  onClick={() => setForm({ ...form, guests: Math.max(1, form.guests - 1) })}
                  style={{ background: 'transparent', border: `1px solid ${GOLD}`, color: GOLD,
                    width: 42, height: 42, fontSize: 24, cursor: 'pointer' }}>−</button>
                <div role="status" aria-live="polite" aria-labelledby="rv-ins-guests-label" style={{ fontFamily: "'Cinzel', serif", fontSize: 36, color: IVORY,
                  minWidth: 60, textAlign: 'center', fontWeight: 700 }}>{form.guests}</div>
                <button type="button" className="iat-icon-btn" aria-label="Aumenta numero di persone"
                  onClick={() => setForm({ ...form, guests: Math.min(20, form.guests + 1) })}
                  style={{ background: 'transparent', border: `1px solid ${GOLD}`, color: GOLD,
                    width: 42, height: 42, fontSize: 24, cursor: 'pointer' }}>+</button>
                <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 14,
                    color: GOLD_SOFT, fontStyle: 'italic' }}>Totale</div>
                  <div style={{ fontFamily: "'Cinzel', serif", fontSize: 24, color: GOLD,
                    fontWeight: 700 }}>€ {amount}</div>
                </div>
              </div>
            </div>
            <div>
              <label className="iat-label" htmlFor="rv-ins-notes">Note (facoltativo)</label>
              <textarea className="iat-input" id="rv-ins-notes" rows={2} value={form.notes}
                onChange={e => setForm({ ...form, notes: e.target.value })}
                placeholder="Note sul cliente, allergie, preferenze..." />
            </div>

            <div style={{
              borderTop: `1px solid ${GOLD}33`, paddingTop: 20, marginTop: 8,
              display: 'grid', gap: 12,
            }}>
              <div className="iat-label" style={{ textAlign: 'center' }}>
                Come incassiamo?
              </div>
              <button className="iat-btn dark-bg" disabled={!canSubmit}
                onClick={() => doInsert('venue')}>
                ● Incasso € {amount} al ristorante
              </button>
              <button className="iat-btn link-send" disabled={!canSubmit}
                onClick={() => doInsert('link')}>
                → Invia link di pagamento al cliente
              </button>
            </div>

            <div style={{ fontSize: 13, fontFamily: "'Cormorant Garamond', serif",
              fontStyle: 'italic', color: GOLD_SOFT, lineHeight: 1.6, opacity: 0.75,
              marginTop: 8 }}>
              → <strong>Incasso al ristorante:</strong> tu incassi subito, il sistema segnala
              l'importo da rendicontare.<br />
              → <strong>Link di pagamento:</strong> ricevi un link da inviare al cliente via
              WhatsApp/SMS. Pagherà direttamente online.
            </div>
          </div>
        </div>

        <Footer theme="dark" />
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: BLACK, color: IVORY }}>
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '24px 24px 40px' }}>
        
        <div style={{ marginBottom: 20 }}>
          <BackButton onClick={onBack} label="Torna alla Demo" theme="dark" />
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          marginBottom: 30, flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <Logo size={80} />
            <div>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: 11, letterSpacing: '3px',
                textTransform: 'uppercase', color: GOLD, fontWeight: 500 }}>
                Area Ristoratore
              </div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22,
                color: IVORY, fontWeight: 600, marginTop: 2 }}>
                {loggedIn.name}
              </div>
            </div>
          </div>
          <button className="iat-btn outline" style={{ padding: '10px 20px', fontSize: 10 }}
            onClick={() => setLoggedIn(null)}>Esci dal Ristorante</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16,
          marginBottom: 32 }}>
          <div className="iat-card">
            <div className="iat-stat">{myReservations.length}</div>
            <div className="iat-stat-label">Prenotazioni</div>
          </div>
          <div className="iat-card">
            <div className="iat-stat">{totalGuests}</div>
            <div className="iat-stat-label">Ospiti totali</div>
          </div>
          <div className="iat-card">
            <div className="iat-stat accent">€ {totalRevenue}</div>
            <div className="iat-stat-label">Fatturato portato</div>
          </div>
        </div>

        {toCollect > 0 && (
          <div style={{
            padding: '16px 20px', background: 'rgba(201,168,76,0.08)',
            border: `1px solid ${GOLD}`, marginBottom: 24,
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <div>
              <div className="iat-label" style={{ marginBottom: 4 }}>Da rendicontare</div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 15,
                fontStyle: 'italic', color: IVORY, opacity: 0.8 }}>
                Importi incassati al ristorante da trasferire al conto centrale
              </div>
            </div>
            <div style={{ fontFamily: "'Cinzel', serif", fontSize: 28, color: GOLD,
              fontWeight: 700 }}>€ {toCollect}</div>
          </div>
        )}

        <button className="iat-btn" style={{ width: '100%', marginBottom: 32 }}
          onClick={() => setView('insert')}>
          + Nuova prenotazione
        </button>

        <div>
          <div className="iat-label" style={{ marginBottom: 12 }}>Le tue prenotazioni</div>
          {myReservations.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 40, color: GOLD_SOFT,
              fontFamily: "'Cormorant Garamond', serif", fontSize: 18, fontStyle: 'italic' }}>
              Nessuna prenotazione registrata finora.<br />
              Usa il pulsante sopra per iniziare.
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 8 }}>
              {myReservations.map(r => (
                <div key={r.id} className="iat-row-hover" style={{
                  padding: '16px 20px', background: 'rgba(250,245,232,0.03)',
                  border: `1px solid rgba(201,168,76,0.15)`,
                  display: 'grid', gridTemplateColumns: '1fr 60px 80px 160px', gap: 16,
                  alignItems: 'center', transition: 'background 0.15s',
                }}>
                  <div>
                    <div style={{ fontFamily: "'Cinzel', serif", fontSize: 16, color: IVORY,
                      fontWeight: 600, letterSpacing: '0.5px' }}>{r.surname}</div>
                    <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 13,
                      color: GOLD_SOFT, fontStyle: 'italic', marginTop: 2 }}>{r.phone}</div>
                  </div>
                  <div style={{ fontFamily: "'Cinzel', serif", fontSize: 20, color: IVORY,
                    textAlign: 'center', fontWeight: 500 }}>{r.guests}</div>
                  <div style={{ fontFamily: "'Cinzel', serif", fontSize: 16, color: GOLD,
                    textAlign: 'right', fontWeight: 600 }}>€ {r.amount}</div>
                  <div style={{ textAlign: 'right' }}>
                    {r.payment_status === 'paid_venue' && (
                      <span className="status-pill status-paid-venue">Al ristorante</span>
                    )}
                    {r.payment_status === 'paid_online' && (
                      <span className="status-pill status-paid-online">Pagato online</span>
                    )}
                    {r.payment_status === 'payment_link_sent' && (
                      <span className="status-pill status-payment-link">Link inviato</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer theme="dark" />
    </div>
  );
};

// ============================================================================
// ORGANIZER / ADMIN DASHBOARD
// ============================================================================
const AdminView = ({ restaurants, reservations, onRefresh, onBack }) => {
  const [filter, setFilter] = useState('all');
  const [filterRestaurant, setFilterRestaurant] = useState('all');

  const totalGuests = reservations.reduce((s, r) => s + r.guests, 0);
  const paidOnline = reservations.filter(r => r.payment_status === 'paid_online')
    .reduce((s, r) => s + r.amount, 0);
  const paidVenue = reservations.filter(r => r.payment_status === 'paid_venue')
    .reduce((s, r) => s + r.amount, 0);
  const linksSent = reservations.filter(r => r.payment_status === 'payment_link_sent')
    .reduce((s, r) => s + r.amount, 0);
  const totalAmount = paidOnline + paidVenue + linksSent;
  const MAX_CAPACITY = 1000;

  const filtered = reservations.filter(r => {
    if (filter !== 'all' && r.payment_status !== filter) return false;
    if (filterRestaurant === 'online' && r.source !== 'online') return false;
    if (filterRestaurant !== 'all' && filterRestaurant !== 'online' && r.restaurant_id !== filterRestaurant) return false;
    return true;
  }).sort((a, b) => new Date(b.created) - new Date(a.created));

  // Aggregates per restaurant
  const byRestaurant = restaurants.map(r => {
    const rs = reservations.filter(x => x.restaurant_id === r.id);
    return {
      ...r,
      count: rs.length,
      guests: rs.reduce((s, x) => s + x.guests, 0),
      revenue: rs.reduce((s, x) => s + x.amount, 0),
      toCollect: rs.filter(x => x.payment_status === 'paid_venue').reduce((s, x) => s + x.amount, 0),
    };
  });
  const onlineCount = reservations.filter(r => r.source === 'online');
  const onlineGuests = onlineCount.reduce((s, r) => s + r.guests, 0);
  const onlineRevenue = onlineCount.reduce((s, r) => s + r.amount, 0);

  const exportCSV = () => {
    const headers = ['Codice', 'Cognome', 'Email', 'Telefono', 'Ospiti', 'Importo',
      'Fonte', 'Ristorante', 'Stato', 'Data'];
    const rows = reservations.map(r => [
      r.confirmation_code || r.id,
      r.surname,
      r.email || '',
      r.phone,
      r.guests,
      r.amount,
      r.source === 'online' ? 'Online' : 'Ristorante',
      r.restaurant_id ? (restaurants.find(x => x.id === r.restaurant_id)?.name || '') : '',
      r.payment_status,
      new Date(r.created).toLocaleString('it-IT'),
    ]);
    const csv = [headers, ...rows].map(row =>
      row.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')
    ).join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `italia_a_tavola_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
  };

  return (
    <div style={{ minHeight: '100vh', background: CREAM, color: CHARCOAL }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '24px 24px 40px' }}>
        
        <div style={{ marginBottom: 20 }}>
          <BackButton onClick={onBack} label="Torna alla Demo" theme="light" />
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          marginBottom: 32, flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <Logo size={80} strokeColor={GOLD_DARK} textColor={CHARCOAL} bgColor={CREAM} />
            <div>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: 11, letterSpacing: '3px',
                textTransform: 'uppercase', color: GOLD_DARK, fontWeight: 500 }}>
                Pannello Organizzatore
              </div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26,
                color: CHARCOAL, fontWeight: 600, marginTop: 2 }}>
                Dashboard Completa
              </div>
            </div>
          </div>
          <button className="iat-btn outline" style={{
            padding: '10px 18px', fontSize: 10, color: GOLD_DARK, borderColor: GOLD_DARK,
          }} onClick={exportCSV}>⇣ Esporta CSV</button>
        </div>

        {/* CAPACITY BAR */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
            marginBottom: 10 }}>
            <div className="iat-label dark">Capienza serata</div>
            <div style={{ fontFamily: "'Cinzel', serif", fontSize: 20, color: CHARCOAL,
              fontWeight: 700 }}>
              {totalGuests} <span style={{ color: GOLD_DARK, fontWeight: 400 }}>/ {MAX_CAPACITY}</span>
            </div>
          </div>
          <div style={{
            height: 14, background: 'rgba(139,105,20,0.12)',
            overflow: 'hidden', position: 'relative',
          }}>
            <div style={{
              width: `${Math.min(100, (totalGuests / MAX_CAPACITY) * 100)}%`,
              height: '100%',
              background: `linear-gradient(to right, ${GOLD_DARK}, ${GOLD})`,
              transition: 'width 0.6s',
            }} />
          </div>
        </div>

        {/* STATS GRID */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16,
          marginBottom: 32 }}>
          <div className="iat-card light">
            <div className="iat-stat light">{reservations.length}</div>
            <div className="iat-stat-label light">Prenotazioni</div>
          </div>
          <div className="iat-card light">
            <div className="iat-stat light accent">€ {totalAmount}</div>
            <div className="iat-stat-label light">Fatturato totale</div>
          </div>
          <div className="iat-card light">
            <div className="iat-stat light" style={{ color: '#6BB26B' }}>€ {paidOnline}</div>
            <div className="iat-stat-label light">Incassato online</div>
          </div>
          <div className="iat-card light">
            <div className="iat-stat light" style={{ color: GOLD_DARK }}>€ {paidVenue}</div>
            <div className="iat-stat-label light">Da rendicontare</div>
          </div>
        </div>

        {/* BY RESTAURANT */}
        <div style={{ marginBottom: 32 }}>
          <div className="iat-label dark" style={{ marginBottom: 16 }}>
            Ripartizione per canale
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            <div style={{
              padding: '14px 20px', background: '#fff',
              border: `1px solid rgba(139,105,20,0.25)`,
              display: 'grid', gridTemplateColumns: '1fr 80px 80px 120px 120px',
              gap: 16, alignItems: 'center',
            }}>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18,
                fontStyle: 'italic', color: CHARCOAL }}>Prenotazioni Online (pubblico)</div>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: 18, textAlign: 'center',
                color: CHARCOAL, fontWeight: 500 }}>{onlineCount.length}</div>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: 18, textAlign: 'center',
                color: CHARCOAL, fontWeight: 500 }}>{onlineGuests}</div>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: 18, textAlign: 'right',
                color: GOLD_DARK, fontWeight: 700 }}>€ {onlineRevenue}</div>
              <div style={{ textAlign: 'right', fontFamily: "'Cormorant Garamond', serif",
                fontSize: 14, fontStyle: 'italic', color: '#6BB26B' }}>Tutto incassato</div>
            </div>
            {byRestaurant.filter(r => r.count > 0).map(r => (
              <div key={r.id} style={{
                padding: '14px 20px', background: '#fff',
                border: `1px solid rgba(139,105,20,0.25)`,
                display: 'grid', gridTemplateColumns: '1fr 80px 80px 120px 120px',
                gap: 16, alignItems: 'center',
              }}>
                <div>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 17,
                    color: CHARCOAL, fontWeight: 600 }}>{r.name}</div>
                  <div style={{ fontFamily: "'Cinzel', serif", fontSize: 9, letterSpacing: '2px',
                    textTransform: 'uppercase', color: GOLD_DARK, opacity: 0.7, marginTop: 3 }}>
                    {r.category}
                  </div>
                </div>
                <div style={{ fontFamily: "'Cinzel', serif", fontSize: 18, textAlign: 'center',
                  color: CHARCOAL, fontWeight: 500 }}>{r.count}</div>
                <div style={{ fontFamily: "'Cinzel', serif", fontSize: 18, textAlign: 'center',
                  color: CHARCOAL, fontWeight: 500 }}>{r.guests}</div>
                <div style={{ fontFamily: "'Cinzel', serif", fontSize: 18, textAlign: 'right',
                  color: GOLD_DARK, fontWeight: 700 }}>€ {r.revenue}</div>
                <div style={{ textAlign: 'right', fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 14, fontStyle: 'italic', color: r.toCollect > 0 ? '#D97B6B' : '#6BB26B' }}>
                  {r.toCollect > 0 ? `€ ${r.toCollect} da saldare` : 'Saldato'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FILTERS */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
          <div>
            <div className="iat-label dark">Stato pagamento</div>
            <select className="iat-input light" style={{ width: 220 }}
              value={filter} onChange={e => setFilter(e.target.value)}>
              <option value="all">Tutti gli stati</option>
              <option value="paid_online">Pagato online</option>
              <option value="paid_venue">Al ristorante</option>
              <option value="payment_link_sent">Link inviato</option>
            </select>
          </div>
          <div>
            <div className="iat-label dark">Canale</div>
            <select className="iat-input light" style={{ width: 280 }}
              value={filterRestaurant} onChange={e => setFilterRestaurant(e.target.value)}>
              <option value="all">Tutti i canali</option>
              <option value="online">Solo Online (pubblico)</option>
              {restaurants.map(r => (
                <option key={r.id} value={r.id}>{r.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* RESERVATIONS TABLE */}
        <div className="iat-label dark" style={{ marginBottom: 12 }}>
          Tutte le prenotazioni ({filtered.length})
        </div>
        <div style={{ background: '#fff', border: `1px solid rgba(139,105,20,0.25)` }}>
          <div style={{
            padding: '14px 20px', borderBottom: `1px solid rgba(139,105,20,0.20)`,
            display: 'grid', gridTemplateColumns: '110px 1fr 130px 60px 90px 130px 140px',
            gap: 14, fontFamily: "'Cinzel', serif", fontSize: 9, letterSpacing: '1.5px',
            textTransform: 'uppercase', color: GOLD_DARK, fontWeight: 500,
          }}>
            <div>Codice</div>
            <div>Cognome</div>
            <div>Telefono</div>
            <div style={{ textAlign: 'center' }}>Ospiti</div>
            <div style={{ textAlign: 'right' }}>Importo</div>
            <div>Fonte</div>
            <div style={{ textAlign: 'right' }}>Stato</div>
          </div>
          {filtered.length === 0 ? (
            <div style={{ padding: 40, textAlign: 'center', fontFamily: "'Cormorant Garamond', serif",
              fontSize: 17, fontStyle: 'italic', color: GOLD_DARK }}>
              Nessuna prenotazione corrisponde ai filtri selezionati.
            </div>
          ) : filtered.map(r => (
            <div key={r.id} className="iat-row-hover light" style={{
              padding: '14px 20px', borderBottom: `1px solid rgba(139,105,20,0.10)`,
              display: 'grid', gridTemplateColumns: '110px 1fr 130px 60px 90px 130px 140px',
              gap: 14, alignItems: 'center', transition: 'background 0.15s',
            }}>
              <div style={{ fontFamily: "'Courier New', monospace", fontSize: 12, color: GOLD_DARK }}>
                {r.confirmation_code || r.id.slice(-6)}
              </div>
              <div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 17,
                  color: CHARCOAL, fontWeight: 600 }}>{r.surname}</div>
                {r.notes && (
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 12,
                    fontStyle: 'italic', color: GOLD_DARK, marginTop: 2, opacity: 0.8 }}>
                    {r.notes}
                  </div>
                )}
              </div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 14,
                color: CHARCOAL, opacity: 0.85 }}>{r.phone}</div>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: 18, textAlign: 'center',
                color: CHARCOAL, fontWeight: 600 }}>{r.guests}</div>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: 15, textAlign: 'right',
                color: GOLD_DARK, fontWeight: 700 }}>€ {r.amount}</div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 13,
                color: CHARCOAL, fontStyle: 'italic', opacity: 0.8 }}>
                {r.source === 'online' ? 'Online' :
                  restaurants.find(x => x.id === r.restaurant_id)?.name.split('—')[0].trim() || 'Ristorante'}
              </div>
              <div style={{ textAlign: 'right' }}>
                {r.payment_status === 'paid_online' && (
                  <span className="status-pill status-paid-online">Pagato online</span>
                )}
                {r.payment_status === 'paid_venue' && (
                  <span className="status-pill status-paid-venue">Al ristorante</span>
                )}
                {r.payment_status === 'payment_link_sent' && (
                  <span className="status-pill status-payment-link">Link inviato</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer theme="light" />
    </div>
  );
};

// ============================================================================
// DEMO LANDING
// ============================================================================
const activateOnKey = (fn) => (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); }
};

const DemoLanding = ({ onSelect, onReset, reservations }) => (
  <div style={{ minHeight: '100vh', background: BLACK, color: IVORY,
    display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40 }}>
    <div style={{ maxWidth: 1000, width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 36 }}>
        <Logo size={280} />
      </div>

      <div style={{ textAlign: 'center', marginBottom: 36 }}>
        <div style={{ fontFamily: "'Cinzel', serif", fontSize: 13, letterSpacing: '5px',
          textTransform: 'uppercase', color: GOLD, fontWeight: 500, marginBottom: 10 }}>
          Demo del Sistema di Prenotazione
        </div>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22,
          fontStyle: 'italic', color: GOLD_SOFT, lineHeight: 1.5, maxWidth: 700, margin: '0 auto' }}>
          Scegli uno dei tre flussi per provare l'applicazione.<br />
          I dati sono condivisi in tempo reale tra le tre viste.
        </div>
        <div className="ornament">
          <div className="line" /><div className="dot" /><div className="line" />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16,
        marginBottom: 24 }}>
        <div className="iat-card-select" role="button" tabIndex={0}
          aria-label="Pagina Pubblica — prenotazione con pagamento online"
          onClick={() => onSelect('public')} onKeyDown={activateOnKey(() => onSelect('public'))} style={{
          padding: 28, background: 'rgba(250,245,232,0.04)',
          border: `1px solid rgba(201,168,76,0.30)`,
          transition: 'all 0.2s', textAlign: 'center',
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = GOLD;
          e.currentTarget.style.background = 'rgba(201,168,76,0.08)'; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.30)';
          e.currentTarget.style.background = 'rgba(250,245,232,0.04)'; }}>
          <div aria-hidden="true" style={{ fontSize: 32, color: GOLD, marginBottom: 14 }}>◆</div>
          <div style={{ fontFamily: "'Cinzel', serif", fontSize: 14, letterSpacing: '3px',
            textTransform: 'uppercase', color: IVORY, fontWeight: 700, marginBottom: 10 }}>
            Pagina Pubblica
          </div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 15,
            color: GOLD_SOFT, lineHeight: 1.5 }}>
            Il link che condividete ai cittadini.<br />
            Prenotazione con pagamento online.
          </div>
        </div>

        <div className="iat-card-select" role="button" tabIndex={0}
          aria-label="Area Ristoratori — accesso con password"
          onClick={() => onSelect('restaurant')} onKeyDown={activateOnKey(() => onSelect('restaurant'))} style={{
          padding: 28, background: 'rgba(250,245,232,0.04)',
          border: `1px solid rgba(201,168,76,0.30)`,
          transition: 'all 0.2s', textAlign: 'center',
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = GOLD;
          e.currentTarget.style.background = 'rgba(201,168,76,0.08)'; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.30)';
          e.currentTarget.style.background = 'rgba(250,245,232,0.04)'; }}>
          <div aria-hidden="true" style={{ fontSize: 32, color: GOLD, marginBottom: 14 }}>◇</div>
          <div style={{ fontFamily: "'Cinzel', serif", fontSize: 14, letterSpacing: '3px',
            textTransform: 'uppercase', color: IVORY, fontWeight: 700, marginBottom: 10 }}>
            Area Ristoratori
          </div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 15,
            color: GOLD_SOFT, lineHeight: 1.5 }}>
            Accesso con password.<br />
            Inserimento prenotazioni + incasso.
          </div>
        </div>

        <div className="iat-card-select" role="button" tabIndex={0}
          aria-label="Pannello Organizzatore — dashboard completa con export CSV"
          onClick={() => onSelect('admin')} onKeyDown={activateOnKey(() => onSelect('admin'))} style={{
          padding: 28, background: 'rgba(250,245,232,0.04)',
          border: `1px solid rgba(201,168,76,0.30)`,
          transition: 'all 0.2s', textAlign: 'center',
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = GOLD;
          e.currentTarget.style.background = 'rgba(201,168,76,0.08)'; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.30)';
          e.currentTarget.style.background = 'rgba(250,245,232,0.04)'; }}>
          <div aria-hidden="true" style={{ fontSize: 32, color: GOLD, marginBottom: 14 }}>◈</div>
          <div style={{ fontFamily: "'Cinzel', serif", fontSize: 14, letterSpacing: '3px',
            textTransform: 'uppercase', color: IVORY, fontWeight: 700, marginBottom: 10 }}>
            Pannello Organizzatore
          </div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 15,
            color: GOLD_SOFT, lineHeight: 1.5 }}>
            Dashboard completa.<br />
            Tutte le prenotazioni, export CSV.
          </div>
        </div>
      </div>

      <div style={{
        textAlign: 'center', padding: '20px 24px',
        background: 'rgba(201,168,76,0.05)', border: `1px solid ${GOLD}33`,
        marginBottom: 16,
      }}>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 15,
          fontStyle: 'italic', color: GOLD_SOFT, lineHeight: 1.6 }}>
          Stato attuale: <strong style={{ color: GOLD }}>{reservations.length}</strong> prenotazioni
          registrate, <strong style={{ color: GOLD }}>
            {reservations.reduce((s, r) => s + r.guests, 0)}
          </strong> ospiti totali.
          Le prenotazioni si salvano automaticamente — ritornando qui le ritroverai.
        </div>
      </div>

      <div style={{ textAlign: 'center' }}>
        <button onClick={onReset} style={{
          background: 'transparent', border: 'none', color: GOLD_DARK, cursor: 'pointer',
          fontFamily: "'Cinzel', serif", fontSize: 10, letterSpacing: '2px', textTransform: 'uppercase',
          opacity: 0.6, padding: 8,
        }}>↻ Ripristina dati demo iniziali</button>
      </div>
    </div>

    <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0 }}>
      <Footer theme="dark" />
    </div>
  </div>
);

// ============================================================================
// MAIN APP
// ============================================================================
export default function App() {
  const [view, setView] = useState('landing');
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({ restaurants: SEED_RESTAURANTS, reservations: SEED_RESERVATIONS });

  useEffect(() => {
    loadData().then(d => { setData(d); setLoading(false); });
  }, []);

  const addReservation = async (res) => {
    const updated = [...data.reservations, res];
    setData({ ...data, reservations: updated });
    await saveReservations(updated);
  };

  const resetData = async () => {
    if (!confirm('Ripristinare i dati demo iniziali? Tutte le prenotazioni aggiunte verranno cancellate.')) return;
    await saveReservations(SEED_RESERVATIONS);
    await saveRestaurants(SEED_RESTAURANTS);
    setData({ restaurants: SEED_RESTAURANTS, reservations: SEED_RESERVATIONS });
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: BLACK, display: 'flex',
        alignItems: 'center', justifyContent: 'center' }}>
        <style>{BRAND_STYLES}</style>
        <div style={{ fontFamily: "'Cinzel', serif", color: GOLD, letterSpacing: '3px',
          fontSize: 12, textTransform: 'uppercase' }}>Caricamento...</div>
      </div>
    );
  }

  return (
    <>
      <style>{BRAND_STYLES}</style>
      {view === 'landing' && (
        <DemoLanding
          onSelect={setView}
          onReset={resetData}
          reservations={data.reservations}
        />
      )}
      {view === 'public' && (
        <PublicView
          reservations={data.reservations}
          onAddReservation={addReservation}
          onBack={() => setView('landing')}
        />
      )}
      {view === 'restaurant' && (
        <RestaurantView
          restaurants={data.restaurants}
          reservations={data.reservations}
          onAddReservation={addReservation}
          onBack={() => setView('landing')}
        />
      )}
      {view === 'admin' && (
        <AdminView
          restaurants={data.restaurants}
          reservations={data.reservations}
          onRefresh={() => loadData().then(setData)}
          onBack={() => setView('landing')}
        />
      )}
    </>
  );
}
