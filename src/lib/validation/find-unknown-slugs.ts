import type { Game } from '../../types/wishlist/game'

export function findUnknownSlugs(slugs: string[], games: Game[]): string[] {
  const known = new Set(games.map(({ slug }) => slug))

  return slugs.filter((slug) => !known.has(slug))
}
