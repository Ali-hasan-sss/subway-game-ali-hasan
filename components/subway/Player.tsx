'use client';

import { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface PlayerProps {
  isStarted: boolean;
  isPaused: boolean;
  isGameOver: boolean;
  onPositionChange: (position: [number, number, number]) => void;
}

const LANES = [-3, 0, 3];

export default function Player({
  isStarted,
  isPaused,
  isGameOver,
  onPositionChange,
}: PlayerProps) {
  const meshRef = useRef<THREE.Group>(null);
  const [currentLane, setCurrentLane] = useState(1);
  const [targetX, setTargetX] = useState(0);
  const [isJumping, setIsJumping] = useState(false);
  const [jumpVelocity, setJumpVelocity] = useState(0);
  const [yPosition, setYPosition] = useState(0);
  const [isRolling, setIsRolling] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isStarted || isPaused || isGameOver) return;

      if (e.code === 'ArrowLeft' && currentLane > 0) {
        setCurrentLane((prev) => prev - 1);
        setTargetX(LANES[currentLane - 1]);
      } else if (e.code === 'ArrowRight' && currentLane < 2) {
        setCurrentLane((prev) => prev + 1);
        setTargetX(LANES[currentLane + 1]);
      } else if (e.code === 'ArrowUp' && !isJumping) {
        setIsJumping(true);
        setJumpVelocity(0.3);
      } else if (e.code === 'ArrowDown' && !isRolling && yPosition === 0) {
        setIsRolling(true);
        setTimeout(() => setIsRolling(false), 500);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isStarted, isPaused, isGameOver, currentLane, isJumping, yPosition, isRolling]);

  useFrame(() => {
    if (!meshRef.current) return;

    const currentX = meshRef.current.position.x;
    const lerpedX = THREE.MathUtils.lerp(currentX, targetX, 0.15);
    meshRef.current.position.x = lerpedX;

    if (isJumping) {
      setYPosition((prev) => {
        const newY = prev + jumpVelocity;
        return newY;
      });

      setJumpVelocity((prev) => {
        const newVel = prev - 0.02;
        return newVel;
      });

      if (yPosition <= 0 && jumpVelocity < 0) {
        setYPosition(0);
        setIsJumping(false);
        setJumpVelocity(0);
      }
    }

    meshRef.current.position.y = isRolling ? -0.5 : yPosition;

    if (isStarted && !isPaused && !isGameOver) {
      meshRef.current.rotation.y = Math.sin(Date.now() * 0.003) * 0.1;
    }

    onPositionChange([
      meshRef.current.position.x,
      meshRef.current.position.y,
      meshRef.current.position.z,
    ]);
  });

  return (
    <group ref={meshRef} position={[0, 0, 0]}>
      <mesh castShadow position={[0, 0.8, 0]}>
        <boxGeometry args={[0.6, 1.6, 0.5]} />
        <meshStandardMaterial color="#2563eb" roughness={0.3} metalness={0.1} />
      </mesh>

      <mesh castShadow position={[0, 2, 0]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color="#fbbf24" roughness={0.2} metalness={0.1} />
      </mesh>

      <mesh castShadow position={[-0.25, 0.2, 0]}>
        <boxGeometry args={[0.2, 0.6, 0.3]} />
        <meshStandardMaterial color="#1e40af" roughness={0.4} metalness={0.1} />
      </mesh>

      <mesh castShadow position={[0.25, 0.2, 0]}>
        <boxGeometry args={[0.2, 0.6, 0.3]} />
        <meshStandardMaterial color="#1e40af" roughness={0.4} metalness={0.1} />
      </mesh>

      <mesh castShadow position={[-0.35, 1.3, 0]}>
        <boxGeometry args={[0.15, 0.6, 0.3]} />
        <meshStandardMaterial color="#2563eb" roughness={0.3} metalness={0.1} />
      </mesh>

      <mesh castShadow position={[0.35, 1.3, 0]}>
        <boxGeometry args={[0.15, 0.6, 0.3]} />
        <meshStandardMaterial color="#2563eb" roughness={0.3} metalness={0.1} />
      </mesh>

      <pointLight position={[0, 2, 1]} intensity={0.5} distance={5} color="#fbbf24" />
    </group>
  );
}
