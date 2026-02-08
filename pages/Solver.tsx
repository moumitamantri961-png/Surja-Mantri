
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { geminiService } from '../services/gemini';
import { ICONS, LANGUAGES, DIFFICULTIES } from '../constants';
import { UserState, SolutionResponse, Difficulty, Language, Subject, NotebookItem } from '../types';

interface SolverProps {
  userState: UserState;
  onSave: (item: NotebookItem) => void;
  onQueryUsed: () => void;
  onShowPaywall: () => void;
}

const Solver: React.FC<SolverProps> = ({ userState, onSave, onQueryUsed, onShowPaywall }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { question, subject, image } = location.state || {};

  const [loading, setLoading] = useState(true);
  const [solution, setSolution] = useState<SolutionResponse | null>(null);
  const [activeTab, setActiveTab] = useState<'explanation' | 'answer' | 'practice'>('explanation');
  const [difficulty, setDifficulty] = useState<Difficulty>('Board Exam');
  const [language, setLanguage] = useState<Language>('English');
  const [eli5, setEli5] = useState(false);
  const [saved, setSaved] = useState(false);
  const [revealedPractice, setRevealedPractice] = useState<number[]>([]);

  const fetchSolution = async () => {
    if (!question && !image) return;
    setLoading(true);
    try {
      const result = await geminiService.solveQuestion(question, subject, difficulty, language, eli5, image);
      setSolution(result);
      onQueryUsed();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSolution();
  }, [difficulty, language, eli5]);

  const handleSpeech = async () => {
    if (!userState.isPro) {
      onShowPaywall();
      return;
    }
    if (solution) {
      await geminiService.generateSpeech(solution.explanation);
    }
  };

  const handleSave = () => {
    if (!userState.isPro) {
      onShowPaywall();
      return;
    }
    if (solution) {
      onSave({
        id: Math.random().toString(36).substr(2, 9),
        timestamp: Date.now(),
        question,
        subject,
        solution
      });
      setSaved(true);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-6 px-10 text-center">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
             <ICONS.Search className="w-8 h-8 text-indigo-600 animate-pulse" />
          </div>
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-800">Studying your question...</h3>
          <p className="text-slate-500 text-sm mt-2">Our AI Tutor is preparing the best explanation for you.</p>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-1.5 mt-4">
          <div className="bg-indigo-600 h-1.5 rounded-full animate-progress-fast"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Smart Controls Sticky Header */}
      <div className="sticky top-0 bg-white border-b border-slate-100 px-4 py-3 z-20 space-y-3">
        <div className="flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-400">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7"></path></svg>
          </button>
          <div className="flex space-x-2">
             <button 
              onClick={handleSpeech}
              className="p-2 bg-indigo-50 text-indigo-600 rounded-xl"
            >
              <ICONS.Speaker className="w-5 h-5" />
            </button>
            <button 
              onClick={handleSave}
              className={`p-2 rounded-xl transition-all ${saved ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'}`}
            >
              <ICONS.Notebook className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex space-x-2 overflow-x-auto no-scrollbar pb-1">
          {LANGUAGES.map(l => (
            <button
              key={l}
              onClick={() => setLanguage(l as Language)}
              className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wide border transition-all whitespace-nowrap ${
                language === l ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200 text-slate-400'
              }`}
            >
              {l}
            </button>
          ))}
          <div className="w-px bg-slate-200 mx-1" />
          <button
            onClick={() => setEli5(!eli5)}
            className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wide border transition-all whitespace-nowrap ${
              eli5 ? 'bg-amber-100 border-amber-200 text-amber-700' : 'bg-white border-slate-200 text-slate-400'
            }`}
          >
            Explain Like I'm 10
          </button>
        </div>

        <div className="px-1 py-2">
          <div className="flex justify-between text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">
            <span>Easy</span>
            <span>Board Exam</span>
            <span>Olympiad</span>
          </div>
          <input 
            type="range" 
            min="0" max="2" step="1" 
            value={DIFFICULTIES.indexOf(difficulty)} 
            onChange={(e) => setDifficulty(DIFFICULTIES[parseInt(e.target.value)])}
            className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-100">
        {(['explanation', 'answer', 'practice'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => {
              if (tab === 'practice' && !userState.isPro) {
                onShowPaywall();
              } else {
                setActiveTab(tab);
              }
            }}
            className={`flex-1 py-4 text-xs font-bold uppercase tracking-widest transition-all ${
              activeTab === tab ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-400'
            }`}
          >
            {tab === 'practice' && !userState.isPro ? '🔒 Practice' : tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 p-6 overflow-y-auto no-scrollbar pb-32">
        {activeTab === 'explanation' && (
          <div className="animate-fade-in space-y-4">
            <h4 className="font-heading font-bold text-slate-800">Concept Explanation</h4>
            <div className="prose prose-slate prose-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
              {solution?.explanation}
            </div>
          </div>
        )}

        {activeTab === 'answer' && (
          <div className="animate-fade-in space-y-6">
            <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100">
              <h4 className="font-heading font-bold text-emerald-900 mb-4">Exam-Ready Answer</h4>
              <div className="text-emerald-800 text-sm font-medium leading-relaxed whitespace-pre-wrap">
                {solution?.finalAnswer}
              </div>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Tutor Tip</p>
              <p className="text-xs text-slate-500">Writing answers in bullet points like this often helps scorers give you full marks in board exams!</p>
            </div>
          </div>
        )}

        {activeTab === 'practice' && solution && (
          <div className="animate-fade-in space-y-6">
            <h4 className="font-heading font-bold text-slate-800">Similar Practice Questions</h4>
            {solution.practice.map((item, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
                <p className="text-sm text-slate-700 font-medium">Q{idx + 1}: {item.question}</p>
                {revealedPractice.includes(idx) ? (
                  <div className="bg-indigo-50 p-3 rounded-xl border border-indigo-100 animate-slide-up">
                    <p className="text-[10px] font-bold text-indigo-400 uppercase mb-1">Answer</p>
                    <p className="text-xs text-indigo-700 font-medium">{item.answer}</p>
                  </div>
                ) : (
                  <button 
                    onClick={() => setRevealedPractice(prev => [...prev, idx])}
                    className="w-full py-2 bg-slate-100 text-slate-500 text-xs font-bold rounded-xl active:bg-slate-200 transition-colors"
                  >
                    Show Answer
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Solver;
