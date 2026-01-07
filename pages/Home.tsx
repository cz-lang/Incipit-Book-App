
import React from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen w-full max-w-md mx-auto flex-col overflow-x-hidden bg-background-light dark:bg-background-dark shadow-2xl pb-24">
      <header className="flex flex-col px-6 pt-8 pb-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="material-symbols-outlined text-primary text-3xl filled">waving_hand</span>
          <span className="text-xl font-bold text-text-main dark:text-white">Ciao!</span>
        </div>
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-text-main dark:text-white">
          Pronto a scoprire la tua prossima avventura?
        </h1>
      </header>

      <div className="px-4 w-full">
        <div className="relative overflow-hidden rounded-xl bg-[#fff8f0] dark:bg-[#3a261e] border-2 border-primary/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
          <div className="w-full aspect-[16/9] bg-orange-100/50 dark:bg-orange-900/20 relative overflow-hidden">
            <div 
              className="absolute inset-0 bg-cover bg-center" 
              style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCe_KeacD5R5XHBfp1jjZjCbBkNLEFYZtjYn89Fk5lS4XxgzQcXgWOqHeZajhKK1jLID1UJl7xrzPyW4V8CzEaecnRieOxWnkDTBy1gjyTTKJ-yC_fhH0-jThybXFXy9jNMh6KvaujWnZH7S6bWsrigi3Dxbg4VjOXM2VQ2yo1VQB3-s6hZCWv_855O5FY5sK5kAUAP3BuFxpo_a2ghcY4n2HD1EsdfFLNSQg62ROstFDcQZK4Im7vaIgffJsoNd_8JEMSBJFVOeMAH")'}}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#fff8f0] dark:from-[#3a261e] to-transparent opacity-40"></div>
          </div>
          <div className="p-6 flex flex-col gap-4 text-center">
            <div>
              <h2 className="text-2xl font-bold text-text-main dark:text-white mb-2">Scopri i tuoi gusti letterari</h2>
              <p className="text-text-sub dark:text-orange-200/80 text-base leading-relaxed">
                2 minuti per trovare il libro perfetto per te.
              </p>
            </div>
            <button 
              onClick={() => navigate('/quiz')}
              className="w-full py-4 bg-primary hover:bg-orange-600 active:scale-95 transition-all text-white font-bold text-lg rounded-full shadow-lg shadow-primary/30 flex items-center justify-center gap-2"
            >
              <span>Fai il Quiz</span>
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 px-6">
        <div className="flex items-center gap-2 mb-4">
          <h3 className="text-lg font-bold text-text-main dark:text-white tracking-tight">Perché leggere?</h3>
          <div className="h-px bg-primary/20 flex-1"></div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-surface-light dark:bg-surface-dark p-4 rounded-xl shadow-sm border border-gray-100 dark:border-white/5 flex flex-col items-center justify-center gap-3 text-center aspect-[4/3]">
            <div className="size-12 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-500 dark:text-blue-300">
              <span className="material-symbols-outlined filled">psychology</span>
            </div>
            <span className="font-bold text-sm text-text-main dark:text-white leading-tight">Riduce lo stress</span>
          </div>
          <div className="bg-surface-light dark:bg-surface-dark p-4 rounded-xl shadow-sm border border-gray-100 dark:border-white/5 flex flex-col items-center justify-center gap-3 text-center aspect-[4/3]">
            <div className="size-12 rounded-full bg-purple-50 dark:bg-purple-900/30 flex items-center justify-center text-purple-500 dark:text-purple-300">
              <span className="material-symbols-outlined filled">bed</span>
            </div>
            <span className="font-bold text-sm text-text-main dark:text-white leading-tight">Migliora il sonno</span>
          </div>
        </div>
      </div>

      <BottomNav active="home" />
    </div>
  );
};

export default Home;
