import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { gameReducer, initialState } from '../reducers/gameReducer';
import { GameState, Upgrade } from '../types/gameTypes';

interface GameContextProps {
  state: GameState;
  handleClick: () => void;
  buyUpgrade: (upgrade: Upgrade) => void;
  resetGame: () => void;
}

const GameContext = createContext<GameContextProps | undefined>(undefined);

export const useGameContext = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGameContext must be used within a GameProvider');
  }
  return context;
};

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialState, () => {
    const savedState = localStorage.getItem('clickerGameState');
    return savedState ? JSON.parse(savedState) : initialState;
  });

  useEffect(() => {
    localStorage.setItem('clickerGameState', JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    const interval = setInterval(() => {
      dispatch({ type: 'ADD_PASSIVE_POINTS' });
      dispatch({ type: 'UPDATE_PLAYTIME' });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Reset combo if no clicks for 2 seconds
  useEffect(() => {
    if (state.combo > 0) {
      const timeout = setTimeout(() => {
        dispatch({ type: 'RESET_COMBO' });
      }, 2000);
      
      return () => clearTimeout(timeout);
    }
  }, [state.combo, state.clicks]);

  const handleClick = () => {
    dispatch({ type: 'ADD_POINTS' });
  };

  const buyUpgrade = (upgrade: Upgrade) => {
    dispatch({ type: 'BUY_UPGRADE', payload: upgrade });
  };

  const resetGame = () => {
    if (window.confirm('Вы уверены, что хотите сбросить игру? Весь прогресс будет потерян.')) {
      dispatch({ type: 'RESET_GAME' });
    }
  };

  return (
    <GameContext.Provider value={{ state, handleClick, buyUpgrade, resetGame }}>
      {children}
    </GameContext.Provider>
  );
};