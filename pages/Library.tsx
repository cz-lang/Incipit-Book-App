
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import { MOCK_BOOKS } from '../constants';

const Library: React.FC = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'toRead' | 'read'>('all');

  const filteredBooks = MOCK_BOOKS.filter(book => {
    if (filter === 'toRead') return !book.isRead;
    if (filter === 'read') return book.isRead;
    return true;
  });

  return (
    <div className="relative flex min-h-screen w-full max-w-md mx-auto flex-col overflow-x-hidden bg-background-light dark:bg-background-dark shadow-2xl pb-24">
      <header className="sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm px-5 py-4 pt-6">
        <div className="flex items-center justify-between">
          <h2 className="text-text-main dark:text-white text-2xl font-bold leading-tight tracking-tight">La Tua Libreria</h2>
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined filled">notifications</span>
          </div>
        </div>
        
        <div className="mt-6 flex gap-3 overflow-x-auto no-scrollbar pb-2">
          <button 
            onClick={() => setFilter('all')}
            className={`flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full px-5 transition-transform active:scale-95 ${
              filter === 'all' ? 'bg-primary text-white shadow-soft' : 'bg-white dark:bg-surface-dark border border-stone-200 dark:border-stone-700'
            }`}
          >
            <span className="text-sm font-semibold">Tutti i libri</span>
          </button>
          <button 
            onClick={() => setFilter('toRead')}
            className={`flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full px-5 transition-transform active:scale-95 ${
              filter === 'toRead' ? 'bg-primary text-white shadow-soft' : 'bg-white dark:bg-surface-dark border border-stone-200 dark:border-stone-700'
            }`}
          >
            <span className="text-sm font-semibold">Da leggere</span>
          </button>
          <button 
            onClick={() => setFilter('read')}
            className={`flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full px-5 transition-transform active:scale-95 ${
              filter === 'read' ? 'bg-primary text-white shadow-soft' : 'bg-white dark:bg-surface-dark border border-stone-200 dark:border-stone-700'
            }`}
          >
            <span className="text-sm font-semibold">Letti</span>
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col p-5">
        <div className="w-full bg-orange-50 dark:bg-orange-900/20 rounded-xl p-4 flex items-center justify-between border border-orange-100 dark:border-orange-900/50 mb-6">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-primary uppercase tracking-wider mb-1">Obiettivo Lettura</span>
            <span className="text-sm text-text-main dark:text-white font-medium">Hai letto <span className="font-bold text-primary">2 libri</span> questo mese!</span>
          </div>
          <div className="h-10 w-10 bg-white dark:bg-surface-dark rounded-full flex items-center justify-center shadow-sm">
            <span className="material-symbols-outlined text-primary filled">local_fire_department</span>
          </div>
        </div>

        {filteredBooks.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8">
            {filteredBooks.map((book) => (
              <div 
                key={book.id} 
                className="group flex flex-col gap-3 relative cursor-pointer"
                onClick={() => navigate(`/book/${book.id}`)}
              >
                <div className="relative w-full aspect-[2/3] rounded-lg overflow-hidden shadow-md transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" 
                    style={{backgroundImage: `url("${book.coverUrl}")`}}
                  ></div>
                  <button className="absolute top-2 right-2 h-8 w-8 bg-white/90 dark:bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm text-primary transition-colors hover:bg-white hover:scale-110">
                    <span className="material-symbols-outlined text-[20px] filled">favorite</span>
                  </button>
                  {book.isRead && (
                    <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/60 backdrop-blur-sm rounded-md">
                      <span className="text-[10px] font-bold text-white uppercase tracking-wide">Letti</span>
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="text-text-main dark:text-white text-base font-bold leading-tight line-clamp-2">{book.title}</h3>
                  <p className="text-text-muted dark:text-stone-400 text-sm font-medium mt-1">{book.author}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center px-4 py-10 text-center flex-1">
            <div className="w-64 h-64 bg-orange-100 dark:bg-surface-dark rounded-full mb-8 flex items-center justify-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-200/50 rounded-full blur-2xl"></div>
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-primary/10 rounded-full blur-2xl"></div>
              <div 
                className="w-48 h-48 bg-contain bg-center bg-no-repeat relative z-10" 
                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCnatdl_CEXvecr-ZWRBJUUAJjdFytWWeXo0dOC9X6g8PrxK1en6Tla2y_rIGYb1c7s8z6mv7_eX2iUO4Xmm7zdGl_fF7YpCgcCST5yTyeVcPEWQeBMtR2yqVvLSZ75RNZHYmRNofcI0-r1zHylvqQdWUgvSWnQMNuvLWHfVM5SjFPSSX_0KIXKDtjWx2Pz3D3JL5_AlBeMQORQjg14kyjGW_-Gk2eL3LqTE2dGAs-R52yoyCnmRvSaFlUC6V9bDbGU5YGv2KVtRuFm")', opacity: 0.9}}
              ></div>
            </div>
            <div className="flex max-w-[320px] flex-col items-center gap-3">
              <h3 className="text-text-main dark:text-white text-2xl font-bold leading-tight tracking-tight">Il tuo scaffale è vuoto</h3>
              <p className="text-text-muted dark:text-stone-400 text-base font-normal leading-relaxed">
                Ancora nessun libro qui? Fai il nostro quiz per trovarne uno perfetto per te!
              </p>
            </div>
            <button 
              onClick={() => navigate('/quiz')}
              className="mt-8 flex w-full max-w-[240px] cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full h-12 px-6 bg-primary hover:bg-orange-600 text-white shadow-soft transition-all active:scale-95"
            >
              <span className="material-symbols-outlined text-[20px] filled">quiz</span>
              <span className="text-base font-bold leading-normal tracking-wide">Fai il Quiz</span>
            </button>
          </div>
        )}
      </main>

      <BottomNav active="library" />
    </div>
  );
};

export default Library;
