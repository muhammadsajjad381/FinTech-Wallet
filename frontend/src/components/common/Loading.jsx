import React from 'react';

const Loading = () => {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center gap-4">
      {/* Premium Neon/Cyberpunk Spinner */}
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 rounded-full border-4 border-slate-800" />
        <div className="absolute inset-0 rounded-full border-4 border-t-indigo-500 border-r-purple-500 animate-spin" />
      </div>
      
      {/* Loading Text */}
      <p className="text-xs font-mono tracking-widest text-slate-400 uppercase animate-pulse">
        Securing Session Node...
      </p>
    </div>
  );
};

export default Loading;