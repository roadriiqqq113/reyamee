# 09 - Asset and Dependency Inventory

## Active external dependencies

| Package | Role |
|---|---|
| React 18.3 / React DOM | UI rendering |
| Vite 7.3 | build/dev server |
| Tailwind 3.4 + PostCSS/Autoprefixer | styling utilities |
| Three 0.160 / @react-three/fiber 8.17 / Drei 9.114 | live R3F tree scene |
| GSAP 3.15 | route and seasonal progress |
| lucide-react 0.446 | icons |
| html2canvas-pro 2.6.9 | PNG/PDF card capture |
| jspdf 4.2.1 | PDF export |
| @supabase/supabase-js 2.57 | installed but not imported/used |

## External browser resources

Google Fonts URL in `index.html` loads Amiri, Tajawal and Fraunces. In an isolated/no-network runtime these fonts fail and fallback serif/sans-serif is used.

`Environment preset="apartment"` loads an external HDR from a raw.githack Drei asset URL. Source/runtime testing showed a DNS/load failure, so the environment portion and whole `HeroScene` error boundary behavior could prevent scene rendering in an offline environment.

## Active model assets

None of the 3D model assets are active. `public/models/spruce-tree.glb` is present but unused.

## Audio assets

| Path | Size | Active use | Track title |
|---|---:|---|---|
| `public/audio/christmas/silent-night.mp3` | 5,463,405 bytes | first track | ليلة صامتة — بيانو |
| `public/audio/christmas/o-christmas-tree.mp3` | 4,147,245 bytes | second track | شجرة الكريسماس — أوركسترالية |
| `public/audio/christmas/carol-of-the-bells.mp3` | 2,545,965 bytes | third track | أجراس الكريسماس |

All are embedded MP3 sources, loaded by HTMLAudioElement. The player preload is `auto`, volume default 0.5, and mute state starts false.

The attribution states all tracks are permissively licensed SheetSound recordings and all melodies are public domain. It also documents the unused GLB source.

## Icons and images

There are no repository PNG/JPG/WebP/AVIF/SVG asset files. The favicon is an inline data SVG in `index.html`. Icons are inline SVG or Lucide components.

## 3D model asset

| Property | Evidence |
|---|---|
| Path | `public/models/spruce-tree.glb` |
| Size | 904,008 bytes |
| Format | glTF 2.0 binary |
| Generator | Khronos glTF Blender I/O 5.2.39 |
| Mesh | `spruce-tree_body`, 10,777 vertices |
| Indices | 42,744 |
| Triangles | 14,248 |
| Dimensions | 3.485 × 3.485 × 7.790 scene units |
| Texture names | normal, base color, metallic/roughness |
| Embedded images | JPEG |
| Animations | none |
| License | CC0-1.0, source Grab3D |

## Legacy/development assets

- `src/three/AtelierScene.tsx`: unused legacy 3D composition.
- `src/three/treeProfile.ts`: unused derived 32-point model profile.
- `.bolt/config.json`, `.bolt/memory.md`, `.bolt/prompt`: Bolt template/developer metadata, not runtime assets.
