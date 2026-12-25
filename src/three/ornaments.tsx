/* Shared ornament vocabulary — used by both the procedural tree and the GLB spruce */

import { useMemo } from 'react';
import * as THREE from 'three';

export function Bauble({ color, scale = 1 }: { color: string; scale?: number }) {
  return (
    <group scale={scale}>
      <mesh castShadow>
        <sphereGeometry args={[0.055, 20, 20]} />
        <meshStandardMaterial color={color} roughness={0.12} metalness={0.65} />
      </mesh>
      <mesh position={[0, 0.058, 0]}>
        <cylinderGeometry args={[0.014, 0.018, 0.022, 10]} />
        <meshStandardMaterial color="#c7a45b" metalness={0.8} roughness={0.25} />
      </mesh>
    </group>
  );
}

/* ---------- Bell ---------- */

export function Bell({ color = '#c7a45b', scale = 1 }: { color?: string; scale?: number }) {
  return (
    <group scale={scale}>
      <mesh castShadow rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.045, 0.06, 14]} />
        <meshStandardMaterial color={color} metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[0, -0.033, 0]}>
        <sphereGeometry args={[0.012, 8, 8]} />
        <meshStandardMaterial color="#8a6a1f" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.034, 0]}>
        <torusGeometry args={[0.012, 0.004, 6, 12]} />
        <meshStandardMaterial color={color} metalness={0.7} roughness={0.25} />
      </mesh>
    </group>
  );
}

/* ---------- Snowflake ---------- */

export function Snowflake({ scale = 1 }: { scale?: number }) {
  const arms = 6;
  return (
    <group scale={scale}>
      {Array.from({ length: arms }).map((_, i) => (
        <group key={i} rotation={[0, 0, (i / arms) * Math.PI * 2]}>
          <mesh>
            <boxGeometry args={[0.085, 0.007, 0.007]} />
            <meshStandardMaterial color="#eef3f2" roughness={0.35} metalness={0.3} />
          </mesh>
          <mesh position={[0.03, 0.015, 0]} rotation={[0, 0, 0.7]}>
            <boxGeometry args={[0.03, 0.005, 0.005]} />
            <meshStandardMaterial color="#eef3f2" roughness={0.35} metalness={0.3} />
          </mesh>
          <mesh position={[0.03, -0.015, 0]} rotation={[0, 0, -0.7]}>
            <boxGeometry args={[0.03, 0.005, 0.005]} />
            <meshStandardMaterial color="#eef3f2" roughness={0.35} metalness={0.3} />
          </mesh>
        </group>
      ))}
      <mesh>
        <sphereGeometry args={[0.011, 8, 8]} />
        <meshStandardMaterial color="#c7a45b" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}

/* ---------- Candy cane ---------- */

export function CandyCane({ scale = 1 }: { scale?: number }) {
  const points = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      pts.push(new THREE.Vector3(Math.sin(t * Math.PI * 0.9) * 0.05, 0.06 - t * 0.13, 0));
    }
    return pts;
  }, []);
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points]);
  return (
    <group scale={scale}>
      <mesh castShadow>
        <tubeGeometry args={[curve, 24, 0.011, 8, false]} />
        <meshStandardMaterial color="#f5f3ea" roughness={0.4} />
      </mesh>
      {[0.15, 0.4, 0.65, 0.9].map((t, i) => {
        const p = curve.getPoint(t);
        return (
          <mesh key={i} position={[p.x, p.y, 0]}>
            <sphereGeometry args={[0.0115, 8, 8]} />
            <meshStandardMaterial color="#b52935" roughness={0.4} />
          </mesh>
        );
      })}
    </group>
  );
}

/* ---------- Mini gift ---------- */

export function MiniGift({ boxColor = '#b52935', ribbon = '#e5cd91', scale = 1 }: {
  boxColor?: string;
  ribbon?: string;
  scale?: number;
}) {
  return (
    <group scale={scale}>
      <mesh castShadow>
        <boxGeometry args={[0.075, 0.06, 0.075]} />
        <meshStandardMaterial color={boxColor} roughness={0.5} />
      </mesh>
      <mesh>
        <boxGeometry args={[0.082, 0.012, 0.082]} />
        <meshStandardMaterial color={ribbon} roughness={0.35} metalness={0.4} />
      </mesh>
      <mesh position={[0, 0.036, 0]}>
        <boxGeometry args={[0.012, 0.014, 0.012]} />
        <meshStandardMaterial color={ribbon} roughness={0.35} metalness={0.4} />
      </mesh>
    </group>
  );
}

