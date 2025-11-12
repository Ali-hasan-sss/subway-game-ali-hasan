'use client';

import { Canvas } from '@react-three/fiber';
import { useState, useEffect } from 'react';
import GameScene from './GameScene';
import GameUI from './GameUI';

export default function SubwayGame() {
  const [score, setScore] = useState(0);
  const [coins, setCoins] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === 'Space' && !isStarted) {
        setIsStarted(true);
      }
      if (e.code === 'Escape') {
        setIsPaused((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isStarted]);

  const handleRestart = () => {
    setScore(0);
    setCoins(0);
    setIsGameOver(false);
    setIsStarted(false);
    setIsPaused(false);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <Canvas
        camera={{ position: [0, 5, 10], fov: 75 }}
        shadows
        gl={{ antialias: true, alpha: false }}
      >
        <GameScene
          isStarted={isStarted}
          isPaused={isPaused}
          isGameOver={isGameOver}
          setScore={setScore}
          setCoins={setCoins}
          setIsGameOver={setIsGameOver}
        />
      </Canvas>
      <GameUI
        score={score}
        coins={coins}
        isGameOver={isGameOver}
        isStarted={isStarted}
        isPaused={isPaused}
        onRestart={handleRestart}
        onStart={() => setIsStarted(true)}
        onPause={() => setIsPaused(!isPaused)}
      />
    </div>
  );
}
