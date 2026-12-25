import type { Game } from './game'

export type GameWithArt = Game & {
  artUrl?: string
}
