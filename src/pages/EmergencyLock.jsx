import { useState } from 'react';
import { Lock, Unlock, ShieldOff, ShieldCheck, AlertTriangle, Phone, Ban, CheckCircle } from 'lucide-react';

const suspiciousTransfers = [
  { id: 1, recipient: 'Rajesh Kumar', amount: 8500, date: '2026-03-18', blocked: false },
  { id: 2, recipient: 'R. Kumar', amount: 12000, date: '2026-03-15', blocked: false },
  { id: 3, recipient: 'Raj K.', amount: 6500, date: '2026-03-12', blocked: true },
  { id: 4, recipient: 'Unknown Device Transfer', amount: 15000, date: '2026-03-10', blocked: false },
];

const emergencyContacts = [
  { name: 'Women Helpline', number: '181', available: '24/7' },
  { name: 'Police Emergency', number: '112', available: '24/7' },
  { name: 'Cyber Crime', number: '1930', available: '24/7' },
];

export default function EmergencyLock() {
  const [accountFrozen, setAccountFrozen] = useState(false);
  const [transfers, setTransfers] = useState(suspiciousTransfers);
  const [showConfirm, setShowConfirm] = useState(false);

  const toggleBlock = (id) => {
    setTransfers(prev => prev.map(t => t.id === id ? { ...t, blocked: !t.blocked } : t));
  };

  const handleFreeze = () => {
    if (!accountFrozen) { setShowConfirm(true); }
    else { setAccountFrozen(false); setShowConfirm(false); }
  };

  return (
    <div className="page-container" id="emergency-page">
      <div className="section-header">
        <h1>Emergency Financial Lock</h1>
        <p>Protect your finances with instant account controls</p>
      </div>

      {/* Account Freeze */}
      <div className="glass-card p-6 mb-6 animate-fade-in-up" id="freeze-section" style={{ border: accountFrozen ? '1px solid rgba(239,68,68,0.3)' : '1px solid var(--glass-border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{
              width: 56, height: 56, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: accountFrozen ? 'rgba(239,68,68,0.15)' : 'rgba(16,185,129,0.15)',
              color: accountFrozen ? 'var(--danger-400)' : 'var(--safe-400)'
            }}>
              {accountFrozen ? <Lock size={28} /> : <Unlock size={28} />}
            </div>
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 800, color: 'var(--neutral-50)', marginBottom: 4 }}>
                Account {accountFrozen ? 'FROZEN' : 'Active'}
              </h2>
              <p className="text-sm text-muted">
                {accountFrozen ? 'All outgoing transactions are blocked. Only you can unfreeze.' : 'Your account is currently active. Freeze to block all outgoing transactions.'}
              </p>
            </div>
          </div>
          <button className={accountFrozen ? 'btn btn-safe btn-lg' : 'btn btn-danger btn-lg'} onClick={handleFreeze} id="freeze-btn">
            {accountFrozen ? <><Unlock size={18} /> Unfreeze Account</> : <><Lock size={18} /> Freeze Account</>}
          </button>
        </div>

        {showConfirm && !accountFrozen && (
          <div style={{ marginTop: 20, padding: 20, background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 12, animation: 'fadeInUp 0.3s ease' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <AlertTriangle size={18} style={{ color: 'var(--danger-400)' }} />
              <strong style={{ color: 'var(--danger-300)' }}>Confirm Account Freeze</strong>
            </div>
            <p className="text-sm text-muted" style={{ marginBottom: 16 }}>This will immediately block ALL outgoing transactions including transfers, withdrawals, and payments. You can unfreeze at any time.</p>
            <div style={{ display: 'flex', gap: 12 }}>
              <button className="btn btn-danger" onClick={() => { setAccountFrozen(true); setShowConfirm(false); }} id="confirm-freeze">Confirm Freeze</button>
              <button className="btn btn-outline" onClick={() => setShowConfirm(false)}>Cancel</button>
            </div>
          </div>
        )}
      </div>

      <div className="grid-2">
        {/* Block Suspicious Transfers */}
        <div className="glass-card p-6 animate-fade-in-up delay-1" id="block-transfers">
          <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--neutral-100)', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Ban size={18} /> Block Suspicious Transfers
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {transfers.map(t => (
              <div key={t.id} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 16,
                background: t.blocked ? 'rgba(239,68,68,0.06)' : 'rgba(255,255,255,0.02)',
                border: `1px solid ${t.blocked ? 'rgba(239,68,68,0.2)' : 'var(--neutral-700)'}`,
                borderRadius: 10, transition: 'all 0.25s ease', flexWrap: 'wrap', gap: 8
              }}>
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--neutral-200)', fontSize: 14 }}>{t.recipient}</div>
                  <div className="text-xs text-muted">₹{t.amount.toLocaleString()} • {t.date}</div>
                </div>
                <button className={t.blocked ? 'btn btn-safe btn-sm' : 'btn btn-danger btn-sm'} onClick={() => toggleBlock(t.id)}>
                  {t.blocked ? <><CheckCircle size={14} /> Unblock</> : <><ShieldOff size={14} /> Block</>}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Contacts */}
        <div className="glass-card p-6 animate-fade-in-up delay-2" id="emergency-contacts">
          <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--neutral-100)', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Phone size={18} /> Emergency Quick-Dial
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {emergencyContacts.map((c, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 16,
                background: 'rgba(255,255,255,0.02)', border: '1px solid var(--neutral-700)', borderRadius: 10
              }}>
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--neutral-200)', fontSize: 14 }}>{c.name}</div>
                  <div className="text-xs text-muted">{c.available}</div>
                </div>
                <a href={`tel:${c.number}`} className="btn btn-primary btn-sm">
                  <Phone size={14} /> {c.number}
                </a>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20, padding: 16, background: 'rgba(236,72,153,0.08)', border: '1px solid rgba(236,72,153,0.2)', borderRadius: 10 }}>
            <p className="text-sm" style={{ color: 'var(--primary-300)' }}>
              <ShieldCheck size={14} style={{ display: 'inline', marginRight: 6 }} />
              All calls are private and confidential. Your call history will not appear in the app.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
