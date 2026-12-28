import { findCrowdedFolders } from './find-crowded-folders'

const names = (count: number, suffix = '.ts') =>
  Array.from({ length: count }, (_, index) => `file-${index}${suffix}`)

describe('Testing findCrowdedFolders listings:FolderListing[] limit:number', () => {
  describe('Given a folder with exactly the limit of source files', () => {
    describe('When the crowded folders are found', () => {
      it('Then it should not be crowded', () => {
        expect(findCrowdedFolders(
          [{ folder: 'src/lib', fileNames: names(20) }],
          20
        )).toEqual([])
      })
    })
  })

  describe('Given a folder with 21 source files', () => {
    describe('When the crowded folders are found', () => {
      it('Then it should be reported with its count', () => {
        expect(findCrowdedFolders(
          [{ folder: 'src/lib', fileNames: names(21) }],
          20
        )).toEqual([{ folder: 'src/lib', fileCount: 21 }])
      })
    })
  })

  describe('Given 20 source files and 20 test files in one folder', () => {
    describe('When the crowded folders are found', () => {
      it('Then the tests should not be counted', () => {
        expect(findCrowdedFolders(
          [{
            folder: 'src/lib',
            fileNames: [...names(20), ...names(20, '.test.ts')],
          }],
          20
        )).toEqual([])
      })
    })
  })

  describe('Given two crowded folders', () => {
    describe('When the crowded folders are found', () => {
      it('Then the most crowded should come first', () => {
        expect(findCrowdedFolders([
          { folder: 'a', fileNames: names(22) },
          { folder: 'b', fileNames: names(30) },
        ], 20).map(({ folder }) => folder)).toEqual(['b', 'a'])
      })
    })
  })
})
