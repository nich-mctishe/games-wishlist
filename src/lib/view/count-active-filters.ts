import type { ViewOptions } from '../../types/view/view-options'
import { DEFAULT_VIEW_OPTIONS } from './default-view-options'

// The search box is always visible, so only the filters tucked away behind
// the phone's "Filters" button are counted.
export function countActiveFilters(options: ViewOptions): number {
  return [
    options.console !== DEFAULT_VIEW_OPTIONS.console,
    options.ownership !== DEFAULT_VIEW_OPTIONS.ownership,
    options.hoursToBeat !== DEFAULT_VIEW_OPTIONS.hoursToBeat,
    options.sortBy !== DEFAULT_VIEW_OPTIONS.sortBy,
  ].filter(Boolean).length
}
