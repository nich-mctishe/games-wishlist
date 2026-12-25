import type { ArtManifest } from '../../types/covers/art-manifest'
import type { Game } from '../../types/wishlist/game'

// A game needs IGDB asked about it when it has no recorded match yet, or when
// it was named for a refresh.
export function findGamesNeedingCovers(
  games: Game[],
  manifest: ArtManifest,
  refreshSlugs: string[]
): Game[] {
  return games.filter((game) =>
    refreshSlugs.includes(game.slug) || !(game.slug in manifest)
  )
}
