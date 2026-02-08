
import React from 'react';
import { ICONS } from '../constants';

interface PaywallProps {
  onUpgrade: () => void;
  onClose: () => void;
}

const Paywall: React.FC<PaywallProps> = ({ onUpgrade, onClose }) => {
  const features = [
    "Unlimited Questions",
    "Image Upload & Camera Access",
    "Voice Explanations (AI-Audio)",
    "Practice Worksheets",
    "Digital Notebook (Save answers)",
    "Olympiad Level Difficulty"
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-sm overflow-hidden animate-slide-up">
        <div className="bg-indigo-600 p-8 text-white relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
          <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-4">
            <ICONS.Plus className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold font-heading">SmartStudy Pro</h2>
          <p className="text-indigo-100 text-sm mt-1">Unlock your full potential</p>
        </div>
        
        <div className="p-8 space-y-6">
          <ul className="space-y-3">
            {features.map((f, i) => (
              <li key={i} className="flex items-center space-x-3 text-sm text-slate-600">
                <ICONS.Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <div className="bg-slate-50 p-4 rounded-2xl flex items-center justify-between border border-slate-200">
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Best Value</p>
              <p className="text-xl font-bold text-slate-800">₹99 <span className="text-sm font-normal text-slate-500">/ month</span></p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-emerald-600 font-bold">CANCEL ANYTIME</p>
            </div>
          </div>

          <button
            onClick={onUpgrade}
            className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-indigo-100 active:scale-[0.98] transition-all"
          >
            Upgrade Now
          </button>
          
          <p className="text-center text-[10px] text-slate-400">
            Secure payment via UPI or Cards. Visit <a href="https://ai.google.dev/gemini-api/docs/billing" className="underline">billing docs</a> for more info.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Paywall;
