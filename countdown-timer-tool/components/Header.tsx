import React from 'react';
import { Timer } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="w-full bg-white border-b border-slate-100 py-4 shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 flex items-center gap-2">
        <div className="p-2 bg-brand-50 rounded-lg text-brand-600">
          <Timer size={28} />
        </div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
          Countdown Timer
        </h1>
      </div>
    </header>
  );
};

export default Header;