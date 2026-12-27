import { serializeGameFacts } from './serialize-game-facts'

describe('Testing serializeGameFacts facts:GameFacts', () => {
  describe('Given two entries added out of order', () => {
    describe('When they are serialized', () => {
      it('Then keys should be sorted, indented and end with a newline', () => {
        expect(serializeGameFacts({
          stray: { igdbId: 2, summary: 'B' },
          alien: { igdbId: 1, summary: 'A' },
        })).toBe(
          '{\n  "alien": {\n    "igdbId": 1,\n    "summary": "A"\n  },\n' +
          '  "stray": {\n    "igdbId": 2,\n    "summary": "B"\n  }\n}\n'
        )
      })
    })
  })
})
