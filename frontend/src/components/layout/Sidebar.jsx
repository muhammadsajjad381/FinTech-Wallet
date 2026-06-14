import React from 'react';
import { NavLink } from 'react-router-dom';

/**
 * Premium sidebar navigation component with glassmorphism styling.
 * Uses NavLink for active route highlighting.
 */
const Sidebar = () => {
  const links = [
    { to: '/dashboard', label: 'Dashboard', icon: '🏠' },
    { to: '/send-money', label: 'Send Money', icon: '💸' },
    { to: '/history', label: 'History', icon: '📜' },
    { to: '/cards', label: 'Cards', icon: '💳' },
    { to: '/profile', label: 'Profile', icon: '👤' },
  ];

  return (
    <aside className="w-64 h-screen bg-slate-900/60 backdrop-blur-xl border-r border-slate-800/50 p-6 flex flex-col">
      <h2 className="text-2xl font-bold text-indigo-400 mb-8">FinTech Wallet</h2>
      <nav className="flex-1 space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg transition-colors duration-200 
               ${isActive ? 'bg-indigo-600/30 text-indigo-100' : 'text-slate-300 hover:bg-slate-800/30'}
              `
            }
          >
            <span className="text-lg">{link.icon}</span>
            <span className="font-medium">{link.label}</span>
          </NavLink>
        ))}
      </nav>
      <footer className="mt-8 text-xs text-slate-500">© 2026 FinTech Wallet</footer>
    </aside>
  );
};

export default Sidebar;
