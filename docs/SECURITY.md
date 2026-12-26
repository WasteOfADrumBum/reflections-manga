# Threat model: Reflections

What this project protects, from whom, and how. Agents use it to calibrate security work: keep every control listed here, and do not add friction for threats marked accepted or out of scope.

## Reporting

This repository has no root `SECURITY.md`. Report a vulnerability privately through GitHub's private vulnerability reporting on this repository (Security tab, "Report a vulnerability"), or contact the owner through his GitHub profile. Do not open a public issue with details.

## System summary

- Vercel project with root directory `site/`: static public site plus one Node function, `site/api/studio.ts`, which serves every `/api/studio/*` route (`site/vercel.json` rewrite) and a daily cron.
- Data: Postgres (Neon free plan) for jobs, attempts, versions, sessions epoch, login throttling and spend; private Vercel Blob store for generated and uploaded images.
- External services: OpenAI API (image generation and a vision QA model), GitHub API (reads repo content, opens publishing PRs, optional workflow dispatch).
- CI: GitHub Actions `studio-ci.yml`, `modspack.yml`, and the optional `studio-worker-heartbeat.yml`.

## Assets

| Asset | Why it matters |
| --- | --- |
| `OPENAI_API_KEY` and prepaid API credit | Direct money loss if misused. |
| `GITHUB_TOKEN` (contents and PR write on this repo) | Could change the manga, site and code through PRs. |
| Owner session and password hash, `SESSION_SECRET`, `CRON_SECRET` | Control of the studio and the worker. |
| Unpublished pages, drafts and uploads in the private Blob store | Unreleased creative work; may include mature content. |
| Approved canon and published reader pages | The product; must not be overwritten silently. |
| Reader trust: fictional content only, minors never sexualized | Legal and reputational. |

## Actors

- Anonymous visitor: reads the public site, can call any `/api/studio/*` route.
- The owner: the only studio account.
- Outside contributor: opens PRs; CI runs with read-only tokens.
- Compromised dependency or GitHub Action.
- Untrusted text reaching a model: prompts, scripts, owner-edited prompts and generated images passed to OpenAI.

## Entry points and trust boundaries

- `/api/studio/*`: login, admin routes (`site/api/_lib/app.ts`, `library.ts`, `sheets.ts`, `publish/repo-art.ts`), worker routes with a bearer secret.
- Image uploads on page and character routes (`site/api/_lib/images.ts`).
- Repository paths requested by the studio (`/repo-image`, content readers).
- OpenAI responses (images and structured QA output) coming back into the engine.
- PRs the studio opens into `main`; Vercel deploys of `main`.
- Public static files, including images reachable by direct URL.

## Threats and controls

