# Midnight · 2027

A cinematic New Year note, built entirely with CSS, SVG, Canvas and typography. No photos, image downloads, music, analytics or backend.

## Open locally

Double-click **Start Website.cmd**, or run:

```powershell
cd "C:\Users\HCM IT TECH\Desktop\Midnight-2027"
npm ci
npm run dev
```

The shortcut opens http://127.0.0.1:5177. The standard dev command prints its own local URL. Do not double-click index.html: this is a Vite application.

## Personalize before sharing

Edit **src/config/greeting.ts**:

- `herName`: recipient's name (currently "Someone special").
- `senderName`: your name/signature.
- `year`: greeting year.
- `letter`: the four letter paragraphs.
- `openingMessage`, `cinematicLines`, `nameIntroduction`, `wishes`, `newYearMessage`, `finalIntroduction`, `finalMessage`: editable greeting copy.

All names and personal messages come from this configuration. No personal memories or relationship history are assumed. The short 3–2–1 sequence is a celebratory reveal, not a clock countdown to midnight.

## Experience

1. An original CSS envelope opens, with repeated clicks blocked.
2. A letter-by-letter cinematic thought.
3. Recipient name reveal.
4. A champagne paper letter with staggered paragraphs.
5. Three tap/keyboard reveal wish cards.
6. A 3–2–1 reveal with Canvas fireworks and 2027 typography.
7. Final greeting and complete replay.

Navigation is reader-paced. Back returns one chapter; the Midnight wordmark resets the experience. Top-right control pauses decorative motion. System reduced-motion preferences suppress decorative movement. The experience is intentionally silent.

## Project structure

```text
src/
  App.tsx                     Seven-scene flow and navigation
  main.tsx                    Entry point and self-hosted fonts
  config/greeting.ts          Names and personalized copy
  components/
    Envelope.tsx              Layered wax-seal envelope
    Atmosphere.tsx            Canvas stars/fireworks and CSS petals
    SceneDecor.tsx            Original botanical SVG and ambient lighting
    WishCards.tsx             Lazy-loaded interactive cards
  styles/index.css            Responsive visual system
  styles/romance.css          Romantic colors and motion details
public/favicon.svg            Original SVG mark
tests/experience.spec.ts       Full browser journeys
playwright.config.ts
render.yaml
Start Website.cmd
Start-Website.ps1
```

## Build and tests

```powershell
npm ci
npm run build
npm test
```

Build uses TypeScript strict mode and writes `dist/`. Browser tests use installed Google Chrome (`channel: 'chrome'`). If Chrome is unavailable, install it, or remove that channel setting and run `npx playwright install chromium`.

See **QA.md** for the actual results. Screenshots are generated under `test-results/`; HTML report is in `playwright-report/` (both ignored by Git).

## Publish to GitHub

This directory is an independent Git repository. No remote repository was created or pushed: GitHub account access was not connected.

1. Sign in to GitHub and create an empty repository named `midnight-2027` (do not add a README).
2. In this folder, use your actual repository URL:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/midnight-2027.git
git push -u origin main
```

Git Credential Manager may ask you to sign in. Replace YOUR_USERNAME; the example is not an existing project URL.

## Deploy to Render

Deployment status: **ready, not deployed**. Render account access was not connected.

Option A: In Render, choose **New → Blueprint**, connect the GitHub repository, review `render.yaml`, then apply it.

Option B: Choose **New → Static Site** and use:

- Repository: your actual `midnight-2027` GitHub repository.
- Branch: `main`.
- Root directory: leave blank.
- Build command: `npm ci --include=dev && npm run build`.
- Publish directory: `dist`.
- Redirects/Rewrites: source `/*`, destination `/index.html`, action **Rewrite**.

The explicit `--include=dev` ensures TypeScript and Vite are installed at build time. There is no runtime server, database or secret to configure.

After deployment, open the actual Render URL, then visit `/a-special-note` to verify the fallback. Repeat the browser journey on your phone. Public-URL and Render CDN behavior have not been verified locally.

Official configuration reference: https://render.com/docs/redirects-rewrites

## Visual references and assets

Instagram Reel references were searched for, but no relevant direct Instagram video could be reliably opened or watched. No video assets or third-party designs were copied. The implementation uses original envelope geometry, orbital lines, soft burgundy lighting, editorial typography and restrained particles.

Font families are self-hosted Cormorant Garamond and Manrope from their Fontsource packages; package licenses remain with their dependencies.
