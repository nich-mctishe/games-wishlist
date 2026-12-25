import path from 'node:path'
import type { ProjectPaths } from '../types/project-paths'

type Environment = Record<string, string | undefined>

export function resolveProjectPaths(
  environment: Environment,
  workingDirectory: string
): ProjectPaths {
  const resolveFrom = (name: string, fallback: string): string =>
    path.resolve(workingDirectory, environment[name] || fallback)

  return {
    wishlistFile: resolveFrom('WISHLIST_FILE', 'config/wishlist.yaml'),
    igdbOverridesFile: resolveFrom(
      'IGDB_OVERRIDES_FILE',
      'config/igdb-overrides.yaml'
    ),
    artManifestFile: resolveFrom(
      'ART_MANIFEST_FILE',
      'config/art-manifest.json'
    ),
    artDirectory: resolveFrom('ART_DIRECTORY', 'public/art'),
    gameFactsFile: resolveFrom(
      'GAME_FACTS_FILE',
      'config/game-facts.json'
    ),
  }
}
