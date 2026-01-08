
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <i className="fas fa-brain text-white text-xl"></i>
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white">UrgoRevive</h1>
          <p className="text-xs text-emerald-400 font-medium uppercase tracking-widest">EEG Recovery Tool</p>
        </div>
      </div>
      
      <div className="hidden md:flex gap-4">
        <div className="px-3 py-1 bg-slate-800 rounded-full text-xs font-mono text-slate-400">
          v1.0.4-alpha
        </div>
      </div>
    </header>
  );
};

export default Header;
