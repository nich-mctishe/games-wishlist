import type { GameFactsSyncResult } from '../../types/facts/game-facts-sync-result'

export function formatGameFactsReport(result: GameFactsSyncResult): string {
  const lines = [
    `Game facts: ${result.updated.length} updated, ` +
    `${result.alreadyComplete} already complete.`,
  ]

  if (result.withoutSummary.length > 0) {
    lines.push(
      `IGDB has no summary for: ${result.withoutSummary.join(', ')}`
    )
  }

  if (result.withoutGenres.length > 0) {
    lines.push(`IGDB lists no genres for: ${result.withoutGenres.join(', ')}`)
  }

  if (result.withoutTimeToBeat.length > 0) {
    lines.push(
      `IGDB has no time to beat for: ${result.withoutTimeToBeat.join(', ')}`
    )
  }

  if (result.withoutIgdbMatch.length > 0) {
    lines.push(
      'Skipped, no IGDB match yet (run yarn art:fetch): ' +
      result.withoutIgdbMatch.length
    )
  }

  return lines.join('\n')
}
