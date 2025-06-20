import * as THREE from 'three';
import { useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';

interface Bird3DProps {
  position?: [number, number, number];
  scale?: number;
  speed?: number;
  isDarkTheme?: boolean;
  themeTransition?: number; // 0 = light, 1 = dark
}

export function Bird3D({ 
  position = [0, 2, 0], 
  scale = 0.03,
  speed = 0.3,
  isDarkTheme = false,
  themeTransition = isDarkTheme ? 1 : 0
}: Bird3DProps) {
  const { scene } = useThree();
  const [birdModel, setBirdModel] = useState<THREE.Group | null>(null);
  const [flightPattern, setFlightPattern] = useState({
    radius: 2 + Math.random() * 3,
    height: 2 + Math.random() * 1,
    speed: speed * (0.8 + Math.random() * 0.4),
    phase: Math.random() * Math.PI * 2,
    wingSpeed: 10 + Math.random() * 5
  });
  
  // Create bird model
  useEffect(() => {
    const createBird = () => {
      const group = new THREE.Group();
      
      // Interpolate bird colors based on theme transition
      const lightBodyColor = 0x333333; // Dark gray
      const darkBodyColor = 0x999999; // Light gray
      const lightWingColor = 0x444444; // Dark gray
      const darkWingColor = 0x888888; // Light gray
      
      // Calculate interpolated colors
      const bodyColorValue = Math.round(lightBodyColor * (1 - themeTransition) + darkBodyColor * themeTransition);
      const wingColorValue = Math.round(lightWingColor * (1 - themeTransition) + darkWingColor * themeTransition);
      
      // Bird body
      const bodyGeometry = new THREE.ConeGeometry(0.05, 0.2, 8);
      const bodyMaterial = new THREE.MeshStandardMaterial({ 
        color: bodyColorValue,
        roughness: 0.8,
        metalness: 0.1
      });
      const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
      body.rotation.x = Math.PI / 2;
      body.position.z = 0.05;
      group.add(body);
      
      // Bird head
      const headGeometry = new THREE.SphereGeometry(0.05, 8, 8);
      const headMaterial = new THREE.MeshStandardMaterial({ 
        color: bodyColorValue,
        roughness: 0.8,
        metalness: 0.1
      });
      const head = new THREE.Mesh(headGeometry, headMaterial);
      head.position.z = 0.15;
      head.position.y = 0.02;
      group.add(head);
      
      // Bird wings - left and right
      const wingGeometry = new THREE.PlaneGeometry(0.2, 0.1);
      const wingMaterial = new THREE.MeshStandardMaterial({ 
        color: wingColorValue,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.9,
        roughness: 0.7,
        metalness: 0.1
      });
      
      // Left wing
      const leftWing = new THREE.Mesh(wingGeometry, wingMaterial);
      leftWing.position.set(-0.1, 0, 0);
      leftWing.rotation.y = Math.PI / 4;
      leftWing.name = 'leftWing';
      group.add(leftWing);
      
      // Right wing
      const rightWing = new THREE.Mesh(wingGeometry, wingMaterial);
      rightWing.position.set(0.1, 0, 0);
      rightWing.rotation.y = -Math.PI / 4;
      rightWing.name = 'rightWing';
      group.add(rightWing);
      
      return group;
    };
    
    const bird = createBird();
    bird.position.set(position[0], position[1], position[2]);
    bird.scale.set(scale, scale, scale);
    scene.add(bird);
    setBirdModel(bird);
    
    return () => {
      if (bird) {
        scene.remove(bird);
        bird.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.geometry.dispose();
            if (object.material instanceof THREE.Material) {
              object.material.dispose();
            } else if (Array.isArray(object.material)) {
              object.material.forEach(material => material.dispose());
            }
          }
        });
      }
    };
  }, [scene, position, scale, themeTransition]);
  
  // Animate bird
  useFrame(() => {
    if (birdModel) {
      const time = Date.now() * 0.001;
      
      // Flight path calculation - circular path with height variation
      const angle = time * flightPattern.speed + flightPattern.phase;
      birdModel.position.x = Math.cos(angle) * flightPattern.radius;
      birdModel.position.z = Math.sin(angle) * flightPattern.radius;
      birdModel.position.y = flightPattern.height + Math.sin(time * 0.5) * 0.2;
      
      // Rotate bird to face direction of movement
      birdModel.rotation.y = Math.atan2(
        Math.cos(angle + 0.01) - Math.cos(angle),
        Math.sin(angle + 0.01) - Math.sin(angle)
      );
      
      // Wing flapping animation
      const wingAngle = Math.sin(time * flightPattern.wingSpeed) * 0.3;
      const leftWing = birdModel.getObjectByName('leftWing');
      const rightWing = birdModel.getObjectByName('rightWing');
      
      if (leftWing) leftWing.rotation.z = wingAngle;
      if (rightWing) rightWing.rotation.z = -wingAngle;
      
      // Occasional direction change
      if (Math.random() < 0.001) {
        setFlightPattern(prev => ({
          ...prev,
          radius: 2 + Math.random() * 3,
          height: 2 + Math.random() * 1,
          speed: speed * (0.8 + Math.random() * 0.4)
        }));
      }
    }
  });
  
  return null;
} 