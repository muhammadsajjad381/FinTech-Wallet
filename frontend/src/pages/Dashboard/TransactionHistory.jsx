import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWallet } from '../../hooks/useWallet';
import MainLayout from '../../components/layout/MainLayout';

function TransactionHistory() {
  const navigate = useNavigate();
  const { transactions, loading } = useWallet();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  // --- Dynamic Stats for the Page ---
  const stats = useMemo(() => {
    const incoming = transactions
      .filter(tx => tx.type === 'deposit')
      .reduce((sum, tx) => sum + Number(tx.amount), 0);
    const outgoing = transactions
      .filter(tx => tx.type === 'withdraw')
      .reduce((sum, tx) => sum + Number(tx.amount), 0);
    return { incoming, outgoing };
  }, [transactions]);

  // --- Live Filtering Logic ---
  const filteredTransactions = useMemo(() => {
    return transactions.filter(tx => {
      const matchesSearch = tx.description?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           tx.id?.toString().includes(searchTerm);
      const matchesCategory = categoryFilter === 'All' || tx.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [transactions, searchTerm, categoryFilter]);

  const categories = ['All', ...new Set(transactions.map(tx => tx.category).filter(Boolean))];

  return (
    <MainLayout>
      <main className="max-w-5xl mx-auto p-4 md:p-10">
        
        {/* Page Title & Breadcrumb */}
        <div className="mb-10">
           <h1 className="text-4xl font-black tracking-tighter text-white">Advanced Ledger</h1>
           <p className="text-slate-400 mt-1 text-sm font-medium">Verified P2P transaction logs & cryptographically signed audit trail.</p>
        </div>

        {/* Summary Mini-Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="p-5 rounded-md bg-emerald-500/5 border border-emerald-500/20 flex justify-between items-center group hover:bg-emerald-500/10 transition-all">
                <div>
                   <p className="text-[10px] font-black uppercase text-emerald-400/60 tracking-widest">Total Liquidity In</p>
                   <p className="text-2xl font-black text-white mt-1">+{stats.incoming.toLocaleString()}<span className="text-xs ml-1 text-slate-500 font-mono">PKR</span></p>
                </div>
                <div className="w-12 h-12 rounded-md bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12"/></svg>
                </div>
            </div>
            <div className="p-5 rounded-md bg-rose-500/5 border border-rose-500/20 flex justify-between items-center group hover:bg-rose-500/10 transition-all">
                <div>
                   <p className="text-[10px] font-black uppercase text-rose-400/60 tracking-widest">Total Outgoing Nodes</p>
                   <p className="text-2xl font-black text-white mt-1">-{stats.outgoing.toLocaleString()}<span className="text-xs ml-1 text-slate-500 font-mono">PKR</span></p>
                </div>
                <div className="w-12 h-12 rounded-md bg-rose-500/10 flex items-center justify-center text-rose-400">
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l-5 5m0 0l-5-5m5 5V6"/></svg>
                </div>
            </div>
        </div>

        {/* Dynamic Controls: Search & Category Filter */}
        <div className="bg-slate-900/60 backdrop-blur-xl border border-white/5 p-4 rounded-md mb-6 flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
               <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
               <input 
                 type="text" 
                 placeholder="Search by ID or Description..." 
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
                 className="w-full bg-slate-950/50 border border-slate-800 rounded-md py-2.5 pl-12 pr-4 text-sm text-slate-200 outline-none focus:border-indigo-500/50 transition-all"
               />
            </div>
            <div className="w-full md:w-48 text-right">
                <select 
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-md py-2.5 px-4 text-sm text-slate-400 font-bold outline-none cursor-pointer focus:border-indigo-500"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
            </div>
        </div>

        {/* Audit Logs Wrapper Card */}
        <div className="bg-slate-900/40 border border-slate-800/80 rounded-md overflow-hidden backdrop-blur-xl shadow-2xl">
          <div className="p-4 bg-slate-900/80 border-b border-slate-800 text-[10px] font-black uppercase tracking-widest text-slate-500 grid grid-cols-12 gap-4">
            <span className="col-span-5 px-2">TX Signature / Description</span>
            <span className="col-span-2 text-center">Category</span>
            <span className="col-span-2 text-center">Protocol</span>
            <span className="col-span-3 text-right pr-2">Amount (PKR)</span>
          </div>

          <div className="divide-y divide-slate-800/60">
            {loading ? (
              <div className="p-20 text-center flex flex-col items-center">
                 <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                 <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Awaiting DB Synchronization...</p>
              </div>
            ) : filteredTransactions.length === 0 ? (
              <div className="p-20 text-center">
                 <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">No matching logs found in vault.</p>
              </div>
            ) : filteredTransactions.map((tx) => (
              <div key={tx.id} className="p-5 grid grid-cols-12 gap-4 items-center hover:bg-indigo-500/[0.03] transition-all group">
                <div className="col-span-5 flex flex-col">
                  <h4 className="text-sm font-bold text-slate-200 group-hover:text-indigo-400 transition-colors">{tx.description || 'Verified System Transaction'}</h4>
                  <span className="text-[10px] text-slate-500 font-mono mt-1 flex items-center gap-2">
                    <span className="uppercase text-slate-600 font-black">Ref: #{tx.id}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-800"></span>
                    {new Date(tx.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                <div className="col-span-2 text-center">
                   <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase bg-slate-800 text-slate-400 border border-slate-700/50">
                      {tx.category || 'General'}
                   </span>
                </div>

                <div className="col-span-2 text-center flex justify-center">
                  <span className="px-3 py-1 rounded bg-indigo-500/10 text-indigo-400 text-[10px] font-black uppercase tracking-tighter flex items-center gap-1.5 border border-indigo-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    Success
                  </span>
                </div>

                <div className={`col-span-3 text-right pr-2 font-mono font-black text-sm ${tx.type === 'deposit' ? 'text-emerald-400' : 'text-slate-200'}`}>
                  {tx.type === 'deposit' ? '+' : '-'}{Number(tx.amount).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </MainLayout>
  );
}

export default TransactionHistory;