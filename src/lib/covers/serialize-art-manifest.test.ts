import type { ArtManifestEntry } from '../../types/covers/art-manifest-entry'
import { parseArtManifest } from './parse-art-manifest'
import { serializeArtManifest } from './serialize-art-manifest'

describe('Testing serializeArtManifest manifest:ArtManifest', () => {
  describe('Given a manifest whose keys are out of order', () => {
    const entry: ArtManifestEntry = {
      igdbId: 1,
      igdbName: 'x',
      imageId: 'y',
      matchKind: 'exact',
    }
    const manifest = { zelda: entry, alien: entry, mario: entry }
    let text: string | null = null

    describe('When it is serialized', () => {
      beforeEach(() => {
        text = serializeArtManifest(manifest)
      })

      afterEach(() => {
        text = null
      })

      it('Then the keys should be sorted so diffs stay small', () => {
        expect(Object.keys(JSON.parse(text!)))
          .toEqual(['alien', 'mario', 'zelda'])
      })

      it('And it should end with a newline', () => {
        expect(text!.endsWith('}\n')).toBe(true)
      })

      it('And it should round-trip through the parser', () => {
        expect(parseArtManifest(text!)).toEqual(manifest)
      })
    })
  })

  describe('Given an empty manifest', () => {
    describe('When it is serialized', () => {
      it('Then it should be an empty JSON object', () => {
        expect(serializeArtManifest({})).toBe('{}\n')
      })
    })
  })
})
