# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- An "Hours to beat" filter narrows the games to under 10 hours, 10 to 25, 25
  to 50, or 50 and over, using the same figure each card shows. Games IGDB has
  no time for are hidden while a band is chosen. It is kept in the address as
  `?hours=25-to-50`, so a filtered view can be linked.
- A tick on a console's pill shows where you own the game itself, so it no
  longer depends on colour. The green border still means you have the console.
  Hovering or listening to a pill says it in words: "you own this game here",
  or "you have the console, not this game".
- Clicking a game opens a side panel with its cover, whether it is owned and
  played, its genres, IGDB synopsis and time to beat (quick run, normal pace,
  everything), and pills for the consoles it is owned on and available on (green: you own the console, blue: it is on your wishlist). The
  open game is kept in the address as `?game=stray`, so it can be linked, and
  the back button closes it.
- The Nintendo Switch 2 is a console (not owned yet, with a placeholder logo),
  added to the 25 games IGDB lists on it, and The Legend of Zelda: Ocarina of
  Time (Remake) joined the wishlist.
- The wishlist gained Kingdom Come: Deliverance II, Pokémon Legends: Z-A and
  Arceus, Advance Wars 1+2: Re-Boot Camp, Final Fantasy VII Revelation, Mount &
  Blade II: Bannerlord, Assassin's Creed Black Flag Resynced, The Outer Worlds
  2, Mafia: The Old Country, 007 First Light, Resident Evil Requiem, Horizon Call
  of the Mountain, Atomfall and Indiana Jones and the Great Circle.
- The wishlist gained Europa Universalis V, and the library gained the PlayStation 4
  discs you own (Red Dead Redemption 2, Grand Theft Auto V, Vampyr, both
  Uncharted games, The Outer Worlds, Shadow of the Tomb Raider, L.A. Noire and
  The Last of Us Remastered) plus NHL 26 on the PlayStation 5. It Takes Two is
  now marked played.
- The Xbox 360 is a console, and the library now lists the games bought on
  PlayStation, the Nintendo Switch and Steam. Steam games are owned on PC even
  though the PC itself is not.
- Choosing Library with a console selected lists only the games you own on
  that console, not games that are merely available on it.
- Each card shows "About 13 h to beat" when IGDB has player-reported times.
- `yarn facts:fetch` saves each matched game's IGDB synopsis, genres and time
  to beat to `config/game-facts.json`. It only asks about games missing
  something, and the weekly cover art workflow fetches them for new games too.
  About a quarter of games, mostly unreleased ones and open-ended sims, have no
  time to beat on IGDB. The page credits IGDB.
- On a phone the filters collapse behind a Filters button beside the search
  box, so the games start at the top of the page.
- Material UI interface: console tabs with logos, game cards, and a search box,
  a "hide owned" switch and a sort order. Light and dark follow the operating
  system.
- The current view (console, search, filters, sort) is kept in the address bar,
  so any filtered view can be bookmarked or shared.
- Cover art from IGDB. `yarn art:fetch` matches each game once and records the
  IGDB game and image id in `config/art-manifest.json`; the page links straight
  to IGDB's image host, so no images are stored in the repository. It only
  queries games it has not seen, and flags matches that were not exact for
  review.
- Cover matching considers the kind of release (a game, not a bundle, DLC or
  update), the platforms the game is wanted on, and roman against arabic
  numerals. Titles with accents are searched without them, because IGDB's
  search misses them. Consoles in `config/wishlist.yaml` carry
  `igdbPlatformIds` for this.
- `yarn availability` asks IGDB which consoles each game is on, counting its
  ports and remasters, and reports where `config/wishlist.yaml` differs. With
  `--apply` it adds the missing consoles, keeping comments and layout; with
  `--prune` it also removes consoles IGDB does not list, except any the game
  is owned on. PS4 counts for the PS5 and Xbox One for the Series X, because
  of backwards compatibility.
- An All / Wishlist / Library toggle replaces the "hide owned" switch, so the
  same page is a wishlist (games not owned) and a library (games owned). It is
  kept in the address as `?show=wishlist` or `?show=library`; older
  `?hideOwned=1` links still show the wishlist.
- The console tabs wrap onto extra rows instead of scrolling sideways, so every
  console is visible at once.
- Console ownership is visible: each console tab says Owned or Wishlist, a line
  above the tabs lists what you own and what you want, and a game card marks
  consoles you do not own as "(wishlist)". PC is a console you can own or want.
- The sync report warns when two entries resolve to the same IGDB game, and
  when recorded covers belong to games no longer on the wishlist.
- `yarn art:search "<name>"` lists what IGDB has under a name, best match first,
  with each result's id, type, year and which of your consoles it is on, so the
  right id can be copied into `config/igdb-overrides.yaml`.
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
- `AGENTS.md`, the Next.js guidance that `next dev` writes for coding agents,
  is now committed, so it no longer shows up as an untracked file.

### Changed

- The project now runs on Node 26 (LTS), set in `.nvmrc`, which CI and the
  deploy workflows read, and in `engines`. Node 25 and later no longer bundle
  Corepack, so local setup installs it once with `npm install -g corepack`.
- Console logos for the PlayStation 4 and 5, Xbox Series X, Nintendo Switch,
  Mac, Android and PC now come from the open Simple Icons and Material Design
  Icons sets, in brand colours that stay readable in light and dark. The
  Xbox 360 and Switch 2 keep their placeholder badges. Sources and licences are
  in `docs/console-logos.md`.
- `src/lib` and `src/types` are split into subfolders by theme (`igdb`, `covers`,
  `availability`, `facts`, `validation`, `view`, `project`, `text`), and no
  folder may hold more than 20 source files. `yarn check:folders` enforces it
  and CI runs it.
- A game may be owned on a console you do not own yet, such as a PlayStation 5
  library bought ahead of the console, so the check that forbade it is gone.

- The site is now a static export that reads and validates `wishlist.yaml`
  directly at build time. The generated `wishlist.json` and its parser script
  are gone, so the data can no longer be out of date.
- Code reorganised into small single-purpose modules in layers (`lib`, `io`,
  `services`, `components`) with spelled-out names.
- Upgraded to Next.js 16 and React 19.2, moved to Yarn 4 through Corepack, and
  pinned Node 24 in `.nvmrc`.
- Corrected the names "Anno 1800", "Ghost of Tsushima", "Link's Awakening" and
  "It Takes Two" (the Tsushima slug changed to match).
- The roadmap now shows the tick badge and the console logos as done, and
  lists what is left of the logos: the Xbox 360 and Switch 2 badges and the
  IGDB terms check.

### Removed

- Tailwind, Sass and PostCSS, replaced by Material UI.
- Create-next-app boilerplate images and the unused tick and cross icons.

### Security

- Removed `src/config/credentials.json`, which held an IGDB client id and
  secret, from the repository. **The secret was in a public repository's
  history and must be rotated**; see `docs/runbooks/repository-setup.md`.
- Credentials are now read from the environment only, sent in request bodies,
  and never printed. Error messages omit URLs' query strings.
