import { useState } from 'react';
import { PiggyBank, Target, TrendingUp, DollarSign, Plus, Trash2, Lightbulb } from 'lucide-react';

const investmentTips = [
  { title: 'Start a Recurring Deposit', desc: 'Even ₹500/month grows significantly over time with compound interest.', risk: 'Low' },
  { title: 'Sukanya Samriddhi Yojana', desc: 'Government scheme for girl child with 8.2% interest and tax benefits.', risk: 'Low' },
  { title: 'Mutual Fund SIPs', desc: 'Start with ₹100/month. Diversified growth with professional management.', risk: 'Medium' },
  { title: 'Gold Savings Scheme', desc: 'Save monthly towards gold purchase. Physical or digital gold options.', risk: 'Low' },
  { title: 'Public Provident Fund', desc: '15-year investment with 7.1% interest. Great for long-term savings.', risk: 'Low' },
];

export default function FinancialTools() {
  const [income, setIncome] = useState(45000);
  const [expenses, setExpenses] = useState([
    { id: 1, name: 'Rent', amount: 12000 },
    { id: 2, name: 'Groceries', amount: 6000 },
    { id: 3, name: 'Utilities', amount: 3000 },
    { id: 4, name: 'Transport', amount: 2000 },
    { id: 5, name: 'Education', amount: 5000 },
  ]);
  const [newExpName, setNewExpName] = useState('');
  const [newExpAmount, setNewExpAmount] = useState('');
  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
  const savings = income - totalExpenses;

  const [goals, setGoals] = useState([
    { id: 1, name: 'Emergency Fund', target: 100000, saved: 35000 },
    { id: 2, name: 'Education Fund', target: 200000, saved: 45000 },
    { id: 3, name: 'Independent Housing', target: 500000, saved: 80000 },
  ]);

  const addExpense = () => {
    if (newExpName && newExpAmount) {
      setExpenses(prev => [...prev, { id: Date.now(), name: newExpName, amount: parseInt(newExpAmount) }]);
      setNewExpName(''); setNewExpAmount('');
    }
  };

  const removeExpense = (id) => setExpenses(prev => prev.filter(e => e.id !== id));

  return (
    <div className="page-container" id="financial-tools-page">
      <div className="section-header">
        <h1>Financial Independence Tools</h1>
        <p>Budget, save, and build your path to financial freedom</p>
      </div>

      <div className="grid-2">
        {/* Budget Builder */}
        <div className="glass-card p-6 animate-fade-in-up delay-1" id="budget-builder">
          <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--neutral-100)', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
            <DollarSign size={18} /> Budget Builder
          </h3>
          <div style={{ marginBottom: 20 }}>
            <label className="text-sm text-muted" style={{ display: 'block', marginBottom: 6 }}>Monthly Income</label>
            <input type="number" value={income} onChange={e => setIncome(parseInt(e.target.value) || 0)} className="input-field" id="income-input" />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label className="text-sm text-muted" style={{ display: 'block', marginBottom: 8 }}>Expenses</label>
            {expenses.map(exp => (
              <div key={exp.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--neutral-800)' }}>
                <span className="text-sm" style={{ color: 'var(--neutral-200)' }}>{exp.name}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--neutral-300)' }}>₹{exp.amount.toLocaleString()}</span>
                  <button onClick={() => removeExpense(exp.id)} style={{ color: 'var(--neutral-500)', padding: 4 }}><Trash2 size={14} /></button>
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            <input type="text" placeholder="Expense name" value={newExpName} onChange={e => setNewExpName(e.target.value)} className="input-field" style={{ flex: 1 }} />
            <input type="number" placeholder="Amount" value={newExpAmount} onChange={e => setNewExpAmount(e.target.value)} className="input-field" style={{ width: 100 }} />
            <button className="btn btn-primary btn-sm" onClick={addExpense}><Plus size={14} /></button>
          </div>
          <div style={{ padding: 16, background: savings >= 0 ? 'rgba(16,185,129,0.08)' : 'rgba(239,68,68,0.08)', border: `1px solid ${savings >= 0 ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)'}`, borderRadius: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span className="text-sm text-muted">Total Expenses</span>
              <span style={{ fontWeight: 700, color: 'var(--neutral-200)' }}>₹{totalExpenses.toLocaleString()}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span className="text-sm" style={{ fontWeight: 600, color: savings >= 0 ? 'var(--safe-400)' : 'var(--danger-400)' }}>Monthly Savings</span>
              <span style={{ fontWeight: 800, fontSize: 20, color: savings >= 0 ? 'var(--safe-400)' : 'var(--danger-400)' }}>₹{savings.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Savings Goals */}
        <div className="glass-card p-6 animate-fade-in-up delay-2" id="savings-goals">
          <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--neutral-100)', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Target size={18} /> Savings Goals
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {goals.map(goal => {
              const pct = Math.round((goal.saved / goal.target) * 100);
              return (
                <div key={goal.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <span style={{ fontWeight: 600, color: 'var(--neutral-200)', fontSize: 14 }}>{goal.name}</span>
                    <span className="text-sm text-muted">{pct}%</span>
                  </div>
                  <div className="progress-bar" style={{ marginBottom: 6 }}>
                    <div className={`progress-fill ${pct >= 50 ? 'green' : 'purple'}`} style={{ width: `${pct}%` }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span className="text-xs text-muted">₹{goal.saved.toLocaleString()} saved</span>
                    <span className="text-xs text-muted">Target: ₹{goal.target.toLocaleString()}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Micro-Investment Guidance */}
      <div className="glass-card-static p-6 mt-6 animate-fade-in-up delay-3" id="investment-tips">
        <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--neutral-100)', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
          <TrendingUp size={18} /> Micro-Investment Guidance
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {investmentTips.map((tip, i) => (
            <div key={i} style={{ padding: 20, background: 'rgba(255,255,255,0.02)', border: '1px solid var(--neutral-700)', borderRadius: 12, transition: 'all 0.25s ease' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <Lightbulb size={16} style={{ color: 'var(--warning-400)' }} />
                <h4 style={{ fontSize: 14, fontWeight: 700, color: 'var(--neutral-100)' }}>{tip.title}</h4>
              </div>
              <p className="text-sm text-muted" style={{ lineHeight: 1.6, marginBottom: 8 }}>{tip.desc}</p>
              <span className={`badge ${tip.risk === 'Low' ? 'badge-safe' : 'badge-warning'}`}>Risk: {tip.risk}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
