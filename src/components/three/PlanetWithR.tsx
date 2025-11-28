import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const StarField = ({ count = 100 }: { count?: number }) => {
  const points = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.3 + Math.random() * 0.2;
      
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, [count]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={points}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#ffffff"
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
};

const OrbitingR = () => {
  const groupRef = useRef<THREE.Group>(null);
  const rRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (!groupRef.current || !rRef.current) return;
    
    const time = state.clock.elapsedTime;
    
    // Orbit around the planet
    groupRef.current.rotation.y = time * 0.5;
    groupRef.current.rotation.x = Math.sin(time * 0.2) * 0.2;
    
    // Keep R facing forward
    rRef.current.rotation.y = -groupRef.current.rotation.y;
  });

  return (
    <group ref={groupRef}>
      <group ref={rRef} position={[1.8, 0, 0]}>
        {/* R represented as a glowing sphere with ring */}
        <mesh>
          <torusGeometry args={[0.25, 0.08, 16, 32]} />
          <meshStandardMaterial
            color="#2277B1"
            emissive="#2277B1"
            emissiveIntensity={0.8}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
        {/* Inner glow */}
        <mesh>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshBasicMaterial color="#2277B1" transparent opacity={0.8} />
        </mesh>
        {/* Glow behind R */}
        <mesh position={[0, 0, -0.1]}>
          <circleGeometry args={[0.4, 32]} />
          <meshBasicMaterial color="#2277B1" transparent opacity={0.3} />
        </mesh>
      </group>
      
      {/* Orbit ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.75, 1.85, 64]} />
        <meshBasicMaterial color="#2277B1" transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};

export const PlanetWithR = () => {
  const planetRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (!planetRef.current) return;
    
    const time = state.clock.elapsedTime;
    planetRef.current.rotation.y = time * 0.1;
  });

  return (
    <group>
      {/* Planet core */}
      <mesh ref={planetRef}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial
          color="#0D1A3B"
          metalness={0.6}
          roughness={0.4}
          emissive="#1C2F5C"
          emissiveIntensity={0.2}
        />
      </mesh>
      
      {/* Planet atmosphere glow */}
      <mesh scale={1.05}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          color="#2277B1"
          transparent
          opacity={0.15}
          side={THREE.BackSide}
        />
      </mesh>
      
      {/* Outer glow */}
      <mesh scale={1.2}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          color="#2277B1"
          transparent
          opacity={0.05}
          side={THREE.BackSide}
        />
      </mesh>
      
      {/* Stars on planet surface */}
      <StarField count={150} />
      
      {/* Orbiting R */}
      <OrbitingR />
      
      {/* Point light at center */}
      <pointLight position={[0, 0, 0]} color="#2277B1" intensity={1} distance={4} />
    </group>
  );
};

