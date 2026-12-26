# Design principles: Reflections

How the manga, the reader site and the studio look, read and behave. Agents read this before UI or art-direction work.

## Principles

1. **The art leads.** Pages and covers carry the experience; the site frame stays quiet (paper, ink, one accent). This rules out busy chrome around the reader.
2. **Manga print feel.** Paper background, ink rules, hard offset shadows and a mincho display face. This rules out glossy gradients and rounded app styling on the public site.
3. **Plain web.** Static HTML, CSS and vanilla JS with no build step for the public site; the studio UI is static HTML with vanilla JS modules. This rules out adding a framework.
4. **Readers with any ability.** Every page image has descriptive alt text, and the reader works by keyboard.

## Visual language

- **Art direction (source of truth):** `series/art-direction.md`: semi-realistic adult proportions, clean expressive linework, subtle cel shading, cinematic lighting, muted natural palette, fixed child wardrobe palettes (Rowan blue/orange, Riley purple/teal, Avery mixed pastels). Character canon: `characters/index.md`, `characters/_character-rules.md`, profiles and sheets indexed in `characters/asset-manifest.json`.
- **Site tokens (source of truth):** CSS custom properties at the top of `site/css/styles.css`: `--paper`, `--ink`, `--ink-soft`, `--accent`, `--accent-ink`, `--rule`, `--tone`, `--focus`, `--card`, `--shadow`, `--radius`, `--max`, with a dark set under `prefers-color-scheme: dark`.
- **Type:** `--font-display` ("Shippori Mincho B1" with mincho and Georgia fallbacks) for headings; `--font-body` system UI stack.
- **Studio:** its own stylesheet `site/admin/admin.css`; strict CSP allows Google Fonts only.
- **Images:** WebP for the web (pages about 1200 px wide, gallery sheets 1536 px plus `-thumb.webp`), PNG originals in the repo.

## Components and patterns

- Reader data: `site/js/chapters.js` (page list with alt text); relationships: `site/js/relationships.js`; gallery and album visibility: `site/js/visibility-data.js`, chosen in the studio.
- Age gate: add `data-age-gate` to `<html>`, `data-age-gated` to `<main>`, load `/js/age-gate.js` in `<head>` without `defer`, copy the `<noscript>` notice, and wait with `window.ReflectionsAgeGate.whenConfirmed(fn)` (`site/README.md`).
- Sensitive sheets: blurred behind an eye button until 18+ is confirmed (studio).
- Studio screens: Dashboard, Story, Characters, Generate, Review, Site images, Spending (`docs/studio/OPERATIONS.md`). Reuse `site/admin/js/ui.js` and `shared.js` helpers before adding new ones.
- Errors and confirmations: paid actions and replacements always ask for explicit confirmation and show the estimate.

## Content voice

- Story text: natural dialogue, distinct character voices, internal thoughts clearly marked (`production/review-checklist.md`).
- Site copy: warm, short and plain. Character bios lead with who the person is to the family.
- Studio copy: direct and specific about money and risk ("Nothing paid happens before you confirm it"). Say who pays and what a step costs.
- Never use real people's names or identifying details.

## Accessibility bar

- WCAG 2.2 AA minimum including screen reader support, for the public site and the studio (`docs/studio/ARCHITECTURE.md` states WCAG 2.2 AA for `admin/`). No stricter target is set in this repo.
- Specifics: descriptive alt text for every reader page and cover; keyboard operation; visible focus (`--focus`); 4.5:1 contrast in light and dark; reduced motion; 320 px and 200% zoom.
- How it is checked:
  - `site/tests/integration/admin-ui.test.ts`: axe tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa` on studio views in jsdom.
  - `site/tests/e2e/studio.spec.ts`: Playwright with `@axe-core/playwright` (same tags), keyboard focus, colour contrast and reduced motion in a real browser.
  - The public reader pages have no automated axe suite yet; check them by hand.
  - Manual keyboard-only and screen reader passes of changed flows.

## Non-goals

- A front-end framework or build step for the public site.
- Auto-playing or animated reader effects.
- Treating the age gate as access control.
