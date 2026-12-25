import { scorePlatformMatch } from './score-platform-match'

describe('Testing scorePlatformMatch candidatePlatforms wantedPlatformIds', () => {
  describe.each([
    ['released on one wanted platform', [167, 6], [167], 2],
    ['released on two wanted platforms', [167, 6, 48], [167, 48], 3],
    ['released only elsewhere', [6, 14], [167], 0],
    ['listing no platforms', [], [167], 1],
    ['listing no platforms at all (not even an empty list)', undefined, [167], 1],
    ['when no platform is wanted', [6], [], 1],
  ])('Given a game %s', (_description, candidate, wanted, expected) => {
    describe('When the platforms are compared', () => {
      it(`Then the score should be ${expected}`, () => {
        expect(scorePlatformMatch(candidate, wanted)).toBe(expected)
      })
    })
  })
})
