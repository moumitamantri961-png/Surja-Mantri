
import React from 'react';
import { UserState } from '../types';
import { ICONS } from '../constants';
import { useNavigate } from 'react-router-dom';

const Notebook: React.FC<{ userState: UserState }> = ({ userState }) => {
  const navigate = useNavigate();

  return (
    <div className="px-6 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800">Notebook</h2>
        <div className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-1 rounded-full">
          {userState.notebook.length} SAVED
        </div>
      </div>

      {userState.notebook.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
          <div className="bg-slate-100 p-8 rounded-full">
            <ICONS.Notebook className="w-12 h-12 text-slate-300" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-700">Your notebook is empty</h3>
            <p className="text-slate-400 text-sm max-w-[200px] mx-auto mt-1">Solve questions and save them here for quick revision.</p>
          </div>
          <button 
            onClick={() => navigate('/')}
            className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-indigo-100"
          >
            Solve a Question
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {userState.notebook.map((item) => (
            <div 
              key={item.id} 
              onClick={() => navigate('/solve', { state: { question: item.question, subject: item.subject } })}
              className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-2 active:scale-[0.98] transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest bg-indigo-50 px-2 py-1 rounded-lg">
                  {item.subject}
                </span>
                <span className="text-[10px] text-slate-400">
                  {new Date(item.timestamp).toLocaleDateString()}
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-700 line-clamp-2">{item.question}</h3>
              <p className="text-xs text-slate-400 line-clamp-1">{item.solution.finalAnswer}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notebook;
