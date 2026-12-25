# 11 - Technical Reconstruction Guide

## Recommended stack

Use React + TypeScript + Tailwind or an equivalent component/CSS stack. The receiving tool may choose a framework only if it can reproduce:

- hash routes,
- a global seasonal context,
- GSAP progress and curtain,
- IntersectionObserver reveals,
- React Three Fiber/WebGL or an equivalent 3D implementation,
- local canvas and PDF export,
- HTMLAudio playback.

Three.js/WebGL is necessary for the central model if fidelity is required. Do not replace it with a CSS/2D cone.

## Application root

Set Arabic as document language and RTL. Mount a provider and shell. Initialize route from hash, maintain an in-memory route state, and listen to hash changes.

## Seasonal state

Implement:

```text
SeasonState = off | entering | on | exiting

toggle:
  target = progress < .5 ? 1 : 0
  kill active tween
  set entering/exiting
  set DOM theme to christmas/default immediately
  tween progress 1.7 seconds power2.inOut
  update React progress and --season-progress each frame
  normalize state/theme at completion
```

Do not derive reversibility solely from boolean state; use numeric progress.

## Theme

Set `document.documentElement.dataset.theme = 'christmas'` or `default`. Keep the two exact palettes in CSS variables.

## 3D

Recreate the procedural tree from `src/three/ChristmasTree.tsx`. Use 18 levels and the exact profile formula, radial branch layout, twigs, detail-2 icosahedron foliage clusters, snow clusters, 26 ornaments, 22 lights, central leader and garland.

Preserve the turntable, camera, lighting and contact shadow. Add a local fallback for remote HDR; do not allow HDR/network failure to unmount the Canvas.

## Animations

Use GSAP for route curtain and seasonal progress. Use IntersectionObserver/CSS for reveal. Use CSS for envelopes and 2D snowfall. Use R3F useFrame for turntable, particles and emissive ornaments.

## Navigation

Implement all 8 route views, with dedication being index route. Keep browser back/forward through hashes.

## Assets

Copy original MP3 files into public audio paths and preserve track names. Copy the GLB if integrating optional model support, but do not pretend it is active. No separate images are required.

## Export

Capturing card HTML with html2canvas at scale 3 is directly reproducible. PDF card export is A5, 105 mm wide, centered.

## Accessibility

- `aria-live="polite"` on route main.
- Fixed controls have labels.
- Toggle has `aria-pressed` and busy.
- Drawer and modal use dialog semantics.
- Escape closes modal.
- Backdrop close and scroll-close behavior.
- Form textarea and range have labels/placeholders.
- Reduced-motion is respected for reveal, CSS and route overlay.

## Error handling

Music failures show a local Arabic unavailable state and retry once. The 3D scene must have a fallback or resilient external Environment loader. A broken external font/CDN should not hide DOM content. The app should not call any backend or leak reply text.
