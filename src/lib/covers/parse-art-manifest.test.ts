import { parseArtManifest } from './parse-art-manifest'

describe('Testing parseArtManifest text:string', () => {
  describe('Given JSON for one valid manifest entry', () => {
    const entry = {
      igdbId: 7,
      igdbName: 'Stray',
      imageId: 'co1abc',
      matchKind: 'exact',
    }

    describe('When it is parsed', () => {
      it('Then it should return the manifest', () => {
        expect(parseArtManifest(JSON.stringify({ stray: entry })))
          .toEqual({ stray: entry })
      })
    })
  })

  describe('Given an entry with an unknown matchKind', () => {
    describe('When it is parsed', () => {
      it('Then it should throw', () => {
        expect(() => parseArtManifest(JSON.stringify({
          stray: { igdbId: 1, igdbName: 'x', imageId: 'y', matchKind: 'guess' },
        }))).toThrow()
      })
    })
  })

  describe('Given text that is not JSON', () => {
    describe('When it is parsed', () => {
      it('Then it should throw', () => {
        expect(() => parseArtManifest('{')).toThrow()
      })
    })
  })
})
