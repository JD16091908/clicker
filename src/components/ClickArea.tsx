import React, { useState, useRef, useEffect } from 'react';
import { useGameContext } from '../context/GameContext';
import { MousePointerClick } from 'lucide-react';
import Confetti from 'react-confetti';

interface ClickParticle {
  id: number;
  x: number;
  y: number;
  value: number;
  color: string;
  isCritical: boolean;
}

const COLORS = ['#8B5CF6', '#EC4899', '#F97316', '#10B981', '#3B82F6'];
const CRITICAL_COLORS = ['#EF4444', '#DC2626', '#B91C1C', '#991B1B', '#7F1D1D'];

const ClickArea: React.FC = () => {
  const { state, handleClick } = useGameContext();
  const [isPressed, setIsPressed] = useState(false);
  const [particles, setParticles] = useState<ClickParticle[]>([]);
  const [scale, setScale] = useState(1);
  const [showConfetti, setShowConfetti] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const particleIdRef = useRef(0);
  
  const handleMouseDown = () => {
    setIsPressed(true);
    setScale(0.95);
  };
  
  const handleMouseUp = () => {
    setIsPressed(false);
    setScale(1);
  };
  
  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    
    handleClick();
    
    // Создаем частицу в месте клика
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const isCritical = Math.random() < state.criticalChance;
    const colors = isCritical ? CRITICAL_COLORS : COLORS;
    
    const newParticle: ClickParticle = {
      id: particleIdRef.current++,
      x,
      y,
      value: state.clickValue * (isCritical ? state.criticalMultiplier : 1),
      color: colors[Math.floor(Math.random() * colors.length)],
      isCritical,
    };
    
    setParticles(prevParticles => [...prevParticles, newParticle]);
    
    // Показываем конфетти при достижении новых достижений
    const achievedCount = state.achievements.filter(a => a.achieved).length;
    if (achievedCount > 0) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
    
    // Удаляем частицу через 1.5 секунды
    setTimeout(() => {
      setParticles(prevParticles => 
        prevParticles.filter(particle => particle.id !== newParticle.id)
      );
    }, 1500);
  };
  
  // Обработка клавиши пробел для клика
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        handleMouseDown();
        handleClick();
      }
    };
    
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        handleMouseUp();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleClick]);
  
  // Обновление времени игры
  useEffect(() => {
    const interval = setInterval(() => {
      // Dispatch action to update play time
      handleClick();
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div 
      ref={containerRef}
      className={`relative bg-gradient-to-br from-purple-700 to-indigo-800 rounded-xl overflow-hidden p-6 cursor-pointer select-none shadow-lg transition-all duration-150 ${
        isPressed ? 'shadow-inner' : 'shadow-xl'
      }`}
      style={{ minHeight: '250px' }}
      onClick={handleContainerClick}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {showConfetti && <Confetti />}
      
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-600/20 pointer-events-none" />
      
      <div 
        className="flex flex-col items-center justify-center h-full transform transition-transform"
        style={{ transform: `scale(${scale})` }}
      >
        <div className="relative bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full p-6 mb-6 shadow-lg">
          <div className="absolute inset-0 rounded-full bg-white/10 animate-pulse" />
          <MousePointerClick size={64} className="text-white" />
        </div>
        
        <h2 className="text-2xl font-bold text-white mb-2">
          {state.points.toLocaleString('ru-RU')}
        </h2>
        <p className="text-purple-200">
          +{state.clickValue} за клик • +{state.passiveIncome}/сек
        </p>
        {state.combo > 1 && (
          <p className="text-yellow-400 mt-2">
            Комбо: x{state.combo}
          </p>
        )}
      </div>
      
      {/* Частицы при клике */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className={`absolute pointer-events-none text-lg font-bold animate-float ${
            particle.isCritical ? 'text-2xl font-extrabold' : ''
          }`}
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
            color: particle.color,
          }}
        >
          +{particle.value.toLocaleString('ru-RU')}
          {particle.isCritical && '!'}
        </div>
      ))}
    </div>
  );
};

export default ClickArea;