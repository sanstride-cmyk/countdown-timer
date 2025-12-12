import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full py-6 bg-white border-t border-slate-100 text-center">
      <div className="container mx-auto px-4">
        <p className="text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} Countdown Timer Tool. All rights reserved.
        </p>
        <div className="flex justify-center gap-4 mt-2">
          <a href="#" className="text-xs text-brand-600 hover:underline">Privacy Policy</a>
          <span className="text-slate-300">|</span>
          <a href="#" className="text-xs text-brand-600 hover:underline">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;