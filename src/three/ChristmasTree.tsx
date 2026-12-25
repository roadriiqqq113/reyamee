import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import {
  Bauble, Bell, Snowflake, CandyCane, MiniGift, MiniEnvelope, Stocking,
  Holly, Gingerbread, Pinecone, Reindeer, Penguin, CocoaCup, MiniHouse, SmallStar,
} from './ornaments';

type Segment = {
  start: THREE.Vector3;
  end: THREE.Vector3;
  radius: number;
  color: string;
};

type Cluster = {
  position: THREE.Vector3;
  scale: [number, number, number];
  color: string;
};

type TreeData = {
  branches: Segment[];
  twigs: Segment[];
  clusters: Cluster[];
  snow: Cluster[];
  anchors: THREE.Vector3[];
};

const HEIGHT = 2.69;
const Y0 = 0.34;
const Y1 = 2.36;
const TIP = 2.69;
const DARK = '#0c3224';
const FOREST = '#124a32';
const GREEN = '#1d6845';
const LIGHT = '#32825a';
const SNOW = '#dce9df';

function seeded(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function envelope(t: number) {
  return Math.pow(Math.max(0, 1 - t), 0.64) * 0.9 + 0.075;
}

function radiusAt(t: number) {
  return 0.95 * envelope(Math.min(1, Math.max(0, t)));
}

function bend(direction: THREE.Vector3, distance: number, down: number) {
  return direction.clone().multiplyScalar(distance).add(new THREE.Vector3(0, -down, 0));
}

function makeTreeData(): TreeData {
  const rand = seeded(4242);
  const branches: Segment[] = [];
  const twigs: Segment[] = [];
  const clusters: Cluster[] = [];
  const snow: Cluster[] = [];
  const anchors: THREE.Vector3[] = [];

  for (let level = 0; level < 18; level++) {
    const t = level / 17;
    const y = Y0 + t * (Y1 - Y0);
    const radius = radiusAt(t);
    const count = Math.max(5, Math.round(14 - t * 9));
    const phase = (level % 2) * 0.19 + rand() * 0.18;

    for (let branch = 0; branch < count; branch++) {
      const angle = phase + (branch / count) * Math.PI * 2 + (rand() - 0.5) * 0.12;
      const direction = new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle));
      const length = radius * (0.7 + rand() * 0.28) * (branch % 2 ? 1.06 : 0.92);
      const start = new THREE.Vector3(0, y + (rand() - 0.5) * 0.025, 0);
      const mid = start.clone().add(bend(direction, length * 0.48, length * (0.06 + rand() * 0.07)));
      const end = start.clone().add(bend(direction, length, length * (0.13 + rand() * 0.1)));
      const branchColor = level % 3 === 0 ? FOREST : level % 3 === 1 ? GREEN : DARK;

      branches.push({ start, end: mid, radius: 0.026 + (1 - t) * 0.016, color: branchColor });
      branches.push({ start: mid, end, radius: 0.018 + (1 - t) * 0.01, color: branchColor });
      anchors.push(end.clone());

      for (let twig = 0; twig < 2; twig++) {
        const along = twig === 0 ? 0.42 : 0.72;
        const twigStart = start.clone().lerp(end, along);
        const side = direction.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), twig === 0 ? 0.72 : -0.62);
        const twigLength = length * (0.22 + rand() * 0.13) * (1 - t * 0.2);
        const twigEnd = twigStart.clone().add(bend(side, twigLength, twigLength * (0.08 + rand() * 0.1)));
        twigs.push({ start: twigStart, end: twigEnd, radius: 0.009 + (1 - t) * 0.007, color: twig === 0 ? LIGHT : GREEN });
        anchors.push(twigEnd.clone());

        clusters.push({
          position: twigEnd.clone().add(new THREE.Vector3(0, 0.015, 0)),
          scale: [0.11 + rand() * 0.05, 0.065 + rand() * 0.025, 0.11 + rand() * 0.05],
          color: rand() > 0.35 ? LIGHT : GREEN,
        });
        if (level > 5 && rand() > 0.52) {
          snow.push({
            position: twigEnd.clone().add(new THREE.Vector3(0, 0.022, 0)),
            scale: [0.075, 0.018, 0.042],
            color: SNOW,
          });
        }
      }

      for (let cluster = 0; cluster < 3; cluster++) {
        const along = 0.28 + cluster * 0.24 + rand() * 0.08;
        const position = start.clone().lerp(end, along).add(new THREE.Vector3(0, 0.015 + rand() * 0.018, 0));
        clusters.push({
          position,
          scale: [0.14 + rand() * 0.06, 0.07 + rand() * 0.035, 0.14 + rand() * 0.06],
          color: cluster === 2 ? LIGHT : branchColor,
        });
        if (level > 7 && cluster === 2 && rand() > 0.48) {
          snow.push({
            position: position.clone().add(new THREE.Vector3(0, 0.03, 0)),
            scale: [0.09, 0.02, 0.05],
            color: SNOW,
          });
        }
      }
    }
  }

  return { branches, twigs, clusters, snow, anchors };
}

