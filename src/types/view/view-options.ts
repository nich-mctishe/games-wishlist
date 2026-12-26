export const SORT_KEYS = ['name', 'owned', 'played'] as const

export type SortKey = (typeof SORT_KEYS)[number]

// "wishlist" is every game not owned yet; "library" is every game owned.
export const OWNERSHIP_FILTERS = ['all', 'wishlist', 'library'] as const

export type OwnershipFilter = (typeof OWNERSHIP_FILTERS)[number]

// Bands of the hours shown on a card. "any" keeps every game, including the
// ones IGDB has no time for; each other band keeps only games with a time in it.
export const HOURS_TO_BEAT_FILTERS = [
  'any',
  'under-10',
  '10-to-25',
  '25-to-50',
  '50-or-more',
] as const

export type HoursToBeatFilter = (typeof HOURS_TO_BEAT_FILTERS)[number]

export type ViewOptions = {
  console: string
  searchTerm: string
  ownership: OwnershipFilter
  hoursToBeat: HoursToBeatFilter
  // Slug of the game whose details are open, or '' when none is.
  game: string
  sortBy: SortKey
}
