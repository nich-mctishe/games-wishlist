import type { Console } from '../../types/wishlist/console'
import type { ConsoleAvailabilityChange } from '../../types/availability/console-availability-change'
import type { Game } from '../../types/wishlist/game'

// Compares where the wishlist says a game is available with the platforms
// IGDB lists. Only consoles that have igdbPlatformIds can be judged. A console
// the game is owned on is never suggested for removal. Without any platform
// information from IGDB nothing is suggested, because "unknown" is not "none".
export function findConsoleAvailabilityChanges(
  game: Game,
  igdbPlatforms: number[] | undefined,
  consoles: Console[]
): ConsoleAvailabilityChange | undefined {
  if (igdbPlatforms === undefined || igdbPlatforms.length === 0) {
    return undefined
  }

  const judgeable = consoles.filter(({ igdbPlatformIds }) => igdbPlatformIds)
  const isListedByIgdb = ({ igdbPlatformIds }: Console): boolean =>
    igdbPlatformIds!.some((id) => igdbPlatforms.includes(id))

  const add = judgeable
    .filter((console) => isListedByIgdb(console))
    .map(({ slug }) => slug)
    .filter((slug) => !game.consoles.includes(slug))
  const remove = judgeable
    .filter((console) => !isListedByIgdb(console))
    .map(({ slug }) => slug)
    .filter((slug) =>
      game.consoles.includes(slug) && !(game.ownedOn ?? []).includes(slug)
    )

  return add.length === 0 && remove.length === 0
    ? undefined
    : { slug: game.slug, name: game.name, add, remove }
}
