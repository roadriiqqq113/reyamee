import {
  createChristmasTreePointCloud,
  TREE_KIND,
  TREE_MATERIAL,
  type PointCloud,
} from './asciiTreeGeometry';

const CHARACTER_RAMP = ' .,:;irsXA253hMHGS#9B&@*+-|/\\★';
const STAR_GLYPH = CHARACTER_RAMP.length - 1;
const SHADE_STEPS = 32;
const CAMERA_RANGE = 5.8;
const CAMERA_TARGET_HEIGHT = 1.36;
const CAMERA_ELEVATION = 0.12;
const HORIZONTAL_RANGE = 2.75;
const VERTICAL_RANGE = 3.26;
const HORIZONTAL_SCALE = 1.18;
const HISTORY_LENGTH = 120;
const ROLLING_WINDOW_MS = 2200;
const PALETTE: readonly (readonly [number, number, number])[] = [
  [55, 162, 102],
  [102, 200, 146],
  [131, 170, 151],
  [123, 77, 44],
  [235, 43, 55],
  [225, 169, 66],
  [234, 239, 222],
  [134, 178, 210],
  [66, 101, 193],
  [255, 218, 130],
  [110, 128, 142],
  [202, 47, 64],
  [255, 211, 108],
];

interface Atlas {
  canvas: HTMLCanvasElement;
  cellWidth: number;
  cellHeight: number;
}

interface FrameGrid {
  columns: number;
  rows: number;
  cellWidth: number;
  cellHeight: number;
  focal: number;
  centerY: number;
  depth: Float32Array;
  glyph: Uint8Array;
  color: Uint8Array;
  shade: Uint8Array;
  alpha: Uint8Array;
  kind: Uint8Array;
  occupied: Uint32Array;
  occupiedCount: number;
}

let pointCloud: PointCloud | undefined;

function clamp(value: number, low = 0, high = 1) {
  return Math.max(low, Math.min(high, value));
}

function makeAtlas(cellWidth: number, cellHeight: number, dpr: number): Atlas {
  const tileWidth = Math.max(1, Math.ceil(cellWidth * dpr));
  const tileHeight = Math.max(1, Math.ceil(cellHeight * dpr));
  const canvas = document.createElement('canvas');
  canvas.width = tileWidth * CHARACTER_RAMP.length;
  canvas.height = tileHeight * PALETTE.length * SHADE_STEPS;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Unable to initialize the tree character atlas.');

  context.font = `700 ${Math.max(7, Math.round(tileHeight * 0.9))}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  for (let color = 0; color < PALETTE.length; color++) {
    const [red, green, blue] = PALETTE[color];
    for (let shade = 0; shade < SHADE_STEPS; shade++) {
      const brightness = (shade / (SHADE_STEPS - 1)) * 1.5;
      context.fillStyle = `rgb(${Math.min(255, Math.round(red * brightness))} ${Math.min(255, Math.round(green * brightness))} ${Math.min(255, Math.round(blue * brightness))})`;
      const y = (color * SHADE_STEPS + shade) * tileHeight + tileHeight / 2;
      for (let glyph = 1; glyph < CHARACTER_RAMP.length; glyph++) {
        context.fillText(CHARACTER_RAMP[glyph], glyph * tileWidth + tileWidth / 2, y);
      }
    }
  }
  return { canvas, cellWidth: tileWidth, cellHeight: tileHeight };
}

function measureCharacters(fontSize: number) {
  const probe = document.createElement('canvas');
  const context = probe.getContext('2d');
  if (!context) throw new Error('Unable to measure the tree character grid.');
  context.font = `700 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
  const metrics = context.measureText('M');
  return {
    width: Math.max(2, metrics.width),
    height: Math.max(fontSize * 0.92, metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent + 0.3),
  };
}

