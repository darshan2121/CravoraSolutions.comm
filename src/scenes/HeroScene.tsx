import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Center, useGLTF, Sparkles } from '@react-three/drei';
import { usePerformanceMode } from '../hooks/usePerformanceMode';
import * as THREE from 'three';

const CravoraLogo: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  const groupRef = useRef<THREE.Group>(null);

  // Create gradient texture
  const gradientTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const context = canvas.getContext('2d')!;
    
    const gradient = context.createLinearGradient(0, 0, 256, 256);
    gradient.addColorStop(0, '#11C5A3');
    gradient.addColorStop(1, '#0AA0FF');
    
    context.fillStyle = gradient;
    context.fillRect(0, 0, 256, 256);
    
    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
    
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.8) * 0.1;
      meshRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.6) * 0.05;
    }
    
    if (materialRef.current) {
      materialRef.current.emissiveIntensity = 0.1 + Math.sin(state.clock.elapsedTime * 2) * 0.05;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <Center>
        <group ref={groupRef}>
          {/* Main C Ring */}
          <mesh ref={meshRef} position={[0, 0, 0]}>
            <torusGeometry args={[2, 0.3, 16, 100, Math.PI * 1.5]} />
            <meshStandardMaterial
              ref={materialRef}
              map={gradientTexture}
              metalness={0.8}
              roughness={0.2}
              emissive="#11C5A3"
              emissiveIntensity={0.1}
              envMapIntensity={1.5}
            />
          </mesh>
          
          {/* Checkmark */}
          <group position={[0.5, -0.3, 0]} rotation={[0, 0, -0.2]}>
            <mesh>
              <boxGeometry args={[1.2, 0.2, 0.2]} />
              <meshStandardMaterial
                map={gradientTexture}
                metalness={0.8}
                roughness={0.2}
                emissive="#0AA0FF"
                emissiveIntensity={0.1}
                envMapIntensity={1.5}
              />
            </mesh>
            <mesh position={[0.4, 0.4, 0]} rotation={[0, 0, 0.8]}>
              <boxGeometry args={[0.6, 0.2, 0.2]} />
              <meshStandardMaterial
                map={gradientTexture}
                metalness={0.8}
                roughness={0.2}
                emissive="#0AA0FF"
                emissiveIntensity={0.1}
                envMapIntensity={1.5}
              />
            </mesh>
          </group>
        </group>
      </Center>
    </Float>
  );
};

const ParticleField: React.FC = () => {
  const pointsRef = useRef<THREE.Points>(null);
  const { isLiteMode } = usePerformanceMode();
  
  const particlesPosition = useMemo(() => {
    const count = isLiteMode ? 300 : 800;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return positions;
  }, [isLiteMode]);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlesPosition.length / 3}
            array={particlesPosition}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.02}
          color="#11C5A3"
          transparent
          opacity={0.4}
          sizeAttenuation
        />
      </points>
      
      {!isLiteMode && (
        <Sparkles
          count={100}
          scale={10}
          size={2}
          speed={0.3}
          color="#0AA0FF"
        />
      )}
    </group>
  );
};

const FloatingSphere: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.5 + 1.5;
      meshRef.current.position.x = 2.5 + Math.cos(state.clock.elapsedTime * 0.5) * 0.5;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} position={[2.5, 1.5, 0]} castShadow>
      <sphereGeometry args={[0.8, 32, 32]} />
      <meshStandardMaterial color="#A259C6" emissive="#7B2FF2" emissiveIntensity={0.3} metalness={0.7} roughness={0.2} />
    </mesh>
  );
};

export const HeroScene: React.FC = () => {
  const { isLiteMode } = usePerformanceMode();

  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={isLiteMode ? 1 : [1, 2]}
        performance={{ min: 0.5 }}
        gl={{ antialias: !isLiteMode, alpha: true }}
      >
        {/* Subtle purple gradient background */}
        <color attach="background" args={["#F3EAFD"]} />
        <ambientLight intensity={0.3} />
        <directionalLight position={[10, 10, 5]} intensity={0.8} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} color="#A259C6" intensity={0.3} />
        <pointLight position={[10, -10, 10]} color="#7B2FF2" intensity={0.3} />
        <CravoraLogo />
        <FloatingSphere />
        <ParticleField />
        <Environment preset={isLiteMode ? "sunset" : "city"} />
      </Canvas>
    </div>
  );
};