function InstanceSegments({ items }: { items: Segment[] }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const geometry = useMemo(() => new THREE.CylinderGeometry(1, 1, 1, 7), []);
  const material = useMemo(() => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88 }), []);
  const up = useMemo(() => new THREE.Vector3(0, 1, 0), []);
  const matrix = useMemo(() => new THREE.Matrix4(), []);
  const quaternion = useMemo(() => new THREE.Quaternion(), []);
  const direction = useMemo(() => new THREE.Vector3(), []);

  useLayoutEffect(() => {
    if (!ref.current) return;
    items.forEach((item, index) => {
      direction.subVectors(item.end, item.start);
      const length = direction.length();
      direction.normalize();
      quaternion.setFromUnitVectors(up, direction);
      matrix.compose(item.start.clone().add(item.end).multiplyScalar(0.5), quaternion, new THREE.Vector3(item.radius, item.radius, length));
      ref.current!.setMatrixAt(index, matrix);
      ref.current!.setColorAt(index, new THREE.Color(item.color));
    });
    ref.current.instanceMatrix.needsUpdate = true;
    if (ref.current.instanceColor) ref.current.instanceColor.needsUpdate = true;
  }, [items, direction, matrix, quaternion, up]);

  return <instancedMesh ref={ref} args={[geometry, material, items.length]} castShadow receiveShadow />;
}

function InstanceClusters({ items }: { items: Cluster[] }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1, 2), []);
  const material = useMemo(() => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.76, flatShading: false }), []);
  const matrix = useMemo(() => new THREE.Matrix4(), []);
  const quaternion = useMemo(() => new THREE.Quaternion(), []);

  useLayoutEffect(() => {
    if (!ref.current) return;
    items.forEach((item, index) => {
      matrix.compose(item.position, quaternion, new THREE.Vector3(...item.scale));
      ref.current!.setMatrixAt(index, matrix);
      ref.current!.setColorAt(index, new THREE.Color(item.color));
    });
    ref.current.instanceMatrix.needsUpdate = true;
    if (ref.current.instanceColor) ref.current.instanceColor.needsUpdate = true;
  }, [items, matrix, quaternion]);

  return <instancedMesh ref={ref} args={[geometry, material, items.length]} castShadow receiveShadow />;
}

function Hanging({ position, string = 0.08, children }: { position: THREE.Vector3; string?: number; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  const phase = useMemo(() => (position.x * 13.7 + position.z * 7.3) % (Math.PI * 2), [position]);
  const reducedMotion = useMemo(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);
  useFrame(({ clock }) => {
    if (!ref.current || reducedMotion) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.z = Math.sin(t * 0.9 + phase) * 0.05;
    ref.current.rotation.x = Math.cos(t * 0.7 + phase) * 0.035;
  });
  return (
    <group position={position}>
      <mesh position={[0, -string / 2, 0]}>
        <cylinderGeometry args={[0.003, 0.003, string, 5]} />
        <meshStandardMaterial color="#8a7434" roughness={0.7} />
      </mesh>
      <group ref={ref} position={[0, -string, 0]}>{children}</group>
    </group>
  );
}

function LightDot({ position, color }: { position: THREE.Vector3; color: string }) {
  const ref = useRef<THREE.Mesh>(null);
  const phase = position.x * 3.1 + position.y * 5.7 + position.z * 2.3;
  const reducedMotion = useMemo(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);
  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const material = ref.current?.material as THREE.MeshStandardMaterial | undefined;
    if (material) material.emissiveIntensity = 0.5 + Math.sin(clock.getElapsedTime() * 1.35 + phase) * 0.28;
  });
  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.018, 8, 8]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.7} roughness={0.25} />
    </mesh>
  );
}

function Garland({ height }: { height: number }) {
  const curve = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const turns = 3.25;
    for (let i = 0; i <= 120; i++) {
      const t = i / 120;
      const radius = radiusAt(1 - t) * 1.035;
      const angle = t * Math.PI * 2 * turns;
      points.push(new THREE.Vector3(Math.cos(angle) * radius, Y0 + (1 - t) * (height - Y0) * 0.92, Math.sin(angle) * radius));
    }
    return new THREE.CatmullRomCurve3(points);
  }, [height]);
  return (
    <mesh castShadow>
      <tubeGeometry args={[curve, 150, 0.018, 8, false]} />
      <meshStandardMaterial color="#b52935" roughness={0.42} metalness={0.18} />
    </mesh>
  );
}

