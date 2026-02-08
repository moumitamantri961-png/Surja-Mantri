
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS, SUBJECTS } from '../constants.tsx';
import { UserState, Subject } from '../types.ts';

interface HomeProps {
  userState: UserState;
  onShowPaywall: () => void;
}

const Home: React.FC<HomeProps> = ({ userState, onShowPaywall }) => {
  const navigate = useNavigate();
  const [question, setQuestion] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<Subject>('Math');
  const [image, setImage] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!userState.isPro) {
      onShowPaywall();
      return;
    }
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSolve = () => {
    if (userState.dailyQueriesRemaining <= 0 && !userState.isPro) {
      onShowPaywall();
      return;
    }
    if (question.trim() || image) {
      navigate('/solve', { state: { question, subject: selectedSubject, image } });
    }
  };

  return (
    <div className="px-6 py-4 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Hello, Student!</h2>
        <p className="text-slate-500 text-sm">What should we learn today?</p>
      </div>

      {!userState.isPro && (
        <div className="bg-indigo-50 p-4 rounded-2xl flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-indigo-100 p-2 rounded-xl">
              <ICONS.Search className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <p className="text-xs font-bold text-indigo-900 uppercase tracking-wide">Daily Free Limit</p>
              <p className="text-sm text-indigo-700">{userState.dailyQueriesRemaining} questions left today</p>
            </div>
          </div>
          <button 
            onClick={onShowPaywall}
            className="text-xs font-bold text-white bg-indigo-600 px-3 py-1.5 rounded-lg shadow-sm"
          >
            Go Pro
          </button>
        </div>
      )}

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Question</label>
          <div className="relative">
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Paste your question here..."
              className="w-full min-h-[140px] bg-slate-50 border-none focus:ring-2 focus:ring-indigo-200 rounded-2xl p-4 text-slate-700 text-sm placeholder:text-slate-300 resize-none"
            />
            <div className="absolute bottom-3 right-3 flex space-x-2">
              <label className="cursor-pointer bg-white p-2 rounded-xl shadow-sm border border-slate-100 hover:bg-slate-50 active:scale-95 transition-all">
                <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                <ICONS.Camera className="w-5 h-5 text-indigo-500" />
              </label>
            </div>
          </div>
          {image && (
            <div className="relative inline-block mt-2">
              <img src={image} className="h-20 w-20 object-cover rounded-xl border border-slate-200" alt="uploaded" />
              <button 
                onClick={() => setImage(null)}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-md"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Subject</label>
          <div className="flex flex-wrap gap-2">
            {SUBJECTS.map((s) => (
              <button
                key={s}
                onClick={() => setSelectedSubject(s as Subject)}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                  selectedSubject === s 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100' 
                    : 'bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleSolve}
          disabled={!question && !image}
          className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-indigo-100 active:scale-[0.98] disabled:opacity-50 disabled:shadow-none transition-all"
        >
          Solve Now
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-emerald-50 p-5 rounded-3xl space-y-2">
          <div className="bg-emerald-100 w-10 h-10 rounded-xl flex items-center justify-center">
            <ICONS.Notebook className="w-5 h-5 text-emerald-600" />
          </div>
          <h3 className="font-bold text-emerald-900 text-sm">Study Tracker</h3>
          <p className="text-emerald-700 text-xs">Track your daily progress</p>
        </div>
        <div className="bg-amber-50 p-5 rounded-3xl space-y-2">
          <div className="bg-amber-100 w-10 h-10 rounded-xl flex items-center justify-center">
            <ICONS.Plus className="w-5 h-5 text-amber-600 rotate-45" />
          </div>
          <h3 className="font-bold text-amber-900 text-sm">Olympiad Prep</h3>
          <p className="text-amber-700 text-xs">Level up your science skills</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
