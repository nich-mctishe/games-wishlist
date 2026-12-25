import type { Console } from '../types/console'
import { SORT_KEYS } from '../types/view-options'
import type { SortKey, ViewOptions } from '../types/view-options'
import { ALL_CONSOLES, DEFAULT_VIEW_OPTIONS } from './default-view-options'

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
    hideOwned: ['1', 'true'].includes(searchParams.get('hideOwned') ?? ''),
    sortBy: SORT_KEYS.includes(requestedSort as SortKey)
      ? (requestedSort as SortKey)
      : DEFAULT_VIEW_OPTIONS.sortBy,
  }
}
