import type { Console } from '../types/wishlist/console'

export function buildConsole(overrides: Partial<Console> = {}): Console {
  return {
    name: 'PlayStation 5',
    slug: 'ps5',
    owned: false,
    ...overrides,
  }
}
