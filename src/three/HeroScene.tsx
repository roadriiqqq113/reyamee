import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { AsciiChristmasTree } from './AsciiChristmasTree';

function ResponsiveCamera() {
  const { camera, size } = useThree();
  const targetPosition = useMemo(() => {
    const mobile = size.width < 640;
    const tablet = size.width < 1024;
    return mobile ? new THREE.Vector3(0, 1.08, 7.25) : tablet ? new THREE.Vector3(0, 1.12, 6.45) : new THREE.Vector3(0, 1.2, 5.8);
  }, [size.width]);
  useFrame(() => {
    const perspective = camera as THREE.PerspectiveCamera;
    const mobile = size.width < 640;
    const tablet = size.width < 1024;
    if (camera.position.distanceTo(targetPosition) > 0.01) camera.position.lerp(targetPosition, 0.08);
    const targetFov = mobile ? 48 : tablet ? 45 : 42;
    if (Math.abs(perspective.fov - targetFov) > 0.01) {
      perspective.fov = THREE.MathUtils.lerp(perspective.fov, targetFov, 0.08);
      perspective.updateProjectionMatrix();
    }
    camera.lookAt(0, 0.38, 0);
  });
  return null;
}

/* Light snow column behind the tree */
function Snow({ count = 70, intensity = 1 }: { count?: number; intensity?: number }) {
  const ref = useRef<THREE.Points>(null);
  const reducedMotion = useMemo(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    let s = 1717;
    const rand = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (rand() - 0.5) * 4.6;
      arr[i * 3 + 1] = rand() * 3.2;
      arr[i * 3 + 2] = (rand() - 0.5) * 2 - 0.4;
    }
    return arr;
  }, [count]);
  useFrame(({ clock }) => {
    if (!ref.current || reducedMotion) return;
    const t = clock.getElapsedTime();
    const pos = ref.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
      const y = pos.getY(i) - 0.003 - (i % 3) * 0.001;
      pos.setY(i, y < -0.6 ? 3.0 : y);
      pos.setX(i, pos.getX(i) + Math.sin(t * 0.5 + i) * 0.0005);
    }
    pos.needsUpdate = true;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.024} color="#fff8ea" transparent opacity={0.38 + intensity * 0.3} sizeAttenuation depthWrite={false} />
    </points>
  );
}

/* Single 3D piece on the entry page: the dressed spruce, centered and slowly turning */
export default function HeroScene({ seasonProgress = 0 }: { christmas?: boolean; seasonProgress?: number }) {
  return (
    <div className="relative h-full w-full">
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 1.2, 5.8], fov: 42 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        onCreated={({ camera }) => camera.lookAt(0, 0.38, 0)}
        style={{ position: 'absolute', inset: 0, background: 'transparent', touchAction: 'pan-y', pointerEvents: 'none' }}
      >
        <ResponsiveCamera />
        <Snow count={95} intensity={0.35 + seasonProgress * 0.65} />
      </Canvas>
      <AsciiChristmasTree seasonProgress={seasonProgress} />
    </div>
  );
}
