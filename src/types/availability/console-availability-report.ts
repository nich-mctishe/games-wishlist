import type { ConsoleAvailabilityChange } from './console-availability-change'

// "report": change nothing. "add": add missing consoles to the file.
// "add-and-remove": also remove consoles IGDB does not list.
export type AvailabilityMode = 'report' | 'add' | 'add-and-remove'

export type ConsoleAvailabilityReport = {
  mode: AvailabilityMode
  checked: number
  changes: ConsoleAvailabilityChange[]
  withoutIgdbMatch: number
  withoutPlatformInformation: number
}
