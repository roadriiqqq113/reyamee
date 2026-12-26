export const TREE_KIND = {
  inner: 0,
  branch: 1,
  trunk: 2,
  garland: 3,
  ornament: 4,
  light: 5,
  star: 6,
} as const;

export const TREE_MATERIAL = {
  deep: 0,
  forest: 1,
  emerald: 2,
  mint: 3,
  bark: 4,
  garland: 5,
  red: 6,
  gold: 7,
  silver: 8,
  warmLight: 9,
  redLight: 10,
  blueLight: 11,
  greenLight: 12,
} as const;

export const TREE_HEIGHT = 2.82;
export const TREE_TOP = 2.73;

export interface PointCloud {
  count: number;
  positions: Float32Array;
  normals: Float32Array;
  materials: Uint8Array;
  kinds: Uint8Array;
  gains: Float32Array;
  phases: Float32Array;
  glowCount: number;
  glowPositions: Float32Array;
  glowMaterials: Uint8Array;
  glowPhases: Float32Array;
}

class PointBuilder {
  private capacity = 32768;
  private positions = new Float32Array(this.capacity * 3);
  private normals = new Float32Array(this.capacity * 3);
  private materials = new Uint8Array(this.capacity);
  private kinds = new Uint8Array(this.capacity);
  private gains = new Float32Array(this.capacity);
  private phases = new Float32Array(this.capacity);
  count = 0;

  add(
    x: number,
    y: number,
    z: number,
    nx: number,
    ny: number,
    nz: number,
    material: number,
    kind: number,
    gain: number,
    phase: number,
  ) {
    if (this.count === this.capacity) this.grow();
    const index = this.count++;
    const offset = index * 3;
    const inverseLength = 1 / (Math.hypot(nx, ny, nz) || 1);
    this.positions[offset] = x;
    this.positions[offset + 1] = y;
    this.positions[offset + 2] = z;
    this.normals[offset] = nx * inverseLength;
    this.normals[offset + 1] = ny * inverseLength;
    this.normals[offset + 2] = nz * inverseLength;
    this.materials[index] = material;
    this.kinds[index] = kind;
    this.gains[index] = gain;
    this.phases[index] = phase;
  }

  finish(): Omit<PointCloud, 'glowCount' | 'glowPositions' | 'glowMaterials' | 'glowPhases'> {
    return {
      count: this.count,
      positions: this.positions.slice(0, this.count * 3),
      normals: this.normals.slice(0, this.count * 3),
      materials: this.materials.slice(0, this.count),
      kinds: this.kinds.slice(0, this.count),
      gains: this.gains.slice(0, this.count),
      phases: this.phases.slice(0, this.count),
    };
  }

  private grow() {
    this.capacity *= 2;
    this.positions = this.copyToNewCapacity(this.positions, 3);
    this.normals = this.copyToNewCapacity(this.normals, 3);
    this.materials = this.copyToNewCapacity(this.materials, 1);
    this.kinds = this.copyToNewCapacity(this.kinds, 1);
    this.gains = this.copyToNewCapacity(this.gains, 1);
    this.phases = this.copyToNewCapacity(this.phases, 1);
  }

  private copyToNewCapacity<T extends Float32Array | Uint8Array>(source: T, stride: number): T {
    const target = new (source.constructor as { new(length: number): T })(this.capacity * stride);
    target.set(source);
    return target;
  }
}

function createRandom(seed: number) {
  let value = seed >>> 0;
  return () => {
    value += 0x6d2b79f5;
    let next = value;
    next = Math.imul(next ^ (next >>> 15), next | 1);
    next ^= next + Math.imul(next ^ (next >>> 7), next | 61);
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
}

function radiusAt(t: number) {
  return 0.035 + 0.94 * Math.pow(Math.max(0, 1 - t), 0.88);
}

function fibonacciSphere(count: number) {
  const points = new Float32Array(count * 3);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let index = 0; index < count; index++) {
    const y = 1 - ((index + 0.5) / count) * 2;
    const ring = Math.sqrt(Math.max(0, 1 - y * y));
    const angle = goldenAngle * index;
    const offset = index * 3;
    points[offset] = Math.cos(angle) * ring;
    points[offset + 1] = y;
    points[offset + 2] = Math.sin(angle) * ring;
  }
  return points;
}

