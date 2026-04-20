import { createContext, useContext, useState, useCallback } from 'react';

const SafeModeContext = createContext();

export function SafeModeProvider({ children }) {
  const [isSafeMode, setIsSafeMode] = useState(false);

  const toggleSafeMode = useCallback(() => {
    setIsSafeMode(prev => !prev);
  }, []);

  const activateSafeMode = useCallback(() => {
    setIsSafeMode(true);
  }, []);

  const deactivateSafeMode = useCallback(() => {
    setIsSafeMode(false);
  }, []);

  return (
    <SafeModeContext.Provider value={{ isSafeMode, toggleSafeMode, activateSafeMode, deactivateSafeMode }}>
      {children}
    </SafeModeContext.Provider>
  );
}

export function useSafeMode() {
  const context = useContext(SafeModeContext);
  if (!context) {
    throw new Error('useSafeMode must be used within a SafeModeProvider');
  }
  return context;
}
