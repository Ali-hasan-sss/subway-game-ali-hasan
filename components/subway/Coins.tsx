'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface CoinsProps {
  distance: number;
  speed: number;
  playerPosition: [number, number, number];
  onCollect: () => void;
  isGameOver: boolean;
}

const LANES = [-3, 0, 3];

export default function Coins({
  distance,
  speed,
  playerPosition,
  onCollect,
  isGameOver,
}: CoinsProps) {
  const coinsRef = useRef<THREE.Group[]>([]);
  const collectedRef = useRef<Set<number>>(new Set());

  const coinGroups = useMemo(() => {
    const groups = [];
    for (let i = 0; i < 20; i++) {
      const lane = LANES[Math.floor(Math.random() * 3)];
      const pattern = Math.random() > 0.6 ? 'line' : 'single';
      groups.push({
        id: i,
        lane,
        pattern,
        initialZ: -30 - i * 12 - Math.random() * 8,
        yOffset: Math.random() > 0.5 ? 1.5 : 0.5,
      });
    }
    return groups;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    coinsRef.current.forEach((coinGroup, i) => {
      if (coinGroup) {
        coinGroup.position.z += speed;

        if (coinGroup.position.z > 15) {
          coinGroup.position.z = -100 - Math.random() * 30;
          const newLane = LANES[Math.floor(Math.random() * 3)];
          coinGroup.position.x = newLane;
          collectedRef.current.delete(i);
          if (coinGroup.userData.collected) {
            coinGroup.userData.collected = false;
            coinGroup.visible = true;
          }
        }

        coinGroup.rotation.y = time * 3;

        if (!isGameOver && !coinGroup.userData.collected) {
          const dx = Math.abs(coinGroup.position.x - playerPosition[0]);
          const dy = Math.abs(coinGroup.position.y - playerPosition[1]);
          const dz = Math.abs(coinGroup.position.z - playerPosition[2]);

          if (dx < 1 && dz < 1.5 && dy < 2) {
            coinGroup.userData.collected = true;
            coinGroup.visible = false;
            onCollect();
            collectedRef.current.add(i);
          }
        }
      }
    });
  });

  return (
    <group>
      {coinGroups.map((group, i) => (
        <group
          key={group.id}
          ref={(el) => {
            if (el) coinsRef.current[i] = el;
          }}
          position={[group.lane, group.yOffset, group.initialZ]}
        >
          {group.pattern === 'line' ? (
            <>
              {Array.from({ length: 5 }).map((_, coinIndex) => (
                <mesh
                  key={coinIndex}
                  castShadow
                  position={[0, 0, coinIndex * 1.5 - 3]}
                >
                  <cylinderGeometry args={[0.3, 0.3, 0.1, 32]} />
                  <meshStandardMaterial
                    color="#fbbf24"
                    emissive="#fbbf24"
                    emissiveIntensity={0.8}
                    roughness={0.2}
                    metalness={0.9}
                  />
                </mesh>
              ))}
            </>
          ) : (
            <mesh castShadow>
              <cylinderGeometry args={[0.3, 0.3, 0.1, 32]} />
              <meshStandardMaterial
                color="#fbbf24"
                emissive="#fbbf24"
                emissiveIntensity={0.8}
                roughness={0.2}
                metalness={0.9}
              />
            </mesh>
          )}

          <pointLight
            position={[0, 0.5, 0]}
            intensity={0.8}
            distance={4}
            color="#fbbf24"
          />
        </group>
      ))}
    </group>
  );
}
