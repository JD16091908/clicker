import React from 'react';
import { useGameContext } from '../context/GameContext';
import { Award, MousePointerClick, Circle, BadgeDollarSign } from 'lucide-react';

const AchievementsPanel: React.FC = () => {
  const { state } = useGameContext();
  
  const progressByType = {
    points: state.totalPoints,
    clicks: state.clicks,
    upgrades: state.upgrades.reduce((total, upgrade) => total + upgrade.level, 0),
  };
  
  return (
    <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1 achievement-scrollbar">
      {state.achievements.map(achievement => {
        const isAchieved = achievement.achieved;
        const progress = progressByType[achievement.type] || 0;
        const progressPercent = Math.min(100, (progress / achievement.requirement) * 100);
        
        let icon;
        switch (achievement.type) {
          case 'points':
            icon = <BadgeDollarSign size={18} />;
            break;
          case 'clicks':
            icon = <MousePointerClick size={18} />;
            break;
          case 'upgrades':
            icon = <Circle size={18} />;
            break;
        }
        
        return (
          <div 
            key={achievement.id}
            className={`relative bg-gray-700 bg-opacity-70 rounded-lg p-3 transition-all ${
              isAchieved ? 'border border-yellow-500/50' : 'border border-gray-700'
            }`}
          >
            <div className="flex justify-between items-start mb-1">
              <div className="flex items-center">
                <span className={`p-1.5 rounded-md mr-2 ${isAchieved ? 'bg-yellow-600' : 'bg-gray-600'}`}>
                  {isAchieved ? <Award size={18} /> : icon}
                </span>
                <span className="font-medium">{achievement.name}</span>
              </div>
              
              {isAchieved && (
                <span className="inline-flex items-center text-xs bg-yellow-600 px-2 py-0.5 rounded text-white">
                  <Award size={12} className="mr-1" />
                  Получено
                </span>
              )}
            </div>
            
            <p className="text-xs text-gray-300 mb-2">{achievement.description}</p>
            
            <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
              <div 
                className={`h-full ${isAchieved ? 'bg-yellow-500' : 'bg-purple-600'}`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            
            <div className="mt-1 text-right text-xs text-gray-400">
              {progress.toLocaleString('ru-RU')}/{achievement.requirement.toLocaleString('ru-RU')}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AchievementsPanel;