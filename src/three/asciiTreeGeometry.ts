export const TREE_KIND = {
  foliage: 0,
  trunk: 1,
  bauble: 2,
  light: 3,
  garland: 4,
  gift: 5,
  ribbon: 6,
  snow: 7,
  ground: 8,
  star: 9,
} as const;

export const TREE_MATERIAL = {
  pine: 0,
  tips: 1,
  silverGreen: 2,
  bark: 3,
  red: 4,
  gold: 5,
  ivory: 6,
  ice: 7,
  blue: 8,
  warmLight: 9,
  ground: 10,
  redGift: 11,
  halo: 12,
} as const;

export const TREE_HEIGHT = 3.08;
export const TREE_TOP = 2.78;

export interface PointCloud {
  count: number;
  positions: Float32Array;
  normals: Float32Array;
  materials: Uint8Array;
  kinds: Uint8Array;
  phases: Float32Array;
  gains: Float32Array;
}

class PointCloudBuilder {
  private capacity = 32768;
  private positions = new Float32Array(this.capacity * 3);
  private normals = new Float32Array(this.capacity * 3);
  private materials = new Uint8Array(this.capacity);
  private kinds = new Uint8Array(this.capacity);
  private phases = new Float32Array(this.capacity);
  private gains = new Float32Array(this.capacity);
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
    phase: number,
    gain = 1,
  ) {
    if (this.count === this.capacity) this.grow();
    const index = this.count++;
    const offset = index * 3;
    const length = Math.hypot(nx, ny, nz) || 1;
    this.positions[offset] = x;
    this.positions[offset + 1] = y;
    this.positions[offset + 2] = z;
    this.normals[offset] = nx / length;
    this.normals[offset + 1] = ny / length;
    this.normals[offset + 2] = nz / length;
    this.materials[index] = material;
    this.kinds[index] = kind;
    this.phases[index] = phase;
    this.gains[index] = gain;
  }

  finish(): PointCloud {
    return {
      count: this.count,
      positions: this.positions.slice(0, this.count * 3),
      normals: this.normals.slice(0, this.count * 3),
      materials: this.materials.slice(0, this.count),
      kinds: this.kinds.slice(0, this.count),
      phases: this.phases.slice(0, this.count),
      gains: this.gains.slice(0, this.count),
    };
  }

  private grow() {
    this.capacity *= 2;
    this.positions = this.expandFloat(this.positions, 3);
    this.normals = this.expandFloat(this.normals, 3);
    this.materials = this.expandByte(this.materials);
    this.kinds = this.expandByte(this.kinds);
    this.phases = this.expandFloat(this.phases, 1);
    this.gains = this.expandFloat(this.gains, 1);
  }

  private expandFloat(source: Float32Array, width: number) {
    const target = new Float32Array(this.capacity * width);
    target.set(source);
    return target;
  }

  private expandByte(source: Uint8Array) {
    const target = new Uint8Array(this.capacity);
    target.set(source);
    return target;
  }
}

function seededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function treeRadius(height: number) {
  const progress = Math.max(0, Math.min(1, (height - 0.42) / (2.55 - 0.42)));
  return 0.035 + 0.88 * Math.pow(1 - progress, 0.94);
}

function insideStar(x: number, y: number, vertices: readonly (readonly [number, number])[]) {
  let contained = false;
  for (let i = 0, j = vertices.length - 1; i < vertices.length; j = i++) {
    const [ax, ay] = vertices[i];
    const [bx, by] = vertices[j];
    if ((ay > y) !== (by > y) && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) {
      contained = !contained;
    }
  }
  return contained;
}

