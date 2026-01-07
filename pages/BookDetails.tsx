
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_BOOKS } from '../constants';

const BookDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const book = MOCK_BOOKS.find(b => b.id === id) || MOCK_BOOKS[MOCK_BOOKS.length - 1];

  return (
    <div className="relative flex min-h-screen w-full max-w-md mx-auto flex-col overflow-x-hidden shadow-2xl bg-white dark:bg-background-dark pb-10">
      <div className="sticky top-0 z-50 flex items-center bg-white/90 dark:bg-background-dark/90 backdrop-blur-sm p-4 justify-between">
        <button onClick={() => navigate(-1)} className="text-primary hover:bg-primary-light dark:hover:bg-white/10 flex size-12 shrink-0 items-center justify-center rounded-full transition-colors">
          <span className="material-symbols-outlined" style={{fontSize: '28px'}}>arrow_back</span>
        </button>
        <div className="flex gap-2">
          <button className="text-text-muted hover:text-primary dark:hover:text-primary flex size-12 shrink-0 items-center justify-center rounded-full transition-colors">
            <span className="material-symbols-outlined" style={{fontSize: '24px'}}>share</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center pt-2 pb-6 px-6">
        <div className="relative w-48 h-72 mb-6 group">
          <div className="absolute inset-0 bg-primary/30 blur-2xl rounded-xl translate-y-4 scale-90"></div>
          <div 
            className="w-full h-full bg-center bg-no-repeat bg-cover rounded-2xl shadow-soft relative z-10 transform transition-transform duration-500 hover:scale-[1.02]" 
            style={{backgroundImage: `url("${book.coverUrl}")`}}
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-black/5 to-white/20 rounded-2xl"></div>
          </div>
        </div>
        <h1 className="text-text-main dark:text-white tracking-tight text-[28px] font-extrabold leading-tight text-center mb-2">{book.title}</h1>
        <h2 className="text-text-muted dark:text-gray-400 text-lg font-medium leading-tight tracking-wide text-center">{book.author}</h2>
        
        <div className="flex items-center gap-6 mt-6 text-sm font-medium text-text-muted dark:text-gray-400">
          <div className="flex items-center gap-1.5 bg-primary-light dark:bg-white/5 px-3 py-1.5 rounded-full">
            <span className="material-symbols-outlined text-primary text-[18px] filled">menu_book</span>
            <span className="text-primary dark:text-primary">{book.pages} Pagine</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-yellow-500 text-[18px] filled">star</span>
            <span>{book.rating}/5</span>
          </div>
        </div>
      </div>

      <div className="px-6 pb-6">
        <h3 className="text-text-main dark:text-white text-lg font-bold mb-3">Di cosa parla</h3>
        <div className="relative">
          <p className="text-text-muted dark:text-gray-300 text-base leading-relaxed">
            {book.description}
          </p>
          <button className="text-primary font-bold text-sm mt-2 flex items-center gap-1 hover:underline">
            Leggi tutto <span className="material-symbols-outlined text-[16px]">expand_more</span>
          </button>
        </div>
      </div>

      <div className="px-4 pb-8">
        <div className="bg-primary-light dark:bg-white/5 rounded-3xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-primary filled">favorite</span>
            <h3 className="text-text-main dark:text-white text-lg font-bold">Perché ti piacerà</h3>
          </div>
          <ul className="flex flex-col gap-3">
            <li className="flex items-start gap-3">
              <div className="mt-1 size-5 shrink-0 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-[14px]">check</span>
              </div>
              <span className="text-text-main dark:text-gray-200 text-sm font-medium leading-tight">Perfetto per iniziare: breve e scorrevole.</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-1 size-5 shrink-0 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-[14px]">check</span>
              </div>
              <span className="text-text-main dark:text-gray-200 text-sm font-medium leading-tight">Filosofico ma semplice, come piace a te.</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="px-6 flex flex-col gap-3 pb-8">
        <button 
          onClick={() => navigate('/library')}
          className="w-full bg-primary text-white font-bold h-14 rounded-full shadow-lg shadow-primary/30 flex items-center justify-center gap-2 active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined filled">bookmark_add</span>
          Salva nella Libreria
        </button>
        <button 
          onClick={() => navigate(`/shop/${book.id}`)}
          className="w-full bg-transparent border-2 border-primary/20 hover:border-primary text-primary dark:text-white dark:border-white/20 dark:hover:border-primary font-bold h-14 rounded-full flex items-center justify-center gap-2 active:scale-95 transition-all"
        >
          <span className="material-symbols-outlined filled">location_on</span>
          Scopri dove trovarlo
        </button>
      </div>

      <div className="pb-10">
        <div className="flex items-center justify-between px-6 mb-4">
          <h3 className="text-text-main dark:text-white text-lg font-bold">Potrebbe Piacerti Anche</h3>
          <button className="text-primary text-sm font-bold hover:underline">Vedi tutti</button>
        </div>
        <div className="flex overflow-x-auto gap-4 px-6 pb-6 no-scrollbar snap-x snap-mandatory">
          {MOCK_BOOKS.slice(0, 4).map(rec => (
            <div 
              key={rec.id} 
              className="flex flex-col gap-2 min-w-[120px] snap-start cursor-pointer"
              onClick={() => navigate(`/book/${rec.id}`)}
            >
              <div 
                className="w-[120px] h-[170px] bg-gray-100 rounded-xl bg-cover bg-center shadow-md overflow-hidden relative group" 
                style={{backgroundImage: `url("${rec.coverUrl}")`}}
              >
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
              </div>
              <span className="text-sm font-bold text-text-main dark:text-white truncate w-full">{rec.title}</span>
              <span className="text-xs text-text-muted dark:text-gray-400 truncate w-full">{rec.author}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
