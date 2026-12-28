import type { ArtManifest } from '../../types/covers/art-manifest'
import type { Game } from '../../types/wishlist/game'
import type { GameWithArt } from '../../types/wishlist/game-with-art'
import { buildIgdbCoverUrl } from '../igdb/build-igdb-cover-url'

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
