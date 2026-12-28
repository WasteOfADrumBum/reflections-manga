# TypeScript 7

The site (`site/`) is type-checked with TypeScript 7. ESLint stays on TypeScript 6 until typescript-eslint supports 7.

## What runs on which version

- **TypeScript 7** (`typescript7` in `site/package.json`, an npm alias for `typescript@^7`): `npm run typecheck`. CI runs
  it in "Lint, types, tests, bundle".
- **TypeScript 6** (`typescript` in `site/package.json`): ESLint only. typescript-eslint needs TypeScript's JavaScript
  API, which TypeScript 7 does not ship, and its peer range stops below 6.1.

Tests (Vitest) and the bundle (esbuild) strip types and use neither.

## What was relaxed

Nothing is turned off. `.github/dependabot.yml` ignores `typescript` 7 and later for `/site`, so the 6.x copy ESLint
needs is not replaced (this is why Dependabot PR #43, typescript 7.0.2, could not install). The `typescript7` alias still
gets updates.

## Recheck periodically

```bash
npm view typescript-eslint peerDependencies
```

Once it accepts TypeScript 7: move `typescript` to `^7`, drop the `typescript7` alias and the Dependabot ignore, and
point `typecheck` back at plain `tsc`.