function pointInPolygon(x: number, y: number, vertices: Float32Array) {
  let inside = false;
  const count = vertices.length / 2;
  for (let index = 0, previous = count - 1; index < count; previous = index++) {
    const xi = vertices[index * 2];
    const yi = vertices[index * 2 + 1];
    const xj = vertices[previous * 2];
    const yj = vertices[previous * 2 + 1];
    const crosses = (yi > y) !== (yj > y) &&
      x < ((xj - xi) * (y - yi)) / ((yj - yi) || Number.EPSILON) + xi;
    if (crosses) inside = !inside;
  }
  return inside;
}

function buildStar(builder: PointBuilder, random: () => number) {
  const outer = 0.45;
  const inner = outer * 0.38;
  const horizontalScale = 0.82;
  const verticalScale = 1.2;
  const centerY = TREE_TOP + 0.22;
  const vertices = new Float32Array(20);
  for (let index = 0; index < 10; index++) {
    const radius = index % 2 === 0 ? outer : inner;
    const angle = Math.PI / 2 + (index * Math.PI) / 5;
    vertices[index * 2] = Math.cos(angle) * radius;
    vertices[index * 2 + 1] = Math.sin(angle) * radius;
  }

  for (const yaw of [0, Math.PI / 2]) {
    const cosYaw = Math.cos(yaw);
    const sinYaw = Math.sin(yaw);
    for (const face of [-1, 1]) {
      let written = 0;
      let attempts = 0;
      while (written < 700 && attempts < 8000) {
        attempts++;
        const x = (random() * 2 - 1) * outer;
        const y = (random() * 2 - 1) * outer;
        if (!pointInPolygon(x, y, vertices)) continue;
        const starX = x * horizontalScale;
        const starY = y * verticalScale;
        const z = face * 0.03;
        builder.add(
          starX * cosYaw + z * sinYaw,
          centerY + starY,
          z * cosYaw - starX * sinYaw,
          face * sinYaw,
          0,
          face * cosYaw,
          TREE_MATERIAL.gold,
          TREE_KIND.star,
          1.1,
          random() * Math.PI * 2,
        );
        written++;
      }
    }

    for (let edge = 0; edge < 10; edge++) {
      const nextEdge = (edge + 1) % 10;
      const x0 = vertices[edge * 2] * horizontalScale;
      const y0 = vertices[edge * 2 + 1] * verticalScale;
      const x1 = vertices[nextEdge * 2] * horizontalScale;
      const y1 = vertices[nextEdge * 2 + 1] * verticalScale;
      const edgeNormalLength = Math.hypot(x0 + x1, y0 + y1) || 1;
      const edgeNormalX = (x0 + x1) / edgeNormalLength;
      const edgeNormalY = (y0 + y1) / edgeNormalLength;
      for (let segment = 0; segment <= 36; segment++) {
        const amount = segment / 36;
        const x = x0 + (x1 - x0) * amount;
        const y = y0 + (y1 - y0) * amount;
        for (let side = -1; side <= 1; side++) {
          const z = side * 0.03;
          const sideNormalX = side === 0 ? edgeNormalX * cosYaw : side * sinYaw;
          const sideNormalY = side === 0 ? edgeNormalY : 0;
          const sideNormalZ = side === 0 ? -edgeNormalX * sinYaw : side * cosYaw;
          builder.add(
            x * cosYaw + z * sinYaw,
            centerY + y,
            z * cosYaw - x * sinYaw,
            sideNormalX,
            sideNormalY,
            sideNormalZ,
            TREE_MATERIAL.gold,
            TREE_KIND.star,
            1.36,
            random() * Math.PI * 2,
          );
        }
      }
    }
  }
}

