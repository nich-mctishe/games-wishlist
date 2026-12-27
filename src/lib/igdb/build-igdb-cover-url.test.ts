import { buildIgdbCoverUrl } from './build-igdb-cover-url'

describe('Testing buildIgdbCoverUrl imageId:string imageBaseUrl:string', () => {
  describe('Given image id "co1abc" and the IGDB image host', () => {
    describe('When the URL is built', () => {
      it('Then it should request the big cover as a JPEG', () => {
        expect(buildIgdbCoverUrl('co1abc', 'https://images.igdb.com/igdb/image/upload'))
          .toBe('https://images.igdb.com/igdb/image/upload/t_cover_big/co1abc.jpg')
      })
    })
  })
})
