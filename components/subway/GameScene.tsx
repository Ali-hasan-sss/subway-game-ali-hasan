'use client';

import { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sky, Environment } from '@react-three/drei';
import Player from './Player';
import Track from './Track';
import Obstacles from './Obstacles';
import Coins from './Coins';
import * as THREE from 'three';

interface GameSceneProps {
  isStarted: boolean;
  isPaused: boolean;
  isGameOver: boolean;
  setScore: (score: number) => void;
  setCoins: (coins: number) => void;
  setIsGameOver: (isOver: boolean) => void;
}

export default function GameScene({
  isStarted,
  isPaused,
  isGameOver,
  setScore,
  setCoins,
  setIsGameOver,
}: GameSceneProps) {
  const [speed, setSpeed] = useState(0.1);
  const [distance, setDistance] = useState(0);
  const [playerPosition, setPlayerPosition] = useState<[number, number, number]>([0, 0, 0]);
  const [collectedCoins, setCollectedCoins] = useState(0);

  useFrame((state, delta) => {
    if (!isStarted || isPaused || isGameOver) return;

    setDistance((prev) => {
      const newDistance = prev + speed;
      setScore(Math.floor(newDistance * 10));
      return newDistance;
    });

    setSpeed((prev) => Math.min(prev + delta * 0.002, 0.5));
  });

  const handleCoinCollect = () => {
    setCollectedCoins((prev) => {
      const newCount = prev + 1;
      setCoins(newCount);
      return newCount;
    });
  };

  const handleCollision = () => {
    if (!isGameOver) {
      setIsGameOver(true);
    }
  };

  return (
    <>
      <Sky
        distance={450000}
        sunPosition={[100, 20, 100]}
        inclination={0}
        azimuth={0.25}
      />

      <Environment preset="sunset" />

      <ambientLight intensity={0.6} />
      <directionalLight
        position={[10, 20, 5]}
        intensity={1.2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />

      <fog attach="fog" args={['#87CEEB', 30, 100]} />

      <Player
        isStarted={isStarted}
        isPaused={isPaused}
        isGameOver={isGameOver}
        onPositionChange={setPlayerPosition}
      />

      <Track distance={distance} speed={speed} />

      <Obstacles
        distance={distance}
        speed={speed}
        playerPosition={playerPosition}
        onCollision={handleCollision}
        isGameOver={isGameOver}
      />

      <Coins
        distance={distance}
        speed={speed}
        playerPosition={playerPosition}
        onCollect={handleCoinCollect}
        isGameOver={isGameOver}
      />
    </>
  );
}
