import { formatGameFactsReport } from './format-game-facts-report'

describe('Testing formatGameFactsReport result:GameFactsSyncResult', () => {
  const base = {
    facts: {},
    updated: ['stray'],
    withoutSummary: [],
    withoutGenres: [],
    withoutTimeToBeat: [],
    withoutIgdbMatch: [],
    alreadyComplete: 4,
  }

  describe('Given a clean run', () => {
    describe('When the report is formatted', () => {
      it('Then it should only give the counts', () => {
        expect(formatGameFactsReport(base))
          .toBe('Game facts: 1 updated, 4 already complete.')
      })
    })
  })

  describe('Given games IGDB has gaps for and games without a match', () => {
    describe('When the report is formatted', () => {
      it('Then it should name the gaps and count the unmatched', () => {
        expect(formatGameFactsReport({
          ...base,
          withoutSummary: ['obscure'],
          withoutGenres: ['rare'],
          withoutTimeToBeat: ['obscure', 'rare'],
          withoutIgdbMatch: ['a', 'b', 'c'],
        })).toBe(
          'Game facts: 1 updated, 4 already complete.\n' +
          'IGDB has no summary for: obscure\n' +
          'IGDB lists no genres for: rare\n' +
          'IGDB has no time to beat for: obscure, rare\n' +
          'Skipped, no IGDB match yet (run yarn art:fetch): 3'
        )
      })
    })
  })
})
