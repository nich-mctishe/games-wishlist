import { readTextFile } from '../io/read-text-file'
import { writeTextFile } from '../io/write-text-file'
import { collectIgdbPlatforms } from '../lib/availability/collect-igdb-platforms'
import { applyConsoleAvailabilityChanges } from '../lib/availability/apply-console-availability-changes'
import { findConsoleAvailabilityChanges } from '../lib/availability/find-console-availability-changes'
import { formatConsoleAvailabilityReport } from '../lib/availability/format-console-availability-report'
import { parseAvailabilityArguments } from '../lib/project/parse-availability-arguments'
import { readIgdbSettings } from '../lib/igdb/read-igdb-settings'
import { resolveProjectPaths } from '../lib/project/resolve-project-paths'
import { splitIntoChunks } from '../lib/text/split-into-chunks'
import type { ConsoleAvailabilityChange } from '../types/availability/console-availability-change'
import type { IgdbClient } from '../types/igdb/igdb-client'
import type { IgdbSettings } from '../types/igdb/igdb-settings'
import { createIgdbClient } from './create-igdb-client'
import { loadArtManifest } from './load-art-manifest'
import { loadWishlist } from './load-wishlist'

export type RunSyncConsoleAvailabilityDependencies = {
  createClient: (settings: IgdbSettings) => IgdbClient
}

const realDependencies: RunSyncConsoleAvailabilityDependencies = {
  createClient: (settings) => createIgdbClient(settings),
}

const IDS_PER_REQUEST = 100

// Asks IGDB where each already-matched game is available and compares that
// with the consoles in the wishlist. Reports by default; --apply edits the
// wishlist. Returns the process exit code.
export async function runSyncConsoleAvailability(
  argumentList: string[],
  environment: Record<string, string | undefined>,
  workingDirectory: string,
  log: (line: string) => void,
  dependencies: RunSyncConsoleAvailabilityDependencies = realDependencies
): Promise<number> {
  try {
    const mode = parseAvailabilityArguments(argumentList)
    const settings = readIgdbSettings(environment)
    const paths = resolveProjectPaths(environment, workingDirectory)
    const [wishlist, manifest] = await Promise.all([
      loadWishlist(paths.wishlistFile),
      loadArtManifest(paths.artManifestFile),
    ])
    const matched = wishlist.games.filter(({ slug }) => slug in manifest)
    const platformsById = new Map<number, number[] | undefined>()
    const client = dependencies.createClient(settings)

    for (const ids of splitIntoChunks(
      matched.map(({ slug }) => manifest[slug].igdbId),
      IDS_PER_REQUEST
    )) {
      for (const game of await client.findByIds(ids)) {
        platformsById.set(game.id, collectIgdbPlatforms(game))
      }
    }

    const changes: ConsoleAvailabilityChange[] = []
    let withoutPlatformInformation = 0

    for (const game of matched) {
      const platforms = platformsById.get(manifest[game.slug].igdbId)

      if (!platforms || platforms.length === 0) {
        withoutPlatformInformation++
      }

      const change = findConsoleAvailabilityChanges(
        game,
        platforms,
        wishlist.consoles
      )

      if (change) {
        changes.push(change)
      }
    }

    if (mode !== 'report' && changes.length > 0) {
      await writeTextFile(
        paths.wishlistFile,
        applyConsoleAvailabilityChanges(
          await readTextFile(paths.wishlistFile),
          changes,
          mode === 'add-and-remove'
        )
      )
    }

    log(formatConsoleAvailabilityReport({
      mode,
      checked: matched.length,
      changes,
      withoutIgdbMatch: wishlist.games.length - matched.length,
      withoutPlatformInformation,
    }))

    return 0
  } catch (error) {
    log(`Console availability check could not run: ${(error as Error).message}`)

    return 1
  }
}
