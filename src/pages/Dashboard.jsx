import { useMemo } from 'react';
import {
  ArrowLeftRight,
  ShieldAlert,
  TrendingUp,
  Wallet,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Shield
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar
} from 'recharts';
import {
  transactions,
  alerts,
  calculateRiskScore,
  getSpendingByCategory,
  getMonthlyTrend,
  getWeeklySpending
} from '../data/mockData';

const COLORS = ['#ec4899', '#f472b6', '#f9a8d4', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444', '#fb7185'];

function RiskGauge({ score }) {
  const radius = 80;
  const circumference = Math.PI * radius;
  const progress = (score / 100) * circumference;
  const color = score >= 70 ? '#ef4444' : score >= 40 ? '#f59e0b' : '#10b981';
  const label = score >= 70 ? 'HIGH RISK' : score >= 40 ? 'MODERATE' : 'LOW RISK';

  return (
    <div className="risk-gauge-container">
      <svg width="200" height="120" viewBox="0 0 200 120">
        <path
          d="M 15 105 A 80 80 0 0 1 185 105"
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M 15 105 A 80 80 0 0 1 185 105"
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={`${progress} ${circumference}`}
          style={{
            filter: `drop-shadow(0 0 8px ${color})`,
            transition: 'stroke-dasharray 1.5s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
        />
        <text x="100" y="85" textAnchor="middle" fill="white" fontSize="36" fontWeight="800">
          {score}
        </text>
        <text x="100" y="108" textAnchor="middle" fill={color} fontSize="11" fontWeight="700" letterSpacing="1">
          {label}
        </text>
      </svg>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'rgba(26,18,21,0.95)',
      border: '1px solid rgba(236,72,153,0.3)',
      borderRadius: '10px',
      padding: '12px 16px',
      backdropFilter: 'blur(10px)',
    }}>
      <p style={{ color: '#b4b4cc', fontSize: '12px', marginBottom: '6px' }}>{label}</p>
      {payload.map((entry, i) => (
        <p key={i} style={{ color: entry.color, fontWeight: 600, fontSize: '13px' }}>
          {entry.name}: ₹{entry.value?.toLocaleString()}
        </p>
      ))}
    </div>
  );
};

export default function Dashboard() {
  const riskScore = useMemo(() => calculateRiskScore(transactions), []);
  const spendingByCategory = useMemo(() => getSpendingByCategory(transactions), []);
  const monthlyTrend = useMemo(() => getMonthlyTrend(transactions), []);
  const weeklySpending = useMemo(() => getWeeklySpending(transactions), []);
  const unreadAlerts = alerts.filter(a => !a.read);
  const totalFlagged = transactions.filter(t => t.flagged).length;
  const totalSpent = transactions.filter(t => t.type === 'debit').reduce((s, t) => s + t.amount, 0);
  const totalIncome = transactions.filter(t => t.type === 'credit').reduce((s, t) => s + t.amount, 0);

  return (
    <div className="page-container" id="dashboard-page">
      <div className="section-header">
        <h1>Safety Dashboard</h1>
        <p>AI-powered analysis of your financial activity and safety status</p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="glass-card stat-card purple animate-fade-in-up delay-1">
          <div className="stat-card-icon"><ArrowLeftRight size={20} /></div>
          <div className="stat-card-value">{transactions.length}</div>
          <div className="stat-card-label">Total Transactions</div>
          <div className="stat-card-change down"><ArrowDownRight size={12} /> Last 80 days</div>
        </div>
        <div className="glass-card stat-card red animate-fade-in-up delay-2">
          <div className="stat-card-icon"><ShieldAlert size={20} /></div>
          <div className="stat-card-value">{totalFlagged}</div>
          <div className="stat-card-label">Flagged Suspicious</div>
          <div className="stat-card-change up"><ArrowUpRight size={12} /> +300% vs avg</div>
        </div>
        <div className="glass-card stat-card green animate-fade-in-up delay-3">
          <div className="stat-card-icon"><Wallet size={20} /></div>
          <div className="stat-card-value">₹{(totalIncome / 1000).toFixed(0)}K</div>
          <div className="stat-card-label">Total Income</div>
          <div className="stat-card-change down"><ArrowDownRight size={12} /> 3 months</div>
        </div>
        <div className="glass-card stat-card amber animate-fade-in-up delay-4">
          <div className="stat-card-icon"><AlertTriangle size={20} /></div>
          <div className="stat-card-value">{unreadAlerts.length}</div>
          <div className="stat-card-label">Unread Alerts</div>
          <div className="stat-card-change up"><ArrowUpRight size={12} /> Needs attention</div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="dashboard-grid">
        {/* Risk Score */}
        <div className="glass-card dashboard-risk animate-fade-in-up delay-2" id="risk-score-card">
          <h3 className="card-title"><Shield size={18} /> Financial Abuse Risk Score</h3>
          <RiskGauge score={riskScore} />
          <div className="risk-factors">
            <div className="risk-factor">
              <span className="risk-factor-dot critical" />
              <span>Repeated transfers to same person</span>
            </div>
            <div className="risk-factor">
              <span className="risk-factor-dot critical" />
              <span>Savings account draining</span>
            </div>
            <div className="risk-factor">
              <span className="risk-factor-dot warning" />
              <span>Unusual ATM withdrawals</span>
            </div>
            <div className="risk-factor">
              <span className="risk-factor-dot warning" />
              <span>Unauthorized device access</span>
            </div>
          </div>
        </div>

        {/* Spending Trend */}
        <div className="glass-card dashboard-trend animate-fade-in-up delay-3" id="spending-trend-card">
          <h3 className="card-title"><TrendingUp size={18} /> Monthly Overview</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={monthlyTrend}>
              <defs>
                <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="flaggedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" stroke="#6b6b8a" fontSize={12} />
              <YAxis stroke="#6b6b8a" fontSize={12} tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="income" stroke="#10b981" fill="url(#incomeGrad)" strokeWidth={2} name="Income" />
              <Area type="monotone" dataKey="expenses" stroke="#ec4899" fill="url(#expenseGrad)" strokeWidth={2} name="Expenses" />
              <Area type="monotone" dataKey="flagged" stroke="#ef4444" fill="url(#flaggedGrad)" strokeWidth={2} name="Flagged" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Spending by Category */}
        <div className="glass-card dashboard-pie animate-fade-in-up delay-4" id="category-chart">
          <h3 className="card-title">Spending Breakdown</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={spendingByCategory.slice(0, 6)}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
                dataKey="value"
              >
                {spendingByCategory.slice(0, 6).map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="pie-legend">
            {spendingByCategory.slice(0, 6).map((cat, i) => (
              <div key={cat.name} className="pie-legend-item">
                <span className="pie-dot" style={{ background: COLORS[i % COLORS.length] }} />
                <span className="pie-label">{cat.name}</span>
                <span className="pie-value">₹{(cat.value / 1000).toFixed(1)}K</span>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Spending Bar Chart */}
        <div className="glass-card dashboard-weekly animate-fade-in-up delay-5" id="weekly-chart">
          <h3 className="card-title">Weekly Spending Analysis</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklySpending}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="week" stroke="#6b6b8a" fontSize={10} angle={-30} textAnchor="end" height={50} />
              <YAxis stroke="#6b6b8a" fontSize={12} tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="normal" fill="#ec4899" radius={[4, 4, 0, 0]} name="Normal" />
              <Bar dataKey="flagged" fill="#ef4444" radius={[4, 4, 0, 0]} name="Flagged" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Alerts */}
        <div className="glass-card dashboard-alerts animate-fade-in-up delay-3" id="recent-alerts">
          <h3 className="card-title"><ShieldAlert size={18} /> Recent Safety Alerts</h3>
          <div className="alert-list">
            {alerts.slice(0, 4).map(alert => (
              <div key={alert.id} className={`alert-item ${alert.type}`}>
                <div className={`alert-icon-wrap ${alert.type}`}>
                  {alert.type === 'critical' ? <AlertTriangle size={16} /> : <ShieldAlert size={16} />}
                </div>
                <div className="alert-content">
                  <div className="alert-title">{alert.title}</div>
                  <div className="alert-desc">{alert.description.substring(0, 80)}...</div>
                  <div className="alert-meta">
                    <span className={`badge badge-${alert.type === 'critical' ? 'danger' : alert.type === 'warning' ? 'warning' : 'info'}`}>
                      {alert.type}
                    </span>
                    <span className="alert-date">{alert.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .dashboard-grid {
          display: grid;
          grid-template-columns: 1fr 2fr;
          grid-template-rows: auto auto;
          gap: var(--space-6);
        }

        .dashboard-risk {
          padding: var(--space-6);
          grid-row: span 1;
        }

        .dashboard-trend {
          padding: var(--space-6);
        }

        .dashboard-pie {
          padding: var(--space-6);
        }

        .dashboard-weekly {
          padding: var(--space-6);
        }

        .dashboard-alerts {
          padding: var(--space-6);
          grid-column: span 2;
        }

        .card-title {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--text-base);
          font-weight: 700;
          color: var(--neutral-100);
          margin-bottom: var(--space-5);
        }

        .risk-gauge-container {
          display: flex;
          justify-content: center;
          margin-bottom: var(--space-4);
        }

        .risk-factors {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }

        .risk-factor {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          font-size: var(--text-sm);
          color: var(--neutral-300);
        }

        .risk-factor-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .risk-factor-dot.critical {
          background: var(--danger-500);
          box-shadow: 0 0 6px var(--danger-500);
        }

        .risk-factor-dot.warning {
          background: var(--warning-500);
          box-shadow: 0 0 6px var(--warning-500);
        }

        .pie-legend {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
          margin-top: var(--space-2);
        }

        .pie-legend-item {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-size: var(--text-xs);
        }

        .pie-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .pie-label {
          color: var(--neutral-300);
          flex: 1;
        }

        .pie-value {
          color: var(--neutral-400);
          font-weight: 600;
        }

        .alert-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }

        .alert-item {
          display: flex;
          gap: var(--space-4);
          padding: var(--space-4);
          background: rgba(255,255,255,0.02);
          border-radius: var(--radius-md);
          border: 1px solid transparent;
          transition: all var(--transition-fast);
        }

        .alert-item:hover {
          background: rgba(236,72,153,0.05);
          border-color: var(--glass-border);
        }

        .alert-item.critical {
          border-left: 3px solid var(--danger-500);
        }

        .alert-item.warning {
          border-left: 3px solid var(--warning-500);
        }

        .alert-item.info {
          border-left: 3px solid var(--info-500);
        }

        .alert-icon-wrap {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .alert-icon-wrap.critical {
          background: rgba(239,68,68,0.15);
          color: var(--danger-400);
        }

        .alert-icon-wrap.warning {
          background: rgba(245,158,11,0.15);
          color: var(--warning-400);
        }

        .alert-icon-wrap.info {
          background: rgba(59,130,246,0.15);
          color: var(--info-400);
        }

        .alert-content {
          flex: 1;
          min-width: 0;
        }

        .alert-title {
          font-weight: 600;
          font-size: var(--text-sm);
          color: var(--neutral-100);
          margin-bottom: var(--space-1);
        }

        .alert-desc {
          font-size: var(--text-xs);
          color: var(--neutral-400);
          margin-bottom: var(--space-2);
          line-height: 1.5;
        }

        .alert-meta {
          display: flex;
          align-items: center;
          gap: var(--space-3);
        }

        .alert-date {
          font-size: var(--text-xs);
          color: var(--neutral-500);
        }

        @media (max-width: 1024px) {
          .dashboard-grid {
            grid-template-columns: 1fr;
          }
          .dashboard-alerts {
            grid-column: span 1;
          }
        }
      `}</style>
    </div>
  );
}
