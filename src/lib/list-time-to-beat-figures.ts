import type { TimeToBeat } from '../types/time-to-beat'
import type { TimeToBeatFigure } from '../types/time-to-beat-figure'

// Shortest to longest, leaving out any figure IGDB does not have.
export function listTimeToBeatFigures(
  timeToBeat: TimeToBeat
): TimeToBeatFigure[] {
  return [
    { label: 'Quick run', hours: timeToBeat.quickRunHours },
    { label: 'Normal pace', hours: timeToBeat.normalPaceHours },
    { label: 'Everything', hours: timeToBeat.completionistHours },
  ].flatMap(({ label, hours }) => hours ? [{ label, hours }] : [])
}
