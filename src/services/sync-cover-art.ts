import { buildArtFileName } from '../lib/build-art-file-name'
import { buildIgdbCoverUrl } from '../lib/build-igdb-cover-url'
import { findArtTasks } from '../lib/find-art-tasks'
import { findPlatformIdsForGame } from '../lib/find-platform-ids-for-game'
import { findSharedIgdbIds } from '../lib/find-shared-igdb-ids'
import { findUnknownSlugs } from '../lib/find-unknown-slugs'
import type { ArtManifest } from '../types/art-manifest'
import type { Console } from '../types/console'
import type { CoverArtPorts } from '../types/cover-art-ports'
import type { Game } from '../types/game'
import type { IgdbOverrides } from '../types/igdb-overrides'
import type { SyncReport } from '../types/sync-report'
import { resolveCoverForGame } from './resolve-cover-for-game'

export type SyncCoverArtInput = {
  games: Game[]
  consoles: Console[]
  manifest: ArtManifest
  overrides: IgdbOverrides
  existingFileNames: string[]
  refreshSlugs: string[]
  imageBaseUrl: string
}

export type SyncCoverArtResult = {
  manifest: ArtManifest
  report: SyncReport
}

export async function syncCoverArt(
  input: SyncCoverArtInput,
  ports: CoverArtPorts
): Promise<SyncCoverArtResult> {
  const tasks = findArtTasks(
    input.games,
    input.manifest,
    input.existingFileNames,
    input.refreshSlugs
  )
  const manifest: ArtManifest = { ...input.manifest }
  const report: SyncReport = {
    downloaded: [],
    notFound: [],
    failed: [],
    alreadyCached: input.games.length - tasks.length,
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
  if (tasks.some(({ action }) => action === 'resolve')) {
    await ports.client.authenticate()
  }

  for (const { game, action } of tasks) {
    try {
      let entry = manifest[game.slug]

      if (action === 'resolve') {
        // Space out IGDB queries to stay inside its rate limit.
        if (hasQueriedIgdb) {
          await ports.pause()
        }

        hasQueriedIgdb = true

        const resolved = await resolveCoverForGame(
          game,
          input.overrides[game.slug],
          ports.client,
          findPlatformIdsForGame(game, input.consoles)
        )

        if (!resolved) {
          report.notFound.push(game.slug)

          continue
        }

        entry = resolved
      }

      const image = await ports.downloadImage(
        buildIgdbCoverUrl(entry.imageId, input.imageBaseUrl)
      )

      await ports.saveImage(buildArtFileName(game.slug), image)
      manifest[game.slug] = entry
      report.downloaded.push({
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
