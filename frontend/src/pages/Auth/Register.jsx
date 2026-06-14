import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Swal from 'sweetalert2';

function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const navigate = useNavigate();
  const { register } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      Swal.fire({ icon: 'warning', title: 'Mismatch', text: 'Passwords do not match!' });
      return;
    }
    await register(formData.name, formData.email, formData.password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-4 transition-all duration-500">
      <div className="p-8 rounded-md bg-slate-900/40 border border-slate-800/80 backdrop-blur-xl shadow-2xl max-w-md w-full animate-[fadeIn_0.4s_ease-out]">
        <h2 className="text-3xl font-extrabold text-center bg-gradient-to-r from-indigo-400 to-emerald-400 bg-clip-text text-transparent">
          Create Account
        </h2>
        <p className="text-sm text-slate-400 text-center mt-2">Join our premium fintech ecosystem today.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-2">Full Name</label>
            <input 
              type="text" name="name" value={formData.name} onChange={handleChange} required
              className="w-full px-4 py-3 bg-slate-950/60 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-200 placeholder-slate-600 transition duration-300"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-2">Email Address</label>
            <input 
              type="email" name="email" value={formData.email} onChange={handleChange} required
              className="w-full px-4 py-3 bg-slate-950/60 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-200 placeholder-slate-600 transition duration-300"
              placeholder="name@example.com"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-2">Password</label>
            <input 
              type="password" name="password" value={formData.password} onChange={handleChange} required
              className="w-full px-4 py-3 bg-slate-950/60 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-200 transition duration-300"
              placeholder="••••••••"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-2">Confirm Password</label>
            <input 
              type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required
              className="w-full px-4 py-3 bg-slate-950/60 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-200 transition duration-300"
              placeholder="••••••••"
            />
          </div>

          <button type="submit" className="w-full py-3 px-4 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-medium rounded-md shadow-lg shadow-indigo-500/20 active:scale-[0.98] transition-all duration-200">
            Sign Up
          </button>
        </form>

        <p className="mt-6 text-sm text-center text-slate-400">
          Already have an account?{' '}
          <button 
            onClick={() => navigate('/login')} 
            className="text-indigo-400 hover:underline font-medium focus:outline-none bg-transparent border-none cursor-pointer"
          >
            Log In
          </button>
        </p>
      </div>
    </div>
  );
}

export default Register;