import type { RankedIgdbCandidate } from '../../types/igdb/ranked-igdb-candidate'
import { buildIgdbGame } from '../../testing/build-igdb-game'
import { compareRankedIgdbCandidates } from './compare-ranked-igdb-candidates'

const build = (
  overrides: Partial<RankedIgdbCandidate> = {}
): RankedIgdbCandidate => ({
  candidate: buildIgdbGame(),
  isPreferredType: true,
  isNameMatch: true,
  platformScore: 2,
  startsWithWantedName: true,
  nameLength: 10,
  position: 0,
  ...overrides,
})

describe('Testing compareRankedIgdbCandidates first second', () => {
  describe.each([
    ['a playable release over a bundle', build(), build({ isPreferredType: false })],
    ['a title match over a near match', build(), build({ isNameMatch: false })],
    ['a wanted platform over another', build(), build({ platformScore: 0 })],
    ['a title that starts with it', build(), build({ startsWithWantedName: false })],
    ['a shorter title', build(), build({ nameLength: 20 })],
    ['an earlier position', build(), build({ position: 1 })],
  ])('Given %s', (_description, better, worse) => {
    describe('When they are compared', () => {
      it('Then the better one should sort first, in both directions', () => {
        expect(compareRankedIgdbCandidates(better, worse)).toBeLessThan(0)
        expect(compareRankedIgdbCandidates(worse, better)).toBeGreaterThan(0)
      })
    })
  })

  describe('Given a playable near match and a bundle with the exact title', () => {
    describe('When they are compared', () => {
      it('Then the release type should outweigh the title', () => {
        const nearMatch = build({ isNameMatch: false })
        const bundle = build({ isPreferredType: false })

        expect(compareRankedIgdbCandidates(nearMatch, bundle)).toBeLessThan(0)
      })
    })
  })
})
