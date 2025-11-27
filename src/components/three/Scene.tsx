import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { Suspense } from 'react';
import { AnimatedCube } from './AnimatedCube';
import { ParticleField } from './ParticleField';
import { PlanetWithR } from './PlanetWithR';
import { EnvironmentCycle } from './EnvironmentCycle';

const Lights = () => {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} color="#ffffff" />
      <directionalLight position={[-10, -10, -5]} intensity={0.6} color="#2277B1" />
      <pointLight position={[0, 5, 0]} intensity={1.5} color="#2277B1" />
      <spotLight
        position={[5, 10, 5]}
        angle={0.3}
        penumbra={1}
        intensity={1.2}
        color="#ffffff"
      />
    </>
  );
};

export const Scene = () => {
  return (
    <div className="canvas-container" style={{ zIndex: 1 }}>
      <Canvas
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: "high-performance"
        }}
        dpr={[1, 2]}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 12]} fov={50} />
        <color attach="background" args={['#0a1628']} />
        
        <Suspense fallback={null}>
          <Lights />
          <EnvironmentCycle />
          <group position={[-3.5, 0, 0]} scale={1.2}>
            <PlanetWithR />
          </group>
          <group position={[3, -0.3, 0]} scale={0.9}>
            <AnimatedCube />
          </group>
          <ParticleField />
        </Suspense>
        
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          enableRotate={true}
          autoRotate={false}
          maxPolarAngle={Math.PI / 1.5}
          minPolarAngle={Math.PI / 3}
        />
        
        <fog attach="fog" args={['#0a1628', 15, 50]} />
      </Canvas>
    </div>
  );
};
