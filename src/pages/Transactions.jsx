import { useState, useMemo } from 'react';
import {
  Search, Filter, AlertTriangle, ArrowUpRight, ArrowDownRight,
  Calendar, ChevronDown
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { transactions, getWeeklySpending } from '../data/mockData';

export default function Transactions() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterRisk, setFilterRisk] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  const weeklyData = useMemo(() => getWeeklySpending(transactions), []);

  const filtered = useMemo(() => {
    let result = [...transactions];

    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      result = result.filter(t =>
        t.description.toLowerCase().includes(lower) ||
        t.category.toLowerCase().includes(lower)
      );
    }

    if (filterType !== 'all') {
      result = result.filter(t => t.type === filterType);
    }

    if (filterRisk !== 'all') {
      if (filterRisk === 'flagged') result = result.filter(t => t.flagged);
      else if (filterRisk === 'safe') result = result.filter(t => !t.flagged);
    }

    if (sortBy === 'amount') result.sort((a, b) => b.amount - a.amount);
    else result.sort((a, b) => new Date(b.date) - new Date(a.date));

    return result;
  }, [searchTerm, filterType, filterRisk, sortBy]);

  const totalDebits = transactions.filter(t => t.type === 'debit').reduce((s, t) => s + t.amount, 0);
  const totalCredits = transactions.filter(t => t.type === 'credit').reduce((s, t) => s + t.amount, 0);
  const flaggedTotal = transactions.filter(t => t.flagged).reduce((s, t) => s + t.amount, 0);

  return (
    <div className="page-container" id="transactions-page">
      <div className="section-header">
        <h1>Transaction Monitor</h1>
        <p>AI-analyzed transaction patterns with risk flagging</p>
      </div>

      {/* Quick Stats */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="glass-card stat-card green animate-fade-in-up delay-1">
          <div className="stat-card-icon"><ArrowDownRight size={20} /></div>
          <div className="stat-card-value">₹{(totalCredits / 1000).toFixed(0)}K</div>
          <div className="stat-card-label">Total Credits</div>
        </div>
        <div className="glass-card stat-card purple animate-fade-in-up delay-2">
          <div className="stat-card-icon"><ArrowUpRight size={20} /></div>
          <div className="stat-card-value">₹{(totalDebits / 1000).toFixed(0)}K</div>
          <div className="stat-card-label">Total Debits</div>
        </div>
        <div className="glass-card stat-card red animate-fade-in-up delay-3">
          <div className="stat-card-icon"><AlertTriangle size={20} /></div>
          <div className="stat-card-value">₹{(flaggedTotal / 1000).toFixed(0)}K</div>
          <div className="stat-card-label">Flagged Amount</div>
        </div>
      </div>

      {/* Chart */}
      <div className="glass-card-static p-6 mb-6 animate-fade-in-up">
        <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--neutral-100)', marginBottom: 'var(--space-4)' }}>
          Weekly Spending: Normal vs Flagged
        </h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="week" stroke="#6b6b8a" fontSize={10} angle={-20} textAnchor="end" height={40} />
            <YAxis stroke="#6b6b8a" fontSize={11} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
            <Tooltip
              contentStyle={{ background: 'rgba(26,18,21,0.95)', border: '1px solid rgba(236,72,153,0.3)', borderRadius: '10px' }}
              labelStyle={{ color: '#b4b4cc' }}
            />
            <Bar dataKey="normal" fill="#ec4899" radius={[4, 4, 0, 0]} name="Normal" />
            <Bar dataKey="flagged" fill="#ef4444" radius={[4, 4, 0, 0]} name="Flagged" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Filters */}
      <div className="glass-card-static p-4 mb-6 animate-fade-in-up" id="transaction-filters">
        <div className="txn-filters">
          <div className="txn-search">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="input-field"
              id="txn-search-input"
              style={{ paddingLeft: '36px' }}
            />
          </div>
          <div className="filter-group">
            <select value={filterType} onChange={e => setFilterType(e.target.value)} className="select-field" id="type-filter">
              <option value="all">All Types</option>
              <option value="credit">Credits</option>
              <option value="debit">Debits</option>
            </select>
            <select value={filterRisk} onChange={e => setFilterRisk(e.target.value)} className="select-field" id="risk-filter">
              <option value="all">All Risk Levels</option>
              <option value="flagged">Flagged Only</option>
              <option value="safe">Safe Only</option>
            </select>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="select-field" id="sort-select">
              <option value="date">Sort by Date</option>
              <option value="amount">Sort by Amount</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results count */}
      <p className="text-sm text-muted mb-4">
        Showing {filtered.length} of {transactions.length} transactions
      </p>

      {/* Table */}
      <div className="glass-card-static animate-fade-in-up" style={{ overflow: 'auto' }}>
        <table className="data-table" id="transactions-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Type</th>
              <th>Risk</th>
            </tr>
          </thead>
          <tbody>
            {filtered.slice(0, 50).map(txn => (
              <tr key={txn.id} className={txn.flagged ? 'flagged-row' : ''}>
                <td>
                  <span className="flex items-center gap-2">
                    <Calendar size={13} style={{ color: 'var(--neutral-500)' }} />
                    {txn.date}
                  </span>
                </td>
                <td>
                  <div>
                    <span style={{ fontWeight: 500, color: 'var(--neutral-200)' }}>{txn.description}</span>
                    {txn.flagReason && (
                      <span className="txn-flag-reason">
                        <AlertTriangle size={10} /> {txn.flagReason}
                      </span>
                    )}
                  </div>
                </td>
                <td><span className="badge badge-primary">{txn.category}</span></td>
                <td style={{
                  fontWeight: 700,
                  color: txn.type === 'credit' ? 'var(--safe-400)' : 'var(--neutral-200)'
                }}>
                  {txn.type === 'credit' ? '+' : '-'}₹{txn.amount.toLocaleString()}
                </td>
                <td>
                  <span className={`badge ${txn.type === 'credit' ? 'badge-safe' : 'badge-info'}`}>
                    {txn.type}
                  </span>
                </td>
                <td>
                  {txn.flagged ? (
                    <span className={`badge ${txn.riskLevel === 'critical' ? 'badge-danger' : 'badge-warning'}`}>
                      {txn.riskLevel}
                    </span>
                  ) : (
                    <span className="badge badge-safe">safe</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style>{`
        .txn-filters {
          display: flex;
          align-items: center;
          gap: var(--space-4);
          flex-wrap: wrap;
        }

        .txn-search {
          position: relative;
          flex: 1;
          min-width: 200px;
        }

        .txn-search svg {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--neutral-500);
          pointer-events: none;
        }

        .filter-group {
          display: flex;
          gap: var(--space-3);
          flex-wrap: wrap;
        }

        .filter-group .select-field {
          width: auto;
          min-width: 140px;
        }

        .flagged-row {
          background: rgba(239, 68, 68, 0.03) !important;
        }

        .flagged-row:hover {
          background: rgba(239, 68, 68, 0.06) !important;
        }

        .txn-flag-reason {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: var(--text-xs);
          color: var(--danger-400);
          margin-top: 4px;
        }

        @media (max-width: 768px) {
          .txn-filters {
            flex-direction: column;
          }
          .filter-group {
            width: 100%;
          }
          .filter-group .select-field {
            flex: 1;
          }
        }
      `}</style>
    </div>
  );
}
