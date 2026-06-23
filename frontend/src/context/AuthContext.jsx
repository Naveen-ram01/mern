import React, { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';
const AuthContext = createContext(null);
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'));
  const [loading, setLoading] = useState(false);
  useEffect(() => { const token = localStorage.getItem('token'); if (token && !user) api.get('/auth/me').then(r => setUser(r.data.user)).catch(logout); }, []);
  const save = ({ token, user }) => { localStorage.setItem('token', token); localStorage.setItem('user', JSON.stringify(user)); setUser(user); };
  const login = async (email, password) => { setLoading(true); try { const { data } = await api.post('/auth/login', { email, password }); save(data); } finally { setLoading(false); } };
  const register = async (name, email, password) => { setLoading(true); try { const { data } = await api.post('/auth/register', { name, email, password }); save(data); } finally { setLoading(false); } };
  const logout = () => { localStorage.removeItem('token'); localStorage.removeItem('user'); setUser(null); };
  return <AuthContext.Provider value={{ user, loading, login, register, logout }}>{children}</AuthContext.Provider>;
};
export const useAuth = () => useContext(AuthContext);
