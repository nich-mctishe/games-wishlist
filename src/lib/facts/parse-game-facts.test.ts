import { parseGameFacts } from './parse-game-facts'

describe('Testing parseGameFacts text:string', () => {
  describe('Given valid summaries JSON', () => {
    describe('When it is parsed', () => {
      it('Then it should return the entries by slug', () => {
        expect(parseGameFacts(
          '{"stray":{"igdbId":5,"summary":"A cat."}}'
        )).toEqual({ stray: { igdbId: 5, summary: 'A cat.' } })
      })
    })
  })

  describe('Given an entry with a time to beat but no summary', () => {
    describe('When it is parsed', () => {
      it('Then it should be accepted, since either may be missing', () => {
        expect(parseGameFacts(
          '{"stray":{"igdbId":5,"timeToBeat":{"normalPaceHours":6,"reportCount":3}}}'
        )).toEqual({
          stray: {
            igdbId: 5,
            timeToBeat: { normalPaceHours: 6, reportCount: 3 },
          },
        })
      })
    })
  })

  describe('Given an entry with an empty genres list', () => {
    describe('When it is parsed', () => {
      it('Then it should be rejected, since a missing list means "none known"', () => {
        expect(() => parseGameFacts(
          '{"stray":{"igdbId":5,"genres":[]}}'
        )).toThrow()
      })
    })
  })

  describe('Given a time to beat with fractional hours', () => {
    describe('When it is parsed', () => {
      it('Then it should be rejected, since hours are whole numbers', () => {
        expect(() => parseGameFacts(
          '{"stray":{"igdbId":5,"timeToBeat":{"normalPaceHours":6.5}}}'
        )).toThrow()
      })
    })
  })

  describe('Given an entry with an empty summary', () => {
    describe('When it is parsed', () => {
      it('Then it should be rejected', () => {
        expect(() => parseGameFacts(
          '{"stray":{"igdbId":5,"summary":""}}'
        )).toThrow()
      })
    })
  })

  describe('Given an entry with an unexpected extra field', () => {
    describe('When it is parsed', () => {
      it('Then it should be rejected so typos are caught', () => {
        expect(() => parseGameFacts(
          '{"stray":{"igdbId":5,"summary":"A cat.","price":9}}'
        )).toThrow()
      })
    })
  })
})
