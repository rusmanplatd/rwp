import * as THREE from 'three';
import { useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';

interface Boat3DProps {
  position?: [number, number, number];
  scale?: number;
  speed?: number;
  isDarkTheme?: boolean;
  themeTransition?: number; // 0 = light, 1 = dark
}

export function Boat3D({ 
  position = [0, 0, 0], 
  scale = 0.05,
  speed = 0.2,
  isDarkTheme = false,
  themeTransition = isDarkTheme ? 1 : 0
}: Boat3DProps) {
  const { scene } = useThree();
  const [boatModel, setBoatModel] = useState<THREE.Group | null>(null);
  
  // Load boat model
  useEffect(() => {
    // Create a simple boat model
    const createSimpleBoat = () => {
      const group = new THREE.Group();
      
      // Interpolate boat colors based on theme transition
      const lightHullColor = 0x8B4513; // Brown
      const darkHullColor = 0x444444; // Dark gray
      const lightDeckColor = 0xA0522D; // Sienna
      const darkDeckColor = 0x666666; // Gray
      const lightMastColor = 0xA0522D; // Sienna
      const darkMastColor = 0x777777; // Light gray
      const lightSailColor = 0xFFFFFF; // White
      const darkSailColor = 0xCCCCCC; // Light gray
      const lightDetailColor = 0x8B4513; // Brown
      const darkDetailColor = 0x555555; // Gray
      
      // Calculate interpolated colors
      const hullColorValue = Math.round(lightHullColor * (1 - themeTransition) + darkHullColor * themeTransition);
      const deckColorValue = Math.round(lightDeckColor * (1 - themeTransition) + darkDeckColor * themeTransition);
      const mastColorValue = Math.round(lightMastColor * (1 - themeTransition) + darkMastColor * themeTransition);
      const sailColorValue = Math.round(lightSailColor * (1 - themeTransition) + darkSailColor * themeTransition);
      const detailColorValue = Math.round(lightDetailColor * (1 - themeTransition) + darkDetailColor * themeTransition);
      
      // Boat hull
      const hullGeometry = new THREE.BoxGeometry(1, 0.3, 2);
      const hullMaterial = new THREE.MeshStandardMaterial({ 
        color: hullColorValue,
        roughness: 0.7,
        metalness: 0.2
      });
      const hull = new THREE.Mesh(hullGeometry, hullMaterial);
      hull.position.y = 0.15;
      group.add(hull);
      
      // Boat deck
      const deckGeometry = new THREE.BoxGeometry(0.8, 0.1, 1.8);
      const deckMaterial = new THREE.MeshStandardMaterial({ 
        color: deckColorValue,
        roughness: 0.8,
        metalness: 0.1
      });
      const deck = new THREE.Mesh(deckGeometry, deckMaterial);
      deck.position.y = 0.35;
      group.add(deck);
      
      // Boat mast
      const mastGeometry = new THREE.CylinderGeometry(0.03, 0.03, 1.2, 8);
      const mastMaterial = new THREE.MeshStandardMaterial({ 
        color: mastColorValue,
        roughness: 0.7,
        metalness: 0.1
      });
      const mast = new THREE.Mesh(mastGeometry, mastMaterial);
      mast.position.set(0, 0.95, 0.2);
      group.add(mast);
      
      // Boat sail
      const sailGeometry = new THREE.PlaneGeometry(0.8, 1);
      const sailMaterial = new THREE.MeshStandardMaterial({ 
        color: sailColorValue,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.9,
        roughness: 0.3,
        metalness: 0
      });
      const sail = new THREE.Mesh(sailGeometry, sailMaterial);
      sail.rotation.y = Math.PI / 2;
      sail.position.set(0, 0.9, -0.1);
      group.add(sail);
      
      // Add some details
      const detailGeometry = new THREE.BoxGeometry(0.4, 0.15, 0.4);
      const detailMaterial = new THREE.MeshStandardMaterial({ 
        color: detailColorValue,
        roughness: 0.7,
        metalness: 0.2
      });
      const detail = new THREE.Mesh(detailGeometry, detailMaterial);
      detail.position.set(0, 0.45, -0.6);
      group.add(detail);
      
      return group;
    };
    
    const boat = createSimpleBoat();
    boat.position.set(position[0], position[1], position[2]);
    boat.scale.set(scale, scale, scale);
    scene.add(boat);
    setBoatModel(boat);
    
    return () => {
      if (boat) {
        scene.remove(boat);
        boat.traverse((object) => {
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
  
  // Animate boat
  useFrame((_, delta) => {
    if (boatModel) {
      // Move boat forward
      boatModel.position.x += speed * delta;
      
      // Reset position when it goes off-screen
      if (boatModel.position.x > 10) {
        boatModel.position.x = -10;
        boatModel.position.z = Math.random() * 4 - 2;
      }
      
      // Simulate bobbing on waves
      const time = Date.now() * 0.001;
      boatModel.rotation.x = Math.sin(time) * 0.05;
      boatModel.rotation.z = Math.sin(time * 0.5) * 0.03;
      boatModel.position.y = Math.sin(time * 0.8) * 0.05 + position[1];
    }
  });
  
  return null;
} 