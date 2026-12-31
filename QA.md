# Validation report

Date: 31 December 2026

- `npm install`: successful; dependency audit reported 0 vulnerabilities at installation.
- `npm run build`: successful, including strict TypeScript compilation.
- `npm test`: 7 browser tests passed in 1.1 minutes using Google Chrome.
- Full seven-scene journeys tested at 360, 375, 390, 430, 768 and 1440 CSS pixels wide.
- Every journey checked horizontal page overflow: none.
- Every journey captured browser errors: none.
- Repeated opening prevention, all three card open/close interactions, countdown, Back, replay, and animation pause/resume passed.
- Reduced-motion navigation, keyboard focus, Enter activation and focus transfer passed.
- Resetting while the envelope is opening cancels the pending transition.
- Local production-server fallback at /a-special-note passed.
- No photo elements and no audio/video elements.
- Mobile and desktop intro, letter and fireworks screenshots captured. Intro and letter mobile screenshots, desktop intro and mobile fireworks visually inspected.

Limits:
- These are desktop Chrome viewport emulations, not physical iPhone/Android or Safari tests.
- Render service creation, GitHub push and public deployment remain pending account access.
- Reduced-motion behavior was tested in Chrome; full assistive-technology auditing was not performed.

The seven scenes are manually advanced so a recipient can read at her own pace.

## Romantic UI refresh

- Rebuilt successfully after the color and animation redesign.
- All 7 browser tests passed again (1.1 minutes), across 360–1440px.
- Additional 360×640 check: no horizontal overflow; opening button ends at 594px, inside the initial viewport.
- Visually reviewed updated desktop/mobile intro, mobile letter, desktop revealed wishes, and short-screen mobile intro.
- Added rose/lilac lighting, animated gradient lettering, floating envelope notes, pointer tilt, original botanical SVG, colored wish cards and multicolor firework trails.
- No personal configuration fields changed.