import React from 'react';
import { LanguageCode, LanguageDefinition } from '../types';
import { LANGUAGES, TRANSLATIONS } from '../constants';

interface HeaderProps {
  currentLang: LanguageCode;
  onLangChange: (lang: LanguageCode) => void;
  isPremium: boolean;
  onOpenPricing: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentLang, onLangChange, isPremium, onOpenPricing }) => {
  const t = TRANSLATIONS[currentLang];

  return (
    <header className="w-full py-4 px-6 flex justify-between items-center bg-white shadow-sm sticky top-0 z-50">
      <div className="flex items-center space-x-2">
        <div className="w-10 h-10 bg-brand-600 rounded-lg flex items-center justify-center text-white text-xl font-bold shadow-brand-500/50 shadow-lg relative overflow-hidden">
          <i className="fa-solid fa-cloud-arrow-down relative z-10"></i>
          {isPremium && <div className="absolute inset-0 bg-gradient-to-tr from-yellow-400/30 to-transparent"></div>}
        </div>
        <div className="flex flex-col">
            <span className="text-xl font-bold text-slate-800 tracking-tight leading-none">SocialSave</span>
            {isPremium && <span className="text-[10px] font-bold text-yellow-600 uppercase tracking-wider leading-none mt-0.5">PRO VERSION</span>}
        </div>
      </div>

      <div className="flex items-center space-x-3">
        {/* Premium Button */}
        {!isPremium ? (
             <button 
                onClick={onOpenPricing}
                className="hidden sm:flex items-center space-x-1 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-white px-4 py-1.5 rounded-full shadow-md shadow-yellow-500/20 transition-all transform hover:-translate-y-0.5"
             >
                <i className="fa-solid fa-crown text-xs"></i>
                <span className="text-sm font-bold">{t.goPremium}</span>
             </button>
        ) : (
            <div className="hidden sm:flex items-center space-x-1 px-3 py-1.5 rounded-full bg-brand-50 border border-brand-100 text-brand-700">
                <i className="fa-solid fa-check-circle text-xs"></i>
                <span className="text-xs font-bold uppercase">{t.premiumBadge}</span>
            </div>
        )}

        {/* Language Selector */}
        <div className="relative group z-50">
            <button className="flex items-center space-x-1 text-slate-600 hover:text-brand-600 transition-colors px-3 py-1.5 rounded-full border border-slate-200 hover:border-brand-200 bg-white">
            <i className="fa-solid fa-globe text-sm"></i>
            <span className="text-sm font-medium uppercase">{currentLang}</span>
            <i className="fa-solid fa-chevron-down text-xs ml-1"></i>
            </button>

            <div className="absolute right-0 mt-2 w-40 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden hidden group-hover:block animate-fade-in">
            {LANGUAGES.map((lang: LanguageDefinition) => (
                <button
                key={lang.code}
                onClick={() => onLangChange(lang.code)}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-brand-50 transition-colors ${
                    currentLang === lang.code ? 'text-brand-600 font-semibold bg-brand-50' : 'text-slate-600'
                }`}
                >
                {lang.nativeName} ({lang.name})
                </button>
            ))}
            </div>
        </div>
      </div>
    </header>
  );
};

export default Header;