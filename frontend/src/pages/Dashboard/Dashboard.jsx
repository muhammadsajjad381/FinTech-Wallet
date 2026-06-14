import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useWallet } from '../../hooks/useWallet';
import Swal from 'sweetalert2';
import MainLayout from '../../components/layout/MainLayout';
import { 
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, 
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid 
} from 'recharts';

// --- Icons (Inline SVGs for clean look) ---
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

const Dashboard = () => {
  const { user } = useAuth();
  const { balance, transactions, loading, addTransaction } = useWallet();
  const navigate = useNavigate();

  // --- Dynamic Cash Flow Calculation (Last 7 Days) ---
  const cashFlowData = useMemo(() => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      return { 
        name: d.toLocaleDateString(undefined, { weekday: 'short' }),
        dateStr: d.toDateString(),
        income: 0, 
        expense: 0 
      };
    });

    transactions.forEach(tx => {
      const txDateStr = new Date(tx.created_at).toDateString();
      const dayIndex = last7Days.findIndex(d => d.dateStr === txDateStr);
      if (dayIndex !== -1) {
        if (tx.type === 'deposit') last7Days[dayIndex].income += Number(tx.amount);
        else last7Days[dayIndex].expense += Number(tx.amount);
      }
    });

    return last7Days;
  }, [transactions]);

  // --- Dynamic Category Distribution (Pie Chart) ---
  const distributionData = useMemo(() => {
    const categories = {};
    const COLORS = ['#6366f1', '#a855f7', '#ec4899', '#10b981', '#f59e0b', '#3b82f6'];
    
    transactions.forEach(tx => {
      const cat = tx.category || 'General';
      categories[cat] = (categories[cat] || 0) + Number(tx.amount);
    });

    return Object.keys(categories).map((name, i) => ({
      name,
      value: categories[name],
      color: COLORS[i % COLORS.length]
    }));
  }, [transactions]);

  const totalPieValue = useMemo(() => distributionData.reduce((acc, curr) => acc + curr.value, 0), [distributionData]);

  // Derived KPIs
  const totalCredits = useMemo(() => 
    transactions.filter(tx => tx.type === 'deposit').reduce((sum, tx) => sum + Number(tx.amount), 0), 
  [transactions]);
  
  const totalDebits = useMemo(() => 
    transactions.filter(tx => tx.type === 'withdraw').reduce((sum, tx) => sum + Number(tx.amount), 0), 
  [transactions]);

  const handleDeposit = async () => {
    const { value: formValues } = await Swal.fire({
      title: 'Deposit Funds',
      html: `
        <div class="flex flex-col gap-4 text-left">
          <div>
            <label class="text-xs font-bold text-slate-400 uppercase mb-2 block">Amount (PKR)</label>
            <input id="swal-amount" type="number" class="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-white outline-none focus:border-indigo-500" placeholder="0.00">
          </div>
          <div>
            <label class="text-xs font-bold text-slate-400 uppercase mb-2 block">Category</label>
            <select id="swal-category" class="w-full bg-slate-900 border border-slate-700 rounded-md px-4 py-2 text-white outline-none focus:border-indigo-500">
              <option value="Savings">Savings</option>
              <option value="Investment">Investment</option>
              <option value="Salary">Salary</option>
              <option value="Gift">Gift</option>
              <option value="General">General</option>
            </select>
          </div>
        </div>
      `,
      focusConfirm: false,
      background: '#0f172a',
      color: '#f1f5f9',
      confirmButtonColor: '#6366f1',
      showCancelButton: true,
      preConfirm: () => {
        const amount = document.getElementById('swal-amount').value;
        const category = document.getElementById('swal-category').value;
        if (!amount || parseFloat(amount) <= 0) {
          Swal.showValidationMessage('Please enter a valid amount!');
        }
        return { amount: parseFloat(amount), category };
      }
    });

    if (formValues) {
      await addTransaction(formValues.amount, 'deposit', 'Self Deposit', formValues.category);
    }
  };

  return (
    <MainLayout>
      <div className="p-8">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-white">
              Welcome Back, <span className="text-indigo-400">{user?.name?.split(' ')[0] || 'User'}</span>
            </h1>
            <p className="text-slate-400 text-sm mt-1">Monitor your assets and manage P2P transfers securely.</p>
          </div>
          <div className="flex items-center gap-3">
             <button 
                onClick={handleDeposit}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md font-bold text-sm transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
             >
                Add PKR
             </button>
             <div className="w-10 h-10 rounded-full border-2 border-indigo-500/30 bg-slate-800 flex items-center justify-center p-0.5">
                <img src={`https://ui-avatars.com/api/?name=${user?.name || 'User'}&background=6366f1&color=fff`} className="w-full h-full rounded-full" alt="avatar" />
             </div>
          </div>
        </header>

        {/* --- ROW 1: KPI METRICS --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KPICard 
            title="Total Net Balance" 
            value={balance} 
            unit="PKR" 
            trend="+12.4%" 
            type="balance" 
            loading={loading}
          />
          <KPICard 
            title="Total Incoming" 
            value={totalCredits} 
            unit="PKR" 
            type="credit" 
            loading={loading}
          />
          <KPICard 
            title="Total Outgoing" 
            value={totalDebits} 
            unit="PKR" 
            type="debit" 
            loading={loading}
          />
          <div className="p-6 rounded-md bg-slate-900/40 border border-slate-800/80 backdrop-blur-xl relative overflow-hidden flex flex-col justify-between">
            <h3 className="text-xs font-bold uppercase text-slate-500 tracking-widest">Security Layer</h3>
            <div className="mt-4 flex items-center gap-3">
               <div className="p-2 bg-emerald-500/10 rounded-lg">
                  <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
               </div>
               <div>
                  <p className="text-sm font-bold text-slate-200 uppercase">AES-256 SSL</p>
                  <p className="text-[10px] text-emerald-400 font-black tracking-tighter">NODE ACTIVE</p>
               </div>
            </div>
            <div className="mt-6 flex gap-2">
               <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
               <span className="text-[10px] text-slate-500 font-bold">Secure Session Verified</span>
            </div>
          </div>
        </div>

        {/* --- ROW 2: ANALYTICS --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          
          {/* Area Chart: Cash Flow */}
          <div className="lg:col-span-2 p-8 rounded-md bg-slate-900/40 border border-slate-800/80 backdrop-blur-xl h-[400px]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-white">Cash Flow Analytics</h3>
              <select className="bg-slate-800 border-none rounded-lg text-xs font-bold text-slate-400 px-3 py-1 outline-none">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
              </select>
            </div>
            <ResponsiveContainer width="100%" height="85%">
              <AreaChart data={cashFlowData}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${v/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', fontSize: '12px' }}
                  itemStyle={{ color: '#white' }}
                />
                <Area type="monotone" dataKey="income" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorIncome)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Distribution & Bar Metrics */}
          <div className="p-8 rounded-md bg-slate-900/40 border border-slate-800/80 backdrop-blur-xl h-[400px] flex flex-col">
            <h3 className="text-lg font-bold text-white mb-6">Asset Distribution</h3>
            <div className="flex-1">
              <ResponsiveContainer width="100%" height="80%">
                <PieChart>
                  <Pie
                    data={distributionData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {distributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip 
                     contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '10px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
                {distributionData.map(item => (
                  <div key={item.name} className="flex items-center gap-2">
                     <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></span>
                     <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{item.name}</span>
                     <span className="text-xs font-bold text-white ml-auto">{((item.value / (totalPieValue || 1)) * 100).toFixed(0)}%</span>
                  </div>
                ))}
            </div>
          </div>

        </div>

        {/* --- ROW 3: LIVE TRANSACTION LEDGER --- */}
        <section className="p-8 rounded-md bg-slate-900/40 border border-slate-800/80 backdrop-blur-xl">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-xl font-bold text-white">Live Statement Ledger</h3>
              <p className="text-xs text-slate-500 mt-0.5">Real-time sync with P2P banking nodes.</p>
            </div>
            <button onClick={() => navigate('/history')} className="text-xs font-bold text-indigo-400 px-4 py-2 bg-indigo-500/10 rounded-md hover:bg-indigo-500/20 transition-all">
              Full Statement Log
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-xs font-black uppercase text-slate-500 tracking-widest border-b border-slate-800/60 pb-4">
                  <th className="px-4 py-4 font-black">ID / Description</th>
                  <th className="px-4 py-4 font-black">Category</th>
                  <th className="px-4 py-4 font-black">Timeline</th>
                  <th className="px-4 py-4 font-black">Flow Type</th>
                  <th className="px-4 py-4 font-black">Node Status</th>
                  <th className="px-4 py-4 text-right font-black">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/40">
                {transactions.length === 0 ? (
                  <tr><td colSpan="5" className="py-20 text-center text-slate-500 font-bold uppercase tracking-widest text-xs">Awaiting Network Sync...</td></tr>
                ) : (
                  transactions.slice(0, 5).map((tx) => (
                    <tr key={tx.id} className="group hover:bg-slate-800/20 transition-all duration-200">
                      <td className="px-4 py-6">
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-slate-200 truncate max-w-[120px]">{tx.description || 'P2P Network Transfer'}</span>
                          <span className="text-[10px] text-slate-500 font-mono mt-1 uppercase tracking-tighter">#{tx.id?.toString().padStart(8, '0')}</span>
                        </div>
                      </td>
                      <td className="px-4 py-6">
                        <span className="text-xs font-bold text-indigo-400/80 uppercase tracking-widest">{tx.category || 'General'}</span>
                      </td>
                      <td className="px-4 py-6">
                        <span className="text-xs font-bold text-slate-400">
                          {new Date(tx.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </td>
                      <td className="px-4 py-6">
                        <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter ${
                          tx.type === 'deposit' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                        }`}>
                          {tx.type === 'deposit' ? 'Credit Node' : 'Debit Node'}
                        </span>
                      </td>
                      <td className="px-4 py-6">
                        <div className="flex items-center gap-2">
                           <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                           <span className="text-[10px] font-black text-slate-200 uppercase tracking-tighter">Success</span>
                        </div>
                      </td>
                      <td className={`px-4 py-6 text-right font-mono font-black text-sm ${tx.type === 'deposit' ? 'text-emerald-400' : 'text-slate-100'}`}>
                        {tx.type === 'deposit' ? '+' : '-'}{Number(tx.amount).toLocaleString()} <span className="text-[10px]">PKR</span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

// --- Sub-Components ---

const SidebarLink = ({ icon: Icon, label, active, collapsed, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 relative group overflow-hidden ${
      active 
        ? 'bg-indigo-600/10 text-indigo-400 shadow-[inset_0_0_20px_rgba(79,70,229,0.1)]' 
        : 'text-slate-500 hover:text-indigo-300 hover:bg-slate-800/40'
    }`}
  >
    {active && <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-indigo-500 rounded-r-full" />}
    <Icon />
    {!collapsed && <span className="font-bold text-xs uppercase tracking-widest">{label}</span>}
    {collapsed && (
       <div className="absolute left-full ml-4 px-3 py-1.5 bg-slate-800 text-[10px] font-bold text-indigo-400 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-[100] border border-slate-700 pointer-events-none">
          {label}
       </div>
    )}
  </button>
);

const KPICard = ({ title, value, unit, trend, type, loading }) => {
  const isBalance = type === 'balance';
  const isCredit = type === 'credit';
  const accentColor = isBalance ? 'text-indigo-400' : (isCredit ? 'text-emerald-400' : 'text-rose-400');
  const bgGlow = isBalance ? 'from-indigo-600/5' : (isCredit ? 'from-emerald-600/5' : 'from-rose-600/5');

  return (
    <div className={`p-6 rounded-md bg-slate-900/40 border border-slate-800/80 backdrop-blur-xl relative overflow-hidden flex flex-col justify-between hover:border-indigo-500/30 transition-all`}>
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${bgGlow} to-transparent blur-3xl -mr-10 -mt-10`} />
      
      <div>
        <h3 className="text-xs font-bold uppercase text-slate-500 tracking-widest">{title}</h3>
        <div className="mt-4 flex items-end gap-2">
          <span className={`text-2xl md:text-3xl font-black tracking-tight text-white`}>
            {loading ? '---' : Number(value).toLocaleString()}
          </span>
          <span className="text-[10px] font-bold text-slate-500 mb-1.5">{unit}</span>
        </div>
      </div>

      {trend && (
        <div className="mt-4 flex items-center gap-1.5">
          <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">{trend}</span>
          <span className="text-[10px] text-slate-600 font-bold uppercase tracking-tighter">vs Last Week</span>
        </div>
      )}
      {!trend && (
        <div className={`mt-4 h-1.5 w-full bg-slate-800 rounded-full overflow-hidden`}>
           <div className={`h-full ${isCredit ? 'bg-emerald-500' : 'bg-rose-500'} w-2/3 opacity-50`}></div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;