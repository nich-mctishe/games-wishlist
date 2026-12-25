import { buildIgdbSearchQuery } from './build-igdb-search-query'

describe('Testing buildIgdbSearchQuery name:string', () => {
  describe('Given the title Skull & Bones', () => {
    describe('When the query is built', () => {
      it('Then it should search, require a cover and cap the results', () => {
        expect(buildIgdbSearchQuery('Skull & Bones')).toBe(
          'search "Skull & Bones"; ' +
          'fields name,cover.image_id; where cover != null; limit 10;'
        )
      })
    })
  })

  describe('Given a title containing a double quote', () => {
    describe('When the query is built', () => {
      it('Then the quote should be escaped so it cannot end the string', () => {
        expect(buildIgdbSearchQuery('The "Best" Game'))
          .toContain('search "The \\"Best\\" Game";')
      })
    })
  })
})
