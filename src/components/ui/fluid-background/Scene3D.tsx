import React from 'react';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import { Water3D } from './Water3D';
import { Boat3D } from './Boat3D';
import { Bird3D } from './Bird3D';
import { Fish3D } from './Fish3D';
import { Particles3D } from './Particles3D';
import { Skybox3D } from './Skybox3D';

interface Scene3DProps {
  speed?: number;
  amplitude?: number;
  boatCount?: number;
  birdCount?: number;
  isDarkTheme?: boolean;
}

export function Scene3D({
  speed = 0.35,
  amplitude = 0.75,
  boatCount = 15,
  birdCount = 8,
  isDarkTheme = false
}: Scene3DProps) {
  // Create multiple boats
  const boats = Array.from({ length: boatCount }).map((_, index) => {
    const xPos = (Math.random() * 20) - 10;
    const zPos = (Math.random() * 10) - 5;
    const boatScale = 0.03 + Math.random() * 0.04;
    const boatSpeed = speed * (0.5 + Math.random() * 1.0);
    
    return (
      <Boat3D 
        key={`boat-${index}`}
        position={[xPos, 0.05, zPos]}
        scale={boatScale}
        speed={boatSpeed}
        isDarkTheme={isDarkTheme}
      />
    );
  });
  
  // Create multiple birds
  const birds = Array.from({ length: birdCount }).map((_, index) => {
    const yPos = 1.5 + Math.random() * 3;
    const birdScale = 0.02 + Math.random() * 0.02;
    const birdSpeed = speed * (0.8 + Math.random() * 0.4);
    
    return (
      <Bird3D 
        key={`bird-${index}`}
        position={[0, yPos, 0]}
        scale={birdScale}
        speed={birdSpeed}
        isDarkTheme={isDarkTheme}
      />
    );
  });
  
  // Create jumping fish
  const fishCount = Math.floor(Math.random() * 6) + 5;
  const fishes = Array.from({ length: fishCount }).map((_, index) => {
    const jumpDelay = index * 1.5 + Math.random() * 8;
    
    return (
      <Fish3D 
        key={`fish-${index}`}
        position={[0, 0, 0]}
        jumpDelay={jumpDelay}
        isDarkTheme={isDarkTheme}
      />
    );
  });
  
  return (
    <Canvas style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
      {/* Camera setup */}
      <PerspectiveCamera makeDefault position={[0, 2, 5]} fov={60} />
      
      {/* Environment lighting */}
      <ambientLight intensity={isDarkTheme ? 0.3 : 0.6} />
      <directionalLight 
        position={[1, 8, 2]} 
        intensity={isDarkTheme ? 0.8 : 1.2} 
        color={isDarkTheme ? '#8899bb' : '#ffffff'} 
      />
      
      {/* Skybox */}
      <Skybox3D isDarkTheme={isDarkTheme} />
      
      {/* Water surface */}
      <Water3D 
        position={[0, 0, 0]} 
        size={[30, 30]}
        speed={speed}
        amplitude={amplitude}
        isDarkTheme={isDarkTheme}
      />
      
      {/* Add all scene elements */}
      {boats}
      {birds}
      {fishes}
      
      {/* Atmospheric particles */}
      <Particles3D count={80} isDarkTheme={isDarkTheme} />
    </Canvas>
  );
} 