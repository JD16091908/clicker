import { GameState, Upgrade, GameAction } from '../types/gameTypes';

export const initialState: GameState = {
  points: 0,
  totalPoints: 0,
  clickValue: 1,
  passiveIncome: 0,
  level: 1,
  clicks: 0,
  combo: 0,
  maxCombo: 0,
  criticalChance: 0.05,
  criticalMultiplier: 2,
  playTime: 0,
  upgrades: [
    {
      id: 1,
      name: 'Усиление клика',
      description: 'Увеличивает количество очков за клик',
      cost: 10,
      value: 1,
      level: 0,
      type: 'click',
      costMultiplier: 1.5,
    },
    {
      id: 2,
      name: 'Автокликер',
      description: 'Добавляет пассивный доход очков в секунду',
      cost: 50,
      value: 1,
      level: 0,
      type: 'passive',
      costMultiplier: 1.7,
    },
    {
      id: 3,
      name: 'Двойной клик',
      description: 'Шанс получить двойные очки за клик',
      cost: 200,
      value: 0.05,
      level: 0,
      type: 'chance',
      costMultiplier: 2,
      maxLevel: 10,
    },
    {
      id: 4,
      name: 'Бустер очков',
      description: 'Увеличивает все очки на 25%',
      cost: 500,
      value: 0.25,
      level: 0,
      type: 'multiplier',
      costMultiplier: 3,
      maxLevel: 5,
    },
    {
      id: 5,
      name: 'Комбо-мастер',
      description: 'Увеличивает бонус за комбо на 10%',
      cost: 1000,
      value: 0.1,
      level: 0,
      type: 'combo',
      costMultiplier: 2,
      maxLevel: 10,
    },
    {
      id: 6,
      name: 'Критический удар',
      description: 'Увеличивает урон критического удара на 50%',
      cost: 2000,
      value: 0.5,
      level: 0,
      type: 'critical',
      costMultiplier: 2.5,
      maxLevel: 5,
    },
  ],
  achievements: [
    {
      id: 1,
      name: 'Начинающий кликер',
      description: 'Набрать 100 очков',
      requirement: 100,
      achieved: false,
      type: 'points',
      reward: {
        type: 'click',
        value: 1,
      },
    },
    {
      id: 2,
      name: 'Опытный кликер',
      description: 'Набрать 1,000 очков',
      requirement: 1000,
      achieved: false,
      type: 'points',
      reward: {
        type: 'multiplier',
        value: 0.1,
      },
    },
    {
      id: 3,
      name: 'Мастер кликер',
      description: 'Набрать 10,000 очков',
      requirement: 10000,
      achieved: false,
      type: 'points',
      reward: {
        type: 'passive',
        value: 5,
      },
    },
    {
      id: 4,
      name: 'Кликомания',
      description: 'Сделать 100 кликов',
      requirement: 100,
      achieved: false,
      type: 'clicks',
    },
    {
      id: 5,
      name: 'Кликоголик',
      description: 'Сделать 1,000 кликов',
      requirement: 1000,
      achieved: false,
      type: 'clicks',
    },
    {
      id: 6,
      name: 'Комбо x10',
      description: 'Достичь комбо 10 кликов',
      requirement: 10,
      achieved: false,
      type: 'combo',
      reward: {
        type: 'multiplier',
        value: 0.2,
      },
    },
    {
      id: 7,
      name: 'Комбо x50',
      description: 'Достичь комбо 50 кликов',
      requirement: 50,
      achieved: false,
      type: 'combo',
      reward: {
        type: 'multiplier',
        value: 0.5,
      },
    },
    {
      id: 8,
      name: 'Критический мастер',
      description: 'Получить 100 критических ударов',
      requirement: 100,
      achieved: false,
      type: 'critical',
      reward: {
        type: 'multiplier',
        value: 0.3,
      },
    },
    {
      id: 9,
      name: 'Час игры',
      description: 'Играть 1 час',
      requirement: 3600,
      achieved: false,
      type: 'time',
      reward: {
        type: 'passive',
        value: 10,
      },
    },
    {
      id: 10,
      name: 'Улучшатель',
      description: 'Купить 10 улучшений',
      requirement: 10,
      achieved: false,
      type: 'upgrades',
      reward: {
        type: 'multiplier',
        value: 0.2,
      },
    },
  ],
  lastSaved: new Date().toISOString(),
};

