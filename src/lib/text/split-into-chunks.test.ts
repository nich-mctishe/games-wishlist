import { splitIntoChunks } from './split-into-chunks'

describe('Testing splitIntoChunks items chunkSize', () => {
  describe.each([
    [[1, 2, 3, 4, 5], 2, [[1, 2], [3, 4], [5]]],
    [[1, 2], 5, [[1, 2]]],
    [[], 3, []],
  ])('Given %j in chunks of %i', (items, size, expected) => {
    describe('When it is split', () => {
      it('Then the chunks should be as expected', () => {
        expect(splitIntoChunks(items, size)).toEqual(expected)
      })
    })
  })
})
