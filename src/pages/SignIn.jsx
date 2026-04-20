import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Shield, Mail, Lock } from 'lucide-react';

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      login(email, password);
      navigate('/');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card glass-card">
        <div className="auth-header">
          <div className="auth-logo">
            <Shield size={32} />
          </div>
          <h1>Welcome Back</h1>
          <p>Securely access your HerSafe Wallet</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Email Address</label>
            <div className="input-with-icon">
              <Mail size={18} className="input-icon" />
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                placeholder="priya@example.com"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <div className="password-header">
              <label>Password</label>
              <a href="#" className="forgot-password">Forgot password?</a>
            </div>
            <div className="input-with-icon">
              <Lock size={18} className="input-icon" />
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary auth-btn">
            Sign In securely
          </button>
        </form>

        <div className="auth-footer">
          <p>Don't have an account? <Link to="/signup">Create account</Link></p>
        </div>
      </div>

      <style>{`
        .auth-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--space-4);
          background: radial-gradient(circle at top right, rgba(236,72,153,0.1), transparent 40%),
                      radial-gradient(circle at bottom left, rgba(124,58,237,0.1), transparent 40%),
                      var(--neutral-950);
        }

        .auth-card {
          width: 100%;
          max-width: 440px;
          padding: var(--space-8);
          animation: fadeInUp 0.5s ease-out forwards;
        }

        .auth-header {
          text-align: center;
          margin-bottom: var(--space-8);
        }

        .auth-logo {
          width: 64px;
          height: 64px;
          margin: 0 auto var(--space-4);
          background: var(--gradient-primary);
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          box-shadow: 0 8px 32px rgba(236, 72, 153, 0.25);
        }

        .auth-header h1 {
          font-size: var(--text-2xl);
          font-weight: 800;
          color: var(--neutral-50);
          margin-bottom: var(--space-2);
        }

        .auth-header p {
          color: var(--neutral-400);
          font-size: var(--text-sm);
        }

        .auth-form {
          display: flex;
          flex-direction: column;
          gap: var(--space-5);
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }

        .form-group label {
          font-size: var(--text-sm);
          font-weight: 500;
          color: var(--neutral-300);
        }

        .password-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .forgot-password {
          font-size: var(--text-xs);
          color: var(--primary-400);
          text-decoration: none;
        }

        .forgot-password:hover {
          text-decoration: underline;
        }

        .input-with-icon {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 14px;
          color: var(--neutral-500);
          pointer-events: none;
        }

        .input-with-icon input {
          width: 100%;
          padding: 12px 14px 12px 42px;
          background: rgba(10, 10, 15, 0.4);
          border: 1px solid var(--neutral-700);
          border-radius: var(--radius-md);
          color: var(--neutral-100);
          font-size: var(--text-base);
          transition: all var(--transition-fast);
        }

        .input-with-icon input:focus {
          border-color: var(--primary-500);
          background: rgba(10, 10, 15, 0.6);
          box-shadow: 0 0 0 3px rgba(236, 72, 153, 0.15);
          outline: none;
        }

        .auth-btn {
          margin-top: var(--space-2);
          width: 100%;
          padding: 14px;
          font-size: var(--text-base);
          font-weight: 600;
        }

        .auth-footer {
          margin-top: var(--space-6);
          text-align: center;
          font-size: var(--text-sm);
          color: var(--neutral-400);
        }

        .auth-footer a {
          color: var(--primary-400);
          font-weight: 600;
          text-decoration: none;
          margin-left: 1px;
        }

        .auth-footer a:hover {
          text-decoration: underline;
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
