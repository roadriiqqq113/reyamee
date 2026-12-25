import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Html, ContactShadows } from '@react-three/drei';
import { SECTIONS, type SectionId } from '../content';
import { SpruceTree } from './SpruceTree';

/* ---------------- Material palette ---------------- */
const GREEN = '#0e4a38';
const GREEN_DARK = '#0b3d2e';
const GOLD = '#c9a227';
const GOLD_SOFT = '#d9bc63';
const IVORY = '#f4ede0';
const RED = '#a63b2e';

/* ---------------- Tiny stylized creatures ---------------- */

function Creature({ position, scale = 1, body = RED, accent = GOLD }: {
  position: [number, number, number];
  scale?: number;
  body?: string;
  accent?: string;
}) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!group.current) return;
    const t = clock.getElapsedTime();
    group.current.rotation.z = Math.sin(t * 0.8) * 0.03;
    group.current.position.y = position[1] + Math.sin(t * 1.1 + position[0]) * 0.012;
  });

  return (
    <group ref={group} position={position} scale={scale}>
      {/* body: rounded capsule */}
      <mesh castShadow position={[0, 0.09, 0]}>
        <capsuleGeometry args={[0.115, 0.08, 6, 14]} />
        <meshStandardMaterial color={body} roughness={0.85} />
      </mesh>
      {/* head */}
      <mesh castShadow position={[0, 0.23, 0.02]}>
        <sphereGeometry args={[0.095, 18, 18]} />
        <meshStandardMaterial color={body} roughness={0.85} />
      </mesh>
      {/* ears */}
      {[-1, 1].map((s) => (
        <mesh key={s} castShadow position={[s * 0.065, 0.31, 0.01]} rotation={[0, 0, s * 0.3]}>
          <capsuleGeometry args={[0.028, 0.055, 4, 8]} />
          <meshStandardMaterial color={body} roughness={0.85} />
        </mesh>
      ))}
      {/* inner ears */}
      {[-1, 1].map((s) => (
        <mesh key={`i${s}`} position={[s * 0.065, 0.31, 0.045]} rotation={[0, 0, s * 0.3]}>
          <capsuleGeometry args={[0.014, 0.035, 4, 8]} />
          <meshStandardMaterial color={accent} roughness={0.7} />
        </mesh>
      ))}
      {/* eyes */}
      {[-1, 1].map((s) => (
        <mesh key={`e${s}`} position={[s * 0.038, 0.245, 0.082]}>
          <sphereGeometry args={[0.013, 10, 10]} />
          <meshStandardMaterial color="#1a1610" roughness={0.3} />
        </mesh>
      ))}
      {/* nose */}
      <mesh position={[0, 0.222, 0.108]}>
        <sphereGeometry args={[0.012, 10, 10]} />
        <meshStandardMaterial color={accent} roughness={0.5} />
      </mesh>
      {/* feet */}
      {[-1, 1].map((s) => (
        <mesh key={`f${s}`} position={[s * 0.05, 0.02, 0.03]}>
          <capsuleGeometry args={[0.025, 0.03, 4, 8]} />
          <meshStandardMaterial color={body} roughness={0.85} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------------- Envelope ---------------- */

function EnvelopeObject({ position, rotation = [0, 0, 0], scale = 1, onClick, label, sealed = false }: {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  onClick?: () => void;
  label?: string;
  sealed?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!group.current) return;
    const target = hovered ? 1.06 : 1;
    group.current.scale.lerp(new THREE.Vector3(target, target, target), 0.12);
    const t = clock.getElapsedTime();
    group.current.position.y = position[1] + Math.sin(t * 1.4 + position[0] * 3) * 0.006;
  });

  return (
    <group
      ref={group}
      position={position}
      rotation={rotation}
      scale={scale}
      onClick={(e) => { e.stopPropagation(); onClick?.(); }}
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = ''; }}
    >
      {/* back sheet */}
      <mesh castShadow receiveShadow position={[0, 0.005, 0]}>
        <boxGeometry args={[0.62, 0.012, 0.44]} />
        <meshStandardMaterial color={IVORY} roughness={0.85} />
      </mesh>
      {/* side folds */}
      <mesh castShadow position={[-0.155, 0.014, 0]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.31, 0.008, 0.44]} />
        <meshStandardMaterial color="#e6dac4" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0.155, 0.014, 0]}>
        <boxGeometry args={[0.31, 0.008, 0.44]} />
        <meshStandardMaterial color="#e6dac4" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0, 0.014, -0.11]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.62, 0.008, 0.22]} />
        <meshStandardMaterial color="#e6dac4" roughness={0.9} />
      </mesh>
      {/* top flap (open look: tilted back) */}
      <mesh castShadow position={[0, 0.09, -0.16]} rotation={[-Math.PI / 3.1, 0, 0]}>
        <boxGeometry args={[0.62, 0.008, 0.24]} />
        <meshStandardMaterial color={hovered ? '#efe6d4' : '#e6dac4'} roughness={0.9} />
      </mesh>
      {/* wax seal or stamp */}
      {sealed ? (
        <mesh castShadow position={[0, 0.02, -0.02]} rotation={[-Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.055, 0.01, 20]} />
          <meshStandardMaterial color={RED} roughness={0.6} />
        </mesh>
      ) : (
        <mesh castShadow position={[0.17, 0.02, -0.02]} rotation={[-Math.PI / 2, 0, 0]}>
          <boxGeometry args={[0.11, 0.005, 0.14]} />
          <meshStandardMaterial color={GOLD} roughness={0.5} metalness={0.3} />
        </mesh>
      )}
      {label && hovered && (
        <Html center position={[0, 0.22, 0]} distanceFactor={4}>
          <div className="px-2.5 py-1 text-[11px] font-bold text-white bg-[#0b3d2e] rounded-full whitespace-nowrap shadow-lg border border-[#c9a227]/60">
            {label}
          </div>
        </Html>
      )}
    </group>
  );
}

