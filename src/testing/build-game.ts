import type { Game } from '../types/game'

export function buildGame(overrides: Partial<Game> = {}): Game {
  return {
    name: 'Example Game',
    slug: 'example-game',
    consoles: ['ps5'],
    owned: false,
    played: false,
    ...overrides,
  }
}
