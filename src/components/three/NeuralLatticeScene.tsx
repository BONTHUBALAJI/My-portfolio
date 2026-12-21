import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '@/hooks/useTheme';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';

function LatticePoints({ isDark }: { isDark: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = 420;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const blue = new THREE.Color('#3B82F6');
    const violet = new THREE.Color('#8B5CF6');
    const neutral = new THREE.Color(isDark ? '#9299A6' : '#64748B');

    for (let i = 0; i < count; i++) {
      const t = i / count;
      const inclination = Math.acos(1 - 2 * t);
      const azimuth = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.6 + (i % 5) * 0.28;

      pos[i * 3] = radius * Math.sin(inclination) * Math.cos(azimuth);
      pos[i * 3 + 1] = radius * Math.sin(inclination) * Math.sin(azimuth);
      pos[i * 3 + 2] = radius * Math.cos(inclination);

      const c = i % 7 === 0 ? violet : i % 3 === 0 ? blue : neutral;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [isDark]);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.08 + pointer.x * 0.25;
      groupRef.current.rotation.x = Math.sin(t * 0.12) * 0.12 + pointer.y * 0.15;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.z = -t * 0.03;
    }
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={colors.length / 3}
            array={colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          vertexColors
          transparent
          opacity={isDark ? 0.85 : 0.72}
          sizeAttenuation
        />
      </points>

      <mesh>
        <icosahedronGeometry args={[2.15, 2]} />
        <meshBasicMaterial
          color={isDark ? '#3B82F6' : '#2563EB'}
          wireframe
          transparent
          opacity={isDark ? 0.12 : 0.1}
        />
      </mesh>
    </group>
  );
}

export default function NeuralLatticeScene() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(59,130,246,0.14),transparent_55%),radial-gradient(circle_at_30%_70%,rgba(139,92,246,0.1),transparent_50%)]"
      />
    );
  }

  return (
    <ErrorBoundary
      fallback={
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(59,130,246,0.14),transparent_55%)]"
        />
      }
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-90">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 6.8], fov: 46 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <LatticePoints isDark={isDark} />
        </Canvas>
      </div>
    </ErrorBoundary>
  );
}
