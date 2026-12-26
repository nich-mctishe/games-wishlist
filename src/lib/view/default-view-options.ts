import type { ViewOptions } from '../../types/view/view-options'

export const ALL_CONSOLES = 'all'

export const DEFAULT_VIEW_OPTIONS: ViewOptions = {
  console: ALL_CONSOLES,
  searchTerm: '',
  ownership: 'all',
  hoursToBeat: 'any',
  game: '',
  sortBy: 'name',
}
