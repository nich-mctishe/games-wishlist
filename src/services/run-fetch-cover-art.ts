import { pauseFor } from '../io/pause-for'
import { writeTextFile } from '../io/write-text-file'
import { formatSyncReport } from '../lib/covers/format-sync-report'
import { parseCommandLineArguments } from '../lib/project/parse-command-line-arguments'
import { readIgdbSettings } from '../lib/igdb/read-igdb-settings'
import { resolveProjectPaths } from '../lib/project/resolve-project-paths'
import { serializeArtManifest } from '../lib/covers/serialize-art-manifest'
import type { IgdbClient } from '../types/igdb/igdb-client'
import type { IgdbSettings } from '../types/igdb/igdb-settings'
import { createIgdbClient } from './create-igdb-client'
import { loadArtManifest } from './load-art-manifest'
import { loadIgdbOverrides } from './load-igdb-overrides'
import { loadWishlist } from './load-wishlist'
import { syncCoverArt } from './sync-cover-art'

export type RunFetchCoverArtDependencies = {
  createClient: (settings: IgdbSettings) => IgdbClient
  pause: (milliseconds: number) => Promise<void>
}

const realDependencies: RunFetchCoverArtDependencies = {
  createClient: (settings) => createIgdbClient(settings),
  pause: pauseFor,
}

// Returns the process exit code: 1 when any game failed, else 0.
export async function runFetchCoverArt(
  argumentList: string[],
  environment: Record<string, string | undefined>,
  workingDirectory: string,
  log: (line: string) => void,
  dependencies: RunFetchCoverArtDependencies = realDependencies
): Promise<number> {
  try {
    const { refreshSlugs } = parseCommandLineArguments(argumentList)
    const settings = readIgdbSettings(environment)
    const paths = resolveProjectPaths(environment, workingDirectory)
    const client = dependencies.createClient(settings)

    const [wishlist, manifest, overrides] = await Promise.all([
      loadWishlist(paths.wishlistFile),
      loadArtManifest(paths.artManifestFile),
      loadIgdbOverrides(paths.igdbOverridesFile),
    ])

    const result = await syncCoverArt(
      {
        games: wishlist.games,
        consoles: wishlist.consoles,
        manifest,
        overrides,
        refreshSlugs,
      },
      {
        client,
        pause: () => dependencies.pause(settings.requestDelayMilliseconds),
      }
    )

    if (result.report.matched.length > 0) {
      await writeTextFile(
        paths.artManifestFile,
        serializeArtManifest(result.manifest)
      )
    }

    log(formatSyncReport(result.report))

    return result.report.failed.length > 0 ? 1 : 0
  } catch (error) {
    log(`Cover art sync could not run: ${(error as Error).message}`)

    return 1
  }
}