function addTopper(builder: PointCloudBuilder, random: () => number) {
  const outer = 0.2;
  const inner = outer * 0.38;
  const centerY = TREE_TOP + 0.045;
  const vertices = Array.from({ length: 10 }, (_, index) => {
    const radius = index % 2 === 0 ? outer : inner;
    const angle = Math.PI / 2 + index * Math.PI / 5;
    return [Math.cos(angle) * radius, Math.sin(angle) * radius] as const;
  });

  for (let attempt = 0, filled = 0; attempt < 9000 && filled < 1450; attempt++) {
    const x = (random() * 2 - 1) * outer;
    const y = (random() * 2 - 1) * outer;
    if (!insideStar(x, y, vertices)) continue;
    for (const azimuth of [0, Math.PI / 2]) {
      const depth = Math.cos(azimuth) * 0.018;
      const side = Math.sin(azimuth) * 0.018;
      const cosine = Math.cos(azimuth);
      const sine = Math.sin(azimuth);
      for (const face of [-1, 1]) {
        builder.add(
          x * cosine + face * side,
          centerY + y,
          -x * sine + face * depth,
          face * sine,
          0,
          face * cosine,
          TREE_MATERIAL.gold,
          TREE_KIND.star,
          random() * Math.PI * 2,
          1.2,
        );
      }
    }
    filled++;
  }

  for (const azimuth of [0, Math.PI / 2]) {
    const cosine = Math.cos(azimuth);
    const sine = Math.sin(azimuth);
    for (let edge = 0; edge < vertices.length; edge++) {
      const [x0, y0] = vertices[edge];
      const [x1, y1] = vertices[(edge + 1) % vertices.length];
      for (let step = 0; step <= 72; step++) {
        const fraction = step / 72;
        const x = x0 + (x1 - x0) * fraction;
        const y = y0 + (y1 - y0) * fraction;
        for (const face of [-1, 1]) {
          builder.add(
            x * cosine + face * sine * 0.018,
            centerY + y,
            -x * sine + face * cosine * 0.018,
            face * sine,
            0,
            face * cosine,
            TREE_MATERIAL.gold,
            TREE_KIND.star,
            random() * Math.PI * 2,
            1.35,
          );
        }
      }
    }
  }
}

function addGift(
  builder: PointCloudBuilder,
  random: () => number,
  centerX: number,
  centerZ: number,
  width: number,
  height: number,
  depth: number,
  angle: number,
  color: number,
  ribbon: number,
) {
  const cosine = Math.cos(angle);
  const sine = Math.sin(angle);
  const step = 0.019;
  const point = (x: number, y: number, z: number, nx: number, ny: number, nz: number, trim: boolean) => {
    builder.add(
      centerX + x * cosine + z * sine,
      y + 0.025,
      centerZ - x * sine + z * cosine,
      nx * cosine + nz * sine,
      ny,
      -nx * sine + nz * cosine,
      trim ? ribbon : color,
      trim ? TREE_KIND.ribbon : TREE_KIND.gift,
      random() * Math.PI * 2,
      0.9 + random() * 0.1,
    );
  };

  for (let x = -width / 2; x <= width / 2; x += step) {
    for (let z = -depth / 2; z <= depth / 2; z += step) {
      point(x, height, z, 0, 1, 0, Math.abs(x) < width * 0.08 || Math.abs(z) < depth * 0.08);
    }
    for (let y = 0; y <= height; y += step) {
      point(x, y, -depth / 2, 0, 0, -1, Math.abs(x) < width * 0.08 || y > height * 0.93);
      point(x, y, depth / 2, 0, 0, 1, Math.abs(x) < width * 0.08 || y > height * 0.93);
    }
  }
  for (let z = -depth / 2; z <= depth / 2; z += step) {
    for (let y = 0; y <= height; y += step) {
      point(-width / 2, y, z, -1, 0, 0, Math.abs(z) < depth * 0.08 || y > height * 0.93);
      point(width / 2, y, z, 1, 0, 0, Math.abs(z) < depth * 0.08 || y > height * 0.93);
    }
  }
  for (let index = 0; index < 180; index++) {
    const turn = (index / 180) * Math.PI * 2;
    point(
      Math.sin(turn) * width * 0.28,
      height + 0.018 + Math.sin(turn * 2) ** 2 * 0.06,
      Math.sin(turn * 2) * depth * 0.14,
      0,
      1,
      0,
      true,
    );
  }
}

