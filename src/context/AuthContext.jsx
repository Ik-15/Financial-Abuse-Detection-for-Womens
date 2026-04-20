import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for mock session on load
    const storedUser = localStorage.getItem('hersafe_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Mock login logic
    const mockUser = { id: 1, name: 'Priya', email };
    setUser(mockUser);
    localStorage.setItem('hersafe_user', JSON.stringify(mockUser));
    return true;
  };

  const signup = (name, email, password) => {
    // Mock signup logic
    const mockUser = { id: Date.now(), name, email };
    setUser(mockUser);
    localStorage.setItem('hersafe_user', JSON.stringify(mockUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('hersafe_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
