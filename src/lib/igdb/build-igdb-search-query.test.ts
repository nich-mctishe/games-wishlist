import { buildIgdbSearchQuery } from './build-igdb-search-query'

describe('Testing buildIgdbSearchQuery name:string', () => {
  describe('Given the title Skull & Bones', () => {
    describe('When the query is built', () => {
      it('Then it should search, ask for ranking fields and cap the results', () => {
        expect(buildIgdbSearchQuery('Skull & Bones')).toBe(
          'search "Skull & Bones"; ' +
          'fields name,cover.image_id,game_type.type,first_release_date,' +
          'platforms; where cover != null; limit 20;'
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

  describe('Given a title with an accent that IGDB search cannot match', () => {
    describe('When the query is built', () => {
      it('Then the accent should be removed from the search text', () => {
        expect(buildIgdbSearchQuery('Ghost of Yōtei'))
          .toContain('search "Ghost of Yotei";')
      })
    })
  })
})
