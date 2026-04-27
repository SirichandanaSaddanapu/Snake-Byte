import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Trophy, RefreshCw, Play, Pause } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 2;
const MIN_SPEED = 60;

type Point = { x: number; y: number };
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 15, y: 15 });
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: 15, y: 15 });
    setDirection('RIGHT');
    setIsGameOver(false);
    setScore(0);
    setSpeed(INITIAL_SPEED);
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (isPaused || isGameOver) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Border collision
      if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
        setIsGameOver(true);
        return prevSnake;
      }

      // Self collision
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
        setSpeed(prev => Math.max(MIN_SPEED, prev - SPEED_INCREMENT));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, generateFood, isGameOver, isPaused]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      switch (key) {
        case 'arrowup':
        case 'w':
          if (direction !== 'DOWN') setDirection('UP');
          break;
        case 'arrowdown':
        case 's':
          if (direction !== 'UP') setDirection('DOWN');
          break;
        case 'arrowleft':
        case 'a':
          if (direction !== 'RIGHT') setDirection('LEFT');
          break;
        case 'arrowright':
        case 'd':
          if (direction !== 'LEFT') setDirection('RIGHT');
          break;
        case ' ':
          e.preventDefault();
          setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  useEffect(() => {
    if (!isPaused && !isGameOver) {
      gameLoopRef.current = setInterval(moveSnake, speed);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, speed, isPaused, isGameOver]);

  useEffect(() => {
    if (score > highScore) setHighScore(score);
  }, [score, highScore]);

  return (
    <div className="flex flex-col items-center gap-6 p-4 w-full h-full max-w-2xl mx-auto" ref={containerRef}>
      <div className="flex justify-between w-full px-4 items-center">
        <div className="flex flex-col">
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono">Current Score</span>
          <span className="text-3xl font-black text-white neon-text-cyan">{score}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono">High Score</span>
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-yellow-500" />
            <span className="text-xl font-bold text-white">{highScore}</span>
          </div>
        </div>
      </div>

      <div className="relative aspect-square w-full max-w-[500px] glass-panel p-1 rounded-sm overflow-hidden border-2 border-zinc-800 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-10" 
             style={{ 
               backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
               backgroundSize: `${100/GRID_SIZE}% ${100/GRID_SIZE}%`
             }} 
        />
        
        {/* Game Area */}
        <div className="relative w-full h-full p-2">
          {/* Snake */}
          {snake.map((segment, i) => (
            <motion.div
              key={`${i}-${segment.x}-${segment.y}`}
              layoutId={i === 0 ? 'snake-head' : undefined}
              className={`absolute rounded-sm ${i === 0 ? 'bg-cyan-400 z-10 shadow-[0_0_10px_#22d3ee]' : 'bg-cyan-600/60'}`}
              style={{
                width: `calc(${100/GRID_SIZE}% - 2px)`,
                height: `calc(${100/GRID_SIZE}% - 2px)`,
                left: `${(segment.x * 100) / GRID_SIZE}%`,
                top: `${(segment.y * 100) / GRID_SIZE}%`,
              }}
            />
          ))}

          {/* Food */}
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="absolute bg-pink-500 rounded-full shadow-[0_0_15px_#ec4899]"
            style={{
              width: `calc(${100/GRID_SIZE}% - 4px)`,
              height: `calc(${100/GRID_SIZE}% - 4px)`,
              left: `${(food.x * 100) / GRID_SIZE}%`,
              top: `${(food.y * 100) / GRID_SIZE}%`,
              margin: '2px'
            }}
          />

          <AnimatePresence>
            {(isGameOver || isPaused) && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm p-4 text-center"
              >
                {isGameOver ? (
                  <>
                    <h2 className="text-4xl font-black mb-2 text-pink-500 uppercase tracking-tighter italic">System Failure</h2>
                    <p className="text-zinc-400 mb-6 font-mono text-sm">Snake collision detected. Reconstruction required.</p>
                    <button 
                      onClick={resetGame}
                      className="group flex items-center gap-2 px-6 py-3 bg-pink-500 hover:bg-pink-400 text-black font-bold rounded-full transition-all hover:scale-105 active:scale-95"
                    >
                      <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
                      REBOOT GAME
                    </button>
                  </>
                ) : (
                  <>
                    <h2 className="text-4xl font-black mb-2 text-cyan-400 uppercase tracking-tighter italic">Link Paused</h2>
                    <p className="text-zinc-400 mb-6 font-mono text-sm">Input requested to proceed.</p>
                    <button 
                      onClick={() => setIsPaused(false)}
                      className="group flex items-center gap-2 px-8 py-3 bg-cyan-400 hover:bg-cyan-300 text-black font-bold rounded-full transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                    >
                      <Play className="w-5 h-5" fill="currentColor" />
                      RESUME
                    </button>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex gap-4">
         {!isGameOver && !isPaused && (
           <button 
            onClick={() => setIsPaused(true)}
            className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-full text-zinc-400 flex items-center gap-2 transition-colors"
           >
             <Pause className="w-4 h-4" /> Pause Game (Space)
           </button>
         )}
      </div>

      <div className="w-full flex justify-center gap-8 text-[10px] uppercase tracking-[0.2em] text-zinc-600 font-mono">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_5px_#22d3ee]" />
          Player
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-pink-500 shadow-[0_0_5px_#ec4899]" />
          Data Point
        </div>
      </div>
    </div>
  );
}
