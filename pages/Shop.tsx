
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_BOOKS } from '../constants';

const Shop: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const book = MOCK_BOOKS.find(b => b.id === id) || MOCK_BOOKS[1];

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-background-light dark:bg-background-dark shadow-2xl">
      <header className="sticky top-0 z-10 flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between">
        <button onClick={() => navigate(-1)} className="flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-black/5 active:bg-black/10 transition-colors text-text-main dark:text-white">
          <span className="material-symbols-outlined text-[24px]">arrow_back</span>
        </button>
        <h2 className="text-text-main dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">
          Dove Trovare il Libro
        </h2>
      </header>

      <section className="px-4 py-2">
        <div className="flex items-center gap-4 bg-white dark:bg-white/5 p-4 rounded-xl shadow-card border border-stone-100 dark:border-stone-800">
          <div 
            className="bg-center bg-no-repeat bg-cover rounded-lg w-16 h-24 shadow-sm shrink-0" 
            style={{backgroundImage: `url("${book.coverUrl}")`}}
          ></div>
          <div className="flex flex-col justify-center">
            <p className="text-text-main dark:text-white text-lg font-bold leading-tight line-clamp-1 mb-1">{book.title}</p>
            <p className="text-text-secondary dark:text-gray-400 text-sm font-medium leading-normal line-clamp-2">{book.author}</p>
            <div className="mt-2 flex items-center gap-1 text-xs text-primary font-bold">
              <span className="material-symbols-outlined text-[16px] filled">star</span>
              <span>{book.rating}/5.0</span>
            </div>
          </div>
        </div>
      </section>

      <div className="h-4"></div>

      <section className="flex flex-col gap-2">
        <div className="flex items-center justify-between px-4 pt-2">
          <h1 className="text-text-main dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">Acquista Online</h1>
          <span className="text-xs font-bold text-primary cursor-pointer">Vedi tutti</span>
        </div>
        <div className="flex overflow-x-auto no-scrollbar py-4 px-4 -mx-4 w-full pl-8"> 
          <div className="flex items-stretch gap-4 pr-8">
            <div className="flex w-44 flex-col gap-3 rounded-2xl bg-white dark:bg-[#2a1d18] p-4 shadow-soft border border-stone-50 dark:border-stone-800 shrink-0">
              <div className="w-12 h-12 bg-center bg-no-repeat bg-contain bg-white rounded-full flex items-center justify-center border border-stone-100 self-center" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBguaLoEncXG3H0btWuDu9HdyVcPjs9Uz1pgFTomHuu9m9PvvAdTJMdyqgpjyji30kx8WXoukkdT24wmqILVI9EPcEnoZ9dlYzInCvNnUgXtcvGclLm1X45DWOGFdlnn0uJArQYstOV5JFSiVpI3Dnf_5OhZgXvecNmHffcBYWO_-LhiNBtmAqge3GpGwAb4lNttluc1TGdm3mWm2CXdOJshcwq8nCUimyCbbOBV9qL8585l7w_UQ69Bfi9jBmr-skVCji0LRuMq6PT")'}}></div>
              <div className="flex flex-col flex-1 items-center text-center gap-1">
                <p className="text-text-main dark:text-white text-base font-bold">Amazon</p>
                <p className="text-text-secondary dark:text-gray-400 text-xs font-medium">Consegna domani</p>
                <p className="text-text-main dark:text-white text-sm font-extrabold mt-1">€14.90</p>
              </div>
              <button className="flex w-full cursor-pointer items-center justify-center rounded-full h-10 px-4 bg-primary text-white hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
                <span className="text-sm font-bold tracking-wide">Acquista</span>
              </button>
            </div>
            
            <div className="flex w-44 flex-col gap-3 rounded-2xl bg-white dark:bg-[#2a1d18] p-4 shadow-soft border border-stone-50 dark:border-stone-800 shrink-0">
              <div className="w-12 h-12 bg-center bg-no-repeat bg-contain bg-white rounded-full flex items-center justify-center border border-stone-100 self-center" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCcWd86aUUJkDq309NjupU26YIYihJse4j-SmWlBsnnITSdpRoTZzYDMAVRjPGw3I7kVkNWMPOnu2WNkdu9Hrf1vBKvHXXsUDG0pf9yWuJhoOPAF82Omp6crXhxB0ZzIjYGO-KoqdyKYAR7Cdte6Frcv3eQ_WTXfnbsCCqL5b6NYlbayyBsueoyiHRSHk7ta3RDicx9loecPZptDiVak2EoR2gpoYeEgTzG0PPCJq8SQ9xA2DFwu6bguNg0XGdOyTjq8Iw8LRDjqe2K")'}}></div>
              <div className="flex flex-col flex-1 items-center text-center gap-1">
                <p className="text-text-main dark:text-white text-base font-bold">La Feltrinelli</p>
                <p className="text-text-secondary dark:text-gray-400 text-xs font-medium">Ritiro in negozio</p>
                <p className="text-text-main dark:text-white text-sm font-extrabold mt-1">€15.20</p>
              </div>
              <button className="flex w-full cursor-pointer items-center justify-center rounded-full h-10 px-4 bg-primary text-white hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
                <span className="text-sm font-bold tracking-wide">Acquista</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="h-4 w-full px-4 flex items-center justify-center">
        <div className="h-[1px] w-full bg-stone-200 dark:bg-stone-800"></div>
      </div>

      <section className="flex flex-col gap-4 px-4 pt-4 pb-12 flex-1">
        <h1 className="text-text-main dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">Trova in Libreria</h1>
        <div className="bg-white dark:bg-[#2a1d18] p-6 rounded-[2rem] shadow-soft border border-stone-100 dark:border-stone-800 flex flex-col gap-5">
          <div className="w-full h-32 rounded-xl bg-orange-50 dark:bg-orange-900/10 flex items-center justify-center overflow-hidden relative">
            <div className="absolute inset-0 opacity-50 bg-[url('https://placeholder.pics/svg/400/fff3e0/ee652b/City%20Map%20Pattern')] bg-cover bg-center"></div>
            <div className="z-10 bg-white dark:bg-[#2a1d18] p-3 rounded-full shadow-md">
              <span className="material-symbols-outlined text-primary text-[32px] filled">storefront</span>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-text-secondary">location_on</span>
              </div>
              <input 
                className="block w-full pl-12 pr-12 py-4 bg-background-light dark:bg-black/20 border-none rounded-full text-text-main placeholder:text-text-secondary/70 focus:ring-2 focus:ring-primary focus:ring-opacity-50 text-base font-medium shadow-inner" 
                placeholder="Città, CAP o indirizzo" 
                type="text"
              />
              <div className="absolute inset-y-0 right-0 pr-2 flex items-center">
                <button className="p-2 rounded-full hover:bg-stone-200 dark:hover:bg-white/10 transition-colors text-primary">
                  <span className="material-symbols-outlined text-[20px]">my_location</span>
                </button>
              </div>
            </div>
            <button className="flex w-full cursor-pointer items-center justify-center rounded-full h-12 px-6 bg-primary text-white hover:bg-primary/90 active:scale-[0.98] transition-all shadow-lg shadow-primary/30">
              <span className="text-base font-bold tracking-wide">Cerca Librerie</span>
            </button>
          </div>
          <p className="text-center text-xs text-text-secondary dark:text-gray-500 font-medium px-4">
            Troverai solo librerie indipendenti e accoglienti vicino a te.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Shop;
