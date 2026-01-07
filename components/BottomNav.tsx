
import React from 'react';
import { useNavigate } from 'react-router-dom';

interface BottomNavProps {
  active: 'home' | 'library' | 'profile';
}

const BottomNav: React.FC<BottomNavProps> = ({ active }) => {
  const navigate = useNavigate();

  const getItemClass = (name: string) => {
    const isActive = active === name;
    return `flex flex-col items-center gap-1 group transition-colors flex-1 ${
      isActive ? 'text-primary' : 'text-gray-400 dark:text-gray-500'
    }`;
  };

  return (
    <nav className="fixed bottom-0 w-full max-w-md bg-white dark:bg-[#1a100c] border-t border-gray-100 dark:border-white/5 pb-safe pt-2 px-6 flex justify-around items-center h-20 z-50">
      <button className={getItemClass('home')} onClick={() => navigate('/home')}>
        <span className={`material-symbols-outlined text-[28px] ${active === 'home' ? 'filled' : ''}`}>home</span>
        <span className="text-[10px] font-medium">Home</span>
      </button>
      <button className={getItemClass('library')} onClick={() => navigate('/library')}>
        <span className={`material-symbols-outlined text-[28px] ${active === 'library' ? 'filled' : ''}`}>bookmarks</span>
        <span className="text-[10px] font-medium">Libreria</span>
      </button>
      <button className={getItemClass('profile')} onClick={() => navigate('/profile')}>
        <span className={`material-symbols-outlined text-[28px] ${active === 'profile' ? 'filled' : ''}`}>person</span>
        <span className="text-[10px] font-medium">Profilo</span>
      </button>
    </nav>
  );
};

export default BottomNav;
