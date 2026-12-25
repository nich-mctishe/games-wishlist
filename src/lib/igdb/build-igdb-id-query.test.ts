import { buildIgdbIdQuery } from './build-igdb-id-query'

describe('Testing buildIgdbIdQuery id:number', () => {
  describe('Given the id 1234', () => {
    describe('When the query is built', () => {
      it('Then it should look the game up by id', () => {
        expect(buildIgdbIdQuery(1234))
          .toBe('fields name,cover.image_id; where id = 1234;')
      })
    })
  })
})