/* ---------------- Letter card ---------------- */

function LetterObject({ position, rotation = [0, 0, 0], onClick, label }: {
  position: [number, number, number];
  rotation?: [number, number, number];
  onClick?: () => void;
  label: string;
}) {
  const [hovered, setHovered] = useState(false);
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!group.current) return;
    const target = hovered ? 1.07 : 1;
    group.current.scale.lerp(new THREE.Vector3(target, target, target), 0.12);
    group.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * 1.1) * 0.008;
  });
  return (
    <group ref={group} position={position} rotation={rotation}
      onClick={(e) => { e.stopPropagation(); onClick?.(); }}
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = ''; }}
    >
      {/* letter paper with slight fold-creases look */}
      <mesh castShadow receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <boxGeometry args={[0.58, 0.8, 0.012]} />
        <meshStandardMaterial color={IVORY} roughness={0.92} />
      </mesh>
      {/* folded edge (fold lines) */}
      <mesh position={[0, 0.001, 0.14]} rotation={[-Math.PI / 2, 0, 0]}>
        <boxGeometry args={[0.58, 0.004, 0.26]} />
        <meshStandardMaterial color="#e6dac4" roughness={0.95} />
      </mesh>
      {/* text lines */}
      {[0.1, 0.02, -0.06, -0.14].map((y, i) => (
        <mesh key={i} position={[0, 0.008, y]} rotation={[-Math.PI / 2, 0, 0]}>
          <boxGeometry args={[0.42 - i * 0.05, 0.006, 0.018]} />
          <meshStandardMaterial color={GREEN_DARK} roughness={0.6} opacity={0.7} transparent />
        </mesh>
      ))}
      {/* gold ribbon across */}
      <mesh castShadow position={[0, 0.014, 0.24]} rotation={[-Math.PI / 2, 0, 0]}>
        <boxGeometry args={[0.62, 0.012, 0.06]} />
        <meshStandardMaterial color={GOLD} roughness={0.45} metalness={0.35} />
      </mesh>
      {hovered && (
        <Html center position={[0, 0.28, 0]} distanceFactor={4}>
          <div className="px-2.5 py-1 text-[11px] font-bold text-white bg-[#0b3d2e] rounded-full whitespace-nowrap shadow-lg border border-[#c9a227]/60">
            {label}
          </div>
        </Html>
      )}
    </group>
  );
}

