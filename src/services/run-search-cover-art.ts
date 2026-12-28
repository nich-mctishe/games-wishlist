import { createIgdbClient } from './create-igdb-client'
import { loadWishlist } from './load-wishlist'
import { formatIgdbCandidates } from '../lib/igdb/format-igdb-candidates'
import { rankIgdbCandidates } from '../lib/igdb/rank-igdb-candidates'
import { readIgdbSettings } from '../lib/igdb/read-igdb-settings'
import { resolveProjectPaths } from '../lib/project/resolve-project-paths'
import type { IgdbClient } from '../types/igdb/igdb-client'
import type { IgdbSettings } from '../types/igdb/igdb-settings'

export type RunSearchCoverArtDependencies = {
  createClient: (settings: IgdbSettings) => IgdbClient
}

const realDependencies: RunSearchCoverArtDependencies = {
  createClient: (settings) => createIgdbClient(settings),
}

// Lists what IGDB knows under a name, best match first, so the right id can be
// copied into config/igdb-overrides.yaml. Returns the process exit code.
export async function runSearchCoverArt(
  argumentList: string[],
  environment: Record<string, string | undefined>,
  workingDirectory: string,
  log: (line: string) => void,
  dependencies: RunSearchCoverArtDependencies = realDependencies
): Promise<number> {
  const name = argumentList.join(' ').trim()

  if (name === '') {
    log('Usage: yarn art:search "<game name>"')

    return 1
  }

  try {
    const settings = readIgdbSettings(environment)
    const paths = resolveProjectPaths(environment, workingDirectory)
    const { consoles } = await loadWishlist(paths.wishlistFile)
    const candidates = await dependencies.createClient(settings)
      .searchByName(name)

    if (candidates.length === 0) {
      log(`IGDB has no game with a cover matching "${name}".`)

      return 0
    }

    const wantedPlatformIds = consoles.flatMap(
      ({ igdbPlatformIds }) => igdbPlatformIds ?? []
    )
    const ranked = rankIgdbCandidates(name, candidates, wantedPlatformIds)
      .map(({ candidate }) => candidate)

    log(`IGDB matches for "${name}", best first:`)
    formatIgdbCandidates(ranked, consoles).forEach((line) => log(`  ${line}`))
    log('')
    log('To pin one, add `<slug>: <id>` to config/igdb-overrides.yaml, then')
    log('run `yarn art:fetch --refresh <slug>`.')

    return 0
  } catch (error) {
    log(`Cover art search could not run: ${(error as Error).message}`)

    return 1
  }
}
