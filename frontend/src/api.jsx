import { useAuth } from './hooks/useAuth';
import { useWallet } from './hooks/useWallet';

/**
 * Simple API wrapper for the FinTech backend.
 * Adjust BASE_URL if backend runs on a different host/port.
 */
const BASE_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

export const api = {
  // Auth
  login: async (email, password) => {
    const res = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return res.json();
  },
  register: async (name, email, password) => {
    const res = await fetch(`${BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });
    return res.json();
  },
  // Wallet
  getBalance: async (token) => {
    const res = await fetch(`${BASE_URL}/api/wallet/balance`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.json();
  },
  addTransaction: async (token, data) => {
    const res = await fetch(`${BASE_URL}/api/wallet/transaction`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return res.json();
  },
  getHistory: async (token) => {
    const res = await fetch(`${BASE_URL}/api/wallet/history`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.json();
  },
};

export default api;
