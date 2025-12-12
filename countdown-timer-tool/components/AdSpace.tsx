import React from 'react';

const AdSpace: React.FC = () => {
  return (
    <div className="w-full max-w-3xl mx-auto my-8">
      {/* AdSense Area */}
      <div 
        className="w-full h-32 bg-slate-100 border-2 border-dashed border-slate-300 rounded-lg flex flex-col items-center justify-center text-slate-400 gap-2 overflow-hidden"
        aria-label="Advertisement"
      >
        <span className="text-xs uppercase font-bold tracking-widest">Advertisement</span>
        <p className="text-xs text-center px-4">Support us by disabling your ad blocker</p>
      </div>
      {/* End AdSense Area */}
    </div>
  );
};

export default AdSpace;