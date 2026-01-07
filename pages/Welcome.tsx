
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Welcome: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex flex-col min-h-screen w-full max-w-md mx-auto bg-background-light dark:bg-background-dark shadow-2xl overflow-hidden">
      <div className="relative flex-1 flex flex-col items-center justify-end pt-8 w-full">
        <div className="absolute top-[-20%] left-[-20%] w-[140%] h-[70%] bg-orange-100/50 dark:bg-primary/10 rounded-[50%] blur-3xl -z-10"></div>
        <div className="relative w-full px-6 flex justify-center z-10">
          <div className="w-full aspect-[4/5] max-h-[45vh] relative rounded-t-[3rem] overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-background-light dark:from-background-dark via-transparent to-transparent z-20 h-24 bottom-0 w-full translate-y-1"></div>
            <img 
              alt="Cozy reading illustration" 
              className="w-full h-full object-cover object-center rounded-2xl" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2BFy2xwIW6Uv0rFv1bKufr5ou7gbmiFzAva1p-jdEzKDRkjs8f6p0UAwPZBpexG8ypOw2uf09jJnljqjbAOnwPEBmEzZ3_3cWPxms7mVkhTlbXmuLghvCTI1nkiJEJ6G9rrKF68UYCEJ0yRF8DBAfRUZDK-vszVYQP4tMsiXJI1yKjrjr2URlpGDmtTVjJkHkxbotL9eDGvj_bYn2MW4bCRIrdFjLBbOwVBLW1yDPzeh1Mdq7OYpj7ULUFFUanW1nG5ljMai8GG1r"
            />
            <div className="absolute top-10 right-4 bg-white dark:bg-surface-dark p-3 rounded-2xl shadow-soft-card animate-bounce duration-[3000ms]">
              <span className="material-symbols-outlined text-primary text-3xl">local_library</span>
            </div>
            <div className="absolute bottom-20 left-4 bg-white dark:bg-surface-dark p-2.5 rounded-full shadow-soft-card">
              <span className="material-symbols-outlined text-yellow-500 text-2xl">star</span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-20 flex flex-col items-center px-6 pb-8 pt-2 text-center">
        <h1 className="text-[#2a1e17] dark:text-white text-[32px] font-extrabold leading-[1.15] tracking-tight mb-8">
          Trova il libro che ti farà <span className="text-primary relative inline-block">
            innamorare
            <svg className="absolute -bottom-1 w-full h-2 text-primary/30" preserveAspectRatio="none" viewBox="0 0 100 10">
              <path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" strokeWidth="3"></path>
            </svg>
          </span> della lettura.
        </h1>

        <div className="w-full flex flex-col gap-4 mb-6">
          <button 
            onClick={() => navigate('/quiz')} 
            className="group relative w-full h-16 flex items-center justify-center bg-primary hover:bg-orange-600 active:scale-[0.98] transition-all duration-200 rounded-full shadow-soft-orange"
          >
            <span className="text-white text-lg font-bold tracking-wide mr-2">Inizia il Quiz</span>
            <span className="text-white/80 text-sm font-medium tracking-normal">(Non serve account)</span>
          </button>
          
          <button 
            onClick={() => navigate('/home')}
            className="w-full h-14 flex items-center justify-center bg-white dark:bg-white/5 border-2 border-orange-100 dark:border-white/10 hover:border-primary/30 hover:bg-orange-50/50 dark:hover:bg-white/10 active:scale-[0.98] transition-all duration-200 rounded-full text-[#3d2e28] dark:text-white font-bold text-[15px]"
          >
            <span>Continua come ospite</span>
          </button>
        </div>

        <div className="group flex items-center gap-1.5 py-2 px-4 rounded-lg hover:bg-orange-50 dark:hover:bg-white/5 transition-colors cursor-pointer">
          <span className="text-[#896d61] dark:text-gray-400 text-sm font-medium">Hai già un account?</span>
          <span className="text-primary text-sm font-bold group-hover:underline underline-offset-2">Accedi</span>
        </div>
      </div>
      <div className="h-4 w-full"></div>
    </div>
  );
};

export default Welcome;
