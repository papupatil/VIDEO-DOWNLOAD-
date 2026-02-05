import React, { useState, useEffect } from 'react';
import { Dictionary, SupportedPlatform } from '../types';
import { PLATFORM_PATTERNS } from '../constants';

interface UrlInputProps {
  t: Dictionary;
  onAnalyze: (url: string) => void;
  isLoading: boolean;
}

const UrlInput: React.FC<UrlInputProps> = ({ t, onAnalyze, isLoading }) => {
  const [url, setUrl] = useState('');
  const [detectedPlatform, setDetectedPlatform] = useState<SupportedPlatform | null>(null);

  useEffect(() => {
    if (!url) {
      setDetectedPlatform(null);
      return;
    }
    const match = PLATFORM_PATTERNS.find(p => p.regex.test(url));
    setDetectedPlatform(match ? match.platform : null);
  }, [url]);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setUrl(text);
    } catch (err) {
      console.error('Failed to read clipboard', err);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onAnalyze(url);
    }
  };

  const getPlatformIcon = () => {
    const match = PLATFORM_PATTERNS.find(p => p.platform === detectedPlatform);
    return match ? match.icon : 'fa-link';
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-8 px-4">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
           <i className={`fa-brands ${getPlatformIcon()} text-xl transition-all duration-300 ${detectedPlatform ? 'text-brand-500' : ''}`}></i>
        </div>

        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder={t.inputPlaceholder}
          className="w-full py-5 pl-14 pr-32 rounded-2xl border-2 border-slate-200 shadow-sm text-lg focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all bg-white"
          disabled={isLoading}
        />

        <div className="absolute inset-y-0 right-2 flex items-center space-x-2">
          {!url && (
             <button
             type="button"
             onClick={handlePaste}
             className="hidden sm:flex items-center px-4 py-2 text-sm font-medium text-slate-500 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
           >
             <i className="fa-regular fa-paste mr-2"></i>
             {t.pasteButton}
           </button>
          )}

          <button
            type="submit"
            disabled={!url || isLoading}
            className={`flex items-center px-6 py-2.5 rounded-xl font-bold text-white transition-all transform active:scale-95 ${
              url && !isLoading
                ? 'bg-brand-600 hover:bg-brand-700 shadow-lg shadow-brand-500/30'
                : 'bg-slate-300 cursor-not-allowed'
            }`}
          >
            {isLoading ? (
              <i className="fa-solid fa-circle-notch fa-spin"></i>
            ) : (
              <>
                <span className="hidden sm:inline mr-2">{t.downloadButton}</span>
                <i className="fa-solid fa-arrow-right"></i>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Supported Platforms Hints */}
      <div className="mt-6 flex flex-wrap justify-center gap-4 text-slate-400 opacity-60">
        {PLATFORM_PATTERNS.map((p) => (
          <div key={p.platform} className={`flex items-center space-x-1 ${detectedPlatform === p.platform ? 'text-brand-600 opacity-100 font-medium' : ''}`}>
            <i className={`fa-brands ${p.icon}`}></i>
            <span className="text-xs hidden sm:inline">{p.platform.split(' ')[0]}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UrlInput;