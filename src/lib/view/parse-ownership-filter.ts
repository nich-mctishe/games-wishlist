import { OWNERSHIP_FILTERS } from '../../types/view/view-options'
import type { OwnershipFilter } from '../../types/view/view-options'

// `hideOwned` is what shared links used before the library view existed, so
// it keeps meaning "wishlist only".
export function parseOwnershipFilter(
  searchParams: URLSearchParams
): OwnershipFilter {
  const requested = searchParams.get('show')

  if (OWNERSHIP_FILTERS.includes(requested as OwnershipFilter)) {
    return requested as OwnershipFilter
  }

  const isLegacyHideOwned = ['1', 'true'].includes(
    searchParams.get('hideOwned') ?? ''
  )

  return isLegacyHideOwned ? 'wishlist' : 'all'
}
