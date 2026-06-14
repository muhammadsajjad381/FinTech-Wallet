import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { useAuth } from '../hooks/useAuth';
import { api } from '../api.jsx';
import Swal from 'sweetalert2';

const WalletContext = createContext(null);

export const WalletProvider = ({ children }) => {
  const { token, user } = useAuth();
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchWalletData = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const [balanceRes, historyRes] = await Promise.all([
        api.getBalance(token),
        api.getHistory(token)
      ]);

      if (balanceRes.success) setBalance(Number(balanceRes.balance));
      if (historyRes.success) setTransactions(historyRes.history);
    } catch (err) {
      console.error("Failed to fetch wallet data:", err);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchWalletData();
  }, [fetchWalletData]);

  const addTransaction = async (amount, type, description, category = 'General') => {
    if (!token) return;
    try {
      const res = await api.addTransaction(token, { amount, type, description, category });
      if (res.success) {
        Swal.fire({ 
          icon: 'success', 
          title: 'Transaction Authorized', 
          text: res.message,
          background: '#0f172a',
          color: '#f1f5f9',
          confirmButtonColor: '#6366f1'
        });
        await fetchWalletData(); // Refresh balance and history
      } else {
        Swal.fire({ icon: 'error', title: 'Failed', text: res.message });
      }
    } catch (err) {
      Swal.fire({ icon: 'error', title: 'Error', text: 'Transaction failed' });
    }
  };

  return (
    <WalletContext.Provider value={{ balance, transactions, addTransaction, fetchWalletData, loading }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => useContext(WalletContext);

export default WalletContext;
