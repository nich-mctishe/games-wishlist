import { writeTextFile } from '../io/write-text-file'
import { formatGameFactsReport } from '../lib/facts/format-game-facts-report'
import { readIgdbSettings } from '../lib/igdb/read-igdb-settings'
import { resolveProjectPaths } from '../lib/project/resolve-project-paths'
import { serializeGameFacts } from '../lib/facts/serialize-game-facts'
import type { IgdbClient } from '../types/igdb/igdb-client'
import type { IgdbSettings } from '../types/igdb/igdb-settings'
import { createIgdbClient } from './create-igdb-client'
import { loadArtManifest } from './load-art-manifest'
import { loadGameFacts } from './load-game-facts'
import { loadWishlist } from './load-wishlist'
import { syncGameFacts } from './sync-game-facts'

export type RunFetchGameFactsDependencies = {
  createClient: (settings: IgdbSettings) => IgdbClient
}

const realDependencies: RunFetchGameFactsDependencies = {
  createClient: (settings) => createIgdbClient(settings),
}

// Returns the process exit code: 0 on success, 1 when it could not run.
export async function runFetchGameFacts(
  environment: Record<string, string | undefined>,
  workingDirectory: string,
  log: (line: string) => void,
  dependencies: RunFetchGameFactsDependencies = realDependencies
): Promise<number> {
  try {
    const settings = readIgdbSettings(environment)
    const paths = resolveProjectPaths(environment, workingDirectory)
    const [wishlist, manifest, facts] = await Promise.all([
      loadWishlist(paths.wishlistFile),
      loadArtManifest(paths.artManifestFile),
      loadGameFacts(paths.gameFactsFile),
    ])
    const result = await syncGameFacts(
      { games: wishlist.games, manifest, facts },
      dependencies.createClient(settings)
    )
    const updated = serializeGameFacts(result.facts)

    if (updated !== serializeGameFacts(facts)) {
      await writeTextFile(paths.gameFactsFile, updated)
    }

    log(formatGameFactsReport(result))

    return 0
  } catch (error) {
    log(`Game facts could not be fetched: ${(error as Error).message}`)

    return 1
  }
}
