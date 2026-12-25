import type { IgdbGame } from '../types/igdb/igdb-game'

export function buildIgdbGame(overrides: Partial<IgdbGame> = {}): IgdbGame {
  return {
    id: 1,
    name: 'Example Game',
    cover: { image_id: 'co0001' },
    ...overrides,
  }
}
