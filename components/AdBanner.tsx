import React from 'react';

interface AdBannerProps {
  className?: string;
}

const AdBanner: React.FC<AdBannerProps> = ({ className = "" }) => {
  return (
    <div className={`w-full max-w-4xl mx-auto p-4 bg-slate-100 border border-slate-200 rounded-lg flex flex-col items-center justify-center text-slate-400 min-h-[90px] animate-pulse ${className}`}>
      <span className="text-[10px] uppercase tracking-widest font-semibold mb-1 opacity-70">Advertisement</span>
      <div className="w-full h-full flex items-center justify-center bg-slate-200/50 rounded text-sm font-medium py-3">
         <i className="fa-brands fa-google mr-2"></i> Ad Space (Google AdSense / AdMob)
      </div>
    </div>
  );
};

export default AdBanner;