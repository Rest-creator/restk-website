import { useRef, useMemo, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface EnvironmentProps {
  opacity: number;
}

// Rainforest Environment
const RainforestEnv = ({ opacity }: EnvironmentProps) => {
  const groupRef = useRef<THREE.Group>(null);
  
  const trees = useMemo(() => {
    const positions: [number, number, number][] = [];
    for (let i = 0; i < 50; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 15 + Math.random() * 20;
      positions.push([
        Math.cos(angle) * radius,
        -3 + Math.random() * 2,
        Math.sin(angle) * radius - 10
      ]);
    }
    return positions;
  }, []);

  return (
    <group ref={groupRef}>
      {/* Green fog atmosphere */}
      <mesh position={[0, 0, -30]}>
        <planeGeometry args={[100, 50]} />
        <meshBasicMaterial color="#1a4d2e" transparent opacity={opacity * 0.5} />
      </mesh>
      
      {/* Trees */}
      {trees.map((pos, i) => (
        <group key={i} position={pos}>
          {/* Trunk */}
          <mesh position={[0, 1, 0]}>
            <cylinderGeometry args={[0.1, 0.15, 2, 8]} />
            <meshStandardMaterial color="#4a3728" transparent opacity={opacity} />
          </mesh>
          {/* Foliage */}
          <mesh position={[0, 2.5, 0]}>
            <coneGeometry args={[0.8, 2, 8]} />
            <meshStandardMaterial color="#2d5a27" transparent opacity={opacity} emissive="#1a4d2e" emissiveIntensity={0.1} />
          </mesh>
        </group>
      ))}
      
      {/* Ambient particles - fireflies */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={100}
            array={new Float32Array(Array.from({ length: 300 }, () => (Math.random() - 0.5) * 40))}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.1} color="#90EE90" transparent opacity={opacity * 0.6} />
      </points>
    </group>
  );
};

// Desert Environment
const DesertEnv = ({ opacity }: EnvironmentProps) => {
  const dunePositions = useMemo(() => {
    const positions: [number, number, number][] = [];
    for (let i = 0; i < 20; i++) {
      positions.push([
        (Math.random() - 0.5) * 60,
        -5 + Math.random() * 2,
        -15 - Math.random() * 30
      ]);
    }
    return positions;
  }, []);

  return (
    <group>
      {/* Sandy sky */}
      <mesh position={[0, 0, -40]}>
        <planeGeometry args={[120, 60]} />
        <meshBasicMaterial color="#c2a066" transparent opacity={opacity * 0.4} />
      </mesh>
      
      {/* Sand dunes */}
      {dunePositions.map((pos, i) => (
        <mesh key={i} position={pos} rotation={[0, Math.random() * Math.PI, 0]}>
          <sphereGeometry args={[3 + Math.random() * 3, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#d4a84b" transparent opacity={opacity} />
        </mesh>
      ))}
      
      {/* Dust particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={150}
            array={new Float32Array(Array.from({ length: 450 }, () => (Math.random() - 0.5) * 50))}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.08} color="#e8d5a3" transparent opacity={opacity * 0.5} />
      </points>
    </group>
  );
};

// Atlantic Ocean Environment
const AtlanticEnv = ({ opacity }: EnvironmentProps) => {
  const waveRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (waveRef.current) {
      waveRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3 - 4;
    }
  });

  return (
    <group>
      {/* Deep blue background */}
      <mesh position={[0, 0, -35]}>
        <planeGeometry args={[100, 60]} />
        <meshBasicMaterial color="#0a3d62" transparent opacity={opacity * 0.6} />
      </mesh>
      
      {/* Ocean waves */}
      <mesh ref={waveRef} rotation={[-Math.PI / 3, 0, 0]} position={[0, -4, -5]}>
        <planeGeometry args={[80, 40, 20, 20]} />
        <meshStandardMaterial 
          color="#1e6091" 
          transparent 
          opacity={opacity * 0.7}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      
      {/* Bubbles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={80}
            array={new Float32Array(Array.from({ length: 240 }, (_, i) => {
              if (i % 3 === 1) return Math.random() * 20 - 10;
              return (Math.random() - 0.5) * 40;
            }))}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.15} color="#87ceeb" transparent opacity={opacity * 0.4} />
      </points>
    </group>
  );
};

// Deep Space Environment
const DeepSpaceEnv = ({ opacity }: EnvironmentProps) => {
  const starsRef = useRef<THREE.Points>(null);
  
  const starPositions = useMemo(() => {
    const positions = new Float32Array(500 * 3);
    const colors = new Float32Array(500 * 3);
    
    for (let i = 0; i < 500; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 100;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 2] = -20 - Math.random() * 40;
      
      // Varied star colors
      const colorChoice = Math.random();
      if (colorChoice < 0.3) {
        colors[i * 3] = 0.5; colors[i * 3 + 1] = 0.7; colors[i * 3 + 2] = 1;
      } else if (colorChoice < 0.6) {
        colors[i * 3] = 1; colors[i * 3 + 1] = 0.9; colors[i * 3 + 2] = 0.8;
      } else {
        colors[i * 3] = 1; colors[i * 3 + 1] = 1; colors[i * 3 + 2] = 1;
      }
    }
    return { positions, colors };
  }, []);

  useFrame((state) => {
    if (starsRef.current) {
      starsRef.current.rotation.y = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <group>
      {/* Dark space background */}
      <mesh position={[0, 0, -50]}>
        <planeGeometry args={[120, 80]} />
        <meshBasicMaterial color="#050510" transparent opacity={opacity * 0.8} />
      </mesh>
      
      {/* Stars */}
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={500}
            array={starPositions.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={500}
            array={starPositions.colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial 
          size={0.12} 
          transparent 
          opacity={opacity} 
          vertexColors 
          sizeAttenuation
        />
      </points>
      
      {/* Nebula glow */}
      <mesh position={[15, 5, -35]}>
        <sphereGeometry args={[8, 16, 16]} />
        <meshBasicMaterial color="#4a1a6b" transparent opacity={opacity * 0.15} />
      </mesh>
      <mesh position={[-20, -5, -40]}>
        <sphereGeometry args={[6, 16, 16]} />
        <meshBasicMaterial color="#1a4a6b" transparent opacity={opacity * 0.1} />
      </mesh>
    </group>
  );
};

const environments = ['rainforest', 'desert', 'atlantic', 'space'] as const;
type EnvironmentType = typeof environments[number];

export const EnvironmentCycle = () => {
  const [currentEnv, setCurrentEnv] = useState<EnvironmentType>('rainforest');
  const [nextEnv, setNextEnv] = useState<EnvironmentType>('desert');
  const [transition, setTransition] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      const currentIndex = environments.indexOf(currentEnv);
      const nextIndex = (currentIndex + 1) % environments.length;
      setNextEnv(environments[nextIndex]);
      
      // Start transition
      let progress = 0;
      const transitionInterval = setInterval(() => {
        progress += 0.02;
        setTransition(progress);
        
        if (progress >= 1) {
          clearInterval(transitionInterval);
          setCurrentEnv(environments[nextIndex]);
          setTransition(0);
        }
      }, 50);
    }, 10000); // Change every 10 seconds
    
    return () => clearInterval(interval);
  }, [currentEnv]);

  const currentOpacity = 1 - transition;
  const nextOpacity = transition;

  return (
    <group position={[0, 0, -5]}>
      {/* Current environment */}
      {currentEnv === 'rainforest' && <RainforestEnv opacity={currentOpacity} />}
      {currentEnv === 'desert' && <DesertEnv opacity={currentOpacity} />}
      {currentEnv === 'atlantic' && <AtlanticEnv opacity={currentOpacity} />}
      {currentEnv === 'space' && <DeepSpaceEnv opacity={currentOpacity} />}
      
      {/* Next environment (during transition) */}
      {transition > 0 && (
        <>
          {nextEnv === 'rainforest' && <RainforestEnv opacity={nextOpacity} />}
          {nextEnv === 'desert' && <DesertEnv opacity={nextOpacity} />}
          {nextEnv === 'atlantic' && <AtlanticEnv opacity={nextOpacity} />}
          {nextEnv === 'space' && <DeepSpaceEnv opacity={nextOpacity} />}
        </>
      )}
    </group>
  );
};
