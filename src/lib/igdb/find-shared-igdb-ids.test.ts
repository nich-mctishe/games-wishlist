import { findSharedIgdbIds } from './find-shared-igdb-ids'

const entry = (igdbId: number) => ({
  igdbId,
  igdbName: 'Name',
  imageId: 'co1',
  matchKind: 'exact' as const,
})

describe('Testing findSharedIgdbIds manifest:ArtManifest', () => {
  describe('Given two entries that resolved to the same IGDB game', () => {
    describe('When shared ids are found', () => {
      it('Then it should list that id with both slugs', () => {
        expect(findSharedIgdbIds({
          'silent-hill': entry(222341),
          'silent-hill-2': entry(222341),
          stray: entry(7),
        })).toEqual([{ igdbId: 222341, slugs: ['silent-hill', 'silent-hill-2'] }])
      })
    })
  })

  describe('Given entries that all resolved to different games', () => {
    describe('When shared ids are found', () => {
      it('Then it should find none', () => {
        expect(findSharedIgdbIds({ a: entry(1), b: entry(2) })).toEqual([])
      })
    })
  })

  describe('Given an empty manifest', () => {
    describe('When shared ids are found', () => {
      it('Then it should find none', () => {
        expect(findSharedIgdbIds({})).toEqual([])
      })
    })
  })
})
