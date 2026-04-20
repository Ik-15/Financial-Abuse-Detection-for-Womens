import { useState } from 'react';
import { AlertTriangle, ShieldAlert, Info, CheckCircle, ChevronRight, Bell, BellOff, Shield } from 'lucide-react';
import { alerts } from '../data/mockData';

export default function Alerts() {
  const [filter, setFilter] = useState('all');
  const [alertList, setAlertList] = useState(alerts);
  const [expandedId, setExpandedId] = useState(null);

  const filtered = filter === 'all' ? alertList : alertList.filter(a => a.type === filter);
  const unread = alertList.filter(a => !a.read).length;
  const critical = alertList.filter(a => a.type === 'critical').length;
  const warnings = alertList.filter(a => a.type === 'warning').length;

  const markAllRead = () => setAlertList(prev => prev.map(a => ({ ...a, read: true })));

  const getIcon = (type) => {
    if (type === 'critical') return <AlertTriangle size={18} />;
    if (type === 'warning') return <ShieldAlert size={18} />;
    return <Info size={18} />;
  };

  return (
    <div className="page-container" id="alerts-page">
      <div className="section-header">
        <h1>Safety Alerts</h1>
        <p>AI-detected financial abuse patterns and suspicious activity</p>
      </div>

      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="glass-card stat-card red animate-fade-in-up delay-1">
          <div className="stat-card-icon"><AlertTriangle size={20} /></div>
          <div className="stat-card-value">{critical}</div>
          <div className="stat-card-label">Critical Alerts</div>
        </div>
        <div className="glass-card stat-card amber animate-fade-in-up delay-2">
          <div className="stat-card-icon"><ShieldAlert size={20} /></div>
          <div className="stat-card-value">{warnings}</div>
          <div className="stat-card-label">Warnings</div>
        </div>
        <div className="glass-card stat-card blue animate-fade-in-up delay-3">
          <div className="stat-card-icon"><Bell size={20} /></div>
          <div className="stat-card-value">{unread}</div>
          <div className="stat-card-label">Unread</div>
        </div>
        <div className="glass-card stat-card green animate-fade-in-up delay-4">
          <div className="stat-card-icon"><Shield size={20} /></div>
          <div className="stat-card-value">{alertList.length}</div>
          <div className="stat-card-label">Total Alerts</div>
        </div>
      </div>

      {unread > 0 && (
        <div className="glass-card-static p-4 mb-6 animate-fade-in-up" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid rgba(239,68,68,0.2)', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: 'var(--danger-500)', animation: 'pulse 1.5s ease-in-out infinite', boxShadow: '0 0 10px var(--danger-500)' }} />
            <div>
              <strong style={{ color: 'var(--neutral-100)' }}>Discreet Alert Mode Active</strong>
              <p className="text-sm text-muted">{unread} safety alerts require attention. Notifications hidden from external visibility.</p>
            </div>
          </div>
          <button className="btn btn-outline btn-sm" onClick={markAllRead}><BellOff size={14} /> Mark All Read</button>
        </div>
      )}

      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        {['all', 'critical', 'warning', 'info'].map(type => (
          <button key={type} onClick={() => setFilter(type)} style={{
            padding: '8px 16px', borderRadius: 9999, fontSize: 14, fontWeight: 600,
            background: filter === type ? 'rgba(236,72,153,0.2)' : 'var(--neutral-800)',
            color: filter === type ? 'var(--primary-400)' : 'var(--neutral-400)',
            border: `1px solid ${filter === type ? 'var(--primary-500)' : 'var(--neutral-700)'}`,
            cursor: 'pointer', transition: 'all 0.15s ease'
          }}>{type === 'all' ? 'All' : type.charAt(0).toUpperCase() + type.slice(1)}</button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {filtered.map((alert, i) => (
          <div key={alert.id} className="glass-card animate-fade-in-up" style={{
            padding: 20, cursor: 'pointer',
            borderLeft: `3px solid ${alert.type === 'critical' ? 'var(--danger-500)' : alert.type === 'warning' ? 'var(--warning-500)' : 'var(--info-500)'}`,
            animationDelay: `${i * 0.05}s`
          }} onClick={() => setExpandedId(expandedId === alert.id ? null : alert.id)}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <div style={{
                width: 42, height: 42, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: alert.type === 'critical' ? 'rgba(239,68,68,0.15)' : alert.type === 'warning' ? 'rgba(245,158,11,0.15)' : 'rgba(59,130,246,0.15)',
                color: alert.type === 'critical' ? 'var(--danger-400)' : alert.type === 'warning' ? 'var(--warning-400)' : 'var(--info-400)',
                flexShrink: 0
              }}>{getIcon(alert.type)}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--neutral-100)' }}>{alert.title}</h3>
                  {!alert.read && <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--primary-500)', flexShrink: 0 }} />}
                </div>
                <p className="text-sm text-muted" style={{ lineHeight: 1.6, marginBottom: 12 }}>{alert.description}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span className={`badge badge-${alert.type === 'critical' ? 'danger' : alert.type === 'warning' ? 'warning' : 'info'}`}>{alert.type}</span>
                  <span className="badge badge-primary">{alert.category}</span>
                  <span className="text-xs text-muted">{alert.date}</span>
                </div>
              </div>
              <ChevronRight size={18} style={{ color: 'var(--neutral-500)', flexShrink: 0, marginTop: 12, transition: 'transform 0.25s ease', transform: expandedId === alert.id ? 'rotate(90deg)' : 'none' }} />
            </div>
            {expandedId === alert.id && (
              <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--neutral-700)', animation: 'fadeInUp 0.3s ease' }}>
                <div style={{ display: 'flex', gap: 12, padding: 16, background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 10, color: 'var(--safe-400)' }}>
                  <CheckCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong style={{ display: 'block', marginBottom: 4, fontSize: 14 }}>Recommended Action</strong>
                    <p style={{ color: 'var(--neutral-300)', fontSize: 14, lineHeight: 1.5 }}>{alert.recommendation}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
