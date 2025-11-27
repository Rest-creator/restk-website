import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface MiniCubeProps {
  position: [number, number, number];
  delay: number;
}

const MiniCube = ({ position, delay }: MiniCubeProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const initialPosition = useRef(position);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    
    const time = state.clock.elapsedTime + delay;
    
    // Subtle shifting animation
    const shiftX = Math.sin(time * 0.5) * 0.1;
    const shiftY = Math.cos(time * 0.7) * 0.1;
    const shiftZ = Math.sin(time * 0.3) * 0.1;
    
    meshRef.current.position.x = initialPosition.current[0] + shiftX;
    meshRef.current.position.y = initialPosition.current[1] + shiftY;
    meshRef.current.position.z = initialPosition.current[2] + shiftZ;
    
    // Subtle rotation
    meshRef.current.rotation.x = Math.sin(time * 0.2) * 0.1;
    meshRef.current.rotation.y = Math.cos(time * 0.3) * 0.1;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[0.9, 0.9, 0.9]} />
      <meshStandardMaterial
        color="#0D1A3B"
        metalness={0.8}
        roughness={0.2}
        emissive="#1C2F5C"
        emissiveIntensity={0.3}
      />
    </mesh>
  );
};

const EdgeGlow = ({ position }: { position: [number, number, number] }) => {
  return (
    <mesh position={position}>
      <boxGeometry args={[0.95, 0.95, 0.95]} />
      <meshBasicMaterial
        color="#2277B1"
        transparent
        opacity={0.1}
        wireframe
      />
    </mesh>
  );
};

export const AnimatedCube = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  // Generate 3x3x3 cube positions
  const cubePositions = useMemo(() => {
    const positions: [number, number, number][] = [];
    const size = 3;
    const offset = (size - 1) / 2;
    
    for (let x = 0; x < size; x++) {
      for (let y = 0; y < size; y++) {
        for (let z = 0; z < size; z++) {
          positions.push([
            (x - offset) * 1.1,
            (y - offset) * 1.1,
            (z - offset) * 1.1,
          ]);
        }
      }
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    
    const time = state.clock.elapsedTime;
    
    // Slow continuous rotation of the entire cube
    groupRef.current.rotation.x = Math.sin(time * 0.1) * 0.3 + time * 0.05;
    groupRef.current.rotation.y = Math.cos(time * 0.15) * 0.3 + time * 0.08;
    groupRef.current.rotation.z = Math.sin(time * 0.12) * 0.1;
  });

  return (
    <group ref={groupRef}>
      {cubePositions.map((pos, i) => (
        <MiniCube key={i} position={pos} delay={i * 0.2} />
      ))}
      {cubePositions.map((pos, i) => (
        <EdgeGlow key={`edge-${i}`} position={pos} />
      ))}
      
      {/* Central glow */}
      <pointLight position={[0, 0, 0]} color="#2277B1" intensity={2} distance={5} />
    </group>
  );
};