/* ---------------- Ornament ball ---------------- */

function Ornament({ position, color, scale = 1 }: {
  position: [number, number, number];
  color: string;
  scale?: number;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = clock.getElapsedTime();
    mesh.current.rotation.y = t * 0.4 + position[0];
    mesh.current.position.y = position[1] + Math.sin(t * 1.2 + position[2] * 2) * 0.015;
  });
  return (
    <group position={position} scale={scale}>
      {/* hanging thread */}
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.003, 0.003, 0.16, 6]} />
        <meshStandardMaterial color={GOLD_SOFT} roughness={0.6} />
      </mesh>
      {/* cap */}
      <mesh position={[0, 0.1, 0]} castShadow>
        <cylinderGeometry args={[0.032, 0.038, 0.03, 14]} />
        <meshStandardMaterial color={GOLD} metalness={0.7} roughness={0.3} />
      </mesh>
      {/* ball */}
      <mesh ref={mesh} castShadow position={[0, 0, 0]}>
        <sphereGeometry args={[0.1, 26, 26]} />
        <meshStandardMaterial color={color} roughness={0.25} metalness={0.55} />
      </mesh>
      {/* gold band */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.1, 0.008, 10, 30]} />
        <meshStandardMaterial color={GOLD_SOFT} metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}

/* ---------------- Section marker: post stamp disc ---------------- */

function SectionStamp({ position, onClick, num, label, accent }: {
  position: [number, number, number];
  onClick: () => void;
  num: string;
  label: string;
  accent: string;
}) {
  const [hovered, setHovered] = useState(false);
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!group.current) return;
    const target = hovered ? 1.12 : 1;
    group.current.scale.lerp(new THREE.Vector3(target, target, target), 0.14);
    group.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.7) * 0.05;
  });
  return (
    <group ref={group} position={position}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = ''; }}
    >
      {/* disc base */}
      <mesh castShadow rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.14, 0.15, 0.02, 28]} />
        <meshStandardMaterial color={IVORY} roughness={0.7} />
      </mesh>
      {/* scalloped edge look via ring */}
      <mesh position={[0, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.115, 0.135, 28]} />
        <meshStandardMaterial color={accent} roughness={0.5} metalness={0.3} />
      </mesh>
      {/* center dot */}
      <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.06, 24]} />
        <meshStandardMaterial color={accent} roughness={0.55} />
      </mesh>
      {/* section number as HTML on hover */}
      {hovered && (
        <Html center position={[0, 0.02, 0]} distanceFactor={4} style={{ pointerEvents: 'none' }}>
          <div className="px-2 py-0.5 text-[10px] font-bold text-[#0b3d2e] bg-[#f4ede0] border border-[#c9a227] rounded shadow">
            {num} · {label}
          </div>
        </Html>
      )}
    </group>
  );
}

/* ---------------- Wax seal button ---------------- */

