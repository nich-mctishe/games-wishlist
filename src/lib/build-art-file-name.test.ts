import { buildArtFileName } from './build-art-file-name'

describe('Testing buildArtFileName slug:string', () => {
  describe('Given the slug "elden-ring"', () => {
    describe('When the file name is built', () => {
      it('Then it should be "elden-ring.jpg"', () => {
        expect(buildArtFileName('elden-ring')).toBe('elden-ring.jpg')
      })
    })
  })
})
