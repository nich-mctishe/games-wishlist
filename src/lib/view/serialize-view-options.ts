import type { ViewOptions } from '../../types/view/view-options'
import { DEFAULT_VIEW_OPTIONS } from './default-view-options'

// Options that equal their default are left out, so the default view has a
// clean URL with no query string at all.
export function serializeViewOptions(options: ViewOptions): string {
  const searchParams = new URLSearchParams()

  if (options.console !== DEFAULT_VIEW_OPTIONS.console) {
    searchParams.set('console', options.console)
  }

  if (options.searchTerm !== DEFAULT_VIEW_OPTIONS.searchTerm) {
    searchParams.set('q', options.searchTerm)
  }

  if (options.ownership !== DEFAULT_VIEW_OPTIONS.ownership) {
    searchParams.set('show', options.ownership)
  }

  if (options.hoursToBeat !== DEFAULT_VIEW_OPTIONS.hoursToBeat) {
    searchParams.set('hours', options.hoursToBeat)
  }

  if (options.game !== DEFAULT_VIEW_OPTIONS.game) {
    searchParams.set('game', options.game)
  }

  if (options.sortBy !== DEFAULT_VIEW_OPTIONS.sortBy) {
    searchParams.set('sort', options.sortBy)
  }

  const query = searchParams.toString()

  return query ? `?${query}` : ''
}
