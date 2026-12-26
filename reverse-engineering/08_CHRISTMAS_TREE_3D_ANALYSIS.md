# 08 - Christmas Tree 3D Analysis

## Verified implementation

The live hero uses `src/three/ChristmasTree.tsx`, wrapped by `src/three/SpruceTree.tsx`. It is procedural and does not load `public/models/spruce-tree.glb`. The GLB and `treeProfile.ts` are unused.

## Global dimensions

- Base tree height constant: `2.69`.
- Trunk vertical position: center y `0.20`, height `0.46`, radius bottom `0.13`, top `0.095`.
- Foliage starts y `0.34`; foliage top y `2.36`; topper y `2.765`.
- The scene wraps the tree in a scale factor `height / 2.69`; horizontal scale defaults 1.
- The scene group is shifted y `-0.98`; the turntable starts around the scene origin.

## Profile

`radiusAt(t)`:

```text
envelope(t) = pow(max(0, 1-t), 0.64) * 0.9 + 0.075
radiusAt(t) = 0.95 * envelope(clamp(t,0,1))
```

Eighteen levels run from y `0.34` to y `2.36`. Each level creates `round(14 - t*9)` branches, with minimum 5. At base t=0, count=14; near tip t=1, count=5. Branch length is radius × (0.70-0.98), with alternating 1.06/0.92 multipliers.

At base branch radius is `0.026 + (1-t)*0.016`; tip branches taper. Twigs use 0.009-0.016 radius. Branch segments are 7-sided cylinders, so the model has stylized, low-faceted geometry.

## Branch construction

Each radial branch uses:

1. Start from `(0,y,0)` with ±0.0125 y jitter.
2. Direction in horizontal XZ with a level phase and angle jitter.
3. Mid at 48% distance plus a 6-13% downward bend.
4. End at full distance plus a 13-23% downward bend.
5. Split into two cylinder segments from start→mid and mid→end.
6. Add two secondary twigs on each branch.
7. Add three icosahedron foliage clusters along each branch.
8. Every eighth anchor and every second branch-end are used for decorations/lights.

Cluster geometry is a smoother subdivided icosahedron (`IcosahedronGeometry(1,2)`) scaled 0.11-0.16 × 0.065-0.09 × 0.11-0.16 near twigs, with additional variation by branch. Clusters use smooth shading and MeshStandard roughness `0.76`.

## Tree colors

Instanced branch and foliage materials use vertex colors:

- Dark `#0C3224`
- Forest `#124A32`
- Green `#1D6845`
- Light `#32825A`
- Snow `#DCE9DF`

Branch roughness is `0.88`; foliage roughness `0.84`.

Snow clusters appear only levels >5 or >7 and are flat ellipsoids:

- Twigs: scale `[0.075,0.018,0.042]`.
- Mid branches: scale `[0.09,0.02,0.05]`.

## Decorative elements

- Garland: Catmull-Rom tube with 120 samples/150 segments, 3.25 turns, radius 1.035× profile, crimson `#B52935`, roughness `0.42`, metalness `0.18`, tube radius `0.018`.
- Top star: five-sided cylinder, gold metalness `0.75-0.80`, roughness `0.20-0.25`, emissive `#C7A45B/#E5CD91`.
- 26 ornaments selected from 16 kinds; 22 lights sampled from branch anchors.
- All ornaments are procedural primitives from `ornaments.tsx`.
- Ornament kinds: red/gold/ivory bauble, bell, snowflake, candy cane, gift, envelope, stocking, holly, gingerbread, pinecone, reindeer, penguin, cocoa cup, miniature house, star.

The ornament set is not attached in a saved/seeded external model. Deterministic seed `4242` controls data construction.

## Seasonal 3D material behavior

At every frame, `seasonalRef`:

- y offset `(1-progress)*0.18`.
- scale `0.97 + progress*0.03`.
- Traverses every seasonal mesh and sets transparent true, opacity=progress, and depthWrite=progress>0.5.

Because this only applies seasonal group opacity, base foliage, trunk, and branches remain visible. The entire decorations/starp group is partially revealed and raised 0.18 world units in off state.

## Camera and lighting

From `HeroScene.tsx`:

- R3F Canvas dpr `[1,1.6]`.
- Camera position `[0,1.2,5.8]`, FOV 42°, looks at `[0,0.38,0]`.
- Ambient: ivory warm, intensity interpolated from `0.62` toward `0.55` by season progress.
- Key directional: position `[2.6,4.2,2.6]`, intensity interpolated from `1.18` toward `1.30`, `#FFE3B8`, 1024² shadow map.
- Fill points: `[-2.4,1.7,1.9]` and `[2.1,0.9,2.2]`, with progress-dependent gold intensities.
- Contact shadow: position y `.004`, opacity .32, scale 4.6, blur 2.2, far 1.5.
- External environment removed; the scene uses SRGB output and ACES tone mapping (`exposure=1.05`) without an HDR dependency.
- Snow points: 95, size .024, ivory, opacity `.38 + intensity*.30`, depthWrite false.

## Live turntable

The tree group uses elapsed time × `0.12` radians/s around Y. No mouse orbit controls are configured. The scene is pointer-transparent because its wrapper sets `pointer-events-none`.

## GLB model evidence

The stored GLB is valid glTF 2.0, 904,008 bytes, with 10,777 vertices and 42,744 indices (14,248 triangles), one PBR mesh, normal/base-color/metallic-roughness 2048 px JPEG textures, dimensions 3.485 × 3.485 × 7.790 scene units, trunk base at origin. It contains no animation clips. It has license/source metadata and can be used as an original asset, but it is not currently used by active code.
