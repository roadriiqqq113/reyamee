# 06 - Interaction and State Map

## Route interactions

| Control | Handler | Result |
|---|---|---|
| Home index card | `onNavigate(sectionId)` | Emerald curtain, hash update, route remount |
| Fixed back button | navigate dedication | Emerald curtain, hash removed |
| Drawer item | close drawer then navigate | Emerald curtain and route remount |
| Browser hash change | `setCurrent(readHash())` | Direct route replacement without route curtain |

## Modal interactions

Regular and open-when letters open after state changes. Letter modal locks body overflow, closes on backdrop or Escape, and restores the previous overflow value.

The drawer closes on backdrop or close button. It also closes if the page scrolls while open.

## Envelope interactions

`peekId` is set immediately, and `openId` is set after `window.setTimeout(..., 620)`. The envelope rotates its flap to `rotateX(-180deg)`, peeks a letter, and fades/seals. The modal opens after the same 620 ms delay.

## Seasonal interaction

Toggle result is determined by current progress, not the React `christmas` boolean:

- If progress `< 0.5`, target `1`, state `entering`.
- Otherwise target `0`, state `exiting`.
- Any active GSAP tween is killed before starting a new one.
- Each reversal starts from the current progress and interpolates to the opposite target.

The transition lasts 1.7 s with `power2.inOut`. DOM theme changes immediately to entering/exiting at toggle time. Final state normalizes on completion.

## Music interaction

Entering Christmas mode:

- If player is expanded, the first track is played.
- Browser autoplay may fail; code retries once after 600 ms.
- If both fail, status becomes idle and an Arabic unavailable message is shown.

Leaving Christmas:

- Pause audio.
- Set current time to zero.
- Set playing false.
- Collapse player.
- Reset loading status.

Next/previous wrap within the 3-track playlist. Ended audio advances to next and reloads.

## Keepsake interaction

The card is cloned/captured via html2canvas at scale 3. PNG gets direct data URL download. PDF uses jspdf A5, centered with 105 mm width and proportional height. Controls are disabled while one export is running.

## Reply interaction

The textarea enables the button only if `reply.trim()` is nonempty. Submission only sets `sent=true` and displays the text; no backend call occurs.
