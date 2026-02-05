import React, { useState } from 'react';
import { TRANSLATIONS } from './constants';
import { LanguageCode, VideoMetadata } from './types';
import Header from './components/Header';
import UrlInput from './components/UrlInput';
import ResultSection from './components/ResultSection';
import AdBanner from './components/AdBanner';
import PricingModal from './components/PricingModal';
import { analyzeUrlWithGemini } from './services/geminiService';

const App: React.FC = () => {
  const [lang, setLang] = useState<LanguageCode>('en');
  const [loading, setLoading] = useState(false);
  const [metadata, setMetadata] = useState<VideoMetadata | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Monetization State
  const [isPremium, setIsPremium] = useState(false);
  const [showPricing, setShowPricing] = useState(false);
  // Simulate daily downloads limit (In real app, persist to localStorage)
  const [downloadsToday, setDownloadsToday] = useState(5); 

  const t = TRANSLATIONS[lang];

  const handleAnalyze = async (url: string) => {
    setLoading(true);
    setError(null);
    setMetadata(null);

    try {
      // 1. Simulate progress steps for UX
      // In a real app, this is instantaneous, but for "AI" feel we add slight delay
      await new Promise(r => setTimeout(r, 800)); 
      
      const result = await analyzeUrlWithGemini(url);
      setMetadata(result);
    } catch (err) {
      setError(t.errorInvalid);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setMetadata(null);
    setError(null);
  };

  const handleUpgrade = () => {
    // Simulate payment processing
    setTimeout(() => {
        setIsPremium(true);
        setShowPricing(false);
        alert("Welcome to Premium! Ads removed, 4K unlocked, Unlimited downloads.");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Header 
        currentLang={lang} 
        onLangChange={setLang} 
        isPremium={isPremium}
        onOpenPricing={() => setShowPricing(true)}
      />

      {/* Top Ad for Free Users */}
      {!isPremium && <AdBanner className="mt-4 mb-2" />}

      <main className="flex-grow flex flex-col items-center pt-8 sm:pt-12 pb-10 px-4">
        
        {/* Hero Section */}
        {!metadata && (
          <div className="text-center max-w-2xl mx-auto mb-8 animate-fade-in">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-4">
              {t.heroTitle}
            </h1>
            <p className="text-lg sm:text-xl text-slate-500 font-medium leading-relaxed">
              {t.heroSubtitle}
            </p>
          </div>
        )}

        {/* Dynamic Content: Input or Result */}
        {!metadata ? (
          <>
            <UrlInput t={t} onAnalyze={handleAnalyze} isLoading={loading} />
            
            {error && (
              <div className="mt-6 p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 flex items-center animate-shake">
                <i className="fa-solid fa-circle-exclamation mr-3 text-xl"></i>
                <span className="font-medium">{error}</span>
              </div>
            )}

            {/* Loading Indicator Overlay */}
            {loading && (
                <div className="mt-8 flex flex-col items-center text-slate-400">
                    <p className="text-sm font-medium animate-pulse mb-2">{t.analyzing}</p>
                    <div className="w-48 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-500 animate-loading-bar"></div>
                    </div>
                </div>
            )}
            
            {/* Features Grid (SEO filler) */}
             <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-5xl mx-auto w-full px-4 opacity-80">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-xl">
                        <i className="fa-solid fa-bolt"></i>
                    </div>
                    <h3 className="font-bold text-slate-800 mb-2">Lightning Fast</h3>
                    <p className="text-sm text-slate-500">Processed in seconds using optimized servers.</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mx-auto mb-4 text-xl">
                        <i className="fa-solid fa-shield-halved"></i>
                    </div>
                    <h3 className="font-bold text-slate-800 mb-2">Safe & Secure</h3>
                    <p className="text-sm text-slate-500">No login required. Your data is protected.</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 text-xl">
                        <i className="fa-solid fa-wand-magic-sparkles"></i>
                    </div>
                    <h3 className="font-bold text-slate-800 mb-2">AI Powered</h3>
                    <p className="text-sm text-slate-500">Smart detection for all major platforms.</p>
                </div>
            </div>
          </>
        ) : (
          <ResultSection 
            metadata={metadata} 
            t={t} 
            onReset={handleReset} 
            isPremium={isPremium}
            onOpenPricing={() => setShowPricing(true)}
            dailyDownloadsLeft={downloadsToday}
          />
        )}

      </main>

      {/* Bottom Ad for Free Users */}
      {!isPremium && <AdBanner className="mt-auto mb-6 max-w-2xl" />}

      <footer className="bg-white border-t border-slate-100 py-8 text-center text-slate-400 text-sm">
        <p>&copy; {new Date().getFullYear()} SocialSave. {t.footerRights}</p>
        <div className="mt-2 space-x-4">
            <a href="#" className="hover:text-brand-600">Privacy</a>
            <a href="#" className="hover:text-brand-600">Terms</a>
            <a href="#" className="hover:text-brand-600">Contact</a>
        </div>
      </footer>

      {/* Monetization Modals */}
      <PricingModal 
        isOpen={showPricing} 
        onClose={() => setShowPricing(false)} 
        onUpgrade={handleUpgrade}
        t={t}
      />
      
      <style>{`
        @keyframes loading-bar {
            0% { width: 0%; margin-left: 0; }
            50% { width: 100%; margin-left: 0; }
            100% { width: 0%; margin-left: 100%; }
        }
        .animate-loading-bar {
            animation: loading-bar 1.5s infinite ease-in-out;
        }
        .animate-fade-in {
            animation: fadeIn 0.6s ease-out forwards;
        }
        .animate-fade-in-up {
            animation: fadeInUp 0.6s ease-out forwards;
        }
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default App;