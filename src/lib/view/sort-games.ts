import type { Game } from '../../types/wishlist/game'
import type { SortKey } from '../../types/view/view-options'

const compareNames = (first: Game, second: Game): number =>
  first.name.localeCompare(second.name, 'en', {
    sensitivity: 'base',
    numeric: true,
  })

// "owned" and "played" put those games first; ties fall back to the name so
// the order is always stable and predictable.
const comparators: Record<SortKey, (first: Game, second: Game) => number> = {
  name: compareNames,
  owned: (first, second) =>
    Number(second.owned) - Number(first.owned) || compareNames(first, second),
  played: (first, second) =>
    Number(second.played) - Number(first.played) ||
    compareNames(first, second),
}

export function sortGames<GameType extends Game>(
  games: GameType[],
  sortBy: SortKey
): GameType[] {
  return [...games].sort(comparators[sortBy])
}
