# 10 - Responsive Behavior

## Breakpoints

The project uses Tailwind defaults, principally `sm` (640 px), `lg` (1024 px), and a few custom clamp calculations.

## Hero

- The 3D scene wrapper is fixed top `14vh`, height `64vh`, spanning viewport width.
- Scene group is shifted y `-0.98`, camera at z `5.8`, FOV 42.
- Header uses clamp title size `clamp(3.2rem,11vw,7.5rem)`.
- Header and subtitle sit over the fixed WebGL area.
- Foreground has 20 px horizontal padding, 48 px top padding; `sm` uses 40 px and 64 px.
- Index has `pt-64` before the card grid, `pt-72` from `sm`.
- The 2D star/snow/hills and fixed scene remain full viewport.
- At 390×844, the title, 2-column cards and large scene spacing must all fit within or below the viewport; exact runtime screenshot was unavailable due external environment/font resource failure.

## Section headers

- Mobile: px20, pt24, pb16.
- `sm`: px40, pt32, pb24.
- Title: `clamp(2.6rem,7vw,4.8rem)`.
- Postal watermark remains 256 px and is left-offset.

## Person page

- Lead spreads are one column below `sm`; each alternate spread reverses the columns at `sm`.
- Supporting cards are 1 column, 2 columns at `sm`, 3 columns at `lg`.
- Text and cards use 20 px mobile/40 px desktop horizontal padding.

## Because page

- Manifesto padding is 80 px mobile/112 px desktop.
- Numbered ideas retain a 1-column mobile layout and two-column desktop layout.

## Letters

- Envelope grid is 1 column, 2 at `sm`.
- First tile spans 2 columns and is `21/9` versus normal `16/9`.
- Modal padding is 16 px mobile/32 px desktop.

## Open-When

- 1 column, 2 at `sm`, 3 at `lg`.
- Third card is a tall 2-row card at `sm`.

## Ahead

- Mobile gold thread right 27 px.
- Desktop thread centered.
- Content is a 2-column alternating layout at `sm`.

## Keepsakes

- 1 column, 2 at `sm`.
- Card padding 28 px mobile/36 px desktop.

## Navigation

- Back button is fixed top-right and only reveals "الفهرس" text at `sm+`.
- Drawer tab fixed bottom-left.
- Drawer width is `w-full max-w-sm`, i.e. full mobile width and capped 384 px desktop.
- Christmas toggle fixed bottom-right 20 px.
- Music player fixed bottom 80 px right 20 px.

## Reduced motion

All reveal and envelope transitions are effectively disabled or 1 ms. GSAP curtain and seasonal tween durations are not fully CSS-sensitive but the route overlay uses 0.01 s and 3D/environment loop code does not explicitly pause.
