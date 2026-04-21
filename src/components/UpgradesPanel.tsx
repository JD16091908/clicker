import React from 'react';
import { useGameContext } from '../context/GameContext';
import { ArrowUp, MousePointerClick, Clock, Zap, PercentCircle } from 'lucide-react';

const UpgradesPanel: React.FC = () => {
  const { state, buyUpgrade } = useGameContext();
  
  // Сортировка улучшений по возрастанию стоимости
  const sortedUpgrades = [...state.upgrades].sort((a, b) => a.cost - b.cost);
  
  return (
    <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1 upgrade-scrollbar">
      {sortedUpgrades.map(upgrade => {
        const canAfford = state.points >= upgrade.cost;
        const isMaxLevel = upgrade.maxLevel && upgrade.level >= upgrade.maxLevel;
        
        let icon;
        switch (upgrade.type) {
          case 'click':
            icon = <MousePointerClick size={18} />;
            break;
          case 'passive':
            icon = <Clock size={18} />;
            break;
          case 'chance':
            icon = <PercentCircle size={18} />;
            break;
          case 'multiplier':
            icon = <Zap size={18} />;
            break;
        }
        
        return (
          <div 
            key={upgrade.id}
            className={`relative bg-gray-700 bg-opacity-70 rounded-lg p-3 transition-all duration-200 ${
              canAfford && !isMaxLevel
                ? 'cursor-pointer hover:bg-purple-800 hover:shadow-md border border-purple-500/30'
                : 'opacity-80 border border-gray-700'
            }`}
            onClick={() => !isMaxLevel && canAfford && buyUpgrade(upgrade)}
          >
            <div className="flex justify-between items-start mb-1">
              <div className="flex items-center">
                <span className={`p-1.5 rounded-md mr-2 ${canAfford && !isMaxLevel ? 'bg-purple-600' : 'bg-gray-600'}`}>
                  {icon}
                </span>
                <span className="font-medium">{upgrade.name}</span>
              </div>
              
              <div className="flex items-center">
                <span className={`text-sm font-semibold ${canAfford ? 'text-green-400' : 'text-red-400'}`}>
                  {upgrade.cost.toLocaleString('ru-RU')}
                </span>
              </div>
            </div>
            
            <p className="text-xs text-gray-300 mb-2">{upgrade.description}</p>
            
            <div className="flex justify-between items-center">
              <div className="flex items-center text-xs">
                <ArrowUp size={14} className="text-purple-400 mr-1" />
                <span>Уровень: {upgrade.level}{upgrade.maxLevel ? `/${upgrade.maxLevel}` : ''}</span>
              </div>
              
              {isMaxLevel ? (
                <span className="text-xs bg-yellow-600 px-2 py-0.5 rounded text-white">Макс. уровень</span>
              ) : (
                <span className="text-xs">
                  {upgrade.type === 'click' && `+${upgrade.value} за клик`}
                  {upgrade.type === 'passive' && `+${upgrade.value}/сек`}
                  {upgrade.type === 'chance' && `+${upgrade.value * 100}% шанс`}
                  {upgrade.type === 'multiplier' && `+${upgrade.value * 100}%`}
                </span>
              )}
            </div>
            
            {canAfford && !isMaxLevel && (
              <div className="absolute -top-1 -right-1 bg-green-500 rounded-full p-0.5 border border-white shadow-md">
                <ArrowUp size={12} className="text-white" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default UpgradesPanel;