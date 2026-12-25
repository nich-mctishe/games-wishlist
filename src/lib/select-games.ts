import type { Game } from '../types/game'
import type { ViewOptions } from '../types/view-options'
import { filterGamesByConsole } from './filter-games-by-console'
import { filterGamesBySearchTerm } from './filter-games-by-search-term'
import { filterOutOwnedGames } from './filter-out-owned-games'
import { sortGames } from './sort-games'

export function selectGames<GameType extends Game>(
  games: GameType[],
  options: ViewOptions
): GameType[] {
  return sortGames(
    filterOutOwnedGames(
      filterGamesBySearchTerm(
        filterGamesByConsole(games, options.console),
        options.searchTerm
      ),
      options.hideOwned
    ),
    options.sortBy
  )
}
