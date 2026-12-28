# Games Wishlist

A personal video-game wishlist, filterable by console, published as a static
site on GitHub Pages. The list lives in [`config/wishlist.yaml`](config/wishlist.yaml);
edit it, merge, and the site updates itself.

See [`ROADMAP.md`](ROADMAP.md) for where it is going.

## Quick start

```bash
nvm use                 # Node version from .nvmrc
npm install -g corepack # once per Node install: Node 25+ no longer bundles it
corepack enable         # provides the Yarn version pinned in package.json
yarn install
yarn dev                # http://localhost:3000
```

## Adding a game

Add an entry to `config/wishlist.yaml`:

```yaml
- name: Stray
  slug: stray                 # lower-case words joined by hyphens, unique
  consoles: [ps4, ps5]        # slugs from the consoles list above
  owned: false
  played: false
  # ownedOn: [ps5]            # required when owned: true
```

Then run `yarn validate`. It catches duplicate slugs, unknown consoles,
misspelled fields, and inconsistent ownership before the site is built.
Pull requests run the same check.

## Cover art

Covers come from [IGDB](https://www.igdb.com). Nothing is downloaded or
stored: `config/art-manifest.json` records which IGDB game each title matched
and its image id, and the page links straight to IGDB's image host. If that
host is unreachable a cover simply does not load.

```bash
cp .env.example .env.local      # or export the variables from ~/.zshrc
yarn art:fetch                  # match games that have no cover yet
yarn art:fetch --refresh stray  # fetch one game's cover again
yarn art:search "Silent Hill"    # list IGDB candidates and ids, best first
yarn facts:fetch            # save IGDB synopsis, genres, time to beat
yarn availability              # compare each game's consoles with IGDB
yarn availability --apply      # add the consoles IGDB lists (--prune also removes)
```

- Games are matched by title. The report flags any match that was not exact;
  if one is wrong, put the correct IGDB id in
  [`config/igdb-overrides.yaml`](config/igdb-overrides.yaml) and refresh it.
- `config/art-manifest.json` records which IGDB game each cover came from.
  Games already in it are never queried again.
- CI does this for you: the **Update cover art** workflow opens a pull request
  whenever the wishlist changes, and weekly.

## Commands

| Command | Purpose |
|---------|---------|
| `yarn dev` | Run locally |
| `yarn build` | Validate data, then build the static site into `out/` |
| `yarn validate` | Check the data files in `config/` |
| `yarn lint` | ESLint |
| `yarn typecheck` | TypeScript |
| `yarn check:folders` | Fail if a folder holds more than 20 source files |
| `yarn test:coverage` | Unit tests, failing below 80% coverage |
| `yarn test:integration` | UI and pipeline integration tests |
| `yarn art:fetch` | Fetch missing cover art |
| `yarn art:search "<name>"` | List IGDB matches and ids for a game |
| `yarn facts:fetch` | Save each matched game's IGDB synopsis, genres and time to beat |
| `yarn availability` | Check each game's consoles against IGDB |

## How the code is organised

```
config/            wishlist.yaml (the data), art manifest, IGDB overrides
src/
  app/             Next.js page and layout (thin)
  components/      one MUI component per folder, with its test
  hooks/           React state glue
  services/        orchestration: load data, sync cover art, CLI runners
  lib/<theme>/     pure functions, grouped by theme: igdb, view, facts, ...
  io/              the only code with side effects: files, network, process
  schemas/ types/  Zod schemas and the types inferred from them (types
                   are grouped by theme like lib)
  testing/         test builders and helpers
tools/             command-line entry points (thin)
tests/integration/ UI tests and Cucumber pipeline tests
```

Each file holds one function or component, no folder holds more than 20
source files, and each layer depends only on the ones below it. The rules are in [`CLAUDE.md`](CLAUDE.md) and `.claude/rules/`.

## Testing

Everything has unit tests (Vitest and Testing Library) and integration tests
(the real page against the real YAML, and the real command-line tools against
a local mock of Twitch and IGDB). No test needs network access or credentials.

## Deployment

Pushes to `main` build and publish to GitHub Pages through
`.github/workflows/deploy.yml`. One-time repository setup, including rotating
the IGDB credentials, is in
[`docs/runbooks/repository-setup.md`](docs/runbooks/repository-setup.md).
