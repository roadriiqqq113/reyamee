# 12 - Evidence and Unknowns

## Evidence labels

- **VERIFIED**: established directly by source or successful command.
- **MEASURED**: obtained from file metadata or runtime/viewport measurement.
- **INFERRED**: a reasonable interpretation supported by source.
- **RECOMMENDED**: proposed recreation advice, not existing behavior.
- **UNKNOWN**: cannot be established from repository evidence.
- **APPROXIMATE**: intentionally approximate.

## Verified

- Vite/React/TypeScript entry and route implementation.
- All active section and component relationships.
- Exact default and Christmas CSS variables.
- Exact seasonal progress implementation and 1.7 s duration.
- Exact procedural tree geometry and 18-level seed `4242`.
- Exact hero camera, lights and DPR.
- Exact audio names and public paths.
- Exact GLB metadata and file statistics.
- The GLB is not referenced by active source.
- The build succeeds.
- Typecheck succeeds.
- Lint has one Fast Refresh warning and no errors.
- npm reports 18 dependency vulnerabilities after `npm ci`; this is not an application behavior finding.

## Measured

- Source total: 3,972 lines across 23 `src` files.
- GLB: 904,008 bytes.
- MP3 sizes recorded in the asset inventory.
- Hero viewport scene: top `14vh`, height `64vh`.
- Desktop/reference breakpoints source-defined rather than runtime-measured.

## Runtime unknown

The app was opened at 1440×900, but external DNS failed:

- Google Fonts returned `ERR_NAME_NOT_RESOLVED`.
- The former Drei apartment HDR dependency was removed; the live hero no longer requires it.
- The resulting `EnvironmentCube`/Canvas error boundary left the visible screenshot blank.

Therefore the following runtime observations are **UNVERIFIED**:

- exact rendered tree appearance on desktop,
- exact rendered fallback if fonts load,
- mobile screenshots at 390×844,
- tablet screenshots at 768×1024,
- actual visual overlap of hero/index,
- actual WebGL appearance,
- actual HDR-dependent shading.

## Inferred

- The `.bolt/memory.md` model/scene description is stale or from a different implementation stage, because active code wraps the procedural `ChristmasTree` and no GLB loader is present.
- The original author intended a different full-3D concept but replaced it with the hero-only procedural scene.

## Unknown

- Original runtime 3D visual quality outside source.
- MP3 durations because ffprobe is unavailable.
- Exact texture dimensions inside GLB were metadata-recorded as 2048 px.
- Whether the model's embedded PBR images are actually 2048×2048 or 2048 px on at least one axis, despite the extra metadata.
- Whether Supabase has any hidden runtime configuration; no active import or environment use was found.

## Recommended recreation priorities

1. Preserve Arabic copy and RTL.
2. Implement exact procedural tree and scene.
3. Implement seasonal and route state transitions.
4. Reproduce all 8 section compositions.
5. Make external fonts/HDR gracefully degrade.
6. Preserve audio and export behavior.
