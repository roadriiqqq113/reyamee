# 03 - Website Architecture

## Startup

1. `index.html` creates `#root` and loads `/src/main.tsx`.
2. `main.tsx` mounts `App` with `StrictMode`.
3. `App` mounts `ChristmasProvider`, then `Shell`.
4. `Shell` reads the URL hash and initializes the route.
5. The first page is dedication or an unknown-hash fallback.

## Layout hierarchy

```text
App
└── ChristmasProvider
    └── Shell
        ├── fixed emerald route curtain
        ├── dedication page OR
        │   ├── BackToIndex
        │   ├── SectionIndexMenu
        │   └── main[aria-live]
        │       └── selected section
        ├── SectionIndexMenu (dedication copy)
        ├── ChristmasToggle
        └── MusicPlayer
```

## Routing and navigation

The application has no router library. It uses React state plus `window.location.hash`. Every route is a single top-level page. Hash changes update state. Navigation is animated by an emerald `opacity` curtain. The menu closes on scroll and on item selection.

## State ownership

- Route: `Shell.current`
- Seasonal context: `ChristmasProvider`
- Open letter: local state in `LettersSection`
- Open-when revealed cards: local state in `OpenWhenSection`
- Keepsake busy state: `KeepsakeCard`
- Music state: `MusicPlayer`
- Modal open/close: section local state plus `LetterModal`
- Reply textarea/sent state: `MainLetterSection`

No backend, cookie, localStorage, Supabase usage, or state persistence is present in active code. The reply is intentionally not submitted.

## Data flow

`content.ts` -> section components -> presentational components. The seasonal context -> all dedication, cards, letters, toggle, music, and context-dependent Three.js. Navigation callback flows downward from `App`/`Shell` to every section.

## Rendering

Normal pages use DOM/CSS/Tailwind. The only live 3D page is the dedication. `HeroScene` is lazy-loaded by `Dedication`. The Three.js scene uses React Three Fiber and Drei, with separate DOM snow/hills/stars plus 2D hanging ornaments.
