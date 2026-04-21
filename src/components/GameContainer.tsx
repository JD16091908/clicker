import React, { useState } from 'react';
import { useGameContext } from '../context/GameContext';
import ClickArea from './ClickArea';
import StatsPanel from './StatsPanel';
import UpgradesPanel from './UpgradesPanel';
import AchievementsPanel from './AchievementsPanel';
import Header from './Header';
import { Sparkles } from 'lucide-react';

const GameContainer: React.FC = () => {
  const { state } = useGameContext();
  const [activeTab, setActiveTab] = useState<'upgrades' | 'achievements'>('upgrades');

  return (
    <div className="max-w-4xl mx-auto p-4">
      <Header />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="md:col-span-2">
          <ClickArea />
          <StatsPanel />
        </div>
        
        <div className="bg-gray-800 bg-opacity-50 rounded-xl p-4 shadow-lg border border-purple-500/20">
          <div className="tabs flex mb-4 space-x-2">
            <button
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                activeTab === 'upgrades' 
                  ? 'bg-purple-600 text-white shadow-md' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
              onClick={() => setActiveTab('upgrades')}
            >
              Улучшения
            </button>
            <button
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                activeTab === 'achievements' 
                  ? 'bg-purple-600 text-white shadow-md' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
              onClick={() => setActiveTab('achievements')}
            >
              Достижения
            </button>
          </div>
          
          {activeTab === 'upgrades' ? <UpgradesPanel /> : <AchievementsPanel />}
        </div>
      </div>
      
      <footer className="mt-12 text-center text-gray-400 text-sm">
        <p>Уровень {state.level} • Всего набрано {state.totalPoints.toLocaleString('ru-RU')} очков</p>
        <p className="mt-2">
          <span className="inline-flex items-center">
            <Sparkles size={16} className="mr-1 text-yellow-500" />
            Кликер 2025 
          </span>
        </p>
      </footer>
    </div>
  );
};

export default GameContainer;