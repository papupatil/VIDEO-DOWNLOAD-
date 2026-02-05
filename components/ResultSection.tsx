import React, { useState } from 'react';
import { Dictionary, VideoMetadata, DownloadOption } from '../types';

interface ResultSectionProps {
  metadata: VideoMetadata;
  t: Dictionary;
  onReset: () => void;
  isPremium: boolean;
  onOpenPricing: () => void;
  dailyDownloadsLeft: number;
}

const ResultSection: React.FC<ResultSectionProps> = ({ metadata, t, onReset, isPremium, onOpenPricing, dailyDownloadsLeft }) => {
  // Simulate options based on platform. In a real app, these come from the backend.
  const [downloading, setDownloading] = useState<string | null>(null);

  const getOptions = (): DownloadOption[] => {
    const baseOptions: DownloadOption[] = [
      { quality: '1080p', format: 'MP4', size: '42.5 MB', badge: 'HD' },
      { quality: '720p', format: 'MP4', size: '24.1 MB' },
      { quality: '360p', format: 'MP4', size: '8.2 MB' },
      { quality: '128k', format: 'MP3', size: '3.4 MB', isAudio: true },
    ];

    if (metadata.platform === 'YouTube' || metadata.platform === 'Vimeo') {
      // 4K and 2K are locked for free users
      baseOptions.unshift({ 
        quality: '4K', 
        format: 'MP4', 
        size: '215 MB', 
        badge: 'Ultra HD',
        isLocked: !isPremium
      });
    }
    return baseOptions;
  };

  const handleDownload = (opt: DownloadOption) => {
    if (opt.isLocked) {
        onOpenPricing();
        return;
    }

    // Check limit for free users
    if (!isPremium && dailyDownloadsLeft <= 0) {
        alert(t.dailyLimitReached); // Simple alert for fallback
        onOpenPricing();
        return;
    }

    setDownloading(opt.quality);
    
    // Simulate API download request delay
    // If free user, longer delay to simulate "interstitial" or "processing" queue
    const delay = isPremium ? 1000 : 3500;

    setTimeout(() => {
      setDownloading(null);
      // In a real app, this would trigger window.location.href = downloadUrl;
      const msg = isPremium 
        ? `Downloading ${opt.quality} instantly.` 
        : `Download started after ad (${opt.quality}). ${dailyDownloadsLeft - 1} downloads left today.`;
      alert(msg);
    }, delay);
  };

  return (
    <div className="w-full max-w-3xl mx-auto mt-8 animate-fade-in-up px-4 pb-20">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        
        {/* Top Info Section */}
        <div className="p-6 sm:p-8 flex flex-col sm:flex-row gap-6">
          <div className="sm:w-1/3 relative group">
            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-100 shadow-inner relative">
                <img 
                    src={metadata.thumbnailUrl} 
                    alt={metadata.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                 <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm">
                        <i className="fa-solid fa-play text-brand-600 ml-1"></i>
                    </div>
                 </div>
            </div>
            <div className="absolute top-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded-md backdrop-blur-md">
                {metadata.platform}
            </div>
          </div>

          <div className="sm:w-2/3 flex flex-col justify-center">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 line-clamp-2 mb-2 leading-tight">
              {metadata.title}
            </h2>
            <p className="text-slate-500 text-sm mb-4 line-clamp-2">{metadata.description}</p>
            <div className="flex items-center space-x-2 text-xs font-medium text-slate-400 uppercase tracking-wide">
                <span><i className="fa-regular fa-user mr-1"></i> {metadata.author}</span>
                <span>•</span>
                <span className="text-green-600"><i className="fa-solid fa-check-circle mr-1"></i> Public</span>
            </div>
            
            {/* Daily Limit Counter for Free Users */}
            {!isPremium && (
                <div className="mt-4 flex items-center text-xs text-slate-500 bg-slate-50 rounded-lg p-2 border border-slate-100 w-fit">
                    <i className="fa-solid fa-chart-pie mr-2 text-brand-500"></i>
                    <span>Free Plan: <span className="font-bold text-slate-700">{dailyDownloadsLeft}</span> downloads left today</span>
                </div>
            )}
          </div>
        </div>

        <div className="h-px w-full bg-slate-100"></div>

        {/* Download Options List */}
        <div className="p-6 bg-slate-50/50">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center">
             <i className="fa-solid fa-download mr-2"></i> {t.successTitle}
          </h3>
          
          <div className="space-y-3">
            {getOptions().map((opt) => (
              <div key={opt.quality} className={`flex items-center justify-between p-4 bg-white border rounded-xl transition-all group ${opt.isLocked ? 'border-yellow-200 bg-yellow-50/20' : 'border-slate-200 hover:border-brand-300 hover:shadow-md'}`}>
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${opt.isAudio ? 'bg-purple-100 text-purple-600' : 'bg-brand-100 text-brand-600'} ${opt.isLocked ? 'grayscale opacity-50' : ''}`}>
                    <i className={`fa-solid ${opt.isAudio ? 'fa-music' : 'fa-video'}`}></i>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                        <span className={`font-bold ${opt.isLocked ? 'text-slate-500' : 'text-slate-700'}`}>{opt.quality}</span>
                        {opt.badge && (
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${opt.isLocked ? 'bg-slate-200 text-slate-500' : 'bg-gradient-to-r from-brand-500 to-purple-500 text-white'}`}>
                                {opt.badge}
                            </span>
                        )}
                        {opt.isLocked && (
                            <span className="text-[10px] font-bold border border-yellow-400 text-yellow-600 px-2 py-0.5 rounded-full flex items-center">
                                <i className="fa-solid fa-lock mr-1 text-[8px]"></i> PRO
                            </span>
                        )}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">
                        {opt.format} • {opt.size}
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => handleDownload(opt)}
                  disabled={!!downloading}
                  className={`px-5 py-2 rounded-lg font-semibold text-sm transition-all min-w-[120px] ${
                    downloading === opt.quality 
                        ? 'bg-slate-100 text-slate-400 cursor-wait'
                        : opt.isLocked 
                            ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200' 
                            : 'bg-brand-600 text-white hover:bg-brand-700 shadow-brand-500/20 shadow-md hover:-translate-y-0.5'
                  }`}
                >
                  {downloading === opt.quality ? (
                      <span className="flex items-center justify-center">
                          <i className="fa-solid fa-circle-notch fa-spin mr-2"></i> 
                          {isPremium ? 'Loading' : 'Ad...'}
                      </span>
                  ) : opt.isLocked ? (
                       <span className="flex items-center justify-center"><i className="fa-solid fa-lock mr-2"></i> {t.locked}</span>
                  ) : (
                      t.download
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
        
        <div className="p-4 bg-slate-50 text-center border-t border-slate-100">
            <button onClick={onReset} className="text-sm text-slate-500 hover:text-brand-600 font-medium">
                Download another video
            </button>
        </div>

      </div>
    </div>
  );
};

export default ResultSection;