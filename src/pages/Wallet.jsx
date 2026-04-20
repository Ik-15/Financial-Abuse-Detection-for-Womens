import { useState } from 'react';
import { Wallet as WalletIcon, Plus, Send, Download, CreditCard, ArrowUpRight, ArrowDownRight, Building } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { transactions } from '../data/mockData';

export default function Wallet() {
  const { user } = useAuth();
  const [showAddMoney, setShowAddMoney] = useState(false);
  const [showSendMoney, setShowSendMoney] = useState(false);

  // Mock balance for HerSafe Wallet
  const balance = 45500;
  
  const recentActivity = transactions.slice(0, 5);

  const ActionModal = ({ title, show, onClose, children }) => {
    if (!show) return null;
    return (
      <div className="modal-overlay">
        <div className="modal-content glass-card animate-fade-in-up">
          <div className="modal-header">
            <h3>{title}</h3>
            <button onClick={onClose} className="btn-close">×</button>
          </div>
          <div className="modal-body">
            {children}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="page-container" id="wallet-page">
      <div className="section-header">
        <h1>HerSafe Wallet</h1>
        <p>Private, secure, and fully under your control.</p>
      </div>

      <div className="wallet-grid">
        {/* Main Balance Card */}
        <div className="glass-card wallet-balance-card">
          <div className="balance-header">
            <div className="balance-icon">
              <WalletIcon size={24} />
            </div>
            <span className="balance-label">Available Balance</span>
          </div>
          <div className="balance-amount">
            ₹{balance.toLocaleString()}
          </div>
          <p className="balance-subtext text-muted">Protected by HerSafe Security Shield</p>
          
          <div className="wallet-actions">
            <button className="btn btn-primary action-btn" onClick={() => setShowAddMoney(true)}>
              <Plus size={18} /> Add Money
            </button>
            <button className="btn btn-secondary action-btn" onClick={() => setShowSendMoney(true)}>
              <Send size={18} /> Send
            </button>
            <button className="btn btn-ghost action-btn">
              <Download size={18} /> Withdraw
            </button>
          </div>
        </div>

        {/* Linked Cards */}
        <div className="glass-card wallet-cards">
          <h3 className="card-title"><CreditCard size={18} /> Linked Methods</h3>
          <div className="linked-methods">
            <div className="method-item">
              <div className="method-icon"><Building size={20} /></div>
              <div className="method-info">
                <h4>HFC Bank</h4>
                <p>Savings **** 4829</p>
              </div>
              <span className="badge badge-safe">Verified</span>
            </div>
            <div className="method-item">
              <div className="method-icon"><CreditCard size={20} /></div>
              <div className="method-info">
                <h4>Visa Debit</h4>
                <p>Card **** 1024</p>
              </div>
              <span className="badge badge-safe">Verified</span>
            </div>
          </div>
          <button className="btn btn-ghost w-full mt-4" style={{border: '1px dashed var(--neutral-600)'}}>
            <Plus size={16} /> Link New Account
          </button>
        </div>

        {/* Recent Activity */}
        <div className="glass-card wallet-activity">
          <h3 className="card-title">Recent Wallet Activity</h3>
          <div className="activity-list">
            {recentActivity.map((tx) => (
              <div key={tx.id} className="activity-item">
                <div className={`activity-icon ${tx.type}`}>
                  {tx.type === 'credit' ? <ArrowDownRight size={16} /> : <ArrowUpRight size={16} />}
                </div>
                <div className="activity-details">
                  <h4>{tx.merchant}</h4>
                  <p>{tx.date}</p>
                </div>
                <div className={`activity-amount ${tx.type}`}>
                  {tx.type === 'credit' ? '+' : '-'}₹{tx.amount.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modals */}
      <ActionModal title="Add Money to Wallet" show={showAddMoney} onClose={() => setShowAddMoney(false)}>
        <p className="text-muted text-sm mb-4">Choose an amount to securely add to your HerSafe Wallet from your linked accounts.</p>
        <input type="number" className="wallet-input" placeholder="₹ Amount" />
        <button className="btn btn-primary w-full mt-4" onClick={() => {
          alert("Funds added successfully!");
          setShowAddMoney(false);
        }}>Confirm Add Funds</button>
      </ActionModal>

      <ActionModal title="Send Secure Payment" show={showSendMoney} onClose={() => setShowSendMoney(false)}>
        <p className="text-muted text-sm mb-4">Send money securely. Receivers will not see your main bank details.</p>
        <input type="text" className="wallet-input mb-4" placeholder="UPI ID or Phone Number" />
        <input type="number" className="wallet-input" placeholder="₹ Amount" />
        <button className="btn btn-primary w-full mt-4" onClick={() => {
          alert("Payment sent successfully!");
          setShowSendMoney(false);
        }}>Send Payment</button>
      </ActionModal>

      <style>{`
        .wallet-grid {
          display: grid;
          grid-template-columns: 1fr 300px;
          gap: var(--space-6);
        }

        .wallet-balance-card {
          grid-column: 1;
          padding: var(--space-8);
          background: linear-gradient(135deg, rgba(236,72,153,0.1) 0%, rgba(124,58,237,0.1) 100%), rgba(26,18,21,0.6);
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .balance-header {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          margin-bottom: var(--space-4);
        }

        .balance-icon {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: var(--gradient-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          box-shadow: 0 0 20px rgba(236,72,153,0.4);
        }

        .balance-label {
          font-size: var(--text-lg);
          font-weight: 600;
          color: var(--neutral-300);
        }

        .balance-amount {
          font-size: 3.5rem;
          font-weight: 800;
          color: var(--neutral-50);
          line-height: 1.1;
          margin-bottom: var(--space-2);
        }

        .wallet-actions {
          display: flex;
          gap: var(--space-4);
          margin-top: var(--space-8);
        }

        .action-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-2);
          padding: var(--space-4);
          font-weight: 600;
        }

        .wallet-cards {
          grid-column: 2;
          padding: var(--space-6);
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

        .linked-methods {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }

        .method-item {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-3);
          background: rgba(255,255,255,0.03);
          border-radius: var(--radius-md);
          border: 1px solid rgba(255,255,255,0.05);
        }

        .method-icon {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-sm);
          background: rgba(124,58,237,0.1);
          color: var(--primary-400);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .method-info {
          flex: 1;
        }

        .method-info h4 {
          font-size: var(--text-sm);
          font-weight: 600;
          color: var(--neutral-200);
        }

        .method-info p {
          font-size: var(--text-xs);
          color: var(--neutral-400);
        }

        .wallet-activity {
          grid-column: 1 / -1;
          padding: var(--space-6);
        }

        .activity-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }

        .activity-item {
          display: flex;
          align-items: center;
          gap: var(--space-4);
          padding: var(--space-3) var(--space-4);
          background: rgba(255,255,255,0.02);
          border-radius: var(--radius-md);
          border: 1px solid transparent;
          transition: var(--transition-base);
        }

        .activity-item:hover {
          background: rgba(236,72,153,0.05);
          border-color: var(--glass-border);
        }

        .activity-icon {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .activity-icon.credit { background: rgba(16, 185, 129, 0.15); color: var(--safe-500); }
        .activity-icon.debit { background: rgba(239, 68, 68, 0.15); color: var(--danger-500); }

        .activity-details {
          flex: 1;
        }

        .activity-details h4 {
          font-size: var(--text-sm);
          font-weight: 600;
          color: var(--neutral-200);
        }

        .activity-details p {
          font-size: var(--text-xs);
          color: var(--neutral-500);
        }

        .activity-amount {
          font-weight: 700;
          font-size: var(--text-base);
        }

        .activity-amount.credit { color: var(--safe-400); }
        .activity-amount.debit { color: var(--danger-400); }

        /* Modal Styles */
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          padding: var(--space-4);
        }

        .modal-content {
          width: 100%;
          max-width: 400px;
          padding: var(--space-6);
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--space-4);
        }

        .modal-header h3 {
          font-size: var(--text-lg);
          font-weight: 700;
          color: var(--neutral-100);
        }

        .btn-close {
          background: transparent;
          border: none;
          color: var(--neutral-400);
          font-size: 1.5rem;
          cursor: pointer;
        }

        .btn-close:hover {
          color: white;
        }

        .wallet-input {
          width: 100%;
          padding: 14px 16px;
          background: rgba(10, 10, 15, 0.6);
          border: 1px solid var(--neutral-700);
          border-radius: var(--radius-md);
          color: var(--neutral-100);
          font-size: var(--text-base);
        }

        .wallet-input:focus {
          border-color: var(--primary-500);
          box-shadow: 0 0 0 3px rgba(236,72,153,0.15);
          outline: none;
        }

        @media (max-width: 1024px) {
          .wallet-grid {
            grid-template-columns: 1fr;
          }
          .wallet-balance-card {
            padding: var(--space-6);
          }
          .balance-amount {
            font-size: 2.5rem;
          }
          .wallet-actions {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
}
