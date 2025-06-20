import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { useRef, useMemo, useEffect } from 'react';
import { Water } from 'three/examples/jsm/objects/Water.js';

// Define type for Water material with uniforms
interface WaterMaterial extends THREE.ShaderMaterial {
  uniforms: {
    [key: string]: { value: number };
  };
}

interface Water3DProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  size?: [number, number];
  isDarkTheme?: boolean;
  speed?: number;
  amplitude?: number;
}

export function Water3D({ 
  position = [0, 0, 0], 
  rotation = [-Math.PI / 2, 0, 0], 
  size = [10, 10],
  isDarkTheme = false,
  speed = 0.35,
  amplitude = 0.75
}: Water3DProps) {
  const waterRef = useRef<Water>(null);
  const { scene } = useThree();
  
  // Water parameters
  const waterOptions = useMemo(() => ({
    textureWidth: 512,
    textureHeight: 512,
    waterNormals: new THREE.TextureLoader().load(
      'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/waternormals.jpg',
      function (texture) {
        texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
      }
    ),
    sunDirection: new THREE.Vector3(0, 1, 0),
    sunColor: isDarkTheme ? 0x555555 : 0xffffff,
    waterColor: isDarkTheme ? 0x001e3c : 0x0077be,
    distortionScale: amplitude * 3.7,
    fog: false,
    alpha: 0.9
  }), [isDarkTheme, amplitude]);

  // Create water
  const water = useMemo(() => {
    const waterGeometry = new THREE.PlaneGeometry(size[0], size[1], 50, 50);
    return new Water(waterGeometry, waterOptions);
  }, [size, waterOptions]);

  // Add water to scene
  useEffect(() => {
    water.position.set(position[0], position[1], position[2]);
    water.rotation.set(rotation[0], rotation[1], rotation[2]);
    scene.add(water);
    
    // Assign water to ref
    if (waterRef.current === null) {
      waterRef.current = water;
    }
    
    return () => {
      scene.remove(water);
      water.geometry.dispose();
      (water.material as THREE.Material).dispose();
    };
  }, [scene, water, position, rotation]);

  // Update water
  useFrame((_, delta) => {
    // Access water directly since we know it exists
    // Cast to WaterMaterial to access uniforms
    (water.material as WaterMaterial).uniforms['time'].value += delta * speed;
  });

  return null;
} 