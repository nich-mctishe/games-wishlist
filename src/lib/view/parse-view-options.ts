import type { Console } from '../../types/wishlist/console'
import { SORT_KEYS } from '../../types/view/view-options'
import type { SortKey, ViewOptions } from '../../types/view/view-options'
import { ALL_CONSOLES, DEFAULT_VIEW_OPTIONS } from './default-view-options'
import { parseHoursToBeatFilter } from './parse-hours-to-beat-filter'
import { parseOwnershipFilter } from './parse-ownership-filter'

// Anything in the URL is untrusted: unknown values fall back to the default
// instead of breaking the page.
export function parseViewOptions(
  searchParams: URLSearchParams,
  consoles: Console[]
): ViewOptions {
  const requestedConsole = searchParams.get('console')
  const requestedSort = searchParams.get('sort')
  const isKnownConsole = consoles.some(({ slug }) => slug === requestedConsole)

  return {
    console: requestedConsole && isKnownConsole
      ? requestedConsole
      : ALL_CONSOLES,
    searchTerm: searchParams.get('q') ?? DEFAULT_VIEW_OPTIONS.searchTerm,
    ownership: parseOwnershipFilter(searchParams),
    hoursToBeat: parseHoursToBeatFilter(searchParams),
    game: searchParams.get('game') ?? DEFAULT_VIEW_OPTIONS.game,
    sortBy: SORT_KEYS.includes(requestedSort as SortKey)
      ? (requestedSort as SortKey)
      : DEFAULT_VIEW_OPTIONS.sortBy,
  }
}
