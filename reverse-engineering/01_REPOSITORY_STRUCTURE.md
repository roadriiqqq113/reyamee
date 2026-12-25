# 01 - Repository Structure

## Classification legend

- **Active**: reachable from `src/main.tsx` or imported by an active module.
- **Active asset**: referenced by active code or the browser.
- **Legacy/unused**: exists in the repository but is not in the active import graph.
- **Development-only**: tooling or template metadata.
- **Unknown**: exists and is relevant, but runtime use could not be confirmed.

## Top-level structure

| Path | Classification | Responsibility |
|---|---|---|
| `index.html` | Active application shell | Arabic RTL document, metadata, external Google Fonts, root mount |
| `package.json` | Active dependency/config | Vite/React/Three/GSAP dependencies and scripts |
| `package-lock.json` | Active dependency lock | Exact npm dependency resolution |
| `vite.config.ts` | Active build config | React plugin and `@` alias |
| `tailwind.config.js` | Active styling config | Custom fonts and brand colors |
| `postcss.config.js` | Active build config | Tailwind and Autoprefixer |
| `eslint.config.js` | Development utility | ESLint configuration |
| `tsconfig*.json` | Development/config | Strict TypeScript build settings |
| `src/` | Active application | React application and live assets |
| `public/audio/christmas/` | Active asset/dependency | Three bundled MP3 carols |
| `public/models/spruce-tree.glb` | Legacy/unused in active graph | Grab3D CC0 spruce model |
| `.bolt/` | Development-only/template metadata | Bolt template and project memory; not runtime code |

## Source inventory

| Path | Classification | Role |
|---|---|---|
| `src/main.tsx` | Active | React root and global stylesheet |
| `src/App.tsx` | Active | Christmas provider, hash routing, route curtain, global controls |
| `src/content.ts` | Active | Every section title and substantive Arabic text |
| `src/index.css` | Active | Tailwind directives, variables, primitives, reveal and envelope CSS |
| `src/lib/christmas.tsx` | Active | Seasonal state, GSAP progress, DOM theme attribute |
| `src/lib/anim.ts` | Active | Intersection reveal and GSAP entrance animation hooks |
| `src/components/ChristmasToggle.tsx` | Active | Fixed seasonal toggle |
| `src/components/MusicPlayer.tsx` | Active | Collapsible Christmas-only audio player |
| `src/components/Nav.tsx` | Active | Back button and slide-in section drawer |
| `src/components/SectionHeader.tsx` | Active | Shared editorial section header and next button |
| `src/components/KeepsakeCard.tsx` | Active | Keepsake export cards and PNG/PDF generation |
| `src/components/LetterUI.tsx` | Active | Letter modal and reusable envelope |
| `src/sections/Dedication.tsx` | Active | Entry/index page and 2D/3D hero |
| `src/sections/PersonSection.tsx` | Active | Section 02 |
| `src/sections/BecauseSection.tsx` | Active | Section 03 |
| `src/sections/LettersSection.tsx` | Active | Section 04 |
| `src/sections/OpenWhenSection.tsx` | Active | Section 05 |
| `src/sections/AheadSection.tsx` | Active | Section 06 |
| `src/sections/KeepsakesSection.tsx` | Active | Section 07 |
| `src/sections/MainLetterSection.tsx` | Active | Section 08 |
| `src/three/HeroScene.tsx` | Active | Lazy-loaded R3F hero Canvas |
| `src/three/ChristmasTree.tsx` | Active | Procedural tree implementation |
| `src/three/SpruceTree.tsx` | Active alias | Wraps `ChristmasTree` |
| `src/three/ornaments.tsx` | Active | Procedural ornament components |
| `src/three/treeProfile.ts` | Unknown/legacy | Extracted profile from the GLB, not imported |
| `src/three/AtelierScene.tsx` | Legacy/unused | Former full 3D desk/scene; no importers |

## Coverage

The complete repository file inventory was inspected. Active import reachability was traced from `src/main.tsx`; `AtelierScene.tsx`, `treeProfile.ts`, and `public/models/spruce-tree.glb` are not reachable by the active application.
