# Games Wishlist — Roadmap

A personal wishlist of games and consoles, built from `config/wishlist.yaml`.
Goals: nicer UI, cover art, CI, GitHub hosting, price-drop alerts, a first
home-sso integration, and (eventually) a Rust/WASM core.

## Status

| Phase | State |
|-------|-------|
| 0 Hygiene | Done in code. **You must still rotate the IGDB secret** (see `docs/runbooks/repository-setup.md`) |
| 1 Material UI | Done |
| 2 CI and GitHub hosting | Done in code. One-time repository settings are in the runbook |
| 3 Cover art | Done in code. Run the first fetch once the secret is rotated |
| 4 Price alerts | Not started. Infrastructure to be planned when we get there |
| 5 home-sso | **On hold.** To be explored in time |
| 6 Polish | Not started |
| 7 Rust and WebAssembly | **On hold.** A learning phase, to be explored in time |

## Guiding decisions

These shape the phase order. Revisit them if any assumption is wrong.

1. **YAML stays the source of truth.** Everything else (JSON, art, prices) is
   generated from it or sits beside it. No database until something forces one.
2. **Public and static now, behind home-sso later.** The wishlist is public
   data and is served as a static site today. In future the whole site moves
   behind home-sso as an auth layer. No CMS or editing back end is wanted;
   that would be overkill, and the YAML in git stays the way the list is
   edited. Because auth will be added in front of the site, nothing built now
   may assume the site is reachable by anonymous visitors forever.
3. **Keep the logic pure and separate from React.** Filtering, sorting, price
   comparison and validation live in `src/lib/` as plain functions over plain
   data. That is what makes the Rust/WASM swap in Phase 7 cheap.
4. **Secrets never enter the repo or the client bundle.** They live in GitHub
   Actions secrets (CI) and `.env.local` (dev). The repository is public, so
   this applies to everything: workflow logs, issues, fixtures and docs too.
5. **Everything is unit and integration tested, and modular.** One function
   or component per file in layers (`lib`, `io`, `services`, `components`), as
   in `financial-tracker-lambda`. The rules and skills are in `CLAUDE.md` and
   `.claude/`.

## Phase 0 — Hygiene (done, except one step only you can do)

- [ ] **Rotate the IGDB client secret.** It was committed to this public
      repository and is in git history. Steps in
      `docs/runbooks/repository-setup.md`.
- [x] Untrack `src/config/credentials.json`; credentials now come from
      `.env.local` or the environment. `.env.example` added.
- [x] Fix data typos: `Anno 1800`, `Ghost of Tsushima` (slug too),
      `Link's Awakening`, `It Takes Two`.
- [x] Validate the YAML (`yarn validate`): schema with strict keys, unique
      slugs, console references resolve, `owned` ⇒ `ownedOn`,
      `ownedOn` ⊆ `consoles` and only on owned consoles.
- [x] The site reads and validates `config/wishlist.yaml` directly at build
      time, so the generated `wishlist.json` and `parse-wishlist` script are
      gone. Validation also runs first in `yarn build`. (Yarn 4 does not run
      `pre*` scripts, so it is chained explicitly.)
- [x] Remove create-next-app boilerplate; drop Tailwind, Sass and PostCSS.
- [x] Code fixes from the review: no effect-driven state, keyed by slug, typed
      handlers, no `console.log`, console tiles are real tabs.

**Done when:** a fresh clone builds with no committed secrets and no stale
generated files. (True once the secret is rotated.)

## Phase 1 — UI with Material UI (done)

- [x] MUI v9 with the App Router emotion cache integration.
- [x] One theme in `src/theme/theme.ts`; light and dark follow the OS with no
      flash on load.
- [x] Console `Tabs` with logos and an "All consoles" tab; game `Card`s with
      `Chip`s; responsive CSS grid.
- [x] Search, an All / Wishlist / Library toggle and sort (name / owned first /
      played first), all pure functions in `src/lib/`.
- [x] Game details side panel (`?game=slug`): cover, synopsis, and pills for
      the consoles a game is owned and available on.
- [x] On a phone the filters collapse behind a Filters button.
- [x] An "Hours to beat" filter (`?hours=25-to-50`) narrows the games by the
      figure each card shows.
- [x] SCSS removed.
- [x] Data is loaded in a server component at build time; only the view is a
      client component.

**Done when:** no SCSS/Tailwind left, everything is keyboard navigable, and
filters work with state in the URL (`?console=ps5&show=wishlist`) so views are
linkable. (Met; covered by unit and integration tests.)

## Phase 2 — CI and GitHub hosting (done in code)

- [x] `ci.yml` on pull requests and pushes to `main`: data validation, lint,
      typecheck, unit tests with an 80% coverage gate, integration tests, and
      a build. A single **CI gate** job is the one check to require.
- [x] Static export (`output: 'export'`).
- [x] `deploy.yml` publishes to GitHub Pages on push to `main`, with the
      `basePath` set to `/<repository>`.
