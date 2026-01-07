
import React from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const Profile: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-text-main dark:text-gray-100 min-h-screen flex flex-col items-center">
      <div className="w-full max-w-md bg-background-light dark:bg-background-dark min-h-screen flex flex-col relative overflow-hidden shadow-2xl pb-24">
        <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-secondary/30 to-transparent dark:from-primary/10 pointer-events-none z-0"></div>
        <header className="relative z-10 flex items-center p-6 pb-2 justify-between">
          <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-text-main dark:text-white">arrow_back</span>
          </button>
          <h2 className="text-text-main dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] text-center">Il Mio Profilo</h2>
          <button className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-text-main dark:text-white">more_horiz</span>
          </button>
        </header>

        <div className="relative z-10 flex flex-col items-center pt-6 px-6 pb-8">
          <div className="relative group">
            <div className="w-32 h-32 rounded-full border-4 border-white dark:border-surface-dark shadow-soft overflow-hidden relative">
              <img 
                alt="Maria Rossi Profile" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZe50Y50sj8RUUL-xr5B1aBteu9dZ4UPDWf2Gc7KSNukijJFCJMPVRcdEpyFNvAMDNmtK8Nw_Wr8racmUoG6T5AhJB3kAJ0DzqEuq57NdKJh1R_xe-L4qpQb2mNXSkXAdIlYAtXoPBfOlGbT5XNQqu6Q-CRHl8ncx2xWKRMrZZpt45kkeg5mzbLqwumxMrXCtqL7YjiQ2lng9FDz8DRywSPRr9J6J5H517uN4gnwfhAnS4VLwLg_I_4mOk5ILx1eUzY252XVR5WUZt"
              />
            </div>
            <button className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full shadow-lg hover:bg-primary/90 transition-transform hover:scale-105 border-4 border-background-light dark:border-background-dark">
              <span className="material-symbols-outlined text-sm font-bold">edit</span>
            </button>
          </div>
          <div className="mt-4 flex flex-col items-center text-center">
            <h1 className="text-2xl font-bold text-text-main dark:text-white tracking-tight">Maria Rossi</h1>
            <span className="inline-flex items-center gap-1 mt-1 px-3 py-1 rounded-full bg-secondary/50 dark:bg-primary/20 text-primary dark:text-primary-300 text-sm font-semibold">
              <span className="material-symbols-outlined text-base filled">local_library</span>
              Lettrice Curiosa
            </span>
          </div>
        </div>

        <div className="relative z-10 px-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-text-main dark:text-white">Le Tue Preferenze</h3>
            <button className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors">Modifica</button>
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="group cursor-pointer flex items-center gap-2 px-4 py-2.5 rounded-full bg-white dark:bg-surface-dark shadow-sm border border-transparent hover:border-primary/30 hover:shadow-md transition-all">
              <span className="material-symbols-outlined text-primary text-[20px] filled">menu_book</span>
              <span className="text-sm font-semibold text-text-main dark:text-gray-200">Mistero</span>
            </div>
            <div className="group cursor-pointer flex items-center gap-2 px-4 py-2.5 rounded-full bg-white dark:bg-surface-dark shadow-sm border border-transparent hover:border-primary/30 hover:shadow-md transition-all">
              <span className="material-symbols-outlined text-primary text-[20px] filled">self_improvement</span>
              <span className="text-sm font-semibold text-text-main dark:text-gray-200">Relax</span>
            </div>
            <div className="group cursor-pointer flex items-center gap-2 px-4 py-2.5 rounded-full bg-white dark:bg-surface-dark shadow-sm border border-transparent hover:border-primary/30 hover:shadow-md transition-all">
              <span className="material-symbols-outlined text-primary text-[20px] filled">auto_awesome</span>
              <span className="text-sm font-semibold text-text-main dark:text-gray-200">Fantasy</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 px-6 flex-1 pb-10">
          <h3 className="text-lg font-bold text-text-main dark:text-white mb-4 pl-1">Impostazioni</h3>
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm overflow-hidden flex flex-col divide-y divide-gray-100 dark:divide-gray-700/50">
            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group text-left">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-orange-50 dark:bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">person</span>
                </div>
                <span className="font-semibold text-text-main dark:text-gray-100">Modifica Profilo</span>
              </div>
              <span className="material-symbols-outlined text-gray-400 group-hover:text-primary transition-colors">chevron_right</span>
            </button>
            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group text-left">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-orange-50 dark:bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">notifications</span>
                </div>
                <span className="font-semibold text-text-main dark:text-gray-100">Notifiche</span>
              </div>
              <span className="material-symbols-outlined text-gray-400 group-hover:text-primary transition-colors">chevron_right</span>
            </button>
            <button 
              onClick={() => navigate('/')}
              className="w-full flex items-center justify-between p-4 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors group text-left"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center text-red-500 group-hover:bg-red-500 group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">logout</span>
                </div>
                <span className="font-semibold text-red-500 dark:text-red-400">Esci</span>
              </div>
            </button>
          </div>
          <div className="mt-8 text-center pb-8">
            <p className="text-xs text-text-muted dark:text-gray-500">Versione 1.0.2 • Incipit App</p>
          </div>
        </div>

        <BottomNav active="profile" />
      </div>
    </div>
  );
};

export default Profile;
