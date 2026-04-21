import React from 'react';
import { useGameContext } from '../context/GameContext';
import { MousePointerClick, RotateCcw } from 'lucide-react';

const Header: React.FC = () => {
  const { resetGame } = useGameContext();
  
  return (
    <header className="py-6 flex justify-between items-center">
      <div className="flex items-center">
        <MousePointerClick size={32} className="text-purple-400 mr-2" />
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
          КликоМания
        </h1>
      </div>
      
      <button 
        onClick={resetGame}
        className="flex items-center px-3 py-2 text-sm rounded-lg bg-red-600 hover:bg-red-700 transition-colors duration-200"
      >
        <RotateCcw size={16} className="mr-1" />
        Сбросить
      </button>
    </header>
  );
};

export default Header;