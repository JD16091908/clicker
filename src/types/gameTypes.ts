export interface Upgrade {
  id: number;
  name: string;
  description: string;
  cost: number;
  value: number;
  level: number;
  type: 'click' | 'passive' | 'chance' | 'multiplier' | 'combo' | 'critical';
  costMultiplier: number;
  maxLevel?: number;
}

export interface Achievement {
  id: number;
  name: string;
  description: string;
  requirement: number;
  achieved: false;
  type: 'points' | 'clicks' | 'upgrades' | 'combo' | 'critical' | 'time';
  reward?: {
    type: 'multiplier' | 'passive' | 'click';
    value: number;
  };
}

export interface GameState {
  points: number;
  totalPoints: number;
  clickValue: number;
  passiveIncome: number;
  level: number;
  clicks: number;
  combo: number;
  maxCombo: number;
  criticalChance: number;
  criticalMultiplier: number;
  playTime: number;
  upgrades: Upgrade[];
  achievements: Achievement[];
  lastSaved: string;
}

export type GameAction = 
  | { type: 'ADD_POINTS' }
  | { type: 'ADD_PASSIVE_POINTS' }
  | { type: 'BUY_UPGRADE'; payload: Upgrade }
  | { type: 'RESET_GAME' }
  | { type: 'UPDATE_PLAYTIME' }
  | { type: 'RESET_COMBO' };