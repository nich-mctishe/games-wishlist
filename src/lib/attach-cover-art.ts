import type { ArtManifest } from '../types/art-manifest'
import type { Game } from '../types/game'
import type { GameWithArt } from '../types/game-with-art'
import { buildIgdbCoverUrl } from './build-igdb-cover-url'

export function attachCoverArt(
  games: Game[],
  manifest: ArtManifest,
  imageBaseUrl: string
): GameWithArt[] {
  return games.map((game) =>
    game.slug in manifest
      ? {
        ...game,
        artUrl: buildIgdbCoverUrl(manifest[game.slug].imageId, imageBaseUrl),
      }
      : game
  )
}
