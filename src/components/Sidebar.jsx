import { NavLink, useLocation } from 'react-router-dom';
import { useSafeMode } from '../context/SafeModeContext';
import {
  LayoutDashboard,
  Wallet as WalletIcon,
  ArrowLeftRight,
  ShieldAlert,
  Lock,
  BookOpen,
  PiggyBank,
  Archive,
  Shield,
  EyeOff,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/wallet', label: 'HerSafe Wallet', icon: WalletIcon },
  { path: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
  { path: '/alerts', label: 'Alerts', icon: ShieldAlert },
  { path: '/emergency', label: 'Emergency Lock', icon: Lock },
  { path: '/resources', label: 'Support Resources', icon: BookOpen },
  { path: '/financial-tools', label: 'Financial Tools', icon: PiggyBank },
  { path: '/evidence', label: 'Evidence Vault', icon: Archive },
];

export default function Sidebar() {
  const { isSafeMode, toggleSafeMode } = useSafeMode();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  if (isSafeMode) return null;

  return (
    <>
      {/* Mobile toggle */}
      <button
        className="sidebar-mobile-toggle"
        onClick={() => setMobileOpen(!mobileOpen)}
        id="sidebar-toggle"
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Overlay for mobile */}
      {mobileOpen && (
        <div className="sidebar-overlay" onClick={() => setMobileOpen(false)} />
      )}

      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
        {/* Logo */}
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <div className="sidebar-logo-icon">
              <Shield size={22} />
            </div>
            <div className="sidebar-logo-text">
              <span className="sidebar-brand">HerSafeWallet</span>
              <span className="sidebar-tagline">Financial Safety Shield</span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`sidebar-link ${isActive ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
                id={`nav-${item.path.replace('/', '') || 'dashboard'}`}
              >
                <div className="sidebar-link-icon">
                  <Icon size={18} />
                </div>
                <span className="sidebar-link-label">{item.label}</span>
                {item.path === '/alerts' && (
                  <span className="sidebar-badge">3</span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Safe Mode Toggle */}
        <div className="sidebar-footer">
          <button className="safe-mode-btn" onClick={toggleSafeMode} id="safe-mode-toggle">
            <EyeOff size={16} />
            <span>Safe Mode</span>
            <div className="safe-mode-indicator" />
          </button>
          <p className="safe-mode-hint">
            Hides app as calculator
          </p>
        </div>

        <style>{`
          .sidebar-mobile-toggle {
            display: none;
            position: fixed;
            top: 16px;
            left: 16px;
            z-index: 1001;
            width: 40px;
            height: 40px;
            background: var(--glass-bg);
            backdrop-filter: var(--glass-blur);
            border: 1px solid var(--glass-border);
            border-radius: var(--radius-md);
            color: var(--neutral-200);
            align-items: center;
            justify-content: center;
          }

          .sidebar-overlay {
            display: none;
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.5);
            z-index: 998;
          }

          .sidebar {
            position: fixed;
            top: 0;
            left: 0;
            bottom: 0;
            width: var(--sidebar-width);
            background: var(--neutral-900);
            border-right: 1px solid var(--neutral-800);
            display: flex;
            flex-direction: column;
            z-index: 999;
            transition: transform var(--transition-base);
          }

          .sidebar-header {
            padding: var(--space-6);
            border-bottom: 1px solid var(--neutral-800);
          }

          .sidebar-logo {
            display: flex;
            align-items: center;
            gap: var(--space-3);
          }

          .sidebar-logo-icon {
            width: 40px;
            height: 40px;
            background: var(--gradient-primary);
            border-radius: var(--radius-md);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            flex-shrink: 0;
          }

          .sidebar-brand {
            font-size: var(--text-lg);
            font-weight: 800;
            color: var(--neutral-50);
            display: block;
            line-height: 1.2;
          }

          .sidebar-tagline {
            font-size: var(--text-xs);
            color: var(--neutral-500);
            display: block;
          }

          .sidebar-nav {
            flex: 1;
            padding: var(--space-4) var(--space-3);
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: var(--space-1);
          }

          .sidebar-link {
            display: flex;
            align-items: center;
            gap: var(--space-3);
            padding: var(--space-3) var(--space-4);
            border-radius: var(--radius-md);
            color: var(--neutral-400);
            font-size: var(--text-sm);
            font-weight: 500;
            transition: all var(--transition-fast);
            position: relative;
          }

          .sidebar-link:hover {
            background: rgba(124, 58, 237, 0.08);
            color: var(--neutral-200);
          }

          .sidebar-link.active {
            background: rgba(124, 58, 237, 0.15);
            color: var(--primary-400);
          }

          .sidebar-link.active::before {
            content: '';
            position: absolute;
            left: 0;
            top: 50%;
            transform: translateY(-50%);
            width: 3px;
            height: 60%;
            background: var(--primary-500);
            border-radius: 0 var(--radius-full) var(--radius-full) 0;
          }

          .sidebar-link-icon {
            width: 28px;
            height: 28px;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
          }

          .sidebar-badge {
            margin-left: auto;
            background: var(--danger-500);
            color: white;
            font-size: 10px;
            font-weight: 700;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: pulse 2s ease-in-out infinite;
          }

          .sidebar-footer {
            padding: var(--space-4) var(--space-6);
            border-top: 1px solid var(--neutral-800);
          }

          .safe-mode-btn {
            width: 100%;
            display: flex;
            align-items: center;
            gap: var(--space-3);
            padding: var(--space-3) var(--space-4);
            background: rgba(239, 68, 68, 0.08);
            border: 1px solid rgba(239, 68, 68, 0.2);
            border-radius: var(--radius-md);
            color: var(--danger-400);
            font-size: var(--text-sm);
            font-weight: 600;
            transition: all var(--transition-base);
          }

          .safe-mode-btn:hover {
            background: rgba(239, 68, 68, 0.15);
            border-color: rgba(239, 68, 68, 0.4);
          }

          .safe-mode-indicator {
            margin-left: auto;
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: var(--safe-500);
            box-shadow: 0 0 6px var(--safe-500);
          }

          .safe-mode-hint {
            font-size: var(--text-xs);
            color: var(--neutral-500);
            text-align: center;
            margin-top: var(--space-2);
          }

          @media (max-width: 1024px) {
            .sidebar-mobile-toggle {
              display: flex;
            }
            .sidebar-overlay {
              display: block;
            }
            .sidebar {
              transform: translateX(-100%);
            }
            .sidebar.open {
              transform: translateX(0);
            }
          }
        `}</style>
      </aside>
    </>
  );
}
