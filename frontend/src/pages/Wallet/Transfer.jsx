import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWallet } from '../../hooks/useWallet';
import MainLayout from '../../components/layout/MainLayout';
import Input from '../../components/ui/Input';
import Swal from 'sweetalert2';

function Transfer() {
  const [transferData, setTransferData] = useState({ recipientEmail: '', amount: '', notes: '', category: 'Transfer' });
  const navigate = useNavigate();
  const { addTransaction } = useWallet();

  const handleChange = (e) => {
    setTransferData({ ...transferData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const amt = parseFloat(transferData.amount);

    if (amt <= 0) {
      return Swal.fire({ icon: 'error', title: 'Invalid Amount', text: 'Amount must be greater than 0 PKR!' });
    }

    try {
      await addTransaction(amt, 'withdraw', `Transfer to ${transferData.recipientEmail}: ${transferData.notes}`, transferData.category);
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <MainLayout>
      <main className="max-w-md mx-auto p-8 md:pt-16">
        <div className="p-8 rounded-md bg-slate-900/40 border border-slate-800/80 backdrop-blur-xl shadow-2xl">
          <h2 className="text-2xl font-extrabold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Send Money Instant
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Kisi bhi platform user ko unke verified email par instant cash transfer karein.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <Input 
              label="Recipient Email Address" 
              type="email" 
              name="recipientEmail" 
              value={transferData.recipientEmail} 
              onChange={handleChange} 
              placeholder="recipient@example.com" 
              required 
            />

            <div className="grid grid-cols-2 gap-4">
              <Input 
                label="Amount (PKR)" 
                type="number" 
                name="amount" 
                value={transferData.amount} 
                onChange={handleChange} 
                placeholder="0.00" 
                required 
              />
              
              <div className="flex flex-col">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Category</label>
                <select 
                  name="category"
                  value={transferData.category}
                  onChange={handleChange}
                  className="w-full h-[45px] px-4 bg-slate-950/60 border border-slate-800 rounded-md focus:outline-none focus:border-indigo-500 text-slate-200 transition duration-300 text-sm"
                >
                  <option value="Shopping">Shopping</option>
                  <option value="Food">Food</option>
                  <option value="Bills">Bills</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Transfer">Transfer</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <Input 
              label="Reference Note (Optional)" 
              type="text" 
              name="notes" 
              value={transferData.notes} 
              onChange={handleChange} 
              placeholder="e.g., Dinner split" 
            />

            <button 
              type="submit" 
              className="w-full py-3 mt-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold rounded-md shadow-lg transition duration-200"
            >
              Confirm & Authorize Transfer
            </button>
          </form>
        </div>
      </main>
    </MainLayout>
  );
}

export default Transfer;