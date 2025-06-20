import * as THREE from 'three';
import { useState, useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { Sky } from '@react-three/drei';

interface Skybox3DProps {
  isDarkTheme?: boolean;
}

export function Skybox3D({ 
  isDarkTheme = false
}: Skybox3DProps) {
  const { scene } = useThree();
  const [timeOfDay, setTimeOfDay] = useState(isDarkTheme ? 0.9 : 0.4);
  
  // Update sky based on theme
  useEffect(() => {
    setTimeOfDay(isDarkTheme ? 0.9 : 0.4);
    
    // Update scene background color based on theme
    scene.background = new THREE.Color(
      isDarkTheme ? '#051527' : '#87CEEB'
    );
    
    // Update scene fog based on theme
    scene.fog = new THREE.Fog(
      isDarkTheme ? '#051527' : '#87CEEB',
      10,
      30
    );
    
    return () => {
      // Clean up
      scene.fog = null;
    };
  }, [scene, isDarkTheme]);
  
  return (
    <Sky 
      distance={450000}
      sunPosition={[
        Math.cos(timeOfDay * Math.PI) * 1, 
        Math.sin(timeOfDay * Math.PI) * 1, 
        0
      ]}
      inclination={timeOfDay}
      azimuth={0.25}
      rayleigh={isDarkTheme ? 0.1 : 1}
      turbidity={isDarkTheme ? 10 : 8}
      mieCoefficient={isDarkTheme ? 0.005 : 0.005}
      mieDirectionalG={isDarkTheme ? 0.7 : 0.8}
    />
  );
} 