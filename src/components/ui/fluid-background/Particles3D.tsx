import * as THREE from 'three';
import { useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';

interface Particles3DProps {
  count?: number;
  size?: number;
  isDarkTheme?: boolean;
  themeTransition?: number; // 0 = light, 1 = dark
}

export function Particles3D({ 
  count = 100,
  size = 0.05,
  isDarkTheme = false,
  themeTransition = isDarkTheme ? 1 : 0
}: Particles3DProps) {
  const { scene } = useThree();
  const [particles, setParticles] = useState<THREE.Points | null>(null);
  
  // Create particles
  useEffect(() => {
    // Create particle geometry
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const lifetimes = new Float32Array(count);
    
    // Initialize particles with random positions and properties
    for (let i = 0; i < count; i++) {
      // Random position in a hemisphere above the water
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.5; // Half sphere
      const radius = 2 + Math.random() * 8;
      
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = Math.abs(radius * Math.cos(phi)) + 0.2; // Always above water
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
      
      // Random velocities (slow upward drift)
      velocities[i * 3] = (Math.random() - 0.5) * 0.01;
      velocities[i * 3 + 1] = Math.random() * 0.01 + 0.005;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.01;
      
      // Random sizes
      sizes[i] = Math.random() * size + size * 0.5;
      
      // Random lifetimes
      lifetimes[i] = Math.random();
    }
    
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3));
    particleGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    particleGeometry.setAttribute('lifetime', new THREE.BufferAttribute(lifetimes, 1));
    
    // Interpolate particle color based on theme transition
    const lightColor = new THREE.Color(0xFFFFFF); // White
    const darkColor = new THREE.Color(0xAAAAAA); // Light gray
    const particleColor = lightColor.clone().lerp(darkColor, themeTransition);
    
    // Create particle material
    const particleMaterial = new THREE.PointsMaterial({
      color: particleColor,
      size: size,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      vertexColors: false,
      sizeAttenuation: true
    });
    
    // Create particle system
    const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleSystem);
    setParticles(particleSystem);
    
    // Store velocities and other attributes for animation
    particleSystem.userData.velocities = velocities;
    particleSystem.userData.sizes = sizes;
    particleSystem.userData.lifetimes = lifetimes;
    
    return () => {
      if (particleSystem) {
        scene.remove(particleSystem);
        particleGeometry.dispose();
        particleMaterial.dispose();
      }
    };
  }, [scene, count, size, themeTransition]);
  
  // Animate particles
  useFrame((_, delta) => {
    if (particles) {
      const positions = particles.geometry.attributes.position.array as Float32Array;
      const velocities = particles.userData.velocities;
      const lifetimes = particles.userData.lifetimes;
      
      for (let i = 0; i < count; i++) {
        // Update positions based on velocities
        positions[i * 3] += velocities[i * 3] * delta * 60;
        positions[i * 3 + 1] += velocities[i * 3 + 1] * delta * 60;
        positions[i * 3 + 2] += velocities[i * 3 + 2] * delta * 60;
        
        // Update lifetimes
        lifetimes[i] += delta * 0.1;
        if (lifetimes[i] > 1) {
          // Reset particle when lifetime expires
          lifetimes[i] = 0;
          
          // New random position
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.random() * Math.PI * 0.5;
          const radius = 2 + Math.random() * 8;
          
          positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
          positions[i * 3 + 1] = Math.abs(radius * Math.cos(phi)) + 0.2;
          positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
          
          // New random velocity
          velocities[i * 3] = (Math.random() - 0.5) * 0.01;
          velocities[i * 3 + 1] = Math.random() * 0.01 + 0.005;
          velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.01;
        }
      }
      
      // Update the geometry
      particles.geometry.attributes.position.needsUpdate = true;
    }
  });
  
  return null;
} 