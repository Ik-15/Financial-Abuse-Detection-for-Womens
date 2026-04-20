import { Bell, Globe, Search, User, Settings, Shield as ShieldIcon, LogOut } from 'lucide-react';
import { useSafeMode } from '../context/SafeModeContext';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import { alerts } from '../data/mockData';

export default function TopBar() {
  const { isSafeMode } = useSafeMode();
  const { user, logout } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const unreadAlerts = alerts.filter(a => !a.read);

  if (isSafeMode) return null;

  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="topbar-greeting">
          <h2>Welcome back, <span className="text-gradient">{user?.name || 'Priya'}</span></h2>
          <p className="text-muted text-sm">Here's your financial safety overview</p>
        </div>
      </div>

      <div className="topbar-right">
        {/* Search */}
        <div className="topbar-search">
          <Search size={16} className="topbar-search-icon" />
          <input
            type="text"
            placeholder="Search transactions..."
            className="topbar-search-input"
            id="global-search"
          />
        </div>

        {/* Language */}
        <button className="btn btn-ghost btn-icon" id="language-toggle" title="Language">
          <Globe size={18} />
        </button>

        {/* Notifications */}
        <div className="topbar-notifications">
          <button
            className="btn btn-ghost btn-icon notification-btn"
            onClick={() => setShowNotifications(!showNotifications)}
            id="notifications-toggle"
          >
            <Bell size={18} />
            {unreadAlerts.length > 0 && (
              <span className="notification-count">{unreadAlerts.length}</span>
            )}
          </button>

          {showNotifications && (
            <div className="notification-dropdown glass-card-static" id="notification-panel">
              <div className="notification-header">
                <h4>Safety Alerts</h4>
                <span className="badge badge-danger">{unreadAlerts.length} new</span>
              </div>
              {unreadAlerts.slice(0, 3).map(alert => (
                <div key={alert.id} className="notification-item">
                  <div className={`notification-dot ${alert.type}`} />
                  <div>
                    <p className="notification-title">{alert.title}</p>
                    <p className="notification-time">{alert.date}</p>
                  </div>
                </div>
              ))}
              <a href="/alerts" className="notification-view-all">
                View all alerts →
              </a>
            </div>
          )}
        </div>

        {/* Avatar */}
        <div className="topbar-profile">
          <div 
            className="topbar-avatar" 
            id="user-avatar" 
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            style={{ cursor: 'pointer' }}
          >
            <span>{user?.name?.charAt(0) || 'P'}</span>
          </div>

          {showProfileMenu && (
            <div className="profile-dropdown glass-card-static" id="profile-panel">
              <div className="profile-header">
                <h4>{user?.name || 'Priya'}</h4>
                <p className="text-muted text-xs">{user?.email || 'priya@example.com'}</p>
              </div>
              <div className="profile-menu">
                <button className="profile-menu-item">
                  <User size={16} /> Profile Settings
                </button>
                <button className="profile-menu-item">
                  <ShieldIcon size={16} /> Security
                </button>
                <hr className="profile-divider" />
                <button className="profile-menu-item danger" onClick={() => logout()}>
                  <LogOut size={16} /> Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .topbar {
          position: fixed;
          top: 0;
          left: var(--sidebar-width);
          right: 0;
          height: var(--topbar-height);
          background: rgba(10, 10, 15, 0.8);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--neutral-800);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 var(--space-8);
          z-index: 900;
          transition: left var(--transition-base);
        }

        .topbar-left h2 {
          font-size: var(--text-lg);
          font-weight: 700;
          color: var(--neutral-100);
        }

        .topbar-right {
          display: flex;
          align-items: center;
          gap: var(--space-3);
        }

        .topbar-search {
          position: relative;
          display: flex;
          align-items: center;
        }

        .topbar-search-icon {
          position: absolute;
          left: 12px;
          color: var(--neutral-500);
          pointer-events: none;
        }

        .topbar-search-input {
          padding: var(--space-2) var(--space-4) var(--space-2) 36px;
          background: var(--neutral-800);
          border: 1px solid var(--neutral-700);
          border-radius: var(--radius-full);
          color: var(--neutral-200);
          font-size: var(--text-sm);
          width: 220px;
          transition: all var(--transition-base);
        }

        .topbar-search-input:focus {
          border-color: var(--primary-500);
          width: 280px;
          box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.15);
        }

        .notification-btn {
          position: relative;
        }

        .notification-count {
          position: absolute;
          top: 2px;
          right: 2px;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--danger-500);
          color: white;
          font-size: 9px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: pulse 2s ease-in-out infinite;
        }

        .topbar-notifications {
          position: relative;
        }

        .notification-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          width: 340px;
          padding: var(--space-4);
          z-index: 1000;
          animation: fadeInUp 0.2s ease;
        }

        .notification-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--space-4);
          padding-bottom: var(--space-3);
          border-bottom: 1px solid var(--neutral-700);
        }

        .notification-header h4 {
          font-size: var(--text-sm);
          font-weight: 700;
          color: var(--neutral-100);
        }

        .notification-item {
          display: flex;
          gap: var(--space-3);
          padding: var(--space-3) 0;
          border-bottom: 1px solid rgba(42,42,61,0.3);
        }

        .notification-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          margin-top: 6px;
          flex-shrink: 0;
        }

        .notification-dot.critical { background: var(--danger-500); box-shadow: 0 0 6px var(--danger-500); }
        .notification-dot.warning { background: var(--warning-500); box-shadow: 0 0 6px var(--warning-500); }
        .notification-dot.info { background: var(--info-500); }

        .notification-title {
          font-size: var(--text-sm);
          font-weight: 600;
          color: var(--neutral-200);
          line-height: 1.3;
        }

        .notification-time {
          font-size: var(--text-xs);
          color: var(--neutral-500);
          margin-top: 2px;
        }

        .notification-view-all {
          display: block;
          text-align: center;
          padding: var(--space-3) 0 0;
          font-size: var(--text-sm);
          color: var(--primary-400);
          font-weight: 600;
          margin-top: var(--space-2);
        }

        .notification-view-all:hover {
          color: var(--primary-300);
        }

        .topbar-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: var(--gradient-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 700;
          font-size: var(--text-sm);
          transition: transform var(--transition-fast);
        }

        .topbar-avatar:hover {
          transform: scale(1.05);
        }

        .topbar-profile {
          position: relative;
        }

        .profile-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          width: 240px;
          padding: var(--space-4);
          z-index: 1000;
          animation: fadeInUp 0.2s ease;
        }

        .profile-header {
          padding-bottom: var(--space-3);
          border-bottom: 1px solid var(--neutral-700);
          margin-bottom: var(--space-2);
        }

        .profile-header h4 {
          font-size: var(--text-sm);
          font-weight: 700;
          color: var(--neutral-100);
        }

        .profile-menu {
          display: flex;
          flex-direction: column;
          gap: var(--space-1);
        }

        .profile-menu-item {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          width: 100%;
          padding: var(--space-2) var(--space-3);
          background: transparent;
          border: none;
          color: var(--neutral-300);
          font-size: var(--text-sm);
          font-weight: 500;
          border-radius: var(--radius-sm);
          text-align: left;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .profile-menu-item:hover {
          background: rgba(255, 255, 255, 0.05);
          color: var(--neutral-100);
        }

        .profile-menu-item.danger {
          color: var(--danger-400);
        }

        .profile-menu-item.danger:hover {
          background: rgba(239, 68, 68, 0.1);
          color: var(--danger-300);
        }

        .profile-divider {
          border: 0;
          height: 1px;
          background: var(--neutral-700);
          margin: var(--space-2) 0;
        }

        @media (max-width: 1024px) {
          .topbar {
            left: 0;
            padding: 0 var(--space-4) 0 var(--space-16);
          }
          .topbar-search {
            display: none;
          }
        }

        @media (max-width: 480px) {
          .topbar-greeting {
            display: none;
          }
        }
      `}</style>
    </header>
  );
}
