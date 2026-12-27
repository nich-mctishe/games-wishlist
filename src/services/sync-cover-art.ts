import { findGamesNeedingCovers } from '../lib/covers/find-games-needing-covers'
import { findPlatformIdsForGame } from '../lib/igdb/find-platform-ids-for-game'
import { findSharedIgdbIds } from '../lib/igdb/find-shared-igdb-ids'
import { findUnknownSlugs } from '../lib/validation/find-unknown-slugs'
import type { ArtManifest } from '../types/covers/art-manifest'
import type { Console } from '../types/wishlist/console'
import type { CoverArtPorts } from '../types/covers/cover-art-ports'
import type { Game } from '../types/wishlist/game'
import type { IgdbOverrides } from '../types/igdb/igdb-overrides'
import type { SyncReport } from '../types/covers/sync-report'
import { resolveCoverForGame } from './resolve-cover-for-game'

export type SyncCoverArtInput = {
  games: Game[]
  consoles: Console[]
  manifest: ArtManifest
  overrides: IgdbOverrides
  refreshSlugs: string[]
}

export type SyncCoverArtResult = {
  manifest: ArtManifest
  report: SyncReport
}

export async function syncCoverArt(
  input: SyncCoverArtInput,
  ports: CoverArtPorts
): Promise<SyncCoverArtResult> {
  const pending = findGamesNeedingCovers(
    input.games,
    input.manifest,
    input.refreshSlugs
  )
  const manifest: ArtManifest = { ...input.manifest }
  const report: SyncReport = {
    matched: [],
    notFound: [],
    failed: [],
    alreadyMatched: input.games.length - pending.length,
    unknownRefreshSlugs: findUnknownSlugs(input.refreshSlugs, input.games),
    unusedOverrideSlugs: findUnknownSlugs(
      Object.keys(input.overrides),
      input.games
    ),
    sharedCovers: [],
    staleCoverSlugs: findUnknownSlugs(Object.keys(input.manifest), input.games),
  }
  let hasQueriedIgdb = false

  // Only ask Twitch for a token when IGDB actually has to be queried. A bad
  // credential then fails the whole run once, instead of once per game.
  if (pending.length > 0) {
    await ports.client.authenticate()
  }

  for (const game of pending) {
    try {
      // Space out IGDB queries to stay inside its rate limit.
      if (hasQueriedIgdb) {
        await ports.pause()
      }

      hasQueriedIgdb = true

      const entry = await resolveCoverForGame(
        game,
        input.overrides[game.slug],
        ports.client,
        findPlatformIdsForGame(game, input.consoles)
      )

      if (!entry) {
        report.notFound.push(game.slug)

        continue
      }

      manifest[game.slug] = entry
      report.matched.push({
        slug: game.slug,
        igdbName: entry.igdbName,
        igdbId: entry.igdbId,
        matchKind: entry.matchKind,
      })
    } catch (error) {
      report.failed.push({
        slug: game.slug,
        reason: (error as Error).message,
      })
    }
  }

  report.sharedCovers = findSharedIgdbIds(manifest)

  return { manifest, report }
}
