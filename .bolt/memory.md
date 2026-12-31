# Project memory

## Product intent & audience

- Personal, one-off birthday gift website: «لأنج ريام» — an interactive letter experience for a person named Reyam, birthday 2026.
- Arabic-first, Baghdadi-dialect voice, full RTL experience with 8 sections: البداية (dedication/entry), الشخص اللي إنتيها, لأنج ريام, رسايل ليج (5 letters in envelopes), افتحي امگنت (6 situational letters), خط زمني للأمنيات, تذكارات صغيرونة (downloadable cards), الرسالة الرئيسية with optional private reply note.
- Audience is a single recipient; secondary user is the gift-giver authoring it. No user accounts, tracking, or cookies. The only backend feature is the optional main-letter reply, stored in the project's Bolt Database table `main_letter_replies`; public visitors can insert a reply but cannot read, update, or delete replies.

## Brand personality & voice

- Intimate, warm, affectionate; Baghdad dialect phrasing throughout; editorial/handcrafted rather than app-like.
- Gift-like ceremonial tone: envelopes, wax seals, keepsakes, falling snow, Christmas tree.

## Visual design & UX direction

- Palette: deep emerald, ivory, antique gold, with Christmas red as accent; consistent identity across all sections.
- Typography: Amiri (display/editorial) + Tajawal (body), RTL base in index.css/index.html/tailwind.
- Direction shift (user-requested): the old cluttered full-3D scene (table, envelopes, creatures, ornaments) is replaced by a clean 2D background with a single 3D hero piece.
- New homepage composition: deep emerald gradient background, twinkling gold stars at top, layered snow-hill illustration at the bottom, gentle CSS snowfall, with the decorated 3D spruce tree centered as a slowly rotating showpiece. Christmas mode adds dangling garland strands with swinging ornaments and a warm gold glow behind the tree.
- Spruce tree centerpiece: professional reference model (from Grab3D, ~14k tris, real texture/normal maps, axis-calibrated upright), retained as the only 3D object; procedural tree remains as loading fallback.
- Tree decorations (26 ornaments, 22 lights, red garland) conform to the tree's actual side profile extracted from model data — no floating pieces; deterministic distribution biased toward the denser midsection.
- Entry page: title «لأنج ريام» above the scene, with a vertical sequential index — a column list with gold numerals and separator lines — that now sits below the tree (spacing/composition adjustable on request).
- Interactions: GSAP section transitions with emerald curtain wipe; envelope flap animation (~620ms) before modal opens; prev/next section buttons; browser back/forward supported.
- Layout: asymmetric editorial compositions; mobile-first; respects `prefers-reduced-motion`.

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind, lucide-react icons, React Three Fiber/Three.js (now for the single tree piece only), GSAP; no extra UI/theme/icon packages. `@/` path alias to `src/`.
- 3D scene code-split into its own chunk for build performance.
- Spruce model stored in-project; CC0 (public domain) license documented in `ATTRIBUTION.md` alongside music licenses.
- Keepsake cards support PNG and PDF export rendered locally (canvas-based) — no network calls.
- Content centralized in `src/content.ts` (Arabic data for all 8 sections, letters, keepsakes, open-when messages).
- Envelope open flow uses presentational state (`pecked`/`animating` on tiles) rather than lifted open-state — keeps typecheck clean.
- Typecheck, lint, and production build all pass (verified after the 2D-background/single-3D-piece redesign).

## Open questions & assumptions

- User hasn't confirmed the new homepage composition yet — tree size, vertical-index placement below the tree, and general element ordering may need tuning after review.
- Visual QA still pending: verify the 2D background layers, tree placement, and vertical index on mobile in a live preview.
- Whether other sections should also shift toward the flatter 2D style (currently only the homepage was redesigned).
- Reply note assumed device-local only; confirm no sharing/export desired for it.
- Assumed content (names, letters, wishes) is final; edits likely needed by the author before gifting.