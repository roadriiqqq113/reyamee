import {
  createChristmasTreePointCloud,
  TREE_HEIGHT,
  TREE_KIND,
  TREE_MATERIAL,
  type PointCloud,
} from './asciiTreeGeometry';

const GLYPHS = '.:-~=+*xv%&#@W★';
const FOLIAGE_GLYPH_COUNT = GLYPHS.length - 1;
const SHADE_LEVELS = 8;
const TAU = Math.PI * 2;
const HORIZONTAL_SCALE = 1.3;
const CAMERA_DISTANCE = 4.8;
const CAMERA_PITCH = 0.11;
const TARGET_Y = 1.36;
const FRAME_SAMPLE_CAPACITY = 120;
const FRAME_SAMPLE_WINDOW_MS = 2200;
const QUALITY_SAMPLE_INTERVAL_MS = 1800;

const PALETTE: readonly [number, number, number][] = [
  [22, 75, 42],
  [28, 106, 53],
  [40, 143, 68],
  [105, 202, 126],
  [129, 87, 47],
  [230, 186, 78],
  [220, 58, 67],
  [255, 205, 85],
  [216, 230, 224],
  [255, 230, 164],
  [255, 83, 91],
  [116, 187, 255],
  [128, 244, 173],
];

interface GlyphAtlas {
  image: HTMLCanvasElement;
  tileWidth: number;
  tileHeight: number;
  glows: HTMLCanvasElement[];
}

interface ScreenBuffers {
  columns: number;
  rows: number;
  offsetX: number;
  offsetY: number;
  cellWidth: number;
  cellHeight: number;
  centerY: number;
  focalLength: number;
  depths: Float32Array;
  glyphs: Uint8Array;
  materials: Uint8Array;
  shades: Uint8Array;
  opacities: Uint8Array;
}

let sharedPointCloud: PointCloud | null = null;

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function createGlyphAtlas(cellWidth: number, cellHeight: number, dpr: number): GlyphAtlas {
  const tileWidth = Math.max(1, Math.ceil(cellWidth * dpr));
  const tileHeight = Math.max(1, Math.ceil(cellHeight * dpr));
  const image = document.createElement('canvas');
  image.width = tileWidth * GLYPHS.length;
  image.height = tileHeight * PALETTE.length * SHADE_LEVELS;
  const atlasContext = image.getContext('2d');
  if (!atlasContext) throw new Error('Unable to initialize the Christmas tree glyph atlas.');

  const fontSize = Math.max(8, Math.floor(cellHeight * dpr * 0.82));
  atlasContext.font = `700 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace`;
  atlasContext.textAlign = 'center';
  atlasContext.textBaseline = 'middle';

  for (let material = 0; material < PALETTE.length; material++) {
    const [red, green, blue] = PALETTE[material];
    for (let shade = 0; shade < SHADE_LEVELS; shade++) {
      const factor = 0.47 + (shade / (SHADE_LEVELS - 1)) * 0.82;
      atlasContext.fillStyle = `rgb(${Math.round(red * factor)}, ${Math.round(green * factor)}, ${Math.round(blue * factor)})`;
      const row = (material * SHADE_LEVELS + shade) * tileHeight;
      for (let glyph = 0; glyph < GLYPHS.length; glyph++) {
        atlasContext.fillText(
          GLYPHS[glyph],
          glyph * tileWidth + tileWidth / 2,
          row + tileHeight / 2,
          tileWidth,
        );
      }
    }
  }

  const glows = PALETTE.map(([red, green, blue]) => {
    const sprite = document.createElement('canvas');
    sprite.width = 64;
    sprite.height = 64;
    const glowContext = sprite.getContext('2d');
    if (!glowContext) throw new Error('Unable to initialize the Christmas tree glow atlas.');
    const gradient = glowContext.createRadialGradient(32, 32, 1, 32, 32, 32);
    gradient.addColorStop(0, `rgba(${red}, ${green}, ${blue}, 0.46)`);
    gradient.addColorStop(0.24, `rgba(${red}, ${green}, ${blue}, 0.19)`);
    gradient.addColorStop(1, `rgba(${red}, ${green}, ${blue}, 0)`);
    glowContext.fillStyle = gradient;
    glowContext.fillRect(0, 0, 64, 64);
    return sprite;
  });

  return { image, tileWidth, tileHeight, glows };
}

