import type { IgdbTimeToBeat } from '../../types/igdb/igdb-time-to-beat'
import type { TimeToBeat } from '../../types/facts/time-to-beat'

const SECONDS_PER_HOUR = 3600

// Whole hours, never less than one so a short game does not read as zero.
const toHours = (seconds: number | undefined): number | undefined =>
  seconds && seconds > 0
    ? Math.max(1, Math.round(seconds / SECONDS_PER_HOUR))
    : undefined

// Returns nothing when IGDB has a row but no usable duration in it.
export function convertTimeToBeat(row: IgdbTimeToBeat): TimeToBeat | undefined {
  const quickRunHours = toHours(row.hastily)
  const normalPaceHours = toHours(row.normally)
  const completionistHours = toHours(row.completely)

  if (!quickRunHours && !normalPaceHours && !completionistHours) {
    return undefined
  }

  return {
    ...(quickRunHours && { quickRunHours }),
    ...(normalPaceHours && { normalPaceHours }),
    ...(completionistHours && { completionistHours }),
    ...(row.count && row.count > 0 && { reportCount: row.count }),
  }
}
