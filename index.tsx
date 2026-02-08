
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';

const style = document.createElement('style');
style.innerHTML = `
  @keyframes slide-up {
    from { transform: translateY(100%); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
  @keyframes fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes progress-fast {
    from { width: 0%; }
    to { width: 100%; }
  }
  .animate-slide-up { animation: slide-up 0.4s ease-out; }
  .animate-fade-in { animation: fade-in 0.5s ease-in-out; }
  .animate-progress-fast { animation: progress-fast 2s linear infinite; }
`;
document.head.appendChild(style);

try {
  const rootElement = document.getElementById('root');
  if (!rootElement) throw new Error("Could not find root element");

  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} catch (e) {
  console.error("Mounting error:", e);
}
