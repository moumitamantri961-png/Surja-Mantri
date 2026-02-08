
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.tsx';
import Home from './pages/Home.tsx';
import Solver from './pages/Solver.tsx';
import Notebook from './pages/Notebook.tsx';
import Profile from './pages/Profile.tsx';
import Paywall from './components/Paywall.tsx';
import { UserState, NotebookItem } from './types.ts';

const App: React.FC = () => {
  const [userState, setUserState] = useState<UserState>(() => {
    const saved = localStorage.getItem('userState');
    if (saved) return JSON.parse(saved);
    return {
      isPro: false,
      dailyQueriesRemaining: 5,
      notebook: []
    };
  });

  const [showPaywall, setShowPaywall] = useState(false);

  useEffect(() => {
    localStorage.setItem('userState', JSON.stringify(userState));
  }, [userState]);

  const handleUpgrade = () => {
    setUserState(prev => ({ ...prev, isPro: true }));
    setShowPaywall(false);
  };

  const saveToNotebook = (item: NotebookItem) => {
    setUserState(prev => ({
      ...prev,
      notebook: [item, ...prev.notebook]
    }));
  };

  const decrementQueries = () => {
    if (!userState.isPro) {
      setUserState(prev => ({
        ...prev,
        dailyQueriesRemaining: Math.max(0, prev.dailyQueriesRemaining - 1)
      }));
    }
  };

  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={
            <Home 
              userState={userState} 
              onShowPaywall={() => setShowPaywall(true)} 
            />
          } />
          <Route path="/solve" element={
            <Solver 
              userState={userState} 
              onSave={saveToNotebook} 
              onQueryUsed={decrementQueries}
              onShowPaywall={() => setShowPaywall(true)}
            />
          } />
          <Route path="/notebook" element={<Notebook userState={userState} />} />
          <Route path="/profile" element={<Profile userState={userState} onUpgrade={() => setShowPaywall(true)} />} />
        </Routes>
      </Layout>

      {showPaywall && (
        <Paywall 
          onUpgrade={handleUpgrade} 
          onClose={() => setShowPaywall(false)} 
        />
      )}
    </HashRouter>
  );
};

export default App;
