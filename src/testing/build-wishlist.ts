import type { Wishlist } from '../types/wishlist/wishlist'
import { buildConsole } from './build-console'
import { buildGame } from './build-game'

export function buildWishlist(overrides: Partial<Wishlist> = {}): Wishlist {
  return {
    consoles: [
      buildConsole({ name: 'PlayStation 5', slug: 'ps5', owned: false }),
      buildConsole({ name: 'Mac', slug: 'mac', owned: true }),
    ],
    games: [buildGame()],
    ...overrides,
  }
}
