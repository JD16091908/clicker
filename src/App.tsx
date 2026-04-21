import React from 'react';
import { GameProvider } from './context/GameContext';
import GameContainer from './components/GameContainer';
import './index.css';

function App() {
  return (
    <GameProvider>
      <div className="min-h-screen bg-gradient-to-b from-indigo-900 to-purple-900 text-white">
        <GameContainer />
      </div>
    </GameProvider>
  );
}

export default App;