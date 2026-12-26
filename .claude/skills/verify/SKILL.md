---
name: verify
description: Verifies a change to the Reflections manga repository (story and canon files, the public reader site, or Reflections Studio) with its real checks, accessibility tests and Vercel deployment; use after any content, code or config change and before committing approved work or opening a pull request.
---

# Verify a change to Reflections

Run the steps that apply to the change. Report each as passed, failed or not run (with the reason), quoting the command and its summary line. Never skip or weaken a check to get green. Node 22 or newer. All npm commands run inside `site/`.

1. **Content and canon changes** (`series/`, `characters/`, `stories/`, `prompts/`, `continuity/`): walk the gates in `production/review-checklist.md` and the AGENTS.md quality gates; confirm only approved material is marked canon and no private source material is included. For character assets run `python3 tools/validate-character-assets.py`.
2. **Install:** `cd site && npm ci`.
3. **Static checks:** `npm run lint` (ESLint) and `npm run typecheck` (`tsc --noEmit`). No separate format script.
4. **Tests:** `npm test` (Vitest unit and integration in `site/tests/unit` and `site/tests/integration`, including `security.test.ts` and the jsdom axe scan in `admin-ui.test.ts`). All tests mock OpenAI and GitHub. Add a test for changed behavior.
5. **Build check:** `npm run check:bundle` (`scripts/check-bundle.mjs` bundles and loads `api/studio.ts`). `npm run verify` runs steps 3 to 5 together.
6. **Browser and accessibility:** `npx playwright install --with-deps chromium`, then `npm run test:e2e` (`site/tests/e2e/studio.spec.ts`, axe WCAG 2.2 AA tags, keyboard focus, contrast, reduced motion; starts `npm run dev` on port 8137). Public reader pages have no automated axe suite: preview with `npm run dev` (or `python3 -m http.server 8000` in `site/`) and check them by hand.
7. **Manual accessibility:** keyboard-only pass of each changed flow (reader, age gate, studio screen) and a screen reader pass (NVDA or VoiceOver), including alt text of new pages. List each as not run if you could not do it.
8. **Pull request CI:** `.github/workflows/studio-ci.yml` ("Lint, types, tests, bundle" and "Browser tests (mocked OpenAI)") runs when `site/**`, `production/studio/**`, `stories/**` or `characters/**` change. `modspack.yml` is advisory.
9. **Live deployment:** Vercel project with root directory `site/` deploys `main`; a PR gets a Vercel preview deployment linked on the PR. After merge, check https://reflections-manga.vercel.app (`/series`, `/characters`, `/memories`) and that `/api/studio/health` answers. No smoke workflow exists; `studio-worker-heartbeat.yml` is a job heartbeat, not a test. Never switch on `STUDIO_GENERATION_ENABLED` or run a paid job as a test.
10. **Commit rule:** per `AGENTS.md`, commit and push story work only after it passes QA and receives the owner's approval; inspect the diff and exclude private sources first.

## Report format

One line per step:

- `4 Tests`: passed, `npm test` ("Tests 212 passed")
- `6 test:e2e`: not run, Playwright browsers could not be installed here
- `7 Screen reader pass`: not run, no screen reader available

End with the commit SHA tested and any check you could not run.
