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
  themeTransition?: number; // 0 = light, 1 = dark
}

export function Scene3D({
  speed = 0.35,
  amplitude = 0.75,
  boatCount = 15,
  birdCount = 8,
  isDarkTheme = false,
  themeTransition = isDarkTheme ? 1 : 0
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
  
  // Calculate light intensity based on theme transition
  const ambientIntensity = 0.6 - (themeTransition * 0.3); // 0.6 for light, 0.3 for dark
  const directionalIntensity = 1.2 - (themeTransition * 0.4); // 1.2 for light, 0.8 for dark
  
  // Interpolate colors for directional light
  const lightR = 255 - (themeTransition * (255 - 136));
  const lightG = 255 - (themeTransition * (255 - 153));
  const lightB = 255 - (themeTransition * (255 - 187));
  const lightColor = `rgb(${Math.round(lightR)}, ${Math.round(lightG)}, ${Math.round(lightB)})`;

  return (
    <Canvas style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
      {/* Camera setup */}
      <PerspectiveCamera makeDefault position={[0, 2, 5]} fov={60} />
      
      {/* Environment lighting */}
      <ambientLight intensity={ambientIntensity} />
      <directionalLight 
        position={[1, 8, 2]} 
        intensity={directionalIntensity} 
        color={lightColor} 
      />
      
      {/* Skybox */}
      <Skybox3D isDarkTheme={isDarkTheme} themeTransition={themeTransition} />
      
      {/* Water surface */}
      <Water3D 
        position={[0, 0, 0]} 
        size={[30, 30]}
        speed={speed}
        amplitude={amplitude}
        isDarkTheme={isDarkTheme}
        themeTransition={themeTransition}
      />
      
      {/* Add all scene elements */}
      {boats}
      {birds}
      {fishes}
      
      {/* Atmospheric particles */}
      <Particles3D count={80} isDarkTheme={isDarkTheme} themeTransition={themeTransition} />
    </Canvas>
  );
} 