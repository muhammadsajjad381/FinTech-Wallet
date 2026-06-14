import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

// --- Icons (Same as in Dashboard for consistency) ---
const Icons = {
  Dashboard: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
    </svg>
  ),
  Transfer: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
    </svg>
  ),
  History: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Cards: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V7a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  Logout: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
    </svg>
  ),
};

const MainLayout = ({ children }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(true);

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/30">
      
      {/* --- PERSISTENT SIDEBAR --- */}
      <aside 
        className={`fixed left-0 top-0 h-full bg-slate-900/50 backdrop-blur-2xl border-r border-slate-800/80 transition-all duration-500 ease-in-out z-50 flex flex-col items-center py-8 ${isSidebarCollapsed ? 'w-20' : 'w-64'}`}
        onMouseEnter={() => setSidebarCollapsed(false)}
        onMouseLeave={() => setSidebarCollapsed(true)}
      >
        <div className="flex items-center gap-3 px-6 mb-12">
          <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-md flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <span className="text-xl font-black text-white">A</span>
          </div>
          {!isSidebarCollapsed && (
            <span className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent animate-in fade-in duration-500">
              ATS Wallet
            </span>
          )}
        </div>

        <nav className="flex-1 w-full px-3 space-y-2">
          <SidebarLink icon={Icons.Dashboard} label="Dashboard" active={location.pathname === '/dashboard'} collapsed={isSidebarCollapsed} onClick={() => navigate('/dashboard')} />
          <SidebarLink icon={Icons.Transfer} label="Transfer Money" active={location.pathname === '/send-money'} collapsed={isSidebarCollapsed} onClick={() => navigate('/send-money')} />
          <SidebarLink icon={Icons.History} label="History" active={location.pathname === '/history'} collapsed={isSidebarCollapsed} onClick={() => navigate('/history')} />
          <SidebarLink icon={Icons.Cards} label="Virtual Cards" active={location.pathname === '/cards'} collapsed={isSidebarCollapsed} onClick={() => navigate('/cards')} />
        </nav>

        <div className="px-3 w-full">
          <button 
            onClick={logout}
            className="w-full flex items-center gap-4 px-4 py-3 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-md transition-all duration-200"
          >
            <Icons.Logout />
            {!isSidebarCollapsed && <span className="font-medium text-sm text-left">Logout Session</span>}
          </button>
        </div>
      </aside>

      {/* --- PAGE CONTENT WRAPPER --- */}
      <main className={`flex-1 transition-all duration-500 ${isSidebarCollapsed ? 'ml-20' : 'ml-64'}`}>
        {children}
      </main>
    </div>
  );
};

const SidebarLink = ({ icon: Icon, label, active, collapsed, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-md transition-all duration-300 relative group overflow-hidden ${
      active 
        ? 'bg-indigo-600/10 text-indigo-400 shadow-[inset_0_0_20px_rgba(79,70,229,0.1)]' 
        : 'text-slate-500 hover:text-indigo-300 hover:bg-slate-800/40'
    }`}
  >
    {active && <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-indigo-500 rounded-r-full" />}
    <Icon />
    {!collapsed && <span className="font-bold text-xs uppercase tracking-widest text-left">{label}</span>}
    {collapsed && (
       <div className="absolute left-full ml-4 px-3 py-1.5 bg-slate-800 text-[10px] font-bold text-indigo-400 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-[100] border border-slate-700 pointer-events-none">
          {label}
       </div>
    )}
  </button>
);

export default MainLayout;
