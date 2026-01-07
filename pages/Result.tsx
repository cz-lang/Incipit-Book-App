
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Result: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-gray-800 dark:text-gray-100 min-h-screen flex flex-col relative items-center">
      <div className="relative flex h-full min-h-screen w-full flex-col max-w-md mx-auto overflow-hidden bg-background-light dark:bg-background-dark shadow-2xl">
        <div className="absolute top-0 left-0 w-full h-1/2 overflow-hidden pointer-events-none z-0">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-2xl"></div>
          <div className="absolute top-10 -left-10 w-32 h-32 bg-yellow-400/20 rounded-full blur-2xl"></div>
          <div className="absolute top-16 left-[10%] text-primary/40 animate-float transform rotate-12">
            <span className="material-icons-round" style={{fontSize: '24px'}}>star</span>
          </div>
          <div className="absolute top-8 right-[15%] text-yellow-500/40 animate-float-delayed transform -rotate-12">
            <span className="material-icons-round" style={{fontSize: '32px'}}>verified</span>
          </div>
          <div className="absolute top-24 right-[25%] w-3 h-3 bg-primary rounded-full opacity-30 animate-float"></div>
          <div className="absolute top-20 left-[20%] w-2 h-2 bg-yellow-400 rounded-full opacity-40 animate-float-delayed"></div>
        </div>

        <nav className="relative z-10 px-6 py-4 flex justify-end">
          <button onClick={() => navigate('/home')} className="p-2 rounded-full bg-white/50 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 transition-colors text-gray-500 dark:text-gray-300">
            <span className="material-icons-round">close</span>
          </button>
        </nav>

        <main className="flex-grow flex flex-col items-center px-6 pt-2 pb-8 relative z-10 max-w-md mx-auto w-full">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center p-3 bg-white dark:bg-surface-dark rounded-2xl shadow-sm mb-4 animate-float">
              <span className="material-icons-round text-primary text-3xl">local_fire_department</span>
            </div>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-900 dark:text-white mb-2">
              Abbiamo trovato il<br/>
              <span className="text-primary">tuo match perfetto!</span>
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
              Basato sulle tue risposte e preferenze.
            </p>
          </div>

          <div 
            onClick={() => navigate('/book/1')}
            className="w-full bg-surface-light dark:bg-surface-dark rounded-2xl p-5 shadow-soft dark:shadow-none dark:border dark:border-white/5 relative mb-8 transform transition-transform hover:scale-[1.01] cursor-pointer"
          >
            <div className="absolute -top-3 -right-3 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1">
              <span className="material-icons-round text-sm">bolt</span>
              98% Match
            </div>
            <div className="flex flex-row gap-5 items-start h-full">
              <div className="w-1/3 flex-shrink-0 relative">
                <div className="aspect-[2/3] w-full rounded-lg shadow-md overflow-hidden relative">
                  <img 
                    alt="Book Cover" 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9_4Ij4EWO2BeWg81fWP2So3ZeL_YAXA5WKAscRWW1QuE6XY5M5jdKiKylHy4JwXpiUH3HDUueEPOnjXKMUQ0reJuL5I0x2qkmx2wmsqgVkWJgaELG2nsdzRWeB4DDTobX1zhOVre7ri1DEFPXw4ygXlS18rR-tUDfmxvO09Op38fZKkszpdCgSo_sllVQddXe4z-Ct_xakpbPCBKnY-fMCHiz6MvVQz7cbXYW8gRrfTzJMyC6H9L3Gbyr6nGjkKC5nxkfPFAekaWZ" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent opacity-50"></div>
                </div>
              </div>
              <div className="flex-1 flex flex-col h-full justify-between py-1">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white leading-tight mb-1">
                    L'ombra del Vento
                  </h2>
                  <p className="text-primary font-medium text-sm mb-4">Carlos Ruiz Zafón</p>
                  <div className="bg-background-light dark:bg-background-dark/50 rounded-xl p-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-1 flex items-center gap-1">
                      <span className="material-icons-round text-xs">favorite</span>
                      Perché ti piacerà
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-4">
                      Combina il mistero che cercavi con un'ambientazione rilassante. Una lettura avvolgente ma scorrevole.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full space-y-3 mt-auto">
            <button 
              onClick={() => navigate('/shop/1')}
              className="w-full bg-primary hover:bg-primary-dark active:scale-[0.98] transition-all text-white font-bold text-lg py-4 rounded-full shadow-lg shadow-orange-500/30 flex items-center justify-center gap-2 group"
            >
              <span>Scopri dove trovarlo</span>
              <span className="material-icons-round group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
            <button 
              onClick={() => navigate('/library')}
              className="w-full bg-transparent hover:bg-primary/5 active:scale-[0.98] border-2 border-primary/20 text-primary font-bold text-lg py-3.5 rounded-full transition-all flex items-center justify-center gap-2"
            >
              <span className="material-icons-round">bookmark_border</span>
              <span>Salva nella Libreria</span>
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Result;
