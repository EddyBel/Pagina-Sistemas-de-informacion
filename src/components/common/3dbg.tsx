// BG3D.tsx
import { memo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Sphere,
  Torus,
  MeshDistortMaterial,
} from "@react-three/drei";
import * as THREE from "three";

function FloatingShape({
  position,
  color,
}: {
  position: [number, number, number];
  color: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.getElapsedTime();
      meshRef.current.rotation.x = t * 0.2;
      meshRef.current.rotation.y = t * 0.3;
      meshRef.current.position.y = position[1] + Math.sin(t) * 0.3;
    }
  });

  return (
    <Sphere ref={meshRef} args={[1, 64, 64]} position={position}>
      <MeshDistortMaterial
        color={color}
        attach="material"
        distort={0.3}
        speed={1.5}
        roughness={0.1}
        metalness={0.8}
      />
    </Sphere>
  );
}

function TorusShape({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.getElapsedTime();
      meshRef.current.rotation.x = t * 0.4;
      meshRef.current.rotation.z = t * 0.2;
    }
  });

  return (
    <Torus ref={meshRef} args={[1.5, 0.4, 32, 100]} position={position}>
      <MeshDistortMaterial
        color="#8b5cf6"
        attach="material"
        distort={0.2}
        speed={2}
        roughness={0.1}
        metalness={0.9}
      />
    </Torus>
  );
}

function BG3DComponent() {
  return (
    <div
      className="pointer-events-none"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: -1,
      }}
    >
      <Canvas
        camera={{ position: [7, 0, 2], fov: 50 }}
        resize={{ debounce: 0 }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#60a5fa" />

        <FloatingShape position={[-3, 1, 0]} color="#60a5fa" />
        <FloatingShape position={[3, -1, -2]} color="#a78bfa" />
        <TorusShape position={[0, 0, -3]} />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}

export const BG3D = memo(BG3DComponent);
