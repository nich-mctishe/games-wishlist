# Repository setup (one time)

Some settings can only be changed in the GitHub and Twitch web interfaces.
Do these once, in this order.

## 1. Rotate the IGDB credentials (urgent)

`src/config/credentials.json` was committed to this public repository in the
first commit, so the old client secret is public and in the git history.
Treat it as compromised.

1. Open the [Twitch developer console](https://dev.twitch.tv/console/apps) and
   select the application used for IGDB.
2. Choose **New Secret** to issue a fresh secret. This revokes the old one.
3. Put the new values in your local `.env.local` (see `.env.example`), and add
   them as repository secrets in step 2 below. Never paste them anywhere else.

Rotating is enough to make the leaked value useless. Removing it from history
is optional, because it is already public and may be cached or forked. If you
want to, use `git filter-repo --path src/config/credentials.json --invert-paths`
and force-push, which rewrites every commit hash and breaks existing clones.

## 2. Add the Actions secrets

Settings → Secrets and variables → Actions → **New repository secret**:

| Secret | Value |
|--------|-------|
| `IGDB_CLIENT_ID` | Twitch application client id |
| `IGDB_CLIENT_SECRET` | the new client secret |
| `ART_PR_TOKEN` (optional) | a fine-grained personal access token limited to this repository, with **Contents** and **Pull requests** read and write |

`ART_PR_TOKEN` matters because pull requests opened with the built-in token do
not trigger CI, so the required `CI gate` check would never report and the
cover-art pull request could not merge. Without it, close and re-open the pull
request to trigger CI.

## 3. Enable GitHub Pages

Settings → Pages → **Build and deployment → Source: GitHub Actions**.

The site is then served at `https://<owner>.github.io/<repository>/`. The
deploy workflow sets `BASE_PATH` to `/<repository>`. If you add a custom
domain that serves the site from its root, remove that `BASE_PATH` from
`.github/workflows/deploy.yml` and `ci.yml`.

## 4. Let Actions open pull requests

Settings → Actions → General → Workflow permissions: choose **Read and write
permissions** and tick **Allow GitHub Actions to create and approve pull
requests**.

## 5. Protect `main`

Settings → Branches → Add branch ruleset for `main`:

- Require a pull request before merging.
- Require status checks to pass, and select **CI gate**.
- Require branches to be up to date before merging.
- Block force pushes.

`CI gate` is the one check to require. It fails if any other CI job fails, so
new jobs never need the ruleset to be edited.

## 6. Local setup

```bash
nvm use
npm install -g corepack        # once per Node install: Node 25+ no longer bundles it
corepack enable && yarn install
yarn dev                       # the site, at http://localhost:3000
```

### Where the IGDB credentials live

The same two variable names are used everywhere, and the code only ever reads
them from the process environment (`src/lib/igdb/read-igdb-settings.ts`):

| Where | How | Used for |
|-------|-----|----------|
| GitHub Actions | Repository secrets `IGDB_CLIENT_ID` and `IGDB_CLIENT_SECRET`, injected as `env:` on the single step that needs them | The **Update cover art** workflow |
| Your machine, option A | `cp .env.example .env.local` and fill it in. The file is git-ignored | `yarn art:fetch` |
| Your machine, option B | `export IGDB_CLIENT_ID=...` in `~/.zshrc` (or a `chmod 600` file it sources) | `yarn art:fetch` |

If both A and B are present, the variable already exported in your shell wins,
and `.env.local` only fills in what is missing. This is covered by a unit test.

Option A is the narrower one: only this tool reads the file. Option B puts the
secret into every process started from your shell, so prefer it only if you
want one set of credentials shared by several projects. In both cases the
values never go in the repository or in a URL, and a Cucumber scenario checks
that the output does not contain the secret when IGDB rejects it.

Set the Actions secrets in the GitHub UI (step 2), or from your own terminal
with `gh secret set IGDB_CLIENT_SECRET`, which prompts for the value so it
never lands in your shell history.

Then fetch the first covers:

```bash
yarn art:fetch                 # needs the credentials above
```

Commit `config/art-manifest.json` afterwards, or let the
**Update cover art** workflow do it: run it once from the Actions tab.

## 7. Run the production build locally

This is the same artefact that gets deployed, so run it before merging.

```bash
yarn build                                   # validates, then writes out/
python3 -m http.server 4173 --directory out  # http://127.0.0.1:4173
```

To rehearse the GitHub Pages address, build with
`BASE_PATH=/<repository> yarn build` instead. The site then expects to be
served under that path, exactly as it is on Pages.

## 8. Route to production

The site is a folder of static files (`out/`), so it does not depend on any
one host.

1. **Now: GitHub Pages.** Steps 3 to 5 above. Every merge to `main` runs
   `deploy.yml`, which builds with `BASE_PATH` and publishes `out/`. No
   secrets are involved at deploy time, because covers are committed.
2. **A custom domain** on Pages needs only the DNS record and the setting in
   Pages; then remove `BASE_PATH` from the two workflows.
3. **Later, behind home-sso:** `out/` can be served by any web server or
   reverse proxy, so the auth layer goes in front of it without changing the
   site. That is Phase 5 in `ROADMAP.md`, currently on hold.

## Checking it works

- Open a pull request: **CI gate** should appear and go green.
- Merge it: **Deploy to GitHub Pages** should publish the site.
- Actions → **Update cover art** → Run workflow: it should open a pull request.