function WaxSeal({ position, onClick, label }: {
  position: [number, number, number];
  onClick: () => void;
  label: string;
}) {
  const [hovered, setHovered] = useState(false);
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!group.current) return;
    const target = hovered ? 1.15 : 1;
    group.current.scale.lerp(new THREE.Vector3(target, target, target), 0.15);
    group.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.5) * 0.1;
  });
  return (
    <group ref={group} position={position}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = ''; }}
    >
      <mesh castShadow rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.11, 0.125, 0.025, 24]} />
        <meshStandardMaterial color={RED} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.014, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.075, 0.075, 0.004, 24]} />
        <meshStandardMaterial color="#8f2e22" roughness={0.5} />
      </mesh>
      {/* star engraving */}
      <mesh position={[0, 0.017, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.04, 5]} />
        <meshStandardMaterial color={GOLD} roughness={0.4} metalness={0.4} />
      </mesh>
      {hovered && (
        <Html center position={[0, 0.12, 0]} distanceFactor={4} style={{ pointerEvents: 'none' }}>
          <div className="px-2.5 py-1 text-[11px] font-bold text-white bg-[#a63b2e] rounded-full whitespace-nowrap shadow-lg">
            {label}
          </div>
        </Html>
      )}
    </group>
  );
}

/* ---------------- Ribbon spool / stack of letters ---------------- */

function LetterStack({ position }: { position: [number, number, number] }) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.3) * 0.04;
  });
  return (
    <group ref={group} position={position}>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} castShadow receiveShadow
          position={[Math.sin(i * 1.7) * 0.02, 0.01 + i * 0.022, Math.cos(i * 2.1) * 0.02]}
          rotation={[0, i * 0.4, 0]}
        >
          <boxGeometry args={[0.5, 0.018, 0.36]} />
          <meshStandardMaterial color={i % 2 ? '#efe6d4' : IVORY} roughness={0.9} />
        </mesh>
      ))}
      <mesh castShadow position={[0, 0.09, 0]} rotation={[0, 0.3, 0]}>
        <boxGeometry args={[0.54, 0.01, 0.4]} />
        <meshStandardMaterial color={GOLD} roughness={0.4} metalness={0.4} />
      </mesh>
    </group>
  );
}

/* ---------------- Hanging garland ---------------- */

function Garland({ y = 2.2, z = -1.4, span = 5.4 }: { y?: number; z?: number; span?: number }) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.25) * 0.012;
  });
  const items = useMemo(() => {
    const arr: { x: number; y: number; color: string; r: number }[] = [];
    const n = 13;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const x = -span / 2 + t * span;
      const droop = Math.sin(t * Math.PI) * 0.22;
      arr.push({
        x,
        y: y - droop,
        color: i % 3 === 0 ? RED : i % 3 === 1 ? GOLD_SOFT : GREEN,
        r: 0.05 + (i % 2) * 0.012,
      });
    }
    return arr;
  }, [span, y]);

  return (
    <group ref={group}>
      {items.map((it, i) => (
        <mesh key={i} castShadow position={[it.x, it.y, z + (i % 2) * 0.06]}>
          <sphereGeometry args={[it.r, 18, 18]} />
          <meshStandardMaterial color={it.color} roughness={i % 3 === 1 ? 0.3 : 0.5} metalness={i % 3 === 1 ? 0.5 : 0.1} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------------- Atelier desk ---------------- */

function Desk() {
  return (
    <group position={[0, 0, 0]}>
      {/* desk top */}
      <mesh receiveShadow position={[0, -0.04, 0]}>
        <boxGeometry args={[7, 0.08, 4.4]} />
        <meshStandardMaterial color="#7a5c3e" roughness={0.75} />
      </mesh>
      {/* desk edge trim (gold) */}
      <mesh position={[0, -0.02, 2.19]}>
        <boxGeometry args={[7, 0.05, 0.03]} />
        <meshStandardMaterial color={GOLD} metalness={0.5} roughness={0.4} />
      </mesh>
      {/* desk cloth overlay */}
      <mesh receiveShadow position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[6.7, 4.1]} />
        <meshStandardMaterial color="#124334" roughness={0.95} />
      </mesh>
      {/* subtle gold inlay pattern */}
      <mesh position={[0, 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.2, 1.22, 48]} />
        <meshStandardMaterial color={GOLD} metalness={0.4} roughness={0.5} opacity={0.3} transparent />
      </mesh>
      <mesh position={[0, 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.9, 1.915, 48]} />
        <meshStandardMaterial color={GOLD} metalness={0.4} roughness={0.5} opacity={0.22} transparent />
      </mesh>
    </group>
  );
}

/* ---------------- Soft particles (dust / snow) ---------------- */

function Snowfall({ count = 90 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 7;
      arr[i * 3 + 1] = Math.random() * 3.4;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 4 - 1;
    }
    return arr;
  }, [count]);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const pos = ref.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
      const y = pos.getY(i) - 0.0025 - (i % 3) * 0.0008;
      pos.setY(i, y < -0.4 ? 3.2 : y);
      pos.setX(i, pos.getX(i) + Math.sin(t * 0.4 + i) * 0.0004);
    }
    pos.needsUpdate = true;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.022} color="#fff8ea" transparent opacity={0.65} sizeAttenuation depthWrite={false} />
    </points>
  );
}

