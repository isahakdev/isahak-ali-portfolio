'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const COLORS: Record<string, [string, string]> = {
  mint: ['#12b76a', '#7ef0b2'],
  violet: ['#7c5cd6', '#c4b5fd'],
  amber: ['#f79009', '#ffd34d'],
};

function Planet({ color }: { color: string }) {
  const group = useRef<THREE.Group>(null);
  const [planet, wire] = COLORS[color] ?? COLORS.mint;
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.35;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.08;
  });
  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[1.15, 48, 48]} />
        <meshStandardMaterial color={planet} roughness={0.35} metalness={0.1} />
      </mesh>
      <mesh scale={1.02}>
        <sphereGeometry args={[1.15, 24, 16]} />
        <meshBasicMaterial color={wire} wireframe transparent opacity={0.35} />
      </mesh>
      <mesh rotation={[Math.PI / 2.4, 0.4, 0]}>
        <torusGeometry args={[1.75, 0.025, 12, 120]} />
        <meshBasicMaterial color={wire} transparent opacity={0.8} />
      </mesh>
      {Array.from({ length: 90 }).map((_, i) => {
        const a = (i / 90) * Math.PI * 2;
        const r = 2.4 + ((i * 37) % 10) / 12;
        return (
          <mesh key={i} position={[Math.cos(a) * r, Math.sin(i * 1.7) * 1.1, Math.sin(a) * r - 1]}>
            <sphereGeometry args={[0.022, 8, 8]} />
            <meshBasicMaterial color="#d9fff0" />
          </mesh>
        );
      })}
    </group>
  );
}

export default function OrbitScene() {
  const [color, setColor] = useState('mint');
  useEffect(() => {
    const onColor = (e: Event) => setColor((e as CustomEvent<string>).detail);
    window.addEventListener('r3f-color', onColor);
    return () => window.removeEventListener('r3f-color', onColor);
  }, []);
  return (
    <Canvas
      camera={{ position: [0, 0.4, 5.2], fov: 45 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 3, 5]} intensity={2.2} />
      <pointLight position={[-4, -2, 2]} intensity={12} color="#3ddc97" />
      <Planet color={color} />
    </Canvas>
  );
}
