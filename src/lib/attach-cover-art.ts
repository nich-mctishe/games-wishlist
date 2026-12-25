import type { ArtManifest } from '../types/art-manifest'
import type { Game } from '../types/game'
import type { GameWithArt } from '../types/game-with-art'
import { buildArtFileName } from './build-art-file-name'
import { withBasePath } from './with-base-path'

export function attachCoverArt(
  games: Game[],
  manifest: ArtManifest,
  basePath: string
): GameWithArt[] {
  return games.map((game) =>
    game.slug in manifest
      ? {
        ...game,
        artUrl: withBasePath(`/art/${buildArtFileName(game.slug)}`, basePath),
      }
      : game
  )
}