export function createChristmasTreePointCloud(): PointCloud {
  const random = seededRandom(7);
  const builder = new PointCloudBuilder();
  const between = (minimum: number, maximum: number) => minimum + (maximum - minimum) * random();

  for (let tier = 0; tier < 24; tier++) {
    const vertical = 0.44 + (2.08 * tier) / 23;
    const fraction = (vertical - 0.42) / (2.55 - 0.42);
    const envelope = treeRadius(vertical);
    const branchCount = Math.round(6 + 12 * (1 - fraction));

    for (let branch = 0; branch < branchCount; branch++) {
      const angle = (2 * Math.PI * branch) / branchCount + tier * 2.399963 + between(-0.18, 0.18);
      const directionX = Math.cos(angle);
      const directionZ = Math.sin(angle);
      const length = envelope * between(0.8, 1.08);
      const amount = Math.floor(320 + 1450 * length);
      const sag = between(0.14, 0.29);
      const sweep = between(-0.17, 0.17);
      const phase = random() * Math.PI * 2;
      const getsSnow = random() < 0.38;

      for (let needle = 0; needle < amount; needle++) {
        const along = Math.sqrt(random());
        const distance = along * length;
        const tuft = 0.72 + 0.28 * Math.sin(along * 29 + phase);
        const lateral = (random() - 0.5) * (0.055 + 0.29 * length) *
          Math.sin(Math.PI * along) * tuft;
        const curl = sweep * Math.sin(along * Math.PI * 0.7);
        const x = directionX * distance - directionZ * (lateral + curl);
        const z = directionZ * distance + directionX * (lateral + curl);
        const y = vertical + 0.11 * Math.sin(along * Math.PI * 0.72) -
          length * sag * along * along + between(-0.032, 0.032) + Math.abs(lateral) * 0.14;
        const tone = (0.32 + 0.68 * along) * between(0.72, 1.18);
        const material = random() < 0.16 ? TREE_MATERIAL.silverGreen
          : along > 0.78 ? TREE_MATERIAL.tips
            : TREE_MATERIAL.pine;
        builder.add(
          x,
          y,
          z,
          directionX * 0.75 + between(-0.3, 0.3),
          0.55,
          directionZ * 0.75 + between(-0.3, 0.3),
          material,
          TREE_KIND.foliage,
          random() * Math.PI * 2,
          tone,
        );
        if (getsSnow && along > 0.48 && random() < 0.055 * (0.7 + along)) {
          builder.add(x, y + 0.027, z, directionX * 0.25, 1, directionZ * 0.25,
            random() < 0.8 ? TREE_MATERIAL.ivory : TREE_MATERIAL.ice,
            TREE_KIND.snow, random() * Math.PI * 2, between(0.55, 0.95));
        }
      }
    }
  }

  for (let index = 0; index < 5000; index++) {
    const angle = random() * Math.PI * 2;
    const y = between(0.03, 2.52);
    const radius = 0.085 * (1 - y * 0.3);
    builder.add(Math.cos(angle) * radius, y, Math.sin(angle) * radius,
      Math.cos(angle), 0, Math.sin(angle), TREE_MATERIAL.bark, TREE_KIND.trunk,
      random() * Math.PI * 2, between(0.5, 0.9));
  }

  for (let ornament = 0; ornament < 32; ornament++) {
    const fraction = (ornament + 0.5) / 32;
    const y = 0.5 + fraction * 1.88 + between(-0.04, 0.04);
    const angle = ornament * 2.39996323 + between(-0.22, 0.22);
    const radius = treeRadius(y) * between(0.96, 1.09);
    const centerX = Math.cos(angle) * radius;
    const centerZ = Math.sin(angle) * radius;
    const ballRadius = between(0.062, 0.084) * (1 - fraction * 0.2);
    const material = ornament % 3 === 0 ? TREE_MATERIAL.gold : TREE_MATERIAL.red;
    const pointCount = 220;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let sample = 0; sample < pointCount; sample++) {
      const ny = 1 - (2 * (sample + 0.5)) / pointCount;
      const radial = Math.sqrt(1 - ny * ny);
      const spin = sample * goldenAngle;
      const nx = Math.cos(spin) * radial;
      const nz = Math.sin(spin) * radial;
      builder.add(centerX + nx * ballRadius, y - 0.035 + ny * ballRadius, centerZ + nz * ballRadius,
        nx, ny, nz, material, TREE_KIND.bauble, random() * Math.PI * 2, 0.7);
    }
  }

  for (let sample = 0; sample < 2600; sample++) {
    const progress = sample / 2599;
    const y = 0.48 + progress * 1.98;
    const turn = progress * 3.6 * Math.PI * 2 + 0.7;
    const radius = treeRadius(y) + 0.025;
    builder.add(
      Math.cos(turn) * radius + between(-0.009, 0.009),
      y - 0.04 * Math.sin(turn * 2) ** 2 + between(-0.009, 0.009),
      Math.sin(turn) * radius + between(-0.009, 0.009),
      Math.cos(turn), 0.5, Math.sin(turn),
      TREE_MATERIAL.gold, TREE_KIND.garland, random() * Math.PI * 2, between(0.75, 1.1),
    );
  }

  const bulbColors = [
    TREE_MATERIAL.warmLight,
    TREE_MATERIAL.red,
    TREE_MATERIAL.gold,
    TREE_MATERIAL.blue,
    TREE_MATERIAL.tips,
  ];
  for (let bulb = 0; bulb < 170; bulb++) {
    const progress = (bulb + 0.5) / 170;
    const y = 0.44 + progress * 2.03;
    const angle = bulb * 2.39996323;
    const radius = treeRadius(y) * between(0.88, 1.04) + 0.018;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const colorPick = random();
    const material = colorPick < 0.62 ? bulbColors[0]
      : colorPick < 0.74 ? bulbColors[1]
        : colorPick < 0.84 ? bulbColors[2]
          : colorPick < 0.92 ? bulbColors[3]
            : bulbColors[4];
    builder.add(x, y, z, Math.cos(angle), 0.3, Math.sin(angle),
      material, TREE_KIND.light, random() * Math.PI * 2, 1);
  }

  addTopper(builder, random);
  addGift(builder, random, -0.78, 0.38, 0.3, 0.24, 0.26, -0.18, TREE_MATERIAL.redGift, TREE_MATERIAL.gold);
  addGift(builder, random, 0.74, 0.42, 0.28, 0.21, 0.28, 0.24, TREE_MATERIAL.blue, TREE_MATERIAL.ivory);
  addGift(builder, random, 0.05, -0.78, 0.24, 0.29, 0.24, 0.12, TREE_MATERIAL.redGift, TREE_MATERIAL.gold);
  addGift(builder, random, -0.36, -0.56, 0.23, 0.17, 0.22, 0.32, TREE_MATERIAL.ivory, TREE_MATERIAL.blue);

  for (let sample = 0; sample < 2600; sample++) {
    const angle = random() * Math.PI * 2;
    const radius = Math.sqrt(random()) * 1.42;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius * 0.9;
    if (random() > 0.32 + 0.55 * (1 - radius / 1.42)) continue;
    const falloff = Math.pow(1 - radius / 1.5, 0.7) * between(0.3, 0.82);
    builder.add(x, 0, z, 0, 1, 0, TREE_MATERIAL.ground, TREE_KIND.ground,
      random() * Math.PI * 2, falloff);
  }

  return builder.finish();
}
