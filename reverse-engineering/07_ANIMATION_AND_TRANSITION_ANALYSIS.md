# 07 - Animation and Transition Analysis

## Section route curtain

- Trigger: route navigation callback.
- Target: fixed root overlay `bg-emerald-deep`, z-index 60.
- Initial: opacity 0.
- Fade in: 0.45 s `power2.in`.
- Midpoint: set React route, remove/replace hash, scroll top instantly.
- Fade out: 0.45 s after 0.15 s delay, `power2.out`.
- Reduced motion: 0.01 s duration.
- Navigation ignores repeated requests while the route curtain is active. External hash/history changes cancel an active route timeline instead of allowing it to complete the superseded destination.

## Seasonal GSAP

- Duration: 1.70 s.
- Ease: `power2.inOut`.
- Target is tracked independently as `0` or `1`.
- Interruption: the same paused timeline plays or reverses from its current playhead.
- Update: React `seasonProgress`, `--season-progress`.
- Completion: final progress, season state and theme normalized.

## Reveal-on-scroll

- Hook: `useRevealOnScroll`.
- Target: `.reveal`.
- Intersection threshold: 12%.
- Initial: opacity 0, `translateY(26px)`.
- Visible: opacity 1, `translateY(0)`.
- Duration: 900 ms; easing `cubic-bezier(.16,1,.3,1)`.
- Reduced motion: visible immediately, no transform/transition.

## Entrance animation

- Hook: `useEnterAnimation`.
- Target: `[data-enter]`.
- GSAP initial: opacity 0, y 34.
- Final: opacity 1, y 0.
- Duration: 1 s.
- Stagger: 90 ms.
- Ease: `power3.out`.
- Overwrite: `auto`.

## Section entrance

`.section-screen` animation is 520 ms `cubic-bezier(.16,1,.3,1)`: from opacity 0/y12 to opacity 1/y0.

## Envelope

- Flap: 650 ms cubic-bezier(.6,-.28,.735,.045), transform origin top.
- Open: flap rotates -180 degrees.
- Letter: 500-600 ms, plus 180-200 ms inline delay.
- Hover envelope: 500 ms scale/translate.
- Regular letters: 620 ms opening delay before modal.

## Hero CSS

- Hanging ornament sway: 4.2 s ease-in-out, alternating `rotate(-2.4deg/2.4deg)`.
- Tile ornament sway: 3.4 s infinite.
- Stars: 3.8 s twinkle, staggered 0.37 s modulo.
- Snowfall: 7-14 s linear fall, negative randomized delays.
- Hero fixed gradient and glow: 700 ms transition.
- Snow count scales with progress, while 2D opacity combines a baseline and progress.

## Hero R3F

- Tree turntable: elapsed time × 0.12 rad/s continuous rotation.
- Garland, lights and ornaments remain visible but are animated/opacity-controlled by season progress.
- Garland: fixed static shape, 3.25 turns.
- Hanging ornaments: sway z ±0.05 rad and x ±0.035 rad at 0.9/0.7 Hz.
- Light dots: emissive intensity from `0.22` to `0.78` at roughly 1.35 rad/s.
- Topper star: 0.38 rad/s rotation.
- Snow: 95 mutable point particles, falling while x oscillates.

## Controls

- Index cards hover -1.0 rem y.
- Outline/gold buttons: 200 ms transitions.
- Toggle hover -2 px, active scale 0.97.
- Reduced motion disables `.reveal` and sets animation durations to 0.01 ms.
