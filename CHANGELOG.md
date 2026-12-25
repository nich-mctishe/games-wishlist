# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Material UI interface: console tabs with logos, game cards, and a search box,
  a "hide owned" switch and a sort order. Light and dark follow the operating
  system.
- The current view (console, search, filters, sort) is kept in the address bar,
  so any filtered view can be bookmarked or shared.
- Cover art from IGDB, fetched once, committed to `public/art/` and recorded in
  `config/art-manifest.json`. `yarn art:fetch` only queries games it has not
  seen, and flags matches that were not exact for review.
- The deploy workflow runs the unit and integration tests before publishing,
  then checks that the live site serves the wishlist.
- Setup runbook covering where IGDB credentials live (GitHub Actions secrets in
  CI, `.env.local` or a shell variable locally), running the production build
  locally, and the route to production hosting.
- `config/igdb-overrides.yaml` to pin the right IGDB game when title matching
  is wrong.
- `yarn validate`, which checks the wishlist for duplicate slugs, unknown
  consoles, misspelled fields and inconsistent ownership. It runs before every
  build.
- GitHub Actions: a CI pipeline (lint, types, data, unit tests with an 80%
  coverage gate, integration tests, build) with a single `CI gate` check, a
  GitHub Pages deploy, and a workflow that opens a pull request with new cover
  art. Dependabot keeps dependencies and actions current.
- Unit tests for every module and integration tests for the page and for both
  command-line tools, written as Given / When / Then.
- Project rules, and testing, linting, review and changelog skills, in
  `CLAUDE.md` and `.claude/`.
- `ROADMAP.md`, and a runbook for one-time repository setup.

### Changed

- The site is now a static export that reads and validates `wishlist.yaml`
  directly at build time. The generated `wishlist.json` and its parser script
  are gone, so the data can no longer be out of date.
- Code reorganised into small single-purpose modules in layers (`lib`, `io`,
  `services`, `components`) with spelled-out names.
- Upgraded to Next.js 16 and React 19.2, moved to Yarn 4 through Corepack, and
  pinned Node 24 in `.nvmrc`.
- Corrected the names "Anno 1800", "Ghost of Tsushima", "Link's Awakening" and
  "It Takes Two" (the Tsushima slug changed to match).

### Removed

- Tailwind, Sass and PostCSS, replaced by Material UI.
- Create-next-app boilerplate images and the unused tick and cross icons.

### Security

- Removed `src/config/credentials.json`, which held an IGDB client id and
  secret, from the repository. **The secret was in a public repository's
  history and must be rotated**; see `docs/runbooks/repository-setup.md`.
- Credentials are now read from the environment only, sent in request bodies,
  and never printed. Error messages omit URLs' query strings.