/* ---------- Miniature envelope ---------- */

export function MiniEnvelope({ scale = 1 }: { scale?: number }) {
  return (
    <group scale={scale} rotation={[0.15, 0, 0]}>
      <mesh castShadow>
        <boxGeometry args={[0.085, 0.058, 0.006]} />
        <meshStandardMaterial color="#f5f3ea" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.006, 0.004]} rotation={[0, 0, Math.PI]}>
        <coneGeometry args={[0.036, 0.026, 4]} />
        <meshStandardMaterial color="#e3ddcd" roughness={0.85} />
      </mesh>
      <mesh position={[0, -0.004, 0.0045]}>
        <circleGeometry args={[0.011, 12]} />
        <meshStandardMaterial color="#b52935" roughness={0.5} />
      </mesh>
    </group>
  );
}

/* ---------- Stocking ---------- */

export function Stocking({ scale = 1 }: { scale?: number }) {
  return (
    <group scale={scale}>
      <mesh castShadow position={[0, -0.012, 0]}>
        <capsuleGeometry args={[0.026, 0.05, 6, 12]} />
        <meshStandardMaterial color="#b52935" roughness={0.75} />
      </mesh>
      <mesh position={[0.02, -0.052, 0]} rotation={[0, 0, -0.6]}>
        <capsuleGeometry args={[0.018, 0.02, 4, 10]} />
        <meshStandardMaterial color="#b52935" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.028, 0]}>
        <cylinderGeometry args={[0.028, 0.028, 0.016, 12]} />
        <meshStandardMaterial color="#f5f3ea" roughness={0.85} />
      </mesh>
    </group>
  );
}

/* ---------- Holly sprig ---------- */

