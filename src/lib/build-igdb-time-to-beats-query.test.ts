import { buildIgdbTimeToBeatsQuery } from './build-igdb-time-to-beats-query'

describe('Testing buildIgdbTimeToBeatsQuery ids:number[]', () => {
  describe('Given three game ids', () => {
    describe('When the query is built', () => {
      it('Then it should ask for the three durations of all of them at once', () => {
        expect(buildIgdbTimeToBeatsQuery([1, 2, 3])).toBe(
          'fields game_id,hastily,normally,completely,count; ' +
          'where game_id = (1,2,3); limit 500;'
        )
      })
    })
  })
})
