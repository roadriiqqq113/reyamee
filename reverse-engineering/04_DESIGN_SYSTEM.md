# 04 - Visual Design System

## Default palette

| Role | HEX | Tailwind/CSS source |
|---|---|---|
| Emerald deep | `#0B3D2E` | `--emerald`/`emerald.deep` |
| Emerald ink | `#0E4A38` | `--emerald-ink` |
| Forest | `#123B2D` | `--forest` |
| Ivory | `#F4EDE0` | `--ivory` |
| Ivory warm | `#EFE6D4` | `--ivory-warm` |
| Ivory deep | `#E6DAC4` | `--ivory-deep` |
| Antique gold | `#C9A227` | `--gold` |
| Gold soft | `#D9BC63` | `--gold-soft` |
| Gold deep | `#9A7A1C` | `--gold-deep` |
| Crimson | `#A63B2E` | `--crimson` |
| Ink | `#2A2118` | `--ink` |
| Ink soft | `#5A4C3C` | `--ink-soft` |

## Christmas palette

| Role | HEX |
|---|---|
| Emerald | `#123D2B` |
| Emerald ink | `#1D563A` |
| Forest | `#0F3021` |
| Ivory | `#FFF6E8` |
| Ivory warm | `#F5F3EA` |
| Ivory deep | `#E9E2CF` |
| Gold | `#C7A45B` |
| Gold soft | `#E5CD91` |
| Gold deep | `#9C7C3A` |
| Crimson | `#B52935` |
| Ink | `#241D14` |
| Ink soft | `#5C5142` |

## Typography

- Display/editorial: **Amiri** (400, 700, italic 400), CSS `--font-display`.
- Arabic body: **Tajawal** 300/400/500/700/800, CSS `--font-body`.
- Latin labels: **Fraunces** 300/400/500/600/italic 400, CSS `--font-latin`.
- Document is `lang="ar" dir="rtl"`.
- Arabic lede: line-height `1.95`, weight `400`.
- Arabic body: line-height `2.05`, weight `300`.
- Arabic quote: Amiri, line-height `1.75`.

All fonts are externally loaded from Google Fonts. There are no local font files.

## Core surfaces

- Paper card: radial ivory highlight plus 160-degree ivory gradient, 1 px gold/35 border, `--shadow-card`.
- Default card shadow: `0 18px 50px -22px rgba(11,61,46,.45)`.
- Christmas card shadow: `0 18px 50px -22px rgba(9,34,24,.55)`.
- Letter shadow: `0 24px 60px -28px rgba(42,33,24,.5)`.
- Christmas letter shadow: `0 24px 60px -28px rgba(20,12,6,.55)`.
- Paper grain: 5 px pseudo-element dots in `rgba(154,122,28,.09)`, multiply blend.
- Gold rule: horizontal center fade gradient.

## Radii and controls

- Repeated radii: 0.75-1.5 rem for cards; 999 px for pills; 50% for wax seals and fixed controls.
- Gold-outlined buttons use 65% gold border and 60% ivory surface, invert to emerald on hover.
- Solid emerald buttons change to emerald-ink on hover.
- Fixed 40-45 px icon controls use the same palette.

## Hero gradient

Default background is `#0e4434 -> #17523f -> #26684d -> #35785a`.

Christmas background is `#0d2620 -> #123a2c -> #1d4a37 -> #2a5a43`.