/* ---------------- Scene root ---------------- */

export interface AtelierSceneProps {
  onSelectSection: (id: SectionId) => void;
  compact?: boolean;
  christmas?: boolean;
}

function SceneContents({ onSelectSection, christmas = false }: { onSelectSection: (id: SectionId) => void; christmas?: boolean }) {
  return (
    <group>
      {/* Lighting: warm daytime */}
      <ambientLight intensity={christmas ? 0.5 : 0.62} color={christmas ? '#ffe9cf' : '#fff4e0'} />
      <directionalLight
        position={[3.2, 4.5, 2.8]}
        intensity={christmas ? 1.15 : 1.35}
        color={christmas ? '#ffdcb0' : '#ffe8c2'}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
      />
      <directionalLight position={[-4, 2.5, -2]} intensity={0.35} color="#d9bc63" />
      <pointLight position={[0, 1.8, 1.4]} intensity={christmas ? 0.6 : 0.45} color={christmas ? '#ffc98f' : '#ffd9a0'} distance={7} />

      {/* Desk + garland */}
      <Desk />
      <Garland y={2.35} z={-1.6} span={5.8} />
      <Snowfall count={christmas ? 150 : 90} />

      {/* Central letter (main letter) — shifted to make room for the tree */}
      <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.25}>
        <LetterObject
          position={[0.15, 0.12, 0.55]}
          rotation={[0, -0.12, 0]}
          onClick={() => onSelectSection('mainletter')}
          label="الرسالة الرئيسية"
        />
      </Float>

      {/* Envelope cluster (Letters for You) — right side */}
      <EnvelopeObject position={[1.35, 0.03, 0.35]} rotation={[0, -0.4, 0]} onClick={() => onSelectSection('letters')} label="رسايل ليج" />
      <EnvelopeObject position={[1.85, 0.03, -0.15]} rotation={[0, -0.7, 0]} sealed onClick={() => onSelectSection('letters')} label="رسايل ليج" />
      <EnvelopeObject position={[1.6, 0.05, 0.85]} rotation={[0, -0.2, 0]} sealed onClick={() => onSelectSection('letters')} label="رسايل ليج" />

      {/* Open When envelopes — left side */}
      <EnvelopeObject position={[-1.25, 0.03, 0.62]} rotation={[0, 0.5, 0]} sealed onClick={() => onSelectSection('openwhen')} label="افتحي امگنت..." />
      <EnvelopeObject position={[-1.75, 0.03, 0.12]} rotation={[0, 0.75, 0]} onClick={() => onSelectSection('openwhen')} label="افتحي امگنت..." />

      {/* Section stamps ring */}
      {SECTIONS.map((s, i) => {
        const angle = (i / 7) * Math.PI * 1.1 + Math.PI * 0.05;
        const r = 2.55;
        return (
          <SectionStamp
            key={s.id}
            position={[Math.cos(angle) * r, 0.015, Math.sin(angle) * r * 0.6 + 0.3]}
            onClick={() => onSelectSection(s.id)}
            num={s.num}
            label={s.ar}
            accent={i % 3 === 0 ? GOLD : i % 3 === 1 ? GREEN : RED}
          />
        );
      })}

      {/* Keepsakes: letter stack */}
      <LetterStack position={[-0.75, 0.03, 1.35]} />
      <SectionStamp
        position={[-0.15, 0.02, 1.55]}
        onClick={() => onSelectSection('keepsakes')}
        num="٠٧"
        label="تذكارات"
        accent={GOLD}
      />

      {/* Ahead: gold compass-like ring */}
      <group
        position={[0.9, 0.05, 1.3]}
        onClick={(e) => { e.stopPropagation(); onSelectSection('ahead'); }}
        onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { document.body.style.cursor = ''; }}
      >
        <mesh castShadow rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.16, 0.185, 40]} />
          <meshStandardMaterial color={GOLD} metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
          <circleGeometry args={[0.14, 40]} />
          <meshStandardMaterial color={IVORY} roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 4]}>
          <boxGeometry args={[0.2, 0.012, 0.03]} />
          <meshStandardMaterial color={RED} roughness={0.5} />
        </mesh>
      </group>

      {/* Person You Are: quill-ish accent — gold feather shape */}
      <group
        position={[-0.95, 0.06, -0.85]}
        rotation={[0, 0.4, 0]}
        onClick={(e) => { e.stopPropagation(); onSelectSection('person'); }}
        onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { document.body.style.cursor = ''; }}
      >
        <mesh castShadow rotation={[-Math.PI / 4, 0, Math.PI / 7]}>
          <capsuleGeometry args={[0.035, 0.3, 6, 12]} />
          <meshStandardMaterial color={GOLD_SOFT} metalness={0.5} roughness={0.35} />
        </mesh>
        <mesh castShadow position={[0, 0.1, 0]} rotation={[-Math.PI / 4, 0, Math.PI / 7]}>
          <capsuleGeometry args={[0.012, 0.14, 4, 8]} />
          <meshStandardMaterial color={GREEN} roughness={0.5} />
        </mesh>
      </group>

      {/* Because You're Reyam: wax seal centerpiece */}
      <WaxSeal position={[0, 0.04, -0.95]} onClick={() => onSelectSection('because')} label="لأنج ريام" />

      {/* Small creatures */}
      <Creature position={[-2.35, 0.06, 1.1]} scale={1} body={RED} accent={GOLD} />
      <Creature position={[2.4, 0.06, 0.9]} scale={0.85} body={GREEN} accent={IVORY} />

      {/* Christmas tree — real spruce GLB (CC0, Grab3D), dressed on its actual surface */}
      <SpruceTree position={[0, 0.05, -1.55]} height={christmas ? 1.95 : 1.85} />

      {/* Ornaments */}
      <Ornament position={[2.15, 0.55, -1.1]} color={GREEN} scale={1} />
      <Ornament position={[2.45, 0.45, -0.85]} color={RED} scale={0.85} />
      <Ornament position={[-2.3, 0.5, -1.05]} color={GOLD_SOFT} scale={0.9} />
      <Ornament position={[-2.6, 0.42, -0.75]} color={GREEN} scale={0.75} />

      <ContactShadows position={[0, 0.005, 0]} opacity={0.35} scale={9} blur={2.4} far={2.2} color="#1a1208" />
    </group>
  );
}

export default function AtelierScene({ onSelectSection, compact = false, christmas = false }: AtelierSceneProps) {
  return (
    <Canvas
      shadows
      dpr={[1, compact ? 1.4 : 2]}
      camera={{ position: [0, christmas ? 2.7 : 2.6, 3.4], fov: compact ? 52 : 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ touchAction: 'pan-y' }}
    >
      <color attach="background" args={[christmas ? '#1a2e24' : '#efe6d4']} />
      <fog attach="fog" args={[christmas ? '#1a2e24' : '#efe6d4', 6, 13]} />
      <SceneContents onSelectSection={onSelectSection} christmas={christmas} />
      <Environment preset="apartment" background={false} environmentIntensity={0.35} />
    </Canvas>
  );
}
