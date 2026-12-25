import { buildIgdbIdsQuery } from './build-igdb-ids-query'

describe('Testing buildIgdbIdsQuery ids:number[]', () => {
  describe('Given three ids', () => {
    describe('When the query is built', () => {
      it('Then it should ask for the summaries, genres and platforms of all of them and their ports at once', () => {
        expect(buildIgdbIdsQuery([1, 2, 3])).toBe(
          'fields name,summary,genres.name,cover.image_id,game_type.type,first_release_date,' +
          'platforms,ports.platforms,remasters.platforms; ' +
          'where id = (1,2,3); limit 500;'
        )
      })
    })
  })
})
