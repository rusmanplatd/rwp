import * as THREE from 'three';
import { useState, useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { Sky } from '@react-three/drei';

interface Skybox3DProps {
  isDarkTheme?: boolean;
  themeTransition?: number; // 0 = light, 1 = dark
}

export function Skybox3D({ 
  isDarkTheme = false,
  themeTransition = isDarkTheme ? 1 : 0
}: Skybox3DProps) {
  const { scene } = useThree();
  const [timeOfDay, setTimeOfDay] = useState(isDarkTheme ? 0.9 : 0.4);
  
  // Update sky based on theme transition
  useEffect(() => {
    // Interpolate timeOfDay between light (0.4) and dark (0.9) based on transition
    const newTimeOfDay = 0.4 + (themeTransition * 0.5);
    setTimeOfDay(newTimeOfDay);
    
    // Interpolate background color
    const lightBg = new THREE.Color('#87CEEB'); // Sky blue
    const darkBg = new THREE.Color('#051527'); // Dark blue
    const bgColor = lightBg.clone().lerp(darkBg, themeTransition);
    scene.background = bgColor;
    
    // Interpolate fog
    const fogColor = lightBg.clone().lerp(darkBg, themeTransition);
    scene.fog = new THREE.Fog(
      fogColor,
      10,
      30
    );
    
    return () => {
      // Clean up
      scene.fog = null;
    };
  }, [scene, themeTransition]);
  
  // Interpolate sky parameters based on theme transition
  const rayleigh = 1 - (themeTransition * 0.9); // 1 for light, 0.1 for dark
  const turbidity = 8 + (themeTransition * 2); // 8 for light, 10 for dark
  const mieDirectionalG = 0.8 - (themeTransition * 0.1); // 0.8 for light, 0.7 for dark
  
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
      rayleigh={rayleigh}
      turbidity={turbidity}
      mieCoefficient={0.005}
      mieDirectionalG={mieDirectionalG}
    />
  );
} 