- [x] Dependabot for npm and GitHub Actions; actions pinned by major version.
- [ ] **One-time settings** (Pages source, workflow permissions, branch
      protection requiring `CI gate`) can only be set in the GitHub web UI;
      see `docs/runbooks/repository-setup.md`.

**Done when:** merging a YAML edit to `main` updates the live site with no
manual steps. (Needs the one-time settings above.)

## Phase 3 — Cover art (IGDB) (done in code)

- [x] `yarn art:fetch` (`tools/fetch-cover-art.ts`): for each game lacking art,
      query IGDB through the Twitch client-credentials flow and record the
      match and its image id. The page links to IGDB's image host, so no
      image is stored in the repository.
- [x] Cache: `config/art-manifest.json` records which IGDB game each cover came
      from; games in it are never queried again. Matching prefers real games over bundles and
      DLC and the platforms each game is wanted on. Wrong matches are fixed by
      hand in `config/igdb-overrides.yaml` (find ids with `yarn art:search`);
      non-exact matches are flagged in the report. `--refresh <slug>` fetches one game again.
- [x] Rate limiting: sequential queries with a configurable delay.
- [x] `yarn availability` keeps each game's consoles in line with IGDB.
      Console ownership (owned or wishlist) is shown in the UI.
- [x] Images are committed, so builds and deploys never depend on IGDB.
      (No `sharp` step: IGDB serves a sized `t_cover_big` image, which is
      already small, so there was nothing to resize.)
- [x] `update-cover-art.yml` opens a pull request when the wishlist changes,
      weekly, or on demand, with the report as its description.
- [x] Placeholder tile in the UI for games with no art.
- [x] `yarn facts:fetch` saves each matched game's IGDB synopsis, genres and
      time to beat to `config/game-facts.json` for the game details panel and
      the card's duration chip. IGDB has no price data; prices belong to
      Phase 4.
- [x] **First real run.** Done against the live IGDB: 61 of 61 covers
      fetched. Real data showed that matching by title alone chose bundles and
      the wrong editions, which led to the ranking described above.
- [ ] Check IGDB's terms for attribution and usage requirements before relying
      on the images, summaries and times publicly. The page already credits IGDB.com.

**Done when:** adding a game to the YAML and running the workflow yields a PR
containing its art.

## Phase 4 — Price-drop alerts

This is the riskiest phase because there is no single clean price source
across platforms. Spike first. The infrastructure (where the scheduled checks
run, where history and secrets live) is deliberately not decided yet; plan it
when this phase starts. The price checker may later be written in Rust, as its
own feature (see Phase 7).

**The repository is public.** Alert thresholds are harmless, but the way
alerts reach your phone is not: a push topic is effectively a password. Keep
the notification target in a secret or private store, never in `config/`, in
workflow logs, or in a pull request.

- [ ] **Spike (1–2 evenings):** for each platform on the list, find a price
      source that is legitimate and stable enough to depend on.
  - PC/Mac: aggregator APIs (e.g. IsThereAnyDeal) exist and are the easy case.
  - PlayStation / Xbox / Switch store prices and console hardware prices:
    probably need retailer feeds or scraping, which is fragile and may breach
    terms. Evaluate before committing to scope.
  - Decide per platform: supported, manual-only, or out of scope.
  - I haven't verified any of these sources; treat the above as leads.
- [ ] Data model: `config/prices.json` (latest) and `config/price-history.json`
      (append-only), keyed by game slug + platform. Consoles are tracked only
      where `owned: false` — this is derived from the YAML, not configured
      twice.
- [ ] Alert rules in the YAML, per game or console: `targetPrice` and/or
      "any drop of X%". Default for every unowned item can be "lowest price
      seen".
- [ ] Scheduled workflow (daily cron): fetch prices, compare to the previous
      run, and notify on a real drop. Skip games you own.
- [ ] Notification channel — pick one: ntfy.sh (push to phone, no account),
      email, or an auto-opened GitHub issue. Start with ntfy; it is the least
      setup.
