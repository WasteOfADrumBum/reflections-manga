# Provenance ledger: Reflections Manga

Who made each merged change, and why. Append-only: the agent that makes a pull request adds one line in the same PR, and nobody edits or removes earlier lines. On a merge conflict, keep every line from both sides, in date order. Reviews, approvals and merges are recorded in each PR's Provenance section.

Rules: `.ai/shared/provenance.md` (One Small AI Engineering Standards). Agent ids: `claude-duet`, `claude-code`, `chatgpt-codex`, `chatgpt`, `grok-bulma`, `copilot`, `gemini`, `joshua`.

One line per pull request, oldest first: `- <date, UTC> | <#PR or branch> | <agent>: <role> | <why>`.

- 2026-12-28 | #50 | claude-duet: made | adopt AI provenance (ai-standards 1.3.0): agent instructions, PR template, this ledger and an advisory check
- 2026-12-28 | #51 | claude-duet: made | type-check the site with TypeScript 7 via an alias while ESLint stays on 6.x, so Dependabot stops opening TS 7 PRs that cannot install
- 2026-12-30 | #54 | chatgpt-codex: made | stage chapter 001 v2 pages 007–011 for owner artwork review
- 2026-12-30 | #55 | chatgpt-codex: made | generated and staged chapter 001 v2 pages 015–017, alt text and content indexes; historical entry for merged batch
- 2026-12-31 | #57 | claude-duet: made | wired Toto's chapter 001 v2 pages 021–030 into the reader from Toto's art checkpoints and alt text
- 2026-12-31 | #56 | chatgpt-codex: made | generated and staged chapter 001 v2 pages 018–020, alt text and content index; historical entry for merged batch
- 2027-01-02 | #58 | chatgpt-codex: made | generated and staged chapter 002 v1 pages 001–004, draft script/prompts and alt text; historical entry for merged batch
- 2027-01-02 | #59 | chatgpt-codex: made | generated and staged chapter 002 v1 pages 005–008 and actual alt text; historical entry for merged batch
- 2027-01-02 | #60 | chatgpt-codex: made | generated and staged chapter 002 v1 pages 009–012 in the reader; historical entry for merged batch
- 2027-01-02 | #61 | claude-duet: made | wired Toto's chapter 002 v1 pages 013–016 into the reader from Toto's art checkpoint and alt text, completing the 16-page draft
