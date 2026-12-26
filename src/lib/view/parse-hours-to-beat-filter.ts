import { HOURS_TO_BEAT_FILTERS } from '../../types/view/view-options'
import type { HoursToBeatFilter } from '../../types/view/view-options'

export function parseHoursToBeatFilter(
  searchParams: URLSearchParams
): HoursToBeatFilter {
  const requested = searchParams.get('hours')

  return HOURS_TO_BEAT_FILTERS.includes(requested as HoursToBeatFilter)
    ? (requested as HoursToBeatFilter)
    : 'any'
}
