import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import MainLayout from '../../components/layout/MainLayout';

function Wallet() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showCVV, setShowCVV] = useState(false);

  return (
    <MainLayout>
      <main className="max-w-4xl mx-auto p-8">
        <header className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Virtual Debit Node</h1>
          <p className="text-sm text-slate-400 mt-1">E-commerce transactions ke liye apna dynamic virtual secure card use karein.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          {/* Premium Dark Glass Virtual Card Showcase */}
          <div className="w-full aspect-[1.586/1] max-w-sm rounded-md p-6 bg-gradient-to-br from-slate-900 via-purple-950/40 to-slate-900 border border-slate-800/80 shadow-2xl relative flex flex-col justify-between overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -mr-10 -mt-10" />
            
            <div className="flex justify-between items-start z-10">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-400 block">TheATSPro Premium Node</span>
                <span className="text-xs text-slate-500 font-medium font-mono">Debit Layer</span>
              </div>
              <div className="text-xl font-black italic text-slate-400 tracking-tighter">VISA</div>
            </div>

            <div className="w-10 h-8 rounded-sm bg-amber-500/20 border border-amber-500/30 relative overflow-hidden my-4">
              <div className="absolute inset-x-2 inset-y-1 border-x border-amber-500/20" />
            </div>

            <div className="z-10">
              <div className="text-xl md:text-2xl font-mono font-bold tracking-[0.25em] text-slate-100 select-none">
                4532 •••• •••• 8912
              </div>
              
              <div className="flex justify-between items-end mt-4">
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-slate-500 block">Card Holder</span>
                  <span className="text-xs font-semibold text-slate-300 tracking-wide uppercase">{user?.name || 'User'}</span>
                </div>
                <div className="flex gap-4">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-slate-500 block">Expires</span>
                    <span className="text-xs font-mono font-bold text-slate-300">12/30</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-slate-500 block">CVV</span>
                    <span className="text-xs font-mono font-bold text-indigo-400">
                      {showCVV ? '342' : '•••'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Controls & Card Settings */}
          <div className="p-6 bg-slate-900/40 border border-slate-800/80 backdrop-blur-xl rounded-md space-y-4">
            <h3 className="text-xs uppercase font-bold text-slate-400 tracking-wider">Card Controls</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-slate-950/60 rounded-md border border-slate-800">
                <div>
                  <h4 className="text-xs font-bold text-slate-200">Reveal Security CVV</h4>
                  <p className="text-[10px] text-slate-500">Secure verification encryption unmask karein.</p>
                </div>
                <button 
                  onClick={() => setShowCVV(!showCVV)}
                  className="px-3 py-1.5 text-xs font-semibold bg-slate-900 border border-slate-700 hover:border-indigo-500 rounded-md transition text-slate-200"
                >
                  {showCVV ? 'Hide' : 'Show Token'}
                </button>
              </div>
            </div>
          </div>

        </div>
      </main>
    </MainLayout>
  );
}

export default Wallet;