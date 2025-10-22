import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { WebGLErrorBoundary, useWebGLSupport } from './WebGLErrorBoundary';
import { AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

const ContainerMesh = ({ 
  position = [0, 0, 0] as [number, number, number], 
  rotation = [0, 0, 0] as [number, number, number] 
}) => {
  const meshRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group
      ref={meshRef}
      position={position}
      rotation={rotation}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={hovered ? 1.05 : 1}
    >
      {/* Container Body */}
      <mesh>
        <boxGeometry args={[6, 2.6, 2.4]} />
        <meshStandardMaterial 
          color={hovered ? "#FFA500" : "#FF8C42"} 
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      
      {/* Container Doors */}
      <mesh position={[-3, 0, 0]}>
        <boxGeometry args={[0.1, 2.4, 2.2]} />
        <meshStandardMaterial color="#FF7F50" metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Container Details */}
      <mesh position={[2.8, 0.8, 1.1]}>
        <boxGeometry args={[0.4, 0.4, 0.1]} />
        <meshStandardMaterial color="#FF6B35" />
      </mesh>
      
      {/* Windows (if transformed) */}
      {hovered && (
        <>
          <mesh position={[1, 0.5, 1.21]}>
            <boxGeometry args={[1.5, 0.8, 0.02]} />
            <meshStandardMaterial color="#87ceeb" transparent opacity={0.8} />
          </mesh>
          <mesh position={[-1, 0.5, 1.21]}>
            <boxGeometry args={[1.5, 0.8, 0.02]} />
            <meshStandardMaterial color="#87ceeb" transparent opacity={0.8} />
          </mesh>
        </>
      )}
    </group>
  );
};

export const Container3D = () => {
  const isWebGLSupported = useWebGLSupport();
  
  if (!isWebGLSupported) {
    return (
      <div className="w-full h-[400px] flex items-center justify-center bg-muted/50 rounded-lg border">
        <Alert className="max-w-md">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            3D preview is not available. Your browser doesn't support WebGL or it's disabled.
            Please enable WebGL or try a different browser.
          </AlertDescription>
        </Alert>
      </div>
    );
  }
  
  return (
    <div className="w-full h-[400px] bg-gradient-to-b from-background to-secondary/20">
      <WebGLErrorBoundary>
        <Canvas camera={{ position: [8, 4, 8], fov: 50 }}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[10, 10, 5]} intensity={1} color="#FFA500" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#FF8C42" />
          
          <ContainerMesh />
          
          {/* Removed Text3D component that was causing font loading issues */}
          
          <OrbitControls enableZoom={false} enablePan={false} />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
};