function TopperStar({ y }: { y: number }) {
  const ref = useRef<THREE.Group>(null);
  const reducedMotion = useMemo(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);
  useFrame(({ clock }) => {
    if (ref.current && !reducedMotion) ref.current.rotation.y = clock.getElapsedTime() * 0.38;
  });
  return (
    <group position={[0, y, 0]}>
      <mesh position={[0, -0.06, 0]}>
        <cylinderGeometry args={[0.018, 0.022, 0.045, 8]} />
        <meshStandardMaterial color="#c7a45b" metalness={0.8} roughness={0.25} />
      </mesh>
      <group ref={ref}>
        <mesh castShadow rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.095, 0.095, 0.02, 5]} />
          <meshStandardMaterial color="#e5cd91" metalness={0.75} roughness={0.2} emissive="#c7a45b" emissiveIntensity={0.3} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} scale={[0.55, 0.55, 0.9]} position={[0, 0, 0.012]}>
          <cylinderGeometry args={[0.095, 0.095, 0.012, 5]} />
          <meshStandardMaterial color="#fff3cf" metalness={0.6} roughness={0.15} emissive="#e5cd91" emissiveIntensity={0.42} />
        </mesh>
      </group>
      <pointLight position={[0, 0.03, 0]} intensity={0.55} distance={1.8} color="#ffe9b0" />
    </group>
  );
}

function renderOrnament(kind: string) {
  switch (kind) {
    case 'bauble-red': return <Bauble color="#b52935" />;
    case 'bauble-gold': return <Bauble color="#c7a45b" />;
    case 'bauble-ivory': return <Bauble color="#f5f3ea" />;
    case 'bell': return <Bell />;
    case 'snowflake': return <Snowflake />;
    case 'candycane': return <CandyCane />;
    case 'gift': return <MiniGift />;
    case 'envelope': return <MiniEnvelope />;
    case 'stocking': return <Stocking />;
    case 'holly': return <Holly />;
    case 'gingerbread': return <Gingerbread />;
    case 'pinecone': return <Pinecone />;
    case 'reindeer': return <Reindeer />;
    case 'penguin': return <Penguin />;
    case 'cocoa': return <CocoaCup />;
    case 'house': return <MiniHouse />;
    default: return <SmallStar />;
  }
}

function updateSeasonalMaterials(root: THREE.Group, progress: number) {
  root.traverse((object) => {
    const material = (object as THREE.Mesh).material;
    if (!material) return;
    const materials = Array.isArray(material) ? material : [material];
    materials.forEach((item) => {
      item.transparent = true;
      item.opacity = progress;
      item.depthWrite = progress > 0.5;
    });
  });
}

export function ChristmasTree({
  position = [0, 0, 0] as [number, number, number],
  height = HEIGHT,
  scale = 1,
  seasonProgress = 1,
}: {
  position?: [number, number, number];
  height?: number;
  scale?: number;
  seasonProgress?: number;
}) {
  const data = useMemo(makeTreeData, []);
  const seasonalRef = useRef<THREE.Group>(null);
  const anchors = useMemo(() => data.anchors.filter((_, index) => index % 8 === 0).slice(0, 26), [data.anchors]);
  const lights = useMemo(() => data.anchors.filter((_, index) => index % 5 === 1).slice(0, 22), [data.anchors]);
  const ornamentKinds = ['bauble-red', 'bauble-gold', 'bauble-ivory', 'bell', 'snowflake', 'candycane', 'gift', 'envelope', 'stocking', 'holly', 'gingerbread', 'pinecone', 'reindeer', 'penguin', 'cocoa', 'house'] as const;

  useFrame(() => {
    if (!seasonalRef.current) return;
    const progress = Math.max(0, Math.min(1, seasonProgress));
    seasonalRef.current.position.y = (1 - progress) * 0.18;
    seasonalRef.current.scale.setScalar(0.97 + progress * 0.03);
    updateSeasonalMaterials(seasonalRef.current, progress);
  });

  return (
    <group position={position} scale={scale * (height / HEIGHT)}>
      <mesh receiveShadow position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.74, 32]} />
        <meshStandardMaterial color="#18382a" roughness={1} />
      </mesh>
      <mesh castShadow position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.078, 0.115, 0.46, 12]} />
        <meshStandardMaterial color="#4d321d" roughness={0.92} />
      </mesh>
      <mesh castShadow position={[0, 1.08, 0]}>
        <cylinderGeometry args={[0.018, 0.055, 1.82, 10]} />
        <meshStandardMaterial color="#3c2a19" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0, 2.48, 0]}>
        <coneGeometry args={[0.09, 0.46, 10]} />
        <meshStandardMaterial color="#1d6845" roughness={0.82} />
      </mesh>
      <InstanceSegments items={data.branches} />
      <InstanceSegments items={data.twigs} />
      <InstanceClusters items={data.clusters} />
      <InstanceClusters items={data.snow} />

      <group ref={seasonalRef}>
        <Garland height={HEIGHT} />
        <TopperStar y={TIP + 0.075} />
        {anchors.map((anchor, index) => (
          <Hanging key={`o-${index}`} position={anchor} string={0.035 + (index % 4) * 0.012}>
            <group scale={0.72 + (index % 3) * 0.12}>{renderOrnament(ornamentKinds[index % ornamentKinds.length])}</group>
          </Hanging>
        ))}
        {lights.map((position, index) => (
          <LightDot key={`l-${index}`} position={position} color={index % 3 === 0 ? '#ffd9a0' : index % 3 === 1 ? '#ffe9b0' : '#fff3cf'} />
        ))}
      </group>
    </group>
  );
}
