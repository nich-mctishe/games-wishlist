import type { ArtManifest } from '../types/art-manifest'
import type { ArtTask } from '../types/art-task'
import type { Game } from '../types/game'
import { buildArtFileName } from './build-art-file-name'

export function findArtTasks(
  games: Game[],
  manifest: ArtManifest,
  existingFileNames: string[],
  refreshSlugs: string[]
): ArtTask[] {
  const existing = new Set(existingFileNames)

  return games.flatMap((game): ArtTask[] => {
    if (refreshSlugs.includes(game.slug) || !(game.slug in manifest)) {
      return [{ game, action: 'resolve' }]
    }

    return existing.has(buildArtFileName(game.slug))
      ? []
      : [{ game, action: 'download-only' }]
  })
}
