import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layout & Security Guards
import ProtectedRoute from '../components/common/ProtectedRoute';

// Auth Pages
import Login from '../pages/Auth/Login';
import Register from '../pages/Auth/Register';

// Dashboard Pages
import Dashboard from '../pages/Dashboard/Dashboard';
import TransactionHistory from '../pages/Dashboard/TransactionHistory';

// Wallet Pages (Mapped to your exact file names)
import Transfer from '../pages/Wallet/Transfer';
import Wallet from '../pages/Wallet/Wallet';

const AppRoutes = () => {
  return (
    <Routes>
      {/* 🔓 Public Routes (Har koi access kar sakta hai) */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* 🔒 Protected Routes (Sirf logged-in users ke liye) */}
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/history" 
        element={
          <ProtectedRoute>
            <TransactionHistory />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/send-money" 
        element={
          <ProtectedRoute>
            <Transfer />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/cards" 
        element={
          <ProtectedRoute>
            <Wallet />
          </ProtectedRoute>
        } 
      />

      {/* 🔄 Fallback Route: Agar koi galat URL likhe to auto-redirect to login */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default AppRoutes;