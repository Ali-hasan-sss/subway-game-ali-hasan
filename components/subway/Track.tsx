'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface TrackProps {
  distance: number;
  speed: number;
}

export default function Track({ distance, speed }: TrackProps) {
  const trackSegments = useRef<THREE.Group[]>([]);
  const SEGMENT_LENGTH = 20;
  const NUM_SEGMENTS = 6;

  const segments = useMemo(() => {
    return Array.from({ length: NUM_SEGMENTS }, (_, i) => ({
      id: i,
      position: i * SEGMENT_LENGTH - 10,
    }));
  }, []);

  useFrame(() => {
    trackSegments.current.forEach((segment, i) => {
      if (segment) {
        segment.position.z += speed;
        if (segment.position.z > 20) {
          segment.position.z -= NUM_SEGMENTS * SEGMENT_LENGTH;
        }
      }
    });
  });

  return (
    <group>
      {segments.map((seg, i) => (
        <group
          key={seg.id}
          ref={(el) => {
            if (el) trackSegments.current[i] = el;
          }}
          position={[0, 0, seg.position]}
        >
          <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
            <planeGeometry args={[12, SEGMENT_LENGTH]} />
            <meshStandardMaterial
              color="#374151"
              roughness={0.8}
              metalness={0.1}
            />
          </mesh>

          <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[-3, 0, 0]}>
            <planeGeometry args={[2.8, SEGMENT_LENGTH]} />
            <meshStandardMaterial
              color="#1f2937"
              roughness={0.9}
            />
          </mesh>

          <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
            <planeGeometry args={[2.8, SEGMENT_LENGTH]} />
            <meshStandardMaterial
              color="#1f2937"
              roughness={0.9}
            />
          </mesh>

          <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[3, 0, 0]}>
            <planeGeometry args={[2.8, SEGMENT_LENGTH]} />
            <meshStandardMaterial
              color="#1f2937"
              roughness={0.9}
            />
          </mesh>

          {Array.from({ length: 5 }).map((_, lineIndex) => {
            const zPos = (lineIndex * SEGMENT_LENGTH) / 5 - SEGMENT_LENGTH / 2;
            return (
              <group key={lineIndex}>
                <mesh position={[-1.5, 0.02, zPos]}>
                  <boxGeometry args={[0.1, 0.02, 1]} />
                  <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.5} />
                </mesh>
                <mesh position={[1.5, 0.02, zPos]}>
                  <boxGeometry args={[0.1, 0.02, 1]} />
                  <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.5} />
                </mesh>
              </group>
            );
          })}

          <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[-6.5, -0.5, 0]}>
            <planeGeometry args={[5, SEGMENT_LENGTH]} />
            <meshStandardMaterial color="#6b7280" roughness={0.9} />
          </mesh>

          <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[6.5, -0.5, 0]}>
            <planeGeometry args={[5, SEGMENT_LENGTH]} />
            <meshStandardMaterial color="#6b7280" roughness={0.9} />
          </mesh>

          {Array.from({ length: 3 }).map((_, buildingIndex) => {
            const xPos = buildingIndex === 0 ? -9 : buildingIndex === 1 ? -7.5 : 9;
            const height = 8 + Math.random() * 8;
            const zOffset = (Math.random() - 0.5) * SEGMENT_LENGTH * 0.8;

            return (
              <mesh
                key={buildingIndex}
                castShadow
                position={[xPos, height / 2, zOffset]}
              >
                <boxGeometry args={[2, height, 3]} />
                <meshStandardMaterial
                  color={buildingIndex === 1 ? '#4b5563' : '#374151'}
                  roughness={0.7}
                  metalness={0.2}
                />
              </mesh>
            );
          })}
        </group>
      ))}

      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
        <planeGeometry args={[100, 200]} />
        <meshStandardMaterial color="#059669" roughness={1} />
      </mesh>
    </group>
  );
}