- [ ] Deduplicate alerts (don't re-notify at the same price) and avoid
      false drops from currency or region glitches.
- [ ] Show current/lowest price on the cards; a small sparkline from history
      is a good later extra.

**Done when:** a real price drop on a tracked item reaches your phone once,
without you doing anything.

## Phase 5 — home-sso integration (on hold)

**On hold.** To be explored in time. The long-term aim is to put the whole
site behind home-sso as an auth layer, with no CMS. The notes below are kept
for when we get there.

Design target: this app is the first relying party to exercise home-sso, so it
should authenticate the standard way (OIDC authorization-code flow with PKCE)
rather than anything bespoke.

- [ ] Write down what home-sso must provide: OIDC discovery URL, client
      registration for this app, redirect URIs, and the claims/groups to
      expect. Gaps found here are the test result.
- [ ] Decide where auth runs. A static Pages site cannot protect anything by
      itself. Options:
  1. **Public site + small authenticated API** on the home box (alert rules,
     "mark owned/played", price overrides). The static UI calls it with a
     token from OIDC. Preferred: keeps Pages hosting and gives a real SSO
     test.
  2. **Host the whole app on the home box** behind home-sso (e.g. via a
     reverse-proxy auth gate), dropping Pages.
  3. Browser-only OIDC with PKCE against the static site. Works, but the
     tokens guard nothing server-side, so it's only useful for a UI-level
     demo.
- [ ] Define the first protected actions: edit alert thresholds, toggle
      owned/played. Writes go back to `wishlist.yaml` through a commit/PR (via
      the GitHub API) so git stays the source of truth.
- [ ] Authorisation: one role is enough ("owner"); check the group claim
      server-side, not in the UI.
- [ ] Deployment of any server component follows your normal home-sso
      pipeline conventions (pipeline only, no manual changes on the box).
- [ ] Logout, token expiry, and refresh handling — the bits that usually
      reveal SSO problems.

**Done when:** you can log in via home-sso, change an alert threshold, and the
change lands as a commit.

## Phase 6 — Polish

- [ ] "Status" instead of two booleans (wishlist / owned / playing / played /
      dropped), plus a priority field. Migrate the YAML with a script.
- [ ] PWA/offline for the read path.
- [x] Tests for `src/lib/`: already in place for every module, and they are
      the spec for any later port.
- [ ] **Accessibility.** Today the page has named controls, keyboard access and
      tests for both, but no audit. Make it a standing check:
  - [ ] Automated checks with axe in the UI integration tests, so a regression
        fails CI, plus a Lighthouse pass on the built site.
  - [ ] Colour contrast checked in both light and dark.
  - [x] Never rely on colour alone. The console pills use a green or blue
        border for "you own the console", so a tick badge marks "you own the
        game here", and the hover and screen reader text spell it out.
  - [ ] Keyboard and screen reader walk-through of the filters, the game panel
        and the console tabs, including focus returning to the card when the
        panel closes.
  - [ ] Respect reduced motion and large text sizes.
- [ ] **Dark mode.** The theme already follows the operating system, with no
      flash on load. Add a light / dark / system choice in the page that is
      remembered in the browser, and check the cover placeholder and every logo
      in both.
- [x] **Real console logos.** The PlayStation 4 and 5, Xbox Series X, Nintendo
      Switch, Mac, Android and PC logos now come from the open Simple Icons
      (CC0) and Material Design Icons (Apache 2.0) sets, recoloured to pass
      contrast on white and dark backgrounds. Sources, versions and licences
      are in `docs/console-logos.md`.
  - [ ] The Xbox 360 and Switch 2 are still placeholder badges, because no open
        set has them. Replace them if one appears, or draw them.
  - [ ] Check IGDB's terms before linking or storing its own platform logos,
        and the trademark position of every logo.

## Phase 7 — Rust and WebAssembly (on hold)

**On hold.** A learning phase, to be explored in time. If the price checker is
written in Rust, it will be planned as a separate feature at that point.

Be upfront: with ~60 games, WASM gives no performance win. This phase is for
learning, so pick the slices where Rust actually fits.

- [ ] **Slice A (native Rust, not WASM): the price checker.** It's a
      scheduled, network-heavy job and a natural fit for a small CLI
      (`reqwest`, `serde`, `tokio`). Run it from the Actions workflow.
- [ ] **Slice B (WASM): the core library.** Port `src/lib/` — YAML parsing,
      schema validation, filter/sort — to a crate compiled with `wasm-pack`
      (`wasm-bindgen`), and consume it from the Next app. The same crate
      then powers the CLI in Slice A and the CI schema check, so there is one
      implementation of the rules.
- [ ] **Slice C (optional): the whole front end** in Leptos/Yew/Dioxus. Only
      if A and B went well; it replaces MUI, so decide deliberately.
- [ ] Keep the TypeScript implementation alive until the Rust version passes
      the Phase 6 test suite unchanged.

## Suggested order and sizing

| Phase | Effort | Depends on |
|-------|--------|------------|
| 0 Hygiene | small | — |
| 1 MUI UI | medium | 0 |
| 2 CI + Pages | small | 0 (1 helpful) |
| 3 Cover art | medium | 2 |
| 4 Price alerts | large, spike first | 2 |
| 5 home-sso | medium–large | 2; needs home-sso ready |
| 6 Polish | small–medium | 1 |
| 7 Rust/WASM | open-ended | 6 (tests) |

Phases 3 and 4 are independent and can run in either order. Phase 5 can start
as soon as home-sso is ready, in parallel with 3 and 4.

## Open questions

Answered so far: the wishlist stays public for now and moves behind home-sso
later; there will be no CMS; alert infrastructure and the Rust checker are
planned when we get there.

- Which price sources are acceptable to you, including scraping? (Phase 4)
- Which alert channel: phone push, email, or GitHub? (Phase 4)
- Does IGDB's licence require attribution on the site? (Phase 3)
