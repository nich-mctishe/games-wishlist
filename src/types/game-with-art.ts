import type { Game } from './game'
import type { TimeToBeat } from './time-to-beat'

export type GameWithArt = Game & {
  artUrl?: string
  summary?: string
  genres?: string[]
  timeToBeat?: TimeToBeat
}
