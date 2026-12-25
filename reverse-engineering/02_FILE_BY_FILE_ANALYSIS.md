# 02 - File-by-File Analysis

## Entry and routing

- `src/main.tsx`: creates the React root, wraps the app in `StrictMode`, and imports `src/index.css`.
- `src/App.tsx`: mounts `ChristmasProvider`; stores `current` in React state initialized from `window.location.hash`; listens to `hashchange`; renders the dedication or the matching section component.
- Valid routes are `#person`, `#because`, `#letters`, `#openwhen`, `#ahead`, `#keepsakes`, `#mainletter`; no hash means dedication. Unknown hashes fall back to dedication.
- Navigation uses an emerald GSAP curtain: 0.45 s fade in, state/hash change and instant scroll to top, 0.15 s delay, 0.45 s fade out. Reduced motion uses 0.01 s.

## State and content

- `src/content.ts` contains all visible Arabic copy, section metadata, qualities, letters, open-when letters, wishes, keepsakes, and main letter. It is the only central content source.
- `src/lib/christmas.tsx` owns `off | entering | on | exiting`, boolean-derived `christmas`, numeric progress, and an interruptible GSAP tween to 0 or 1 over 1.7 s.
- Progress is written to `--season-progress` and to React state on every GSAP update.
- The DOM data attribute is set immediately to `christmas` on an entering tween and to `default` on an exiting tween, then normalized at completion.

## Components

| File | Inputs/state | Behavior |
|---|---|---|
| `ChristmasToggle.tsx` | context state; no props | Calls context toggle, exposes `aria-pressed`/busy |
| `MusicPlayer.tsx` | context `christmas` | Three-track HTMLAudio playlist, expand/collapse, play/pause, next/prev, mute, volume |
| `Nav.tsx` | current route and navigate callback | Fixed back button and right-side-mounted drawer |
| `SectionHeader.tsx` | num/en/title/intro/onNavigate/variant | Editorial header, return button, ornaments, next-button primitive |
| `KeepsakeCard.tsx` | Keepsake object | html2canvas 3x export, PNG/PDF download |
| `LetterUI.tsx` | open/accent/content | Modal scroll lock/Escape close and reusable envelope |

## Page modules

- `PersonSection.tsx`: three lead editorial spreads, then masonry-style supporting cards.
- `BecauseSection.tsx`: crimson/emerald manifesto, four numbered ideas, closing quote.
- `LettersSection.tsx`: first wide envelope, four regular envelopes; 620 ms peek before modal.
- `OpenWhenSection.tsx`: six trigger cards; tracks each card's locally revealed state.
- `AheadSection.tsx`: golden-thread six-step timeline.
- `KeepsakesSection.tsx`: two-column masonry and export cards.
- `MainLetterSection.tsx`: continuous manuscript, optional local textarea state, no network submission.

## Styles

- `src/index.css` supplies the variable palette, fonts, cards, buttons, Arabic line-height rhythm, reveal, section entrance, envelope flap, and reduced-motion rules.
- Most layout is Tailwind utility classes from the active JSX.

## 3D modules

- `HeroScene.tsx` is lazy-loaded and contains the actual R3F Canvas.
- `SpruceTree.tsx` is a compatibility wrapper around `ChristmasTree`.
- `ChristmasTree.tsx` constructs all live hero tree geometry procedurally.
- `ornaments.tsx` supplies the 16 supported ornament component types.
- `AtelierScene.tsx` is a complete abandoned full-desk scene and is not imported.
- `treeProfile.ts` is generated GLB-analysis data and is not imported.
- `public/models/spruce-tree.glb` is not loaded by any active or legacy active import.
