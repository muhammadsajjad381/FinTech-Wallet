import React from 'react';
import { useAuth } from '../../hooks/useAuth';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="w-full bg-slate-900/40 border-b border-slate-800/80 backdrop-blur-xl px-6 py-4 flex justify-between items-center sticky top-0 z-50">
      {/* Brand Identity / Logo Node */}
      <div className="flex items-center gap-2">
        <span className="text-xl font-black bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent tracking-tight select-none">
          ⚡ ATS Wallet
        </span>
      </div>

      {/* User Session Diagnostics Control Panel */}
      {user ? (
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col text-right">
            <span className="text-xs font-bold text-slate-200">
              {user.name || 'Premium User'}
            </span>
            <span className="text-[10px] text-slate-500 font-mono">
              {user.email}
            </span>
          </div>

          {/* User Avatar Badge */}
          <div className="h-9 w-9 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-black uppercase text-sm shadow-inner">
            {user.name ? user.name.charAt(0) : 'U'}
          </div>

          {/* Logout Trigger Component */}
          <button 
            onClick={logout} 
            className="px-4 py-2 text-xs font-bold text-rose-400 bg-rose-500/5 hover:bg-rose-500/10 border border-rose-500/10 rounded-xl transition-all duration-200"
          >
            Log Out
          </button>
        </div>
      ) : (
        <div className="text-xs font-mono text-slate-500">
          Secure Sandbox Node
        </div>
      )}
    </nav>
  );
};

export default Navbar; // 👈 Yeh raha default export takay module resolution error clear ho jaye!