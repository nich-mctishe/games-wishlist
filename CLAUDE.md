# games-wishlist — project rules

A personal video-game wishlist, published as a static site on GitHub Pages.
`config/wishlist.yaml` is the single source of truth; everything else (cover
art, later price alerts) is derived from it or sits beside it.

These rules are always in effect.

@.claude/rules/coding-standards.md
@.claude/rules/testing.md
@.claude/rules/security.md
@.claude/rules/git-and-pr.md

## Project aims

- Short term: the wishlist site, cover art, CI and hosting on GitHub.
- Later: price-drop alerts, then access behind home-sso. Both are planned in
  `ROADMAP.md`; do not build ahead of the roadmap.
- The repository is **public**. Treat every file, commit and CI log as public.

## Golden rules

1. No secrets in the repo, ever. See `security.md`.
2. Every module ships with unit tests, and every pipeline or page with an
   integration test. See `testing.md`.
3. One function or component per file, spelled-out names. See
   `coding-standards.md`.
4. Plain English commits and a passing `CI gate` are required to merge. See
   `git-and-pr.md`.

## Commands

Use Node from `.nvmrc` (`nvm use`) and `corepack enable` once for Yarn.

| Command | Purpose |
|---------|---------|
| `yarn dev` | Run the site locally |
| `yarn validate` | Check `config/` data files |
| `yarn lint` / `yarn typecheck` | ESLint / TypeScript |
| `yarn check:folders` | Fail if a folder holds more than 20 source files |
| `yarn test:coverage` | Unit tests with the 80% gate |
| `yarn test:integration` | UI and pipeline integration tests |
| `yarn art:fetch` | Fetch missing cover art (needs IGDB credentials) |
| `yarn art:search "<name>"` | List IGDB candidates and ids for a game |
| `yarn facts:fetch` | Save IGDB synopsis, genres and time to beat for matched games (needs IGDB credentials) |
| `yarn availability` | Compare each game's consoles with IGDB (`--apply`, `--prune`) |
| `yarn build` | Validate, then build the static site into `out/` |

## Skills

- `.claude/skills/unit-test` — write Vitest unit tests
- `.claude/skills/integration-testing` — write Cucumber and UI integration tests
- `.claude/skills/linting` — run and satisfy the linter
- `.claude/skills/code-review` — review before finishing
- `.claude/skills/changelog` — keep `CHANGELOG.md` current
