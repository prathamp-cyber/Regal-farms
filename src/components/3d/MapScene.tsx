'use client';

import * as THREE from 'three';
import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Html, Edges } from '@react-three/drei';

// Generate random plots
const plots = Array.from({ length: 15 }).map((_, i) => ({
  id: i + 1,
  position: [
    (Math.random() - 0.5) * 12,
    0,
    (Math.random() - 0.5) * 12
  ] as [number, number, number],
  size: [1 + Math.random() * 1.5, 0.2, 1 + Math.random() * 1.5] as [number, number, number],
  price: Math.floor(100 + Math.random() * 500) * 1000,
  available: Math.random() > 0.4
}));

function PlotMap() {
  const [hoveredPlot, setHoveredPlot] = useState<number | null>(null);

  // Auto-place plots in a grid instead of fully random to make it look organized
  const gridPlots = plots.map((plot, i) => {
    const row = Math.floor(i / 5);
    const col = i % 5;
    return {
      ...plot,
      position: [(col - 2) * 2.5, 0, (row - 1) * 2.5] as [number, number, number],
      size: [2, 0.2, 2] as [number, number, number]
    };
  });

  return (
    <group>
      {/* Base Foundation */}
      <mesh receiveShadow position={[0, -0.2, 0]}>
        <boxGeometry args={[16, 0.2, 10]} />
        <meshStandardMaterial color="#0A1C14" />
      </mesh>
      
      {gridPlots.map((plot) => (
        <mesh
          key={plot.id}
          position={plot.position}
          castShadow
          receiveShadow
          onPointerOver={(e) => {
            e.stopPropagation();
            setHoveredPlot(plot.id);
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            setHoveredPlot(null);
            document.body.style.cursor = 'auto';
          }}
        >
          <boxGeometry args={plot.size} />
          <meshStandardMaterial 
            color={
              hoveredPlot === plot.id 
                ? '#eab308' // brighter gold on hover 
                : plot.available 
                  ? '#166534' // green for available
                  : '#374151' // gray for unavailable
            } 
            transparent
            opacity={hoveredPlot === plot.id ? 1 : 0.8}
            metalness={0.2}
            roughness={0.8}
          />
          {/* Plot borders */}
          <Edges 
            color={plot.available ? "#D4AF37" : "#000"} 
            threshold={15} 
            colorWrite={true} 
            transparent 
            opacity={0.3} 
          />

          {hoveredPlot === plot.id && (
            <Html position={[0, 1, 0]} center zIndexRange={[100, 0]} className="pointer-events-none">
              <div className="glass-card p-4 rounded-xl min-w-[180px] text-sm text-white transform -translate-y-8 animate-in fade-in zoom-in duration-200">
                <div className="font-heading font-bold text-lg text-[var(--color-brand-gold)] mb-2 border-b border-white/10 pb-1">
                  Plot #{plot.id}
                </div>
                <div className="flex justify-between items-center mb-1 text-gray-300">
                  <span>Status:</span>
                  <span className={`font-semibold ${plot.available ? 'text-green-400' : 'text-red-400'}`}>
                    {plot.available ? 'Available' : 'Reserved'}
                  </span>
                </div>
                <div className="flex justify-between items-center mb-1 text-gray-300">
                  <span>Size:</span>
                  <span className="font-medium">1.5 Acres</span>
                </div>
                {plot.available && (
                  <div className="mt-3 pt-2 border-t border-white/10 flex justify-between items-center">
                    <span className="text-[var(--color-brand-gold)] font-bold">${plot.price.toLocaleString()}</span>
                  </div>
                )}
              </div>
            </Html>
          )}
        </mesh>
      ))}
    </group>
  );
}

export default function MapScene() {
  return (
    <div className="w-full h-full relative z-0">
      <Canvas shadows camera={{ position: [0, 8, 12], fov: 45 }}>
        <fog attach="fog" args={['#0A1C14', 10, 25]} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 15, 10]} intensity={1.5} castShadow shadow-mapSize={[1024, 1024]} />
        <pointLight position={[-10, 5, -10]} intensity={0.5} color="#D4AF37" />
        
        <PlotMap />
        
        <OrbitControls 
          enableZoom={true} 
          maxPolarAngle={Math.PI / 2.2}
          minDistance={5}
          maxDistance={18}
        />
      </Canvas>
    </div>
  );
}