export function createChristmasTreePointCloud(): PointCloud {
  const random = createRandom(4242);
  const builder = new PointBuilder();
  const glowPositions: number[] = [];
  const glowMaterials: number[] = [];
  const glowPhases: number[] = [];

  for (let level = 0; level < 23; level++) {
    const t = level / 22;
    const baseY = 0.25 + t * 2.22;
    const envelope = radiusAt(t);
    const branchCount = Math.round(7 + 11 * (1 - t));
    const levelPhase = level * 2.399963 + random() * 0.2;

    for (let branch = 0; branch < branchCount; branch++) {
      const angle = levelPhase + (branch / branchCount) * Math.PI * 2 + (random() - 0.5) * 0.12;
      const length = envelope * (0.86 + random() * 0.2);
      const twist = (random() - 0.5) * 0.18;
      const samples = Math.round(130 + length * 105);
      const branchMaterial = t > 0.84
        ? TREE_MATERIAL.emerald
        : t > 0.58 || random() > 0.6
          ? TREE_MATERIAL.forest
          : TREE_MATERIAL.deep;

      for (let sample = 0; sample < samples; sample++) {
        const along = Math.pow((sample + random()) / samples, 0.78);
        const theta = random() * Math.PI * 2;
        const profile = (0.016 + 0.105 * length) *
          (0.28 + 0.72 * Math.pow(Math.sin(Math.PI * along), 0.68)) *
          (1 - along * 0.32);
        const side = Math.cos(theta) * profile;
        const lift = Math.sin(theta) * profile * 0.58;
        const localAngle = angle + twist * along;
        const dx = Math.cos(localAngle);
        const dz = Math.sin(localAngle);
        const tangentX = -dz;
        const tangentZ = dx;
        const distance = along * length;
        const x = dx * distance + tangentX * side + (random() - 0.5) * 0.012;
        const z = dz * distance + tangentZ * side + (random() - 0.5) * 0.012;
        const y = baseY + 0.045 * length * along - 0.25 * length * along * along + lift + (random() - 0.5) * 0.012;
        const nx = dx * 0.72 + tangentX * Math.cos(theta) * 0.48;
        const ny = 0.3 + Math.sin(theta) * 0.52;
        const nz = dz * 0.72 + tangentZ * Math.cos(theta) * 0.48;
        const tipMaterial = along > 0.76 && random() > 0.45 ? TREE_MATERIAL.mint : branchMaterial;
        builder.add(x, y, z, nx, ny, nz, tipMaterial, TREE_KIND.branch, 0.78 + along * 0.25 + random() * 0.12, random() * Math.PI * 2);
      }

    }
  }

  for (let index = 0; index < 18000; index++) {
    const y = 0.24 + random() * 2.46;
    const t = (y - 0.25) / 2.22;
    const angle = random() * Math.PI * 2;
    const radius = radiusAt(t) * (0.56 + random() * 0.3);
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    builder.add(
      x,
      y + (random() - 0.5) * 0.016,
      z,
      Math.cos(angle) * 0.84,
      0.34,
      Math.sin(angle) * 0.84,
      t > 0.78 ? TREE_MATERIAL.forest : TREE_MATERIAL.deep,
      TREE_KIND.inner,
      0.6 + random() * 0.16,
      random() * Math.PI * 2,
    );
  }

  for (let index = 0; index < 1050; index++) {
    const angle = random() * Math.PI * 2;
    const y = -0.12 + random() * 0.6;
    const radius = 0.058 + Math.sin(y * 17) * 0.004;
    builder.add(
      Math.cos(angle) * radius,
      y,
      Math.sin(angle) * radius,
      Math.cos(angle),
      0.04,
      Math.sin(angle),
      TREE_MATERIAL.bark,
      TREE_KIND.trunk,
      0.72 + random() * 0.15,
      random() * Math.PI * 2,
    );
  }

  for (let index = 0; index < 2100; index++) {
    const along = index / 2099;
    const y = 0.38 + along * 2.18;
    const t = (y - 0.25) / 2.22;
    const angle = along * Math.PI * 2 * 3.6 + 0.42;
    const radius = radiusAt(t) * 1.14 + 0.044;
    const swag = -0.035 * Math.abs(Math.sin(angle * 1.65));
    builder.add(
      Math.cos(angle) * radius,
      y + swag,
      Math.sin(angle) * radius,
      Math.cos(angle),
      0.22,
      Math.sin(angle),
      TREE_MATERIAL.garland,
      TREE_KIND.garland,
      0.88 + random() * 0.2,
      random() * Math.PI * 2,
    );
  }

  const sphere = fibonacciSphere(256);
  for (let ornament = 0; ornament < 30; ornament++) {
    const t = (ornament + 0.35 + random() * 0.3) / 30;
    const y = 0.48 + t * 1.86;
    const angle = ornament * 2.399963 + random() * 0.45;
    const outerRadius = radiusAt(t) * 1.22 + 0.08;
    const cx = Math.cos(angle) * outerRadius;
    const cz = Math.sin(angle) * outerRadius;
    const radius = 0.13 + (1 - t) * 0.015;
    const material = ornament % 5 === 0 ? TREE_MATERIAL.silver
      : ornament % 3 === 0 ? TREE_MATERIAL.gold
        : TREE_MATERIAL.red;

    for (let point = 0; point < sphere.length; point += 3) {
      const nx = sphere[point];
      const ny = sphere[point + 1];
      const nz = sphere[point + 2];
      builder.add(
        cx + nx * radius,
        y + ny * radius,
        cz + nz * radius,
        nx,
        ny,
        nz,
        material,
        TREE_KIND.ornament,
        0.88 + Math.max(0, nz) * 0.15,
        random() * Math.PI * 2,
      );
    }
    builder.add(cx, y + radius + 0.012, cz, 0, 1, 0, TREE_MATERIAL.gold, TREE_KIND.ornament, 0.9, random() * Math.PI * 2);
  }

  const lights = fibonacciSphere(18);
  const lightCount = 148;
  for (let index = 0; index < lightCount; index++) {
    const level = Math.floor(random() * 23);
    const t = level / 22;
    const baseY = 0.25 + t * 2.22;
    const branchCount = Math.round(7 + 11 * (1 - t));
    const angle = level * 2.399963 + (Math.floor(random() * branchCount) / branchCount) * Math.PI * 2;
    const length = radiusAt(t) * (0.98 + random() * 0.1);
    const x = Math.cos(angle) * length;
    const y = baseY - 0.205 * length + 0.018;
    const z = Math.sin(angle) * length;
    const phase = random() * Math.PI * 2;
    const pick = random();
    const material = pick < 0.62 ? TREE_MATERIAL.warmLight
      : pick < 0.74 ? TREE_MATERIAL.redLight
        : pick < 0.84 ? TREE_MATERIAL.gold
          : pick < 0.91 ? TREE_MATERIAL.blueLight
            : TREE_MATERIAL.greenLight;

    glowPositions.push(x, y, z);
    glowMaterials.push(material);
    glowPhases.push(phase);
    for (let point = 0; point < lights.length; point += 3) {
      const nx = lights[point];
      const ny = lights[point + 1];
      const nz = lights[point + 2];
      builder.add(
        x + nx * 0.024,
        y + ny * 0.024,
        z + nz * 0.024,
        nx,
        ny,
        nz,
        material,
        TREE_KIND.light,
        1.15,
        phase,
      );
    }
  }

  buildStar(builder, random);
  glowPositions.push(0, TREE_TOP + 0.22, 0);
  glowMaterials.push(TREE_MATERIAL.gold);
  glowPhases.push(0.4);

  return {
    ...builder.finish(),
    glowCount: glowMaterials.length,
    glowPositions: new Float32Array(glowPositions),
    glowMaterials: new Uint8Array(glowMaterials),
    glowPhases: new Float32Array(glowPhases),
  };
}