export const gameReducer = (state: GameState, action: GameAction): GameState => {
  switch (action.type) {
    case 'ADD_POINTS': {
      const newClicks = state.clicks + 1;
      let pointsToAdd = state.clickValue;
      let isCritical = false;
      let newCombo = state.combo + 1;
      
      // Check for critical hit
      if (Math.random() < state.criticalChance) {
        pointsToAdd *= state.criticalMultiplier;
        isCritical = true;
      }
      
      // Apply combo bonus
      const comboUpgrade = state.upgrades.find(u => u.id === 5);
      if (comboUpgrade && comboUpgrade.level > 0) {
        const comboBonus = 1 + (newCombo * (comboUpgrade.level * comboUpgrade.value));
        pointsToAdd *= comboBonus;
      }
      
      // Check for double click chance
      const doubleClickUpgrade = state.upgrades.find(u => u.id === 3);
      if (doubleClickUpgrade && Math.random() < doubleClickUpgrade.level * doubleClickUpgrade.value) {
        pointsToAdd *= 2;
      }

      // Apply multiplier if exists
      const multiplierUpgrade = state.upgrades.find(u => u.id === 4);
      if (multiplierUpgrade && multiplierUpgrade.level > 0) {
        const multiplier = 1 + (multiplierUpgrade.level * multiplierUpgrade.value);
        pointsToAdd *= multiplier;
      }

      const newPoints = state.points + pointsToAdd;
      const newTotalPoints = state.totalPoints + pointsToAdd;
      const newMaxCombo = Math.max(state.maxCombo, newCombo);
      
      // Calculate new level
      let newLevel = state.level;
      if (newTotalPoints >= Math.pow(10, state.level)) {
        newLevel = Math.floor(Math.log10(newTotalPoints)) + 1;
      }
      
      // Check for achievements
      const newAchievements = state.achievements.map(achievement => {
        if (!achievement.achieved) {
          if (achievement.type === 'points' && newTotalPoints >= achievement.requirement) {
            return { ...achievement, achieved: true };
          }
          if (achievement.type === 'clicks' && newClicks >= achievement.requirement) {
            return { ...achievement, achieved: true };
          }
          if (achievement.type === 'combo' && newMaxCombo >= achievement.requirement) {
            return { ...achievement, achieved: true };
          }
        }
        return achievement;
      });
      
      return {
        ...state,
        points: newPoints,
        totalPoints: newTotalPoints,
        level: newLevel,
        clicks: newClicks,
        combo: newCombo,
        maxCombo: newMaxCombo,
        achievements: newAchievements,
        lastSaved: new Date().toISOString(),
      };
    }
    
    case 'ADD_PASSIVE_POINTS': {
      if (state.passiveIncome <= 0) return state;
      
      let pointsToAdd = state.passiveIncome;
      
      // Apply multiplier if exists
      const multiplierUpgrade = state.upgrades.find(u => u.id === 4);
      if (multiplierUpgrade && multiplierUpgrade.level > 0) {
        const multiplier = 1 + (multiplierUpgrade.level * multiplierUpgrade.value);
        pointsToAdd *= multiplier;
      }
      
      const newPoints = state.points + pointsToAdd;
      const newTotalPoints = state.totalPoints + pointsToAdd;
      
      // Calculate new level
      let newLevel = state.level;
      if (newTotalPoints >= Math.pow(10, state.level)) {
        newLevel = Math.floor(Math.log10(newTotalPoints)) + 1;
      }
      
      // Check for achievements
      const newAchievements = state.achievements.map(achievement => {
        if (!achievement.achieved && achievement.type === 'points' && newTotalPoints >= achievement.requirement) {
          return { ...achievement, achieved: true };
        }
        return achievement;
      });
      
      return {
        ...state,
        points: newPoints,
        totalPoints: newTotalPoints,
        level: newLevel,
        achievements: newAchievements,
        lastSaved: new Date().toISOString(),
      };
    }
    
    case 'UPDATE_PLAYTIME': {
      const newPlayTime = state.playTime + 1;
      
      // Check for time-based achievements
      const newAchievements = state.achievements.map(achievement => {
        if (!achievement.achieved && achievement.type === 'time' && newPlayTime >= achievement.requirement) {
          return { ...achievement, achieved: true };
        }
        return achievement;
      });
      
      return {
        ...state,
        playTime: newPlayTime,
        achievements: newAchievements,
        lastSaved: new Date().toISOString(),
      };
    }
    
    case 'RESET_COMBO': {
      return {
        ...state,
        combo: 0,
        lastSaved: new Date().toISOString(),
      };
    }
    
    case 'BUY_UPGRADE': {
      const upgradeId = action.payload.id;
      const upgrade = state.upgrades.find(u => u.id === upgradeId);
      
      if (!upgrade) return state;
      
      // Check if upgrade has reached max level
      if (upgrade.maxLevel && upgrade.level >= upgrade.maxLevel) {
        return state;
      }
      
      // Check if player has enough points
      if (state.points < upgrade.cost) {
        return state;
      }
      
      // Calculate new stats based on upgrade type
      let newClickValue = state.clickValue;
      let newPassiveIncome = state.passiveIncome;
      let newCriticalMultiplier = state.criticalMultiplier;
      
      if (upgrade.type === 'click') {
        newClickValue += upgrade.value;
      } else if (upgrade.type === 'passive') {
        newPassiveIncome += upgrade.value;
      } else if (upgrade.type === 'critical') {
        newCriticalMultiplier += upgrade.value;
      }
      
      // Calculate new cost for the upgrade
      const newCost = Math.floor(upgrade.cost * upgrade.costMultiplier);
      
      // Count total upgrades for achievement
      const totalUpgrades = state.upgrades.reduce((sum, u) => sum + u.level, 0) + 1;
      
      // Check for upgrade-based achievements
      const newAchievements = state.achievements.map(achievement => {
        if (!achievement.achieved && achievement.type === 'upgrades' && totalUpgrades >= achievement.requirement) {
          return { ...achievement, achieved: true };
        }
        return achievement;
      });
      
      // Update the upgrade in the upgrades array
      const newUpgrades = state.upgrades.map(u => {
        if (u.id === upgradeId) {
          return {
            ...u,
            cost: newCost,
            level: u.level + 1,
          };
        }
        return u;
      });
      
      return {
        ...state,
        points: state.points - upgrade.cost,
        clickValue: newClickValue,
        passiveIncome: newPassiveIncome,
        criticalMultiplier: newCriticalMultiplier,
        upgrades: newUpgrades,
        achievements: newAchievements,
        lastSaved: new Date().toISOString(),
      };
    }
    
    case 'RESET_GAME':
      return {
        ...initialState,
        lastSaved: new Date().toISOString(),
      };
      
    default:
      return state;
  }
};