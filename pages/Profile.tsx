
import React from 'react';
import { UserState } from '../types';
import { ICONS } from '../constants';

const Profile: React.FC<{ userState: UserState, onUpgrade: () => void }> = ({ userState, onUpgrade }) => {
  return (
    <div className="px-6 py-8 space-y-8">
      <div className="flex items-center space-x-4">
        <div className="bg-indigo-600 w-16 h-16 rounded-3xl flex items-center justify-center text-white text-2xl font-bold">
          S
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">Student Account</h2>
          <p className="text-slate-500 text-xs">Joined Nov 2024 • Class 10</p>
        </div>
      </div>

      {!userState.isPro ? (
        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-6 rounded-3xl text-white shadow-xl shadow-indigo-100 relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <h3 className="text-lg font-bold">Unlock SmartStudy Pro</h3>
            <p className="text-indigo-100 text-xs leading-relaxed">
              Get unlimited access to advanced explanations, practice sheets, and voice tutor.
            </p>
            <button 
              onClick={onUpgrade}
              className="w-full bg-white text-indigo-600 py-3 rounded-2xl font-bold shadow-md hover:bg-indigo-50 active:scale-[0.98] transition-all"
            >
              Go Pro for ₹99/mo
            </button>
          </div>
          {/* Subtle decoration */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute top-0 right-0 p-4">
             <ICONS.Plus className="w-8 h-8 text-white/20" />
          </div>
        </div>
      ) : (
        <div className="bg-emerald-50 border border-emerald-100 p-5 rounded-3xl flex items-center justify-between">
          <div className="flex items-center space-x-3">
             <div className="bg-emerald-500 p-2 rounded-xl">
               <ICONS.Check className="w-5 h-5 text-white" />
             </div>
             <div>
               <p className="text-[10px] font-bold text-emerald-600 uppercase">Current Plan</p>
               <p className="text-sm font-bold text-emerald-900">Pro Active</p>
             </div>
          </div>
          <span className="text-[10px] text-emerald-700 font-bold bg-emerald-200/50 px-2 py-1 rounded-full">ACTIVE</span>
        </div>
      )}

      <div className="space-y-4">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Settings</h4>
        <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm">
           {[
             { name: 'My Performance', icon: ICONS.Search, color: 'text-blue-500' },
             { name: 'Language Settings', icon: ICONS.Speaker, color: 'text-orange-500' },
             { name: 'Parent Portal', icon: ICONS.User, color: 'text-emerald-500' },
             { name: 'Support', icon: ICONS.Notebook, color: 'text-indigo-500' }
           ].map((item, i) => (
             <button key={i} className="w-full flex items-center justify-between p-5 hover:bg-slate-50 transition-colors border-b last:border-none border-slate-50">
               <div className="flex items-center space-x-4">
                 <item.icon className={`w-5 h-5 ${item.color}`} />
                 <span className="text-sm font-medium text-slate-700">{item.name}</span>
               </div>
               <svg className="w-4 h-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"></path></svg>
             </button>
           ))}
        </div>
      </div>

      <button className="w-full text-red-500 text-xs font-bold py-4">
        Sign Out
      </button>
    </div>
  );
};

export default Profile;
