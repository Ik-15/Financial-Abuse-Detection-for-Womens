import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SafeModeProvider } from './context/SafeModeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import SafeModeOverlay from './components/SafeModeOverlay';
import VoiceAssistant from './components/VoiceAssistant';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Alerts from './pages/Alerts';
import EmergencyLock from './pages/EmergencyLock';
import Resources from './pages/Resources';
import FinancialTools from './pages/FinancialTools';
import EvidenceVault from './pages/EvidenceVault';
import Wallet from './pages/Wallet';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  
  if (loading) return null;
  
  if (!user) {
    return <Navigate to="/signin" />;
  }
  
  return children;
}

function AppContent() {
  return (
    <div className="app-layout">
      <SafeModeOverlay />
      <Sidebar />
      <TopBar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/emergency" element={<EmergencyLock />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/financial-tools" element={<FinancialTools />} />
          <Route path="/evidence" element={<EvidenceVault />} />
        </Routes>
      </main>
      <VoiceAssistant />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SafeModeProvider>
          <Routes>
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="*" element={<ProtectedRoute><AppContent /></ProtectedRoute>} />
          </Routes>
        </SafeModeProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