function measureCell(fontSize: number) {
  const probe = document.createElement('canvas');
  const context = probe.getContext('2d');
  if (!context) throw new Error('Unable to measure the Christmas tree monospace font.');
  context.font = `700 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace`;
  return {
    width: Math.ceil(context.measureText('M').width),
    height: Math.ceil(fontSize * 1.34),
  };
}

export class AsciiTreeRenderer {
  private readonly canvas: HTMLCanvasElement;
  private readonly context: CanvasRenderingContext2D;
  private readonly cloud: PointCloud;
  private atlas: GlyphAtlas | null = null;
  private buffers: ScreenBuffers | null = null;
  private width = 0;
  private height = 0;
  private dpr = 1;
  private stride = 1;
  private readonly frameIntervals = new Float32Array(FRAME_SAMPLE_CAPACITY);
  private readonly frameTimestamps = new Float64Array(FRAME_SAMPLE_CAPACITY);
  private frameSampleCount = 0;
  private frameSampleCursor = 0;
  private lastFrameTimestamp = 0;
  private lastStatsTime = 0;
  private lastQualitySampleTime = 0;
  private lastFrameMs = 0;
  private averageFrameMs = 0;
  private slowWindows = 0;
  private fastWindows = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const context = canvas.getContext('2d', { alpha: true, desynchronized: true });
    if (!context) throw new Error('Unable to initialize the Christmas tree canvas.');
    this.context = context;
    this.cloud = sharedPointCloud ?? (sharedPointCloud = createChristmasTreePointCloud());
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    this.width = rect.width;
    this.height = rect.height;
    this.dpr = Math.min(window.devicePixelRatio || 1, rect.width < 500 ? 1.35 : 1.6);
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
    this.context.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    const fontSize = rect.width < 460 ? 10 : rect.width < 900 ? 11 : 12;
    const cell = measureCell(fontSize);
    const columns = Math.max(1, Math.floor(this.width / cell.width));
    const rows = Math.max(1, Math.floor(this.height / cell.height));
    const gridWidth = columns * cell.width;
    const gridHeight = rows * cell.height;
    const wideLayout = this.width >= 900;
    const scaleRatio = this.width >= 900 ? 0.34 : this.width < 500 ? 0.3 : 0.34;
    const widthRatio = this.width >= 900 ? 0.5 : 0.6;
    const worldScale = Math.min(
      this.height * scaleRatio / TREE_HEIGHT,
      this.width * widthRatio / 2.2,
    );

