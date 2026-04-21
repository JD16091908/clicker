import React from 'react';
import { useGameContext } from '../context/GameContext';
import { MousePointerClick, BadgeDollarSign, Award, Clock, Zap, Target } from 'lucide-react';

const StatsPanel: React.FC = () => {
  const { state } = useGameContext();
  
  // Подсчет количества заработанных достижений
  const achievedCount = (state.achievements || []).filter(a => a.achieved).length;
  const totalAchievements = (state.achievements || []).length;
  
  // Форматирование времени игры
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;
    
    return `${hours}ч ${minutes}м ${remainingSeconds}с`;
  };
  
  // Форматирование времени последнего сохранения
  const lastSavedDate = state.lastSaved ? new Date(state.lastSaved) : new Date();
  const formattedLastSaved = lastSavedDate.toLocaleString('ru-RU');
  
  return (
    <div className="mt-6 bg-gray-800 bg-opacity-50 rounded-xl p-4 shadow-lg border border-purple-500/20">
      <h2 className="text-xl font-bold mb-4 text-white">Статистика</h2>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <StatCard 
          icon={<MousePointerClick size={20} className="text-purple-400" />}
          label="Всего кликов"
          value={(state.clicks || 0).toLocaleString('ru-RU')}
        />
        
        <StatCard 
          icon={<BadgeDollarSign size={20} className="text-green-400" />}
          label="Всего очков"
          value={(state.totalPoints || 0).toLocaleString('ru-RU')}
        />
        
        <StatCard 
          icon={<Award size={20} className="text-yellow-400" />}
          label="Достижения"
          value={`${achievedCount}/${totalAchievements}`}
        />
        
        <StatCard 
          icon={<Zap size={20} className="text-blue-400" />}
          label="Макс. комбо"
          value={(state.maxCombo || 0).toString()}
        />
        
        <StatCard 
          icon={<Target size={20} className="text-red-400" />}
          label="Шанс крита"
          value={`${((state.criticalChance || 0) * 100).toFixed(1)}%`}
        />
        
        <StatCard 
          icon={<Clock size={20} className="text-indigo-400" />}
          label="Время игры"
          value={formatTime(state.playTime || 0)}
          small
        />
      </div>
    </div>
  );
};

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  small?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, value, small }) => {
  return (
    <div className="bg-gray-700 bg-opacity-60 rounded-lg p-3 flex flex-col">
      <div className="flex items-center mb-2">
        {icon}
        <span className="ml-2 text-sm text-gray-300">{label}</span>
      </div>
      <span className={`${small ? 'text-xs' : 'text-lg'} font-semibold text-white`}>{value}</span>
    </div>
  );
};

export default StatsPanel;