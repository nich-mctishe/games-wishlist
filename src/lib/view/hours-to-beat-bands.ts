import type { HoursToBeatFilter } from '../../types/view/view-options'

type HoursBand = {
  // A game is in the band from this many hours...
  minimumHours: number
  // ...up to, but not including, this many.
  maximumHours: number
}

export const HOURS_TO_BEAT_BANDS: Record<
  Exclude<HoursToBeatFilter, 'any'>,
  HoursBand
> = {
  'under-10': { minimumHours: 0, maximumHours: 10 },
  '10-to-25': { minimumHours: 10, maximumHours: 25 },
  '25-to-50': { minimumHours: 25, maximumHours: 50 },
  '50-or-more': { minimumHours: 50, maximumHours: Number.POSITIVE_INFINITY },
}