    this.buffers = {
      columns,
      rows,
      offsetX: (this.width - gridWidth) / 2,
      offsetY: (this.height - gridHeight) / 2,
      cellWidth: cell.width,
      cellHeight: cell.height,
      centerY: this.height * (wideLayout ? 0.72 : this.width < 500 ? 0.5 : 0.53),
      focalLength: worldScale * CAMERA_DISTANCE,
      depths: new Float32Array(columns * rows),
      glyphs: new Uint8Array(columns * rows),
      materials: new Uint8Array(columns * rows),
      shades: new Uint8Array(columns * rows),
      opacities: new Uint8Array(columns * rows),
    };
    this.atlas = createGlyphAtlas(cell.width, cell.height, this.dpr);
    this.stride = this.width < 900 ? 2 : 1;
    this.frameIntervals.fill(0);
    this.frameTimestamps.fill(0);
    this.frameSampleCount = 0;
    this.frameSampleCursor = 0;
    this.lastFrameTimestamp = 0;
    this.lastStatsTime = 0;
    this.lastQualitySampleTime = 0;
    this.lastFrameMs = 0;
    this.averageFrameMs = 0;
    this.slowWindows = 0;
    this.fastWindows = 0;
  }

  render(timestamp: number, seasonProgress: number, reducedMotion: boolean) {
    const buffers = this.buffers;
    const atlas = this.atlas;
    if (!buffers || !atlas || !this.width || !this.height) return;

    const frameStart = performance.now();
    this.recordFrameInterval(timestamp);
    const progress = clamp(seasonProgress, 0, 1);
    const time = reducedMotion ? 0 : timestamp / 1000;
    const rotation = reducedMotion ? 0 : (time * TAU) / 20;
    const cosRotation = Math.cos(rotation);
    const sinRotation = Math.sin(rotation);
    const cosPitch = Math.cos(CAMERA_PITCH);
    const sinPitch = Math.sin(CAMERA_PITCH);
    const centerX = this.width / 2;
    const centerY = buffers.centerY;
    const cloud = this.cloud;
    const { depths, glyphs, materials, shades, opacities } = buffers;
    depths.fill(Number.POSITIVE_INFINITY);
    glyphs.fill(255);
    const stride = this.stride;
    const sampleStride = stride > 1 ? stride : 1;

    for (let index = 0; index < cloud.count; index += sampleStride) {
      const kind = cloud.kinds[index];
      const decorative = kind >= TREE_KIND.garland;
      if (decorative && progress <= 0.004) continue;
      const pointOffset = index * 3;
      const x = cloud.positions[pointOffset];
      const y = cloud.positions[pointOffset + 1];
      const z = cloud.positions[pointOffset + 2];
      const rotatedX = x * cosRotation + z * sinRotation;
      const rotatedZ = z * cosRotation - x * sinRotation;
      const relativeY = y - TARGET_Y;
      const cameraY = relativeY * cosPitch - rotatedZ * sinPitch;
      const cameraZ = relativeY * sinPitch + rotatedZ * cosPitch;
      const depth = CAMERA_DISTANCE - cameraZ;
      if (depth <= 0.35) continue;

      const scale = buffers.focalLength / depth;
      const screenX = centerX + rotatedX * scale * HORIZONTAL_SCALE;
      const screenY = centerY - cameraY * scale;
      const column = Math.floor((screenX - buffers.offsetX) / buffers.cellWidth);
      const row = Math.floor((screenY - buffers.offsetY) / buffers.cellHeight);
      if (column < 0 || column >= buffers.columns || row < 0 || row >= buffers.rows) continue;
      const cell = row * buffers.columns + column;
      const depthBias = kind === TREE_KIND.garland ? 0.065
        : kind === TREE_KIND.ornament ? 0.085
          : kind === TREE_KIND.light ? 0.035
            : kind === TREE_KIND.star ? 0.38 + (cloud.gains[index] > 1.2 ? 0.02 : 0)
              : kind === TREE_KIND.trunk && y < 0.35 ? 0.1
                : 0;
      const surfaceDepth = depth - depthBias;
      if (surfaceDepth >= depths[cell]) continue;

      const nx = cloud.normals[pointOffset];
      const ny = cloud.normals[pointOffset + 1];
      const nz = cloud.normals[pointOffset + 2];
      const normalX = nx * cosRotation + nz * sinRotation;
      const normalZ = nz * cosRotation - nx * sinRotation;
      const normalY = ny * cosPitch - normalZ * sinPitch;
      const pitchedZ = ny * sinPitch + normalZ * cosPitch;
      const diffuse = Math.max(0, normalX * -0.42 + normalY * 0.73 + pitchedZ * 0.54);
      const rimBase = 1 - Math.min(1, Math.abs(pitchedZ));
      const rim = rimBase * rimBase * rimBase * 0.16;
      let brightness = 0.31 + diffuse * 0.62 + rim + (cloud.gains[index] - 0.8) * 0.24;

      if (kind === TREE_KIND.light) {
        const twinkle = 0.42 + 0.58 * (0.5 + 0.5 * Math.sin(time * 3.25 + cloud.phases[index]));
        brightness = 0.72 + twinkle * 0.48;
      } else if (kind === TREE_KIND.garland) {
        brightness = Math.max(0.76, brightness * 1.22) * (0.94 + 0.1 * Math.sin(time * 1.7 + cloud.phases[index]));
      } else if (kind === TREE_KIND.ornament) {
        brightness = Math.max(0.58, brightness) + Math.pow(diffuse, 8) * 0.62;
      } else if (kind === TREE_KIND.star) {
        brightness = Math.max(0.92, brightness + 0.19 + 0.05 * Math.sin(time * 1.3));
      } else if (kind === TREE_KIND.trunk) {
        brightness = Math.max(0.52, brightness);
      }
      brightness = clamp(brightness, 0.14, 1.24);

      depths[cell] = surfaceDepth;
      glyphs[cell] = kind === TREE_KIND.star
        ? GLYPHS.indexOf('★')
        : kind === TREE_KIND.garland
          ? GLYPHS.indexOf('=')
          : kind === TREE_KIND.trunk
            ? GLYPHS.indexOf('+')
            : Math.round(clamp(brightness, 0, 1) * (FOLIAGE_GLYPH_COUNT - 1));
      materials[cell] = cloud.materials[index];
      shades[cell] = Math.round(clamp(0.36 + brightness * 0.55, 0, 1) * (SHADE_LEVELS - 1));
      opacities[cell] = decorative ? Math.round(progress * 255) : 255;
    }

    this.context.clearRect(0, 0, this.width, this.height);
    for (let cell = 0; cell < glyphs.length; cell++) {
      const glyph = glyphs[cell];
      if (glyph === 255) continue;
      const column = cell % buffers.columns;
      const row = Math.floor(cell / buffers.columns);
      const material = materials[cell];
      const shade = shades[cell];
      const sourceX = glyph * atlas.tileWidth;
      const sourceY = (material * SHADE_LEVELS + shade) * atlas.tileHeight;
      this.context.globalAlpha = opacities[cell] / 255;
      this.context.drawImage(
        atlas.image,
        sourceX,
        sourceY,
        atlas.tileWidth,
        atlas.tileHeight,
        buffers.offsetX + column * buffers.cellWidth,
        buffers.offsetY + row * buffers.cellHeight,
        buffers.cellWidth,
        buffers.cellHeight,
      );
    }

    if (progress > 0.02) this.drawGlows(time, rotation, progress);
    this.context.globalAlpha = 1;
    this.context.globalCompositeOperation = 'source-over';

    this.lastFrameMs = performance.now() - frameStart;
    this.averageFrameMs = this.averageFrameMs
      ? this.averageFrameMs * 0.88 + this.lastFrameMs * 0.12
      : this.lastFrameMs;
    this.updateDiagnostics(timestamp, rotation);
  }

  private drawGlows(time: number, rotation: number, progress: number) {
    const buffers = this.buffers;
    const atlas = this.atlas;
    if (!buffers || !atlas) return;
    const cosRotation = Math.cos(rotation);
    const sinRotation = Math.sin(rotation);
    const cosPitch = Math.cos(CAMERA_PITCH);
    const sinPitch = Math.sin(CAMERA_PITCH);
    const cloud = this.cloud;

    this.context.globalCompositeOperation = 'screen';
    for (let index = 0; index < cloud.glowCount; index++) {
      const offset = index * 3;
      const x = cloud.glowPositions[offset];
      const y = cloud.glowPositions[offset + 1];
      const z = cloud.glowPositions[offset + 2];
      const star = index === cloud.glowCount - 1;
      const rotatedX = x * cosRotation + z * sinRotation;
      const rotatedZ = z * cosRotation - x * sinRotation;
      const relativeY = y - TARGET_Y;
      const cameraY = relativeY * cosPitch - rotatedZ * sinPitch;
      const cameraZ = relativeY * sinPitch + rotatedZ * cosPitch;
      const depth = CAMERA_DISTANCE - cameraZ;
      if (depth <= 0.35) continue;
      const scale = buffers.focalLength / depth;
      const screenX = this.width / 2 + rotatedX * scale * HORIZONTAL_SCALE;
      const screenY = buffers.centerY - cameraY * scale;
      const column = Math.floor((screenX - buffers.offsetX) / buffers.cellWidth);
      const row = Math.floor((screenY - buffers.offsetY) / buffers.cellHeight);
      if (column < 0 || column >= buffers.columns || row < 0 || row >= buffers.rows) continue;
      const cell = row * buffers.columns + column;
      if (depth - (star ? 0.38 : 0) > buffers.depths[cell] + 0.14) continue;

      const material = cloud.glowMaterials[index];
      const phase = cloud.glowPhases[index];
      const twinkle = 0.72 + 0.28 * Math.sin(time * 2.7 + phase);
      const starGlow = material === TREE_MATERIAL.gold && index === cloud.glowCount - 1;
      const size = starGlow ? 88 : material === TREE_MATERIAL.garland ? 36 : 48;
      this.context.globalAlpha = progress * (starGlow ? 0.34 + twinkle * 0.18 : 0.2 + twinkle * 0.14);
      this.context.drawImage(atlas.glows[material], screenX - size / 2, screenY - size / 2, size, size);
    }
  }

  private recordFrameInterval(timestamp: number) {
    if (this.lastFrameTimestamp > 0) {
      const interval = timestamp - this.lastFrameTimestamp;
      if (interval > 0 && interval < 1000) {
        this.frameIntervals[this.frameSampleCursor] = interval;
        this.frameTimestamps[this.frameSampleCursor] = timestamp;
        this.frameSampleCursor = (this.frameSampleCursor + 1) % FRAME_SAMPLE_CAPACITY;
        this.frameSampleCount = Math.min(this.frameSampleCount + 1, FRAME_SAMPLE_CAPACITY);
      }
    }
    this.lastFrameTimestamp = timestamp;
  }

  private getRollingFrameStats(timestamp: number) {
    let total = 0;
    const intervals: number[] = [];
    for (let index = 0; index < this.frameSampleCount; index++) {
      const age = timestamp - this.frameTimestamps[index];
      const interval = this.frameIntervals[index];
      if (age <= FRAME_SAMPLE_WINDOW_MS && interval > 0) {
        total += interval;
        intervals.push(interval);
      }
    }
    if (!intervals.length) return null;
    intervals.sort((left, right) => left - right);
    const averageMs = total / intervals.length;
    const p95Ms = intervals[Math.min(intervals.length - 1, Math.floor(intervals.length * 0.95))];
    return {
      averageFps: 1000 / averageMs,
      minimumFps: 1000 / p95Ms,
      p95Ms,
    };
  }

  private updateDiagnostics(timestamp: number, rotation: number) {
    if (timestamp - this.lastStatsTime < 1000) return;
    const stats = this.getRollingFrameStats(timestamp);
    if (!stats) return;

    const minimumStride = this.width < 500 ? 2 : this.width < 900 ? 2 : 1;
    const maximumStride = this.width < 500 ? 3 : this.width < 900 ? 4 : 5;
    if (timestamp - this.lastQualitySampleTime >= QUALITY_SAMPLE_INTERVAL_MS) {
      this.lastQualitySampleTime = timestamp;
      if (stats.averageFps < 29) {
        this.slowWindows++;
        this.fastWindows = 0;
      } else if (stats.averageFps > 38 && stats.p95Ms < 30) {
        this.fastWindows++;
        this.slowWindows = 0;
      } else {
        this.slowWindows = 0;
        this.fastWindows = 0;
      }
      if (this.slowWindows >= 2 && this.stride < maximumStride) {
        this.stride++;
        this.slowWindows = 0;
        this.fastWindows = 0;
      } else if (this.fastWindows >= 5 && this.stride > minimumStride) {
        this.stride--;
        this.fastWindows = 0;
        this.slowWindows = 0;
      }
    }

    this.canvas.dataset.treeFps = String(Math.round(stats.averageFps));
    this.canvas.dataset.treeP05Fps = String(Math.round(stats.minimumFps));
    this.canvas.dataset.treeP95FrameMs = stats.p95Ms.toFixed(1);
    this.canvas.dataset.treePoints = String(this.cloud.count);
    this.canvas.dataset.treeSamples = String(Math.ceil(this.cloud.count / this.stride));
    this.canvas.dataset.treeStride = String(this.stride);
    this.canvas.dataset.treeFrameMs = this.averageFrameMs.toFixed(1);
    this.canvas.dataset.treeRotation = `${Math.round((rotation / TAU) * 360) % 360}`;
    this.lastStatsTime = timestamp;
  }
}
