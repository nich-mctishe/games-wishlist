export const SORT_KEYS = ['name', 'owned', 'played'] as const

export type SortKey = (typeof SORT_KEYS)[number]

export type ViewOptions = {
  console: string
  searchTerm: string
  hideOwned: boolean
  sortBy: SortKey
}
