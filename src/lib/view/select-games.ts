import type { Game } from '../../types/wishlist/game'
import type { ViewOptions } from '../../types/view/view-options'
import { filterGamesByConsole } from './filter-games-by-console'
import { filterGamesOwnedOnConsole } from './filter-games-owned-on-console'
import { filterGamesByOwnership } from './filter-games-by-ownership'
import { filterGamesBySearchTerm } from './filter-games-by-search-term'
import { sortGames } from './sort-games'

export function selectGames<GameType extends Game>(
  games: GameType[],
  options: ViewOptions
): GameType[] {
  // A console's library is what you own on it. Everything else, wishlist
  // included, is what is available on it.
  const onConsole = options.ownership === 'library'
    ? filterGamesOwnedOnConsole
    : filterGamesByConsole

  return sortGames(
    filterGamesByOwnership(
      filterGamesBySearchTerm(
        onConsole(games, options.console),
        options.searchTerm
      ),
      options.ownership
    ),
    options.sortBy
  )
}
