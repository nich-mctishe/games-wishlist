import type { GameFacts } from '../../types/facts/game-facts'

// Sorted keys keep the committed file stable, so a refresh produces a diff
// containing only what actually changed.
export function serializeGameFacts(facts: GameFacts): string {
  const sorted = Object.fromEntries(
    Object.entries(facts).sort(([first], [second]) =>
      first.localeCompare(second)
    )
  )

  return `${JSON.stringify(sorted, null, 2)}\n`
}