export function Holly({ scale = 1 }: { scale?: number }) {
  const leaves = [-0.7, 0.7];
  return (
    <group scale={scale}>
      {leaves.map((s, i) => (
        <mesh key={i} castShadow position={[s * 0.035, 0.012, 0]} rotation={[0, 0, s]} scale={[1.5, 0.7, 0.35]}>
          <sphereGeometry args={[0.028, 10, 8]} />
          <meshStandardMaterial color="#1d563a" roughness={0.6} />
        </mesh>
      ))}
      {[-0.012, 0.012].map((x, i) => (
        <mesh key={`b${i}`} position={[x, 0.005, 0]}>
          <sphereGeometry args={[0.009, 8, 8]} />
          <meshStandardMaterial color="#b52935" roughness={0.35} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- Gingerbread figure ---------- */

export function Gingerbread({ scale = 1 }: { scale?: number }) {
  return (
    <group scale={scale}>
      <mesh castShadow>
        <capsuleGeometry args={[0.024, 0.026, 6, 12]} />
        <meshStandardMaterial color="#8a5a2a" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <sphereGeometry args={[0.02, 10, 10]} />
        <meshStandardMaterial color="#8a5a2a" roughness={0.8} />
      </mesh>
      {[-0.028, 0.028].map((s, i) => (
        <mesh key={`a${i}`} position={[s, 0.004, 0]} rotation={[0, 0, s * 2.4]}>
          <capsuleGeometry args={[0.007, 0.02, 4, 8]} />
          <meshStandardMaterial color="#8a5a2a" roughness={0.8} />
        </mesh>
      ))}
      {[-0.013, 0.013].map((s, i) => (
        <mesh key={`e${i}`} position={[s, 0.055, 0.017]}>
          <sphereGeometry args={[0.004, 6, 6]} />
          <meshStandardMaterial color="#3a2a16" roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- Pinecone ---------- */

export function Pinecone({ scale = 1 }: { scale?: number }) {
  return (
    <group scale={scale}>
      <mesh castShadow>
        <coneGeometry args={[0.026, 0.06, 8]} />
        <meshStandardMaterial color="#6b4a26" roughness={0.95} flatShading />
      </mesh>
      {[0.3, 0.55, 0.8].map((y, i) => (
        <mesh key={i} position={[0, y - 0.03, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.028 - i * 0.006, 0.014, 6]} />
          <meshStandardMaterial color="#7d5830" roughness={0.95} flatShading />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- Reindeer ---------- */

export function Reindeer({ scale = 1 }: { scale?: number }) {
  return (
    <group scale={scale}>
      <mesh castShadow position={[0, 0.01, 0]}>
        <capsuleGeometry args={[0.02, 0.03, 6, 10]} />
        <meshStandardMaterial color="#8a5a2a" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.045, 0.012]}>
        <sphereGeometry args={[0.017, 10, 10]} />
        <meshStandardMaterial color="#8a5a2a" roughness={0.75} />
      </mesh>
      {[-0.008, 0.008].map((s, i) => (
        <mesh key={i} position={[s, 0.065, 0.008]} rotation={[0, 0, s > 0 ? -0.25 : 0.25]}>
          <cylinderGeometry args={[0.003, 0.002, 0.03, 5]} />
          <meshStandardMaterial color="#5a3a18" roughness={0.8} />
        </mesh>
      ))}
      <mesh position={[0, 0.038, 0.028]}>
        <sphereGeometry args={[0.006, 6, 6]} />
        <meshStandardMaterial color="#b52935" roughness={0.4} />
      </mesh>
    </group>
  );
}

/* ---------- Penguin ---------- */

export function Penguin({ scale = 1 }: { scale?: number }) {
  return (
    <group scale={scale}>
      <mesh castShadow>
        <capsuleGeometry args={[0.022, 0.024, 6, 10]} />
        <meshStandardMaterial color="#22262b" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.004, 0.018]}>
        <capsuleGeometry args={[0.012, 0.012, 4, 8]} />
        <meshStandardMaterial color="#f5f3ea" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.045, 0.014]} rotation={[Math.PI / 2.4, 0, 0]}>
        <coneGeometry args={[0.007, 0.02, 8]} />
        <meshStandardMaterial color="#e0962e" roughness={0.5} />
      </mesh>
      {[-0.009, 0.009].map((s, i) => (
        <mesh key={i} position={[s, 0.055, 0.014]}>
          <sphereGeometry args={[0.005, 6, 6]} />
          <meshStandardMaterial color="#111417" roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- Cocoa cup ---------- */

export function CocoaCup({ scale = 1 }: { scale?: number }) {
  return (
    <group scale={scale}>
      <mesh castShadow>
        <cylinderGeometry args={[0.024, 0.019, 0.03, 12]} />
        <meshStandardMaterial color="#b52935" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.016, 0]}>
        <cylinderGeometry args={[0.021, 0.021, 0.004, 12]} />
        <meshStandardMaterial color="#f0e2cc" roughness={0.4} />
      </mesh>
      <mesh position={[0.026, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.009, 0.0035, 6, 12, Math.PI]} />
        <meshStandardMaterial color="#b52935" roughness={0.5} />
      </mesh>
    </group>
  );
}

/* ---------- Mini house ---------- */

export function MiniHouse({ scale = 1 }: { scale?: number }) {
  return (
    <group scale={scale}>
      <mesh castShadow>
        <boxGeometry args={[0.055, 0.04, 0.05]} />
        <meshStandardMaterial color="#f5f3ea" roughness={0.7} />
      </mesh>
      <mesh castShadow position={[0, 0.032, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[0.043, 0.03, 4]} />
        <meshStandardMaterial color="#79232c" roughness={0.6} />
      </mesh>
      <mesh position={[0, -0.005, 0.026]}>
        <circleGeometry args={[0.008, 10]} />
        <meshStandardMaterial color="#79232c" roughness={0.5} />
      </mesh>
    </group>
  );
}

/* ---------- Star ornament (small) ---------- */

export function SmallStar({ scale = 1 }: { scale?: number }) {
  return (
    <group scale={scale}>
      <mesh castShadow rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.008, 5]} />
        <meshStandardMaterial color="#e5cd91" metalness={0.7} roughness={0.25} />
      </mesh>
    </group>
  );
}

