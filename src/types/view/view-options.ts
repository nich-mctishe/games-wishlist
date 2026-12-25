export const SORT_KEYS = ['name', 'owned', 'played'] as const

export type SortKey = (typeof SORT_KEYS)[number]

// "wishlist" is every game not owned yet; "library" is every game owned.
export const OWNERSHIP_FILTERS = ['all', 'wishlist', 'library'] as const

export type OwnershipFilter = (typeof OWNERSHIP_FILTERS)[number]

export type ViewOptions = {
  console: string
  searchTerm: string
  ownership: OwnershipFilter
  // Slug of the game whose details are open, or '' when none is.
  game: string
  sortBy: SortKey
}