export class AsciiTreeRenderer {
  private readonly canvas: HTMLCanvasElement;
  private readonly context: CanvasRenderingContext2D;
  private readonly cloud: PointCloud;
  private atlas: Atlas | null = null;
  private grid: FrameGrid | null = null;
  private renderIndices = new Uint32Array(0);
  private renderCount = 0;
  private width = 0;
  private height = 0;
  private pixelRatio = 1;
  private stride = 2;
  private readonly frameTimes = new Float32Array(HISTORY_LENGTH);
  private readonly frameAt = new Float64Array(HISTORY_LENGTH);
  private historyCount = 0;
  private historyCursor = 0;
  private previousFrame = 0;
  private lastReport = 0;
  private lastQualityCheck = 0;
  private slowChecks = 0;
  private fastChecks = 0;
  private averageRenderTime = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const context = canvas.getContext('2d', { alpha: true, desynchronized: true });
    if (!context) throw new Error('Unable to initialize the transparent tree canvas.');
    this.context = context;
    this.cloud = pointCloud ?? (pointCloud = createChristmasTreePointCloud());
  }

  resize() {
    const bounds = this.canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    this.width = bounds.width;
    this.height = bounds.height;
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, bounds.width < 500 ? 1.35 : 1.6);
    this.canvas.width = Math.round(this.width * this.pixelRatio);
    this.canvas.height = Math.round(this.height * this.pixelRatio);
    this.context.setTransform(this.pixelRatio, 0, 0, this.pixelRatio, 0, 0);
    this.context.imageSmoothingEnabled = false;

    const fontSize = bounds.width < 500 ? 6 : bounds.width < 900 ? 5.6 : 6;
    const cell = measureCharacters(fontSize);
    const columns = Math.ceil(this.width / cell.width);
    const rows = Math.ceil(this.height / cell.height);
    const narrowTablet = bounds.width >= 500 && bounds.width < 900;
    const zoom = narrowTablet || bounds.width >= 900 ? 0.36 : 0.41;
    const focal = Math.min(this.width / HORIZONTAL_RANGE, this.height / VERTICAL_RANGE) * CAMERA_RANGE * zoom;
    const centerY = this.height * (bounds.width >= 900 ? 0.62 : narrowTablet ? 0.47 : 0.48);
    this.grid = {
      columns,
      rows,
      cellWidth: cell.width,
      cellHeight: cell.height,
      focal,
      centerY,
      depth: new Float32Array(columns * rows),
      glyph: new Uint8Array(columns * rows),
      color: new Uint8Array(columns * rows),
      shade: new Uint8Array(columns * rows),
      alpha: new Uint8Array(columns * rows),
      kind: new Uint8Array(columns * rows),
      occupied: new Uint32Array(columns * rows),
      occupiedCount: 0,
    };
    this.atlas = makeAtlas(cell.width, cell.height, this.pixelRatio);
    this.stride = bounds.width < 900 ? 2 : 4;
    this.rebuildRenderIndices();
    this.historyCount = 0;
    this.historyCursor = 0;
    this.previousFrame = 0;
    this.lastReport = 0;
    this.lastQualityCheck = 0;
    this.slowChecks = 0;
    this.fastChecks = 0;
  }

  render(timestamp: number, seasonProgress: number, reducedMotion: boolean) {
    const grid = this.grid;
    const atlas = this.atlas;
    if (!grid || !atlas || !this.width || !this.height) return;

    const renderStart = performance.now();
    this.collectFrame(timestamp);
    const time = reducedMotion ? 0 : timestamp / 1000;
    const angle = reducedMotion ? 0 : time * (Math.PI / 10);
    const cosine = Math.cos(angle);
    const sine = Math.sin(angle);
    const pitchCosine = Math.cos(CAMERA_ELEVATION);
    const pitchSine = Math.sin(CAMERA_ELEVATION);
    const seasonalAlpha = Math.round(clamp(seasonProgress) * 255);
    const buffers = grid;
    buffers.depth.fill(Number.POSITIVE_INFINITY);
    buffers.glyph.fill(0);
    buffers.kind.fill(255);
    buffers.occupiedCount = 0;
    const { cloud } = this;
    for (let selectedIndex = 0; selectedIndex < this.renderCount; selectedIndex++) {
      const index = this.renderIndices[selectedIndex];
      const kind = cloud.kinds[index];
      if (kind >= TREE_KIND.bauble && seasonalAlpha === 0) continue;

      const offset = index * 3;
      const x = cloud.positions[offset];
      const y = cloud.positions[offset + 1];
      const z = cloud.positions[offset + 2];
      const fixed = kind === TREE_KIND.ground;
      const rotatedX = fixed ? x : x * cosine + z * sine;
      const rotatedZ = fixed ? z : z * cosine - x * sine;
      const vertical = y - CAMERA_TARGET_HEIGHT;
      const cameraY = vertical * pitchCosine - rotatedZ * pitchSine;
      const cameraZ = vertical * pitchSine + rotatedZ * pitchCosine;
      const depth = CAMERA_RANGE - cameraZ;
      if (depth <= 0.2) continue;
      const scale = buffers.focal / depth;
      const screenX = this.width / 2 + rotatedX * scale * HORIZONTAL_SCALE;
      const screenY = buffers.centerY - cameraY * scale;
      const column = Math.floor(screenX / buffers.cellWidth);
      const row = Math.floor(screenY / buffers.cellHeight);
      if (column < 0 || column >= buffers.columns || row < 0 || row >= buffers.rows) continue;
      const cell = row * buffers.columns + column;
      const bias = kind === TREE_KIND.star ? 0.16
        : kind === TREE_KIND.light ? 0.035
          : kind === TREE_KIND.bauble ? 0.055
            : kind === TREE_KIND.garland ? 0.025
              : 0;
      if (depth - bias >= buffers.depth[cell]) continue;
      if (!buffers.glyph[cell]) buffers.occupied[buffers.occupiedCount++] = cell;

      const normalX = cloud.normals[offset];
      const normalY = cloud.normals[offset + 1];
      const normalZ = cloud.normals[offset + 2];
      const turnedNormalX = fixed ? normalX : normalX * cosine + normalZ * sine;
      const turnedNormalZ = fixed ? normalZ : normalZ * cosine - normalX * sine;
      const litNormalY = normalY * pitchCosine - turnedNormalZ * pitchSine;
      const litNormalZ = normalY * pitchSine + turnedNormalZ * pitchCosine;
      const diffuse = Math.max(0, turnedNormalX * -0.42 + litNormalY * 0.72 + litNormalZ * 0.55);
      let brightness = (0.64 + diffuse * 0.7) * cloud.gains[index];
      let glyph = 0;

      if (kind === TREE_KIND.light) {
        brightness = 0.92 + 0.26 * Math.sin(time * 1.7 + cloud.phases[index]);
        glyph = CHARACTER_RAMP.indexOf('*');
      } else if (kind === TREE_KIND.star) {
        brightness = 1.22 + 0.12 * Math.sin(time * 1.4);
        glyph = STAR_GLYPH;
      } else if (kind === TREE_KIND.garland || kind === TREE_KIND.ribbon) {
        brightness = Math.max(0.9, brightness * 1.16);
        glyph = CHARACTER_RAMP.indexOf('#');
      } else if (kind === TREE_KIND.ground) {
        brightness *= 1.1;
        glyph = cloud.gains[index] > 0.7 ? CHARACTER_RAMP.indexOf('.') : CHARACTER_RAMP.indexOf(',');
      } else if (kind === TREE_KIND.snow) {
        glyph = CHARACTER_RAMP.indexOf(':');
      } else if (kind === TREE_KIND.bauble || kind === TREE_KIND.gift) {
        brightness += Math.pow(diffuse, 8) * 0.7;
        glyph = CHARACTER_RAMP.indexOf(kind === TREE_KIND.bauble ? '&' : 'H');
      } else if (kind === TREE_KIND.trunk) {
        glyph = CHARACTER_RAMP.indexOf('i');
      } else {
        glyph = 2 + Math.round(clamp(brightness * 0.65 + cloud.gains[index] * 0.035) * 15);
      }
      const attenuation = clamp(1.1 - (depth - 4.5) * 0.065, 0.65, 1.1);
      brightness = clamp(brightness * attenuation, 0, 1.5);
      buffers.depth[cell] = depth - bias;
      buffers.color[cell] = cloud.materials[index];
      buffers.shade[cell] = Math.max(1, Math.min(SHADE_STEPS - 1, Math.round((brightness / 1.5) * (SHADE_STEPS - 1))));
      buffers.glyph[cell] = Math.max(1, Math.min(CHARACTER_RAMP.length - 1, glyph));
      buffers.alpha[cell] = kind >= TREE_KIND.bauble ? seasonalAlpha : 255;
      buffers.kind[cell] = kind;
    }

    this.addCharacterHalos(seasonalAlpha);
    this.context.clearRect(0, 0, this.width, this.height);
    const tileWidth = atlas.cellWidth;
    const tileHeight = atlas.cellHeight;
    for (let occupiedIndex = 0; occupiedIndex < buffers.occupiedCount; occupiedIndex++) {
      const cell = buffers.occupied[occupiedIndex];
      const glyph = buffers.glyph[cell];
      const row = Math.floor(cell / buffers.columns);
      const column = cell - row * buffers.columns;
      const color = buffers.color[cell];
      const shade = buffers.shade[cell];
      this.context.globalAlpha = buffers.alpha[cell] / 255;
      this.context.drawImage(
        atlas.canvas,
        glyph * tileWidth,
        (color * SHADE_STEPS + shade) * tileHeight,
        tileWidth,
        tileHeight,
        column * buffers.cellWidth,
        row * buffers.cellHeight,
        buffers.cellWidth,
        buffers.cellHeight,
      );
    }
    this.context.globalAlpha = 1;
    const elapsed = performance.now() - renderStart;
    this.averageRenderTime = this.averageRenderTime
      ? this.averageRenderTime * 0.88 + elapsed * 0.12
      : elapsed;
    this.reportPerformance(timestamp, angle);
  }

  private addCharacterHalos(seasonalAlpha: number) {
    const grid = this.grid;
    if (!grid) return;
    for (let index = 0; index < grid.occupiedCount; index++) {
      const cell = grid.occupied[index];
      const kind = grid.kind[cell];
      if ((kind !== TREE_KIND.light && kind !== TREE_KIND.star) || grid.shade[cell] < 12) continue;
      const row = Math.floor(cell / grid.columns);
      const column = cell - row * grid.columns;
      if (row < 1 || row >= grid.rows - 1 || column < 1 || column >= grid.columns - 1) continue;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy) continue;
          const neighbor = cell + dy * grid.columns + dx;
          if (grid.depth[neighbor] <= grid.depth[cell] + 0.035 || grid.glyph[neighbor]) continue;
          grid.occupied[grid.occupiedCount++] = neighbor;
          grid.depth[neighbor] = grid.depth[cell] + 0.04;
          grid.glyph[neighbor] = CHARACTER_RAMP.indexOf(Math.abs(dx) + Math.abs(dy) === 1 ? ':' : '.');
          grid.color[neighbor] = TREE_MATERIAL.halo;
          grid.shade[neighbor] = kind === TREE_KIND.star ? 11 : 7;
          grid.alpha[neighbor] = seasonalAlpha;
          grid.kind[neighbor] = 12;
        }
      }
    }
  }

  private rebuildRenderIndices() {
    const { cloud } = this;
    const selected = new Uint32Array(cloud.count);
    let count = 0;
    for (let index = 0; index < cloud.count; index++) {
      const kind = cloud.kinds[index];
      if ((kind === TREE_KIND.foliage || kind === TREE_KIND.snow) && index % this.stride !== 0) continue;
      selected[count++] = index;
    }
    this.renderIndices = selected.slice(0, count);
    this.renderCount = count;
  }

  private collectFrame(timestamp: number) {
    if (this.previousFrame > 0) {
      const interval = timestamp - this.previousFrame;
      if (interval > 0 && interval < 1000) {
        this.frameTimes[this.historyCursor] = interval;
        this.frameAt[this.historyCursor] = timestamp;
        this.historyCursor = (this.historyCursor + 1) % HISTORY_LENGTH;
        this.historyCount = Math.min(this.historyCount + 1, HISTORY_LENGTH);
      }
    }
    this.previousFrame = timestamp;
  }

  private reportPerformance(timestamp: number, angle: number) {
    if (timestamp - this.lastReport < 1000) return;
    let intervalSum = 0;
    let intervalCount = 0;
    const samples: number[] = [];
    for (let index = 0; index < this.historyCount; index++) {
      const interval = this.frameTimes[index];
      if (timestamp - this.frameAt[index] <= ROLLING_WINDOW_MS && interval > 0) {
        intervalSum += interval;
        samples.push(interval);
        intervalCount++;
      }
    }
    if (!intervalCount) return;
    samples.sort((left, right) => left - right);
    const averageFps = 1000 / (intervalSum / intervalCount);
    const p95FrameMs = samples[Math.min(samples.length - 1, Math.floor(samples.length * 0.95))];

    if (timestamp - this.lastQualityCheck >= 1800) {
      this.lastQualityCheck = timestamp;
      if (averageFps < 29) {
        this.slowChecks++;
        this.fastChecks = 0;
      } else if (averageFps > 38 && p95FrameMs < 30) {
        this.fastChecks++;
        this.slowChecks = 0;
      } else {
        this.fastChecks = 0;
        this.slowChecks = 0;
      }
      if (this.slowChecks >= 2 && this.stride < 8) {
        this.stride++;
        this.slowChecks = 0;
        this.rebuildRenderIndices();
      } else if (this.fastChecks >= 5 && this.stride > 2) {
        this.stride--;
        this.fastChecks = 0;
        this.rebuildRenderIndices();
      }
    }

    this.canvas.dataset.treeFps = averageFps.toFixed(1);
    this.canvas.dataset.treePoints = String(this.cloud.count);
    this.canvas.dataset.treeSamples = String(this.renderCount);
    this.canvas.dataset.treeStride = String(this.stride);
    this.canvas.dataset.treeP95FrameMs = p95FrameMs.toFixed(1);
    this.canvas.dataset.treeFrameMs = this.averageRenderTime.toFixed(2);
    this.canvas.dataset.treeRotation = `${Math.round((angle / (Math.PI * 2)) * 360) % 360}`;
    this.lastReport = timestamp;
  }
}
