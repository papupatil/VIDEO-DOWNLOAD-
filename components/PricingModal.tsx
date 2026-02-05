import React from 'react';
import { Dictionary } from '../types';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpgrade: () => void;
  t: Dictionary;
}

const PricingModal: React.FC<PricingModalProps> = ({ isOpen, onClose, onUpgrade, t }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}></div>

      {/* Modal Content */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in-up">
        <div className="bg-gradient-to-br from-brand-600 to-brand-700 p-8 text-white text-center">
            <button 
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
                <i className="fa-solid fa-xmark"></i>
            </button>
            
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-md shadow-inner">
                <i className="fa-solid fa-crown text-3xl text-yellow-300 drop-shadow-md"></i>
            </div>
            <h2 className="text-2xl font-bold mb-1">{t.pricingTitle}</h2>
            <p className="text-brand-100 text-sm">Unlock the full power of SocialSave</p>
        </div>

        <div className="p-6">
            <div className="space-y-4">
                {/* Free Plan Row */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 opacity-60 grayscale">
                    <div className="font-bold text-slate-600">{t.planFree}</div>
                    <div className="text-sm text-slate-500">{t.featureDailyLimit}</div>
                </div>

                {/* Arrow Down */}
                <div className="flex justify-center -my-2 relative z-10">
                    <div className="bg-white rounded-full p-1 border border-slate-100 shadow-sm text-slate-300">
                        <i className="fa-solid fa-arrow-down"></i>
                    </div>
                </div>

                {/* Premium Plan Features */}
                <div className="border-2 border-brand-500 rounded-2xl p-4 bg-brand-50/30 relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-brand-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-bl-lg">
                        BEST VALUE
                    </div>
                    <div className="flex items-center justify-between mb-4">
                        <span className="font-bold text-brand-700 text-lg">{t.planPremium}</span>
                        <span className="text-2xl font-bold text-slate-800">₹99<span className="text-sm font-normal text-slate-500">/mo</span></span>
                    </div>
                    
                    <ul className="space-y-3">
                        <li className="flex items-center text-sm text-slate-700">
                            <i className="fa-solid fa-check text-green-500 mr-3"></i>
                            {t.featureNoAds}
                        </li>
                        <li className="flex items-center text-sm text-slate-700">
                            <i className="fa-solid fa-check text-green-500 mr-3"></i>
                            {t.feature4k}
                        </li>
                        <li className="flex items-center text-sm text-slate-700">
                            <i className="fa-solid fa-check text-green-500 mr-3"></i>
                            {t.featureUnlimited}
                        </li>
                    </ul>
                </div>
            </div>

            <button 
                onClick={onUpgrade}
                className="w-full mt-6 bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-brand-500/30 transition-all transform hover:-translate-y-0.5 active:scale-95 flex items-center justify-center group"
            >
                <span>{t.upgradeBtn}</span>
                <i className="fa-solid fa-bolt ml-2 text-yellow-300 group-hover:animate-pulse"></i>
            </button>
            
            <p className="text-center text-xs text-slate-400 mt-4">
                Secure payment via Google Play / UPI. Cancel anytime.
            </p>
        </div>
      </div>
    </div>
  );
};

export default PricingModal;