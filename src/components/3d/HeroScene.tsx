'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function FloatingTerrain() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.001;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <group position={[0, -2, 0]}>
      {/* Base Terrain */}
      <mesh ref={meshRef} receiveShadow castShadow>
        <cylinderGeometry args={[5, 4, 1, 64]} />
        <meshStandardMaterial color="#0A1C14" roughness={0.8} />
      </mesh>
      
      {/* Decorative floating elements to simulate abstract farmland feeling */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1} position={[-2, 1, -2]}>
        <mesh castShadow>
          <sphereGeometry args={[0.5, 32, 32]} />
          <MeshDistortMaterial color="#D4AF37" speed={2} distort={0.4} radius={1} />
        </mesh>
      </Float>
      
      <Float speed={1.5} rotationIntensity={1} floatIntensity={2} position={[2, 1.5, 1]}>
        <mesh castShadow>
          <boxGeometry args={[0.6, 0.6, 0.6]} />
          <meshStandardMaterial color="#A68420" roughness={0.2} metalness={0.8} />
        </mesh>
      </Float>

      {/* Adding a torus just for an abstract premium ring */}
      <mesh position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[5.5, 0.02, 16, 100]} />
        <meshStandardMaterial color="#D4AF37" emissive="#D4AF37" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas shadows camera={{ position: [0, 2, 10], fov: 45 }}>
        <fog attach="fog" args={['#050A07', 5, 20]} />
        <ambientLight intensity={0.2} />
        <directionalLight 
          position={[5, 5, 5]} 
          intensity={1} 
          castShadow 
          color="#D4AF37"
        />
        <pointLight position={[-5, 5, -5]} intensity={0.5} color="#163022" />
        
        <FloatingTerrain />
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          maxPolarAngle={Math.PI / 2 + 0.1}
          minPolarAngle={Math.PI / 3}
          autoRotate
          autoRotateSpeed={0.5}
        />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
