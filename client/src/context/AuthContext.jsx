import { createContext, useContext, useEffect, useState } from 'react';
import { API_URL } from '../config';

const AuthContext = createContext(null);
async function request(path, options = {}) {
    let res;
    try{
        res = await fetch(`${API_URL}/api/auth${path}`, {
            credentials: 'include',
            headers: {'Content-Type': 'application/json'},
            ...options,
        });
    }
    catch{
        throw new Error('Cannot reach the server. Please try again.');
    }
    const data = await res.json().catch(() => ({}));
    if(!res.ok) throw new Error(data.message || 'Something went wrong.');
    return data;
}
export function AuthProvider({children}) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect (() => {
        request('/me').then((data) => setUser(data.user)).catch(() => setUser(null)).finally(() => setLoading(false));
    }, []);
const register = async (name, email, password) => {
    const data = await request('/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
    setUser(data.user);
  };
 
  const login = async (email, password) => {
    const data = await request('/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    setUser(data.user);
  };
 
  const logout = async () => {
    await request('/logout', { method: 'POST' });
    setUser(null);
  };
 
  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
 
export function useAuth() {
  return useContext(AuthContext);
}