import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import { SpruceTree } from './SpruceTree';

/* Slow turntable spin so the dressed tree shows all around */
function TreeTurn({ children }: { children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  const reducedMotion = useMemo(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);
  useFrame(({ clock }) => {
    if (ref.current && !reducedMotion) ref.current.rotation.y = clock.getElapsedTime() * 0.12;
  });
  return <group ref={ref}>{children}</group>;
}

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
export default function HeroScene({ christmas = false, seasonProgress = 0 }: { christmas?: boolean; seasonProgress?: number }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.6]}
      camera={{ position: [0, 1.2, 5.8], fov: 42 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      fallback={<div className="h-full w-full flex items-center justify-center text-gold-soft/70 font-display">🌲</div>}
      onCreated={({ camera, gl }) => {
        camera.lookAt(0, 0.38, 0);
        gl.outputColorSpace = THREE.SRGBColorSpace;
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
      style={{ background: 'transparent', touchAction: 'pan-y' }}
    >
      <ResponsiveCamera />
      <ambientLight intensity={0.62 - seasonProgress * 0.07} color={christmas ? '#fff1d9' : '#fff2dd'} />
      <directionalLight
        position={[2.6, 4.2, 2.6]}
        intensity={1.18 + seasonProgress * 0.12}
        color="#ffe3b8"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-2.5}
        shadow-camera-right={2.5}
        shadow-camera-top={3}
        shadow-camera-bottom={-1}
      />
      <pointLight position={[-2.4, 1.7, 1.9]} intensity={0.34 + seasonProgress * 0.12} color="#d9bc63" distance={6} />
      <pointLight position={[2.1, 0.9, 2.2]} intensity={0.18 + seasonProgress * 0.18} color="#ffdca7" distance={5} />

      <group position={[0, -0.98, 0]}>
        <TreeTurn>
          <SpruceTree height={2.69} seasonProgress={seasonProgress} />
        </TreeTurn>
        <ContactShadows position={[0, 0.004, 0]} opacity={0.32} scale={4.6} blur={2.2} far={1.5} color="#1a1208" />
      </group>

      <Snow count={95} intensity={0.35 + seasonProgress * 0.65} />
    </Canvas>
  );
}
