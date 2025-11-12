'use client';

import { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ObstaclesProps {
  distance: number;
  speed: number;
  playerPosition: [number, number, number];
  onCollision: () => void;
  isGameOver: boolean;
}

const LANES = [-3, 0, 3];

export default function Obstacles({
  distance,
  speed,
  playerPosition,
  onCollision,
  isGameOver,
}: ObstaclesProps) {
  const obstaclesRef = useRef<THREE.Group[]>([]);
  const [lastSpawn, setLastSpawn] = useState(0);

  const obstacles = useMemo(() => {
    const obs = [];
    for (let i = 0; i < 15; i++) {
      const lane = LANES[Math.floor(Math.random() * 3)];
      const type = Math.random() > 0.5 ? 'barrier' : 'train';
      obs.push({
        id: i,
        lane,
        type,
        initialZ: -20 - i * 15 - Math.random() * 10,
      });
    }
    return obs;
  }, []);

  useFrame(() => {
    obstaclesRef.current.forEach((obstacle, i) => {
      if (obstacle) {
        obstacle.position.z += speed;

        if (obstacle.position.z > 15) {
          obstacle.position.z = -80 - Math.random() * 30;
          const newLane = LANES[Math.floor(Math.random() * 3)];
          obstacle.position.x = newLane;
        }

        if (!isGameOver) {
          const dx = Math.abs(obstacle.position.x - playerPosition[0]);
          const dy = Math.abs(obstacle.position.y + 0.8 - playerPosition[1]);
          const dz = Math.abs(obstacle.position.z - playerPosition[2]);

          if (dx < 1.2 && dz < 2 && dy < 1.5) {
            onCollision();
          }
        }
      }
    });
  });

  return (
    <group>
      {obstacles.map((obs, i) => (
        <group
          key={obs.id}
          ref={(el) => {
            if (el) obstaclesRef.current[i] = el;
          }}
          position={[obs.lane, 0, obs.initialZ]}
        >
          {obs.type === 'barrier' ? (
            <group>
              <mesh castShadow position={[0, 0.8, 0]}>
                <boxGeometry args={[1.5, 1.6, 0.3]} />
                <meshStandardMaterial
                  color="#dc2626"
                  roughness={0.4}
                  metalness={0.6}
                />
              </mesh>

              <mesh castShadow position={[-0.6, 0.8, 0]}>
                <boxGeometry args={[0.15, 1.8, 0.15]} />
                <meshStandardMaterial color="#991b1b" roughness={0.5} />
              </mesh>

              <mesh castShadow position={[0.6, 0.8, 0]}>
                <boxGeometry args={[0.15, 1.8, 0.15]} />
                <meshStandardMaterial color="#991b1b" roughness={0.5} />
              </mesh>

              <mesh position={[0, 0.8, 0.2]}>
                <boxGeometry args={[1.8, 0.3, 0.1]} />
                <meshStandardMaterial
                  color="#fbbf24"
                  emissive="#fbbf24"
                  emissiveIntensity={0.5}
                  roughness={0.3}
                />
              </mesh>

              <mesh position={[0, 1.2, 0.2]}>
                <boxGeometry args={[1.8, 0.3, 0.1]} />
                <meshStandardMaterial
                  color="#fbbf24"
                  emissive="#fbbf24"
                  emissiveIntensity={0.5}
                  roughness={0.3}
                />
              </mesh>
            </group>
          ) : (
            <group>
              <mesh castShadow position={[0, 1.2, 0]}>
                <boxGeometry args={[2, 2.4, 4]} />
                <meshStandardMaterial
                  color="#3b82f6"
                  roughness={0.2}
                  metalness={0.8}
                />
              </mesh>

              <mesh castShadow position={[0, 0.5, 1.5]}>
                <boxGeometry args={[1.8, 1, 1]} />
                <meshStandardMaterial
                  color="#1e40af"
                  roughness={0.3}
                  metalness={0.7}
                />
              </mesh>

              <mesh position={[-0.6, 1.2, 2.2]}>
                <boxGeometry args={[0.4, 0.6, 0.1]} />
                <meshStandardMaterial
                  color="#fef3c7"
                  emissive="#fbbf24"
                  emissiveIntensity={1}
                  roughness={0.1}
                />
              </mesh>

              <mesh position={[0.6, 1.2, 2.2]}>
                <boxGeometry args={[0.4, 0.6, 0.1]} />
                <meshStandardMaterial
                  color="#fef3c7"
                  emissive="#fbbf24"
                  emissiveIntensity={1}
                  roughness={0.1}
                />
              </mesh>

              {[-0.8, 0.8].map((x, idx) => (
                <group key={idx} position={[x, 0, 0]}>
                  <mesh castShadow position={[0, 0.3, -1]}>
                    <cylinderGeometry args={[0.3, 0.3, 0.6, 16]} />
                    <meshStandardMaterial color="#1f2937" roughness={0.7} metalness={0.8} />
                  </mesh>
                  <mesh castShadow position={[0, 0.3, 1]}>
                    <cylinderGeometry args={[0.3, 0.3, 0.6, 16]} />
                    <meshStandardMaterial color="#1f2937" roughness={0.7} metalness={0.8} />
                  </mesh>
                </group>
              ))}
            </group>
          )}

          <pointLight
            position={[0, 2, 0]}
            intensity={0.3}
            distance={8}
            color={obs.type === 'barrier' ? '#dc2626' : '#3b82f6'}
          />
        </group>
      ))}
    </group>
  );
}
