import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api.jsx'; // our API wrapper
import Swal from 'sweetalert2';

// Create Auth Context
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('token'));

  // On mount, if we have a token try to fetch user info (optional)
  useEffect(() => {
    if (token && !user) {
      // In a real app you would have an endpoint to get user profile
      // For now we just keep token and assume user will be set after login
    }
  }, [token, user]);

  const login = async (email, password) => {
    try {
      const res = await api.login(email, password);
      if (res.success) {
        setUser(res.user);
        setToken(res.token);
        localStorage.setItem('token', res.token);
        localStorage.setItem('user', JSON.stringify(res.user));
        Swal.fire({ icon: 'success', title: 'Logged in', text: `Welcome ${res.user.name}` });
        navigate('/dashboard');
      } else {
        Swal.fire({ icon: 'error', title: 'Login failed', text: res.message || 'Invalid credentials' });
      }
    } catch (err) {
      console.error(err);
      Swal.fire({ icon: 'error', title: 'Login error', text: 'Server is not responding' });
    }
  };

  const register = async (name, email, password) => {
    try {
      const res = await api.register(name, email, password);
      if (res.success) {
        setUser(res.user);
        setToken(res.token);
        localStorage.setItem('token', res.token);
        localStorage.setItem('user', JSON.stringify(res.user));
        Swal.fire({ icon: 'success', title: 'Registered!', text: `Account created for ${res.user.name}` });
        navigate('/dashboard');
      } else {
        Swal.fire({ icon: 'error', title: 'Registration failed', text: res.message || 'Could not create account' });
      }
    } catch (err) {
      console.error(err);
      Swal.fire({ icon: 'error', title: 'Error', text: 'Server is not responding' });
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
    Swal.fire({ icon: 'info', title: 'Logged out', timer: 1500, showConfirmButton: false });
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

export default AuthContext;