| Threat | Control | Enforced in | Status |
| --- | --- | --- | --- |
| Unauthorized studio access | Single owner, scrypt hash, HMAC-signed `__Host-` cookie (`HttpOnly`, `Secure`, `SameSite=Strict`, 12 h default), sign-out-everywhere epoch; every admin route calls `requireAdmin` | `site/api/_lib/auth/auth.ts`, `site/api/_lib/app.ts` | in place |
| Password guessing | Postgres-backed per-client (keyed hash of IP) and global throttling with 15-minute lockout | `site/api/_lib/auth/auth.ts` | in place |
| CSRF on studio writes | `SameSite=Strict`, required `x-studio-request` header, origin check | `assertSameOrigin` in `site/api/_lib/auth/auth.ts` | in place |
| Worker or cron abuse (unbounded paid runs) | Bearer `CRON_SECRET` (24+ chars) with constant-time compare; budget reserved before each request; generation master switch; one paid request at a time | `site/api/studio.ts`, `site/api/_lib/engine/`, `site/api/_lib/env.ts` | in place |
| Secrets leaking to browser or logs | Secrets read only server-side; env errors report names only; structured logs redact keys, tokens, connection strings and image data | `site/api/_lib/env.ts`, `site/api/_lib/log.ts` | in place |
| Malicious upload (polyglot, oversized, metadata) | Magic-byte check (PNG, JPEG, WebP), size and pixel limits, re-encoded by sharp, generated storage names | `site/api/_lib/images.ts` | in place |
| Path traversal in repo reads | `assertRepoPath` rejects `..`, backslashes and `.git`; image allowlist on `/repo-image` | `site/api/_lib/repo/source.ts`, `site/api/_lib/app.ts` | in place |
| Unpublished art becoming public | Private Blob store served only through the authenticated asset route; publishing needs explicit approve plus publish and goes through a PR | `site/api/_lib/storage/blobs.ts`, `site/api/_lib/publish/` | in place |
| Overwriting approved art or canon | Replacement needs a second explicit confirmation and never overwrites the manuscript PNG; tests cover it | `site/api/_lib/publish/`, `site/tests/integration/security.test.ts` | in place |
| Clickjacking and sniffing | `X-Frame-Options: DENY`, `nosniff`, Referrer and Permissions policies site-wide; strict CSP, `noindex` and `no-store` on `/admin`; `robots.txt` disallows `/admin` and `/api/` | `site/vercel.json`, `site/robots.txt` | in place (public pages have no CSP: partial) |
| Prompt injection or unsafe generations | Prompts come from the repo and are checked word for word against the script; edits apply to one run; QA output is structured and only flags; OpenAI safety rejections fail the page; owner reviews every page | `site/api/_lib/content/`, `site/api/_lib/qa/`, `site/api/_lib/openai/` | partial (relies on owner review) |
| Content that breaks the mature-content or minors rules | Single guideline document, QA checklist, owner approval before publish, age gate on chapter pages | `production/intimacy-and-mature-content.md`, `production/review-checklist.md`, `site/js/age-gate.js` | partial (human review) |
| Studio compromise used to change the repo | Token limited to this repo; changes arrive as PRs, not direct pushes | `site/api/_lib/publish/publisher.ts` | partial (branch protection on `main` unverified here) |
| Compromised dependency or Action | Lockfile with `npm ci`; actions pinned to full SHAs; `persist-credentials: false`; `permissions: contents: read` or `{}` | `site/package-lock.json`, `.github/workflows/*.yml` | partial (no Dependabot config or dependency audit step found) |
| Owner locked out by repeated failed logins | Global lock lasts 15 minutes; sign-in resumes after it | `site/api/_lib/auth/auth.ts` | accepted |

## Secrets and configuration

- Vercel environment variables: `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, `SESSION_SECRET`, `SESSION_TTL_HOURS`, `CRON_SECRET`, `DATABASE_URL`, `BLOB_STORE_ID`, `BLOB_READ_WRITE_TOKEN`, `GITHUB_TOKEN`, `GITHUB_REPOSITORY`, `GITHUB_BRANCH`, `GITHUB_DISPATCH_WORKFLOW`, `OPENAI_API_KEY`, `STUDIO_GENERATION_ENABLED`, `STUDIO_PUBLIC_URL`; Vercel system values `VERCEL_PROJECT_PRODUCTION_URL`, `VERCEL_URL`.
- GitHub Actions: variable `STUDIO_URL`, secret `STUDIO_CRON_SECRET` (heartbeat only).
- Local dev only: `STUDIO_DEV_REAL_OPENAI`, `PORT`. The dev server uses PGlite, an in-memory blob store and mocked OpenAI and GitHub (`docs/studio/SETUP.md`).

## Accepted risks

- The age gate is a browser courtesy check; public image files are reachable by direct URL. Reason: static hosting on a free tier; sensitive sheets are kept off public pages instead. Review 2027-06.
- Global login lockout can delay the owner by 15 minutes during an attack. Reason: protects the single account from guessing.
- An abandoned attempt's estimated cost stays counted. Reason: it may have been billed.

## Out of scope

- Vercel, Neon, OpenAI and GitHub platform security.
- Volume attacks against the free-tier hosting.
- A compromised owner device or account.

## Guidance for agents

- Free to change without extra review: story and canon files through the approval workflow, site copy and styling that keeps contrast and axe passing, tests, docs.
- Never weaken: `requireAdmin` on admin routes, cookie flags, CSRF checks, login throttling, bearer checks on worker routes, the generation master switch and budget checks, upload validation and re-encoding, `assertRepoPath`, private Blob storage, PR-only publishing and replacement confirmation, log redaction, the `/admin` CSP. Never commit secrets or private source material; never publish unapproved canon.

## Review log

- 2026-12-26: first version, written from the code at 6f762ac.
