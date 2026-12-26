# Product principles: Reflections

What this product is for and how to decide when goals compete. Agents read this before changing behavior, scope or copy.

## Purpose

- Reflections is Joshua Small's serialized, fictional manga: a contemporary seinen-inspired family drama about Ethan, Morgan and Ruby and their three children (`series/`, `characters/`, `stories/`).
- This repository is its production system: story bible, canon, character profiles and sheets, continuity records, image prompts, the public reader site at https://reflections-manga.vercel.app, and Reflections Studio, a private owner-only tool at `/admin` that generates, checks and publishes pages with the OpenAI API (`docs/studio/`).
- Audiences: adult readers of the public site (chapter pages sit behind an 18+ check), and the owner plus the AI agents that help produce the manga.

## Principles

Ranked: when two conflict, the higher one wins.

1. **Fiction and privacy first.** Public material is fictional; no identifying information about real people, and no private journals, transcripts or unpublished sources in published content (`AGENTS.md`).
2. **Content safety is absolute.** Never sexualize minors (`production/intimacy-and-mature-content.md`). Mature content follows that one guideline document and stays behind the age gate.
3. **Approved canon is not rewritten silently.** Drafts stay separate from canon; significant canon changes and replacing approved art need explicit owner approval (`AGENTS.md`, studio second confirmation).
4. **Character consistency.** Permanent traits come from canonical profiles and reference sheets; identity sheets always outrank earlier generations (`docs/studio/ARCHITECTURE.md`).
5. **No surprise spending.** Nothing paid runs until `STUDIO_GENERATION_ENABLED=true` and the owner confirms a job with a budget; a free upload path exists (`docs/studio/OPERATIONS.md`).
6. **Free tiers and few dependencies.** Vercel Hobby, Neon free, private Vercel Blob; six runtime dependencies; the public site has no build step.

## Scope

- In scope:
  - Story and canon files: `series/`, `world/`, `characters/`, `continuity/`, `stories/`, `prompts/`, `production/`.
  - Public site: `site/*.html`, `site/js/`, `site/css/`, `site/images/`, `site/pages/`.
  - Studio: `site/admin/` (UI) and `site/api/` (one Vercel Function with services in `api/_lib/`), config in `production/studio/config.json`.
  - Tooling: `tools/validate-character-assets.py`, CI in `.github/workflows/`.
- Out of scope (and why):
  - Panel-by-panel generation and SVG lettering: designed for later to avoid multiplying image costs (`docs/studio/ARCHITECTURE.md`).
  - Reader accounts, comments or payments: not part of the product.
  - Real access control on public images: the age gate is a courtesy check, not protection (`site/README.md`).

## Quality bar

- Story work passes the QA checklist (`production/review-checklist.md`): narrative, visual, page and publication sections.
- Pipeline order is respected: CONCEPT > OUTLINE > SCRIPT > STORYBOARD > ART > QA > APPROVED; only approved material becomes canon.
- Prompts match the script word for word (checked by the studio and `tests/unit/content.test.ts`).
- Studio and site changes pass `npm run verify` and `npm run test:e2e` in `site/`.
- Character asset changes keep `python3 tools/validate-character-assets.py` passing.
- Reader pages have descriptive `alt` text (what happens and what is said).

## Decisions already made

- Commit-after-approval workflow: when a story completes QA and is approved, commit its approved files, update continuity and the release index, and push, after inspecting the diff and excluding private sources (`AGENTS.md`). Planning sessions and unfinished chapters are not completed stories.
- Chapter 001 is being redrawn as version 2; v1 pages stay in `site/pages/chapter-001/version_1/`, hidden from the reader.
- OpenAI is the only image provider; publishing goes through a GitHub pull request, never a direct write.
- Lettering is done by the model from exact quoted text, enforced by pre-flight and QA transcription checks.
- Lingerie and underwear sheets are excluded from the public characters page and blurred in the studio until 18+ is confirmed.
- ModsPack runs in advisory mode (`modspack.config.json`).

## Open questions

- Page standards (ratio, resolution, reading direction, lettering system) are still TBD in `series/art-direction.md`.
- Should `.ai/project.md` record the stack and commands (it still says "Not detected")?
- Is the "Protect main" ruleset active on this repository? (Unverified here; the studio's `GITHUB_TOKEN` can open PRs.)
- Should the public site get a Content Security Policy like `/admin` has?
