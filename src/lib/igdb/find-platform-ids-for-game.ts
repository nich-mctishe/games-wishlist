import type { Console } from '../../types/wishlist/console'
import type { Game } from '../../types/wishlist/game'

// The IGDB platforms a game is wanted on, taken from its consoles.
export function findPlatformIdsForGame(
  game: Pick<Game, 'consoles'>,
  consoles: Console[]
): number[] {
  const platformIds = consoles
    .filter(({ slug }) => game.consoles.includes(slug))
    .flatMap(({ igdbPlatformIds }) => igdbPlatformIds ?? [])

  return [...new Set(platformIds)]
}
