
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QUIZ_ATMOSPHERES } from '../constants';

const Quiz: React.FC = () => {
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <div className="relative flex flex-col min-h-screen w-full max-w-md mx-auto overflow-hidden bg-background-light dark:bg-background-dark shadow-2xl">
      <header className="flex flex-col items-center justify-center pt-8 pb-4 px-6 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm sticky top-0">
        <div className="w-full flex items-center justify-between gap-2 mb-6">
          <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors -ml-2 text-text-muted">
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
          <div className="flex-1 flex gap-2 h-2.5">
            <div className="h-full w-full rounded-full bg-primary"></div>
            <div className="h-full w-full rounded-full bg-primary"></div>
            <div className="h-full w-full rounded-full bg-[#e6dedb] dark:bg-white/20"></div>
            <div className="h-full w-full rounded-full bg-[#e6dedb] dark:bg-white/20"></div>
            <div className="h-full w-full rounded-full bg-[#e6dedb] dark:bg-white/20"></div>
          </div>
          <div className="w-8"></div>
        </div>
        <h1 className="text-text-main dark:text-white text-[28px] leading-tight font-extrabold text-center">
          Che tipo di <span className="text-primary">atmosfera</span> cerchi?
        </h1>
        <p className="text-text-muted mt-2 text-sm font-medium">Step 2 di 5</p>
      </header>

      <main className="flex-1 px-4 py-2 overflow-y-auto no-scrollbar pb-32">
        <div className="grid grid-cols-2 gap-4">
          {QUIZ_ATMOSPHERES.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setSelectedId(opt.id)}
              className={`group relative flex flex-col items-center gap-3 bg-white dark:bg-white/5 p-4 rounded-2xl shadow-soft transition-all duration-300 border-2 ${
                selectedId === opt.id ? 'border-primary ring-4 ring-primary/10' : 'border-transparent'
              } hover:scale-[1.02] active:scale-95`}
            >
              {selectedId === opt.id && (
                <div className="absolute top-3 right-3 h-6 w-6 rounded-full bg-primary text-white flex items-center justify-center shadow-md z-10 scale-110">
                  <span className="material-symbols-outlined text-sm font-bold">check</span>
                </div>
              )}
              <div className={`w-full aspect-square rounded-xl overflow-hidden relative`} style={{backgroundColor: opt.colorBg}}>
                <img alt={opt.title} className="w-full h-full object-cover opacity-90 group-hover:scale-110 transition-transform duration-500" src={opt.imageUrl} />
              </div>
              <div className="text-center">
                <p className={`text-text-main dark:text-white font-bold text-base leading-tight ${selectedId === opt.id ? 'text-primary' : ''}`}>
                  {opt.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </main>

      <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark pt-12 pb-8 px-6 z-20">
        <button 
          onClick={() => selectedId && navigate('/quiz/result')}
          disabled={!selectedId}
          className={`w-full flex items-center justify-center bg-primary hover:bg-orange-600 text-white text-lg font-bold py-4 rounded-full shadow-lg shadow-orange-500/30 transform transition-all active:scale-[0.98] ${
            !selectedId ? 'opacity-50 grayscale cursor-not-allowed' : ''
          }`}
        >
          <span>Avanti</span>
          <span className="material-symbols-outlined ml-2 text-xl">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};

export default Quiz;
