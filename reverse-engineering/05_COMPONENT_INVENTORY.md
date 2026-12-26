# 05 - Component Inventory

## Global components

| Component | Props | Visual role | Interaction |
|---|---|---|---|
| `Shell` | none | Route/app frame | Hash navigation |
| `ChristmasToggle` | none | Fixed bottom-right pill | 1.7 s seasonal GSAP transition |
| `MusicPlayer` | none | Bottom-right Christmas-only audio panel | Expand, play/pause, previous/next, mute, volume |
| `BackToIndex` | `onNavigate` | Fixed top-right index return | Navigates dedication |
| `SectionIndexMenu` | `current,onNavigate` | Fixed left index tab and right drawer | Open/close; item navigation; scroll closes |

## Shared section components

| Component | Props | Behavior |
|---|---|---|
| `SectionHeader` | `num,en,title,intro,onNavigate,variant` | 24/32 px top padding, 16/24 bottom, max 5xl, RTL Arabic title |
| `NextSectionButton` | `next,onNavigate,label` | Gold rule and solid emerald continuation CTA |
| `LetterModal` | `open,onClose,children,accent` | Body scroll lock, Escape close, max 86dvh scroll, backdrop |
| `Envelope` | `open,onClick,title,stamp,sealed,compact` | 3D flap + letter peek + seal + title strip |
| `KeepsakeCard` | `item` | Exportable 2D card plus PNG/PDF controls |

## Page 01 - Dedication

Fixed/viewport layers:

1. Background gradient.
2. Stars and 2D snow.
3. Snow-hill SVG silhouettes.
4. Fixed R3F scene between 14 vh and 78 vh.
5. Hero title, subtitle and index grid.

The index has 2 columns on small screens, 3 at `sm`, and 4 at `lg`. It is pushed below the tree with `pt-64 sm:pt-72`.

## Page 02 - Person

Three leading qualities use asymmetric two-column editorial spreads. Four supporting qualities use 1/2/3-column CSS masonry. Page 02 is 12 numbered English labels + Arabic content.

## Page 03 - Because

An emerald manifesto spanning 20/28 py and a crimson header. Four numbered blocks use 6-6 rem Arabic numerals and content. A paper-card closing quote finishes the page.

## Page 04 - Letters

Five envelopes: first spans both columns, then regular 2-column layout. Clicking sets a 620 ms envelope peeking state before opening a modal. Modal is scrollable and contains the exact letter.

## Page 05 - Open When

Six color-coded cards. The third card spans two rows on `sm`. Revealed state remains local in React until the route remounts and is shown as “سبق وفتحتيها.”

## Page 06 - Ahead

Desktop timeline alternates content on left/right around a centered vertical gold thread. Mobile aligns the thread at `27px` from the right. Six wishes.

## Page 07 - Keepsakes

CSS masonry cards. Each exports a card-only canvas at 3x scale. PNG uses original canvas dimensions; PDF uses A5, 105 mm width and centered page placement.

## Page 08 - Main Letter

Continuous manuscript in a paper card. The reply panel starts with an editable textarea. The send action is local: text is shown in a confirmation panel and never transmitted.
