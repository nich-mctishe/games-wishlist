import type { ValidationIssue } from '../types/validation-issue'
import type { Wishlist } from '../types/wishlist'

export function findOwnedOnUnownedConsoles(
  wishlist: Wishlist
): ValidationIssue[] {
  const ownedConsoleSlugs = new Set(
    wishlist.consoles.filter(({ owned }) => owned).map(({ slug }) => slug)
  )
  const issues: ValidationIssue[] = []

  wishlist.games.forEach((game, gameIndex) => {
    game.ownedOn?.forEach((slug, slugIndex) => {
      const isKnownConsole = wishlist.consoles.some(
        (candidate) => candidate.slug === slug
      )

      // Unknown consoles are reported by findUnknownConsoleReferences.
      if (!isKnownConsole || ownedConsoleSlugs.has(slug)) {
        return
      }

      issues.push({
        code: 'owned-on-unowned-console',
        path: `games[${gameIndex}].ownedOn[${slugIndex}]`,
        message: `"${game.slug}" is owned on "${slug}", but that console ` +
          'is not marked as owned',
      })
    })
  })

  return issues
}
