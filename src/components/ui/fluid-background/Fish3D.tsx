import * as THREE from 'three';
import { useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';

interface Fish3DProps {
  position?: [number, number, number];
  scale?: number;
  jumpDelay?: number;
  isDarkTheme?: boolean;
  themeTransition?: number; // 0 = light, 1 = dark
}

export function Fish3D({ 
  position = [0, 0, 0], 
  scale = 0.04,
  jumpDelay = 0,
  isDarkTheme = false,
  themeTransition = isDarkTheme ? 1 : 0
}: Fish3DProps) {
  const { scene } = useThree();
  const [fishModel, setFishModel] = useState<THREE.Group | null>(null);
  const [jumpState, setJumpState] = useState({
    isJumping: false,
    jumpTime: 0,
    jumpHeight: 0.5 + Math.random() * 0.5,
    jumpDuration: 1 + Math.random() * 0.5,
    nextJumpDelay: jumpDelay + Math.random() * 10,
    startPosition: [...position] as [number, number, number]
  });
  
  // Create fish model
  useEffect(() => {
    const createFish = () => {
      const group = new THREE.Group();
      
      // Interpolate fish colors based on theme transition
      const lightBodyColor = 0x00AAFF; // Bright blue
      const darkBodyColor = 0x4488FF; // Blue
      const lightTailColor = 0x0099EE; // Blue
      const darkTailColor = 0x3377EE; // Blue
      
      // Calculate interpolated colors
      const bodyColorValue = Math.round(lightBodyColor * (1 - themeTransition) + darkBodyColor * themeTransition);
      const tailColorValue = Math.round(lightTailColor * (1 - themeTransition) + darkTailColor * themeTransition);
      
      // Fish body
      const bodyGeometry = new THREE.ConeGeometry(0.1, 0.4, 8);
      const bodyMaterial = new THREE.MeshStandardMaterial({ 
        color: bodyColorValue,
        roughness: 0.6,
        metalness: 0.3
      });
      const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
      body.rotation.x = Math.PI / 2;
      group.add(body);
      
      // Fish tail
      const tailGeometry = new THREE.ConeGeometry(0.08, 0.15, 8);
      const tailMaterial = new THREE.MeshStandardMaterial({ 
        color: tailColorValue,
        roughness: 0.6,
        metalness: 0.3
      });
      const tail = new THREE.Mesh(tailGeometry, tailMaterial);
      tail.rotation.x = -Math.PI / 2;
      tail.position.z = -0.25;
      tail.name = 'tail';
      group.add(tail);
      
      // Fish fins
      const finGeometry = new THREE.PlaneGeometry(0.15, 0.08);
      const finMaterial = new THREE.MeshStandardMaterial({ 
        color: bodyColorValue,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.9,
        roughness: 0.6,
        metalness: 0.2
      });
      
      // Left fin
      const leftFin = new THREE.Mesh(finGeometry, finMaterial);
      leftFin.position.set(-0.1, 0, 0);
      leftFin.rotation.y = Math.PI / 4;
      leftFin.rotation.z = -Math.PI / 6;
      group.add(leftFin);
      
      // Right fin
      const rightFin = new THREE.Mesh(finGeometry, finMaterial);
      rightFin.position.set(0.1, 0, 0);
      rightFin.rotation.y = -Math.PI / 4;
      rightFin.rotation.z = Math.PI / 6;
      group.add(rightFin);
      
      return group;
    };
    
    const fish = createFish();
    fish.position.set(position[0], position[1], position[2]);
    fish.scale.set(scale, scale, scale);
    fish.visible = false; // Initially hidden underwater
    scene.add(fish);
    setFishModel(fish);
    
    return () => {
      if (fish) {
        scene.remove(fish);
        fish.traverse((object) => {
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
  
  // Animate fish jump
  useFrame(() => {
    if (fishModel) {
      const time = Date.now() * 0.001;
      
      if (jumpState.isJumping) {
        // Fish is in the middle of a jump
        const jumpProgress = (time - jumpState.jumpTime) / jumpState.jumpDuration;
        
        if (jumpProgress < 1) {
          // Parabolic jump arc
          const jumpHeight = Math.sin(jumpProgress * Math.PI) * jumpState.jumpHeight;
          
          // Update fish position during jump
          fishModel.position.y = jumpState.startPosition[1] + jumpHeight;
          
          // Rotate fish to follow jump arc
          const angle = Math.PI * jumpProgress;
          fishModel.rotation.x = Math.sin(angle) * Math.PI * 0.8;
          
          // Tail wiggle animation during jump
          const tail = fishModel.getObjectByName('tail');
          if (tail) {
            tail.rotation.y = Math.sin(time * 15) * 0.3;
          }
          
          // Make fish visible during jump
          fishModel.visible = true;
        } else {
          // Jump complete, hide fish and reset
          fishModel.visible = false;
          setJumpState(prev => ({
            ...prev,
            isJumping: false,
            nextJumpDelay: Math.random() * 15 + 5
          }));
        }
      } else {
        // Fish is waiting for next jump
        if (time > jumpState.jumpTime + jumpState.nextJumpDelay) {
          // Start a new jump
          const newX = Math.random() * 10 - 5;
          const newZ = Math.random() * 5 - 2.5;
          
          setJumpState(prev => ({
            ...prev,
            isJumping: true,
            jumpTime: time,
            jumpHeight: 0.5 + Math.random() * 0.5,
            jumpDuration: 1 + Math.random() * 0.5,
            startPosition: [newX, position[1], newZ]
          }));
          
          // Set fish to new starting position
          fishModel.position.set(newX, position[1], newZ);
          fishModel.rotation.y = Math.random() * Math.PI * 2; // Random rotation
        }
      }
    }
  });
  
  return null;
} 