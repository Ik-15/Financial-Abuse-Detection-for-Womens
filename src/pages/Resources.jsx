import { useState } from 'react';
import { Search, Phone, Globe, MapPin, ExternalLink, Heart, Scale, Building, Headphones, Shield } from 'lucide-react';
import { supportResources } from '../data/mockData';

const categoryIcons = { Helpline: Headphones, 'Legal Support': Scale, NGO: Heart, Shelter: Building, 'Financial Aid': Shield };
const categoryColors = { Helpline: '#ef4444', 'Legal Support': '#3b82f6', NGO: '#f472b6', Shelter: '#f59e0b', 'Financial Aid': '#10b981' };

export default function Resources() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const categories = ['all', ...new Set(supportResources.map(r => r.category))];

  const filtered = supportResources.filter(r => {
    const matchSearch = !search || r.name.toLowerCase().includes(search.toLowerCase()) || r.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'all' || r.category === category;
    return matchSearch && matchCat;
  });

  return (
    <div className="page-container" id="resources-page">
      <div className="section-header">
        <h1>Support Resources</h1>
        <p>Helplines, legal support, NGOs, and shelters for women in need</p>
      </div>

      {/* Important Banner */}
      <div className="glass-card-static p-4 mb-6 animate-fade-in-up" style={{ border: '1px solid rgba(16,185,129,0.2)', background: 'rgba(16,185,129,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Shield size={20} style={{ color: 'var(--safe-400)', flexShrink: 0 }} />
          <p className="text-sm" style={{ color: 'var(--safe-300)' }}>
            <strong>Your safety is our priority.</strong> All contact information is verified. Call records will not be saved in this app. Use Safe Mode if you need to hide the app quickly.
          </p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="glass-card-static p-4 mb-6 animate-fade-in-up" style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--neutral-500)' }} />
          <input type="text" placeholder="Search resources..." value={search} onChange={e => setSearch(e.target.value)} className="input-field" style={{ paddingLeft: 36 }} id="resource-search" />
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setCategory(cat)} style={{
              padding: '6px 14px', borderRadius: 9999, fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s ease',
              background: category === cat ? 'rgba(236,72,153,0.2)' : 'var(--neutral-800)',
              color: category === cat ? 'var(--primary-400)' : 'var(--neutral-400)',
              border: `1px solid ${category === cat ? 'var(--primary-500)' : 'var(--neutral-700)'}`
            }}>{cat === 'all' ? 'All' : cat}</button>
          ))}
        </div>
      </div>

      {/* Resource Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20 }}>
        {filtered.map((resource, i) => {
          const Icon = categoryIcons[resource.category] || Shield;
          const color = categoryColors[resource.category] || '#ec4899';
          return (
            <div key={resource.id} className="glass-card animate-fade-in-up" style={{ padding: 24, animationDelay: `${i * 0.05}s` }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 16 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', background: `${color}20`, color, flexShrink: 0 }}>
                  <Icon size={22} />
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--neutral-50)', marginBottom: 4 }}>{resource.name}</h3>
                  <span className="badge" style={{ background: `${color}20`, color, border: `1px solid ${color}40`, fontSize: 11 }}>{resource.category}</span>
                </div>
              </div>
              <p className="text-sm text-muted" style={{ lineHeight: 1.6, marginBottom: 16 }}>{resource.description}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Phone size={14} style={{ color: 'var(--neutral-500)' }} />
                  <span style={{ fontWeight: 600, color: 'var(--neutral-200)', fontSize: 14 }}>{resource.phone}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <MapPin size={14} style={{ color: 'var(--neutral-500)' }} />
                  <span className="text-sm text-muted">{resource.region}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Globe size={14} style={{ color: 'var(--neutral-500)' }} />
                  <span className="text-sm text-muted">{resource.language.join(', ')}</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <a href={`tel:${resource.phone}`} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                  <Phone size={14} /> Call Now
                </a>
                {resource.website && (
                  <a href={resource.website} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm" style={{ flex: 1 }}>
                    <ExternalLink size={14} /> Website
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
