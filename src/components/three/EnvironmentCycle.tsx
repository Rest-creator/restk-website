import { useRef, useMemo, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface EnvironmentProps {
  opacity: number;
}

// Simplified Rainforest - just atmosphere and particles
const RainforestEnv = ({ opacity }: EnvironmentProps) => {
  return (
    <group>
      <mesh position={[0, 0, -30]}>
        <planeGeometry args={[100, 50]} />
        <meshBasicMaterial color="#1a4d2e" transparent opacity={opacity * 0.3} />
      </mesh>
      <pointLight position={[0, 5, -10]} color="#2d5a27" intensity={opacity * 2} distance={30} />
    </group>
  );
};

// Simplified Desert
const DesertEnv = ({ opacity }: EnvironmentProps) => {
  return (
    <group>
      <mesh position={[0, 0, -30]}>
        <planeGeometry args={[100, 50]} />
        <meshBasicMaterial color="#c2a066" transparent opacity={opacity * 0.3} />
      </mesh>
      <pointLight position={[0, 5, -10]} color="#d4a84b" intensity={opacity * 2} distance={30} />
    </group>
  );
};

// Simplified Atlantic Ocean
const AtlanticEnv = ({ opacity }: EnvironmentProps) => {
  return (
    <group>
      <mesh position={[0, 0, -30]}>
        <planeGeometry args={[100, 50]} />
        <meshBasicMaterial color="#0a3d62" transparent opacity={opacity * 0.4} />
      </mesh>
      <pointLight position={[0, 5, -10]} color="#1e6091" intensity={opacity * 2} distance={30} />
    </group>
  );
};

// Simplified Deep Space
const DeepSpaceEnv = ({ opacity }: EnvironmentProps) => {
  const starsRef = useRef<THREE.Points>(null);
  
  const starPositions = useMemo(() => {
    const positions = new Float32Array(100 * 3);
    for (let i = 0; i < 100; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 80;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 2] = -20 - Math.random() * 20;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (starsRef.current) {
      starsRef.current.rotation.y = state.clock.elapsedTime * 0.005;
    }
  });

  return (
    <group>
      <mesh position={[0, 0, -40]}>
        <planeGeometry args={[100, 60]} />
        <meshBasicMaterial color="#050510" transparent opacity={opacity * 0.5} />
      </mesh>
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={100}
            array={starPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.15} color="#ffffff" transparent opacity={opacity * 0.8} />
      </points>
    </group>
  );
};

const environments = ['space', 'rainforest', 'desert', 'atlantic'] as const;
type EnvironmentType = typeof environments[number];

export const EnvironmentCycle = () => {
  const [currentEnv, setCurrentEnv] = useState<EnvironmentType>('space');
  const [nextEnv, setNextEnv] = useState<EnvironmentType>('rainforest');
  const [transition, setTransition] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      const currentIndex = environments.indexOf(currentEnv);
      const nextIndex = (currentIndex + 1) % environments.length;
      setNextEnv(environments[nextIndex]);
      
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
    }, 12000);
    
    return () => clearInterval(interval);
  }, [currentEnv]);

  const currentOpacity = 1 - transition;
  const nextOpacity = transition;

  const renderEnv = (env: EnvironmentType, opacity: number) => {
    switch (env) {
      case 'rainforest': return <RainforestEnv opacity={opacity} />;
      case 'desert': return <DesertEnv opacity={opacity} />;
      case 'atlantic': return <AtlanticEnv opacity={opacity} />;
      case 'space': return <DeepSpaceEnv opacity={opacity} />;
    }
  };

  return (
    <group position={[0, 0, -5]}>
      {renderEnv(currentEnv, currentOpacity)}
      {transition > 0 && renderEnv(nextEnv, nextOpacity)}
    </group>
  );
};
