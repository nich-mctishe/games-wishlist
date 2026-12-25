import type { TimeToBeat } from '../types/time-to-beat'

// The one number to show on a card: the normal pace, falling back to
// whichever other figure IGDB has.
export function pickHeadlineHours(
  timeToBeat: TimeToBeat | undefined
): number | undefined {
  return timeToBeat?.normalPaceHours ??
    timeToBeat?.quickRunHours ??
    timeToBeat?.completionistHours
}
