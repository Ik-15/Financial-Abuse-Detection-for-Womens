import { useState } from 'react';
import { Archive, Download, Shield, FileText, Hash, Clock, Lock, CheckCircle } from 'lucide-react';
import { evidenceItems } from '../data/mockData';

export default function EvidenceVault() {
  const [items] = useState(evidenceItems);

  const handleExport = (item, format) => {
    const content = `EVIDENCE REPORT\n${'='.repeat(50)}\nTitle: ${item.title}\nDate: ${item.date}\nType: ${item.type}\nTransactions: ${item.transactionCount}\nTotal Amount: ₹${item.totalAmount.toLocaleString()}\nHash: ${item.hash}\n${'='.repeat(50)}\n${item.description}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `evidence_${item.id}.${format === 'csv' ? 'csv' : 'txt'}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const totalAmount = items.reduce((s, i) => s + i.totalAmount, 0);
  const totalTxns = items.reduce((s, i) => s + i.transactionCount, 0);

  return (
    <div className="page-container" id="evidence-page">
      <div className="section-header">
        <h1>Evidence Vault</h1>
        <p>Secure storage of financial abuse evidence for legal use</p>
      </div>

      {/* Security Banner */}
      <div className="glass-card-static p-4 mb-6 animate-fade-in-up" style={{ border: '1px solid rgba(236,72,153,0.2)', background: 'rgba(236,72,153,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Lock size={20} style={{ color: 'var(--primary-400)', flexShrink: 0 }} />
          <div>
            <p className="text-sm" style={{ color: 'var(--primary-300)' }}>
              <strong>End-to-End Encrypted Storage.</strong> All evidence is stored with SHA-256 hashing for integrity verification. Files can be exported as legal documents.
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="glass-card stat-card purple animate-fade-in-up delay-1">
          <div className="stat-card-icon"><Archive size={20} /></div>
          <div className="stat-card-value">{items.length}</div>
          <div className="stat-card-label">Evidence Records</div>
        </div>
        <div className="glass-card stat-card red animate-fade-in-up delay-2">
          <div className="stat-card-icon"><FileText size={20} /></div>
          <div className="stat-card-value">{totalTxns}</div>
          <div className="stat-card-label">Linked Transactions</div>
        </div>
        <div className="glass-card stat-card amber animate-fade-in-up delay-3">
          <div className="stat-card-icon"><Shield size={20} /></div>
          <div className="stat-card-value">₹{(totalAmount / 1000).toFixed(0)}K</div>
          <div className="stat-card-label">Total Flagged Amount</div>
        </div>
      </div>

      {/* Evidence Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {items.map((item, i) => (
          <div key={item.id} className="glass-card animate-fade-in-up" style={{ padding: 24, animationDelay: `${i * 0.08}s` }} id={`evidence-${item.id}`}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(236,72,153,0.15)', color: 'var(--primary-400)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Archive size={22} />
              </div>
              <div style={{ flex: 1, minWidth: 250 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--neutral-50)', marginBottom: 8 }}>{item.title}</h3>
                <p className="text-sm text-muted" style={{ lineHeight: 1.6, marginBottom: 12 }}>{item.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Clock size={13} style={{ color: 'var(--neutral-500)' }} />
                    <span className="text-xs text-muted">{item.date}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <FileText size={13} style={{ color: 'var(--neutral-500)' }} />
                    <span className="text-xs text-muted">{item.transactionCount} transactions</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span className="text-xs" style={{ fontWeight: 700, color: 'var(--danger-400)' }}>₹{item.totalAmount.toLocaleString()}</span>
                  </div>
                </div>
                {/* Hash */}
                <div style={{ padding: '8px 12px', background: 'var(--neutral-800)', borderRadius: 8, display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                  <Hash size={12} style={{ color: 'var(--neutral-500)' }} />
                  <code style={{ fontSize: 11, color: 'var(--neutral-400)', fontFamily: 'monospace' }}>{item.hash}</code>
                  <CheckCircle size={12} style={{ color: 'var(--safe-500)' }} />
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <span className={`badge ${item.status === 'stored' ? 'badge-safe' : 'badge-warning'}`}>
                    {item.status === 'stored' ? '✓ Securely Stored' : 'Processing'}
                  </span>
                  <span className="badge badge-primary">{item.type}</span>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flexShrink: 0 }}>
                <button className="btn btn-primary btn-sm" onClick={() => handleExport(item, 'txt')}>
                  <Download size={14} /> Export Report
                </button>
                <button className="btn btn-outline btn-sm" onClick={() => handleExport(item, 'csv')}>
                  <Download size={14} /> Export CSV
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
