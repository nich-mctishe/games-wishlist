import type { ArtManifestEntry } from '../types/art-manifest-entry'
import { buildIgdbGame } from '../testing/build-igdb-game'
import { pickBestIgdbMatch } from './pick-best-igdb-match'

describe('Testing pickBestIgdbMatch gameName:string candidates:IgdbGame[]', () => {
  describe('Given "Silent Hill" and candidates where the exact title comes second', () => {
    const candidates = [
      buildIgdbGame({ id: 10, name: 'Silent Hill 2', cover: { image_id: 'a' } }),
      buildIgdbGame({ id: 11, name: 'Silent Hill', cover: { image_id: 'b' } }),
    ]
    let entry: ArtManifestEntry | undefined

    describe('When the best match is picked', () => {
      beforeEach(() => {
        entry = pickBestIgdbMatch('Silent Hill', candidates)
      })

      afterEach(() => {
        entry = undefined
      })

      it('Then it should choose the exact title, not the first result', () => {
        expect(entry).toEqual({
          igdbId: 11,
          igdbName: 'Silent Hill',
          imageId: 'b',
          matchKind: 'exact',
        })
      })
    })
  })

  describe('Given a name that differs only by case, accents and punctuation', () => {
    describe('When the best match is picked', () => {
      it('Then it should still count as exact', () => {
        const entry = pickBestIgdbMatch('pokemon: scarlet and violet', [
          buildIgdbGame({ name: 'Pokémon Scarlet and Violet' }),
        ])

        expect(entry?.matchKind).toBe('exact')
      })
    })
  })

  describe('Given no exact title, only a different one with a cover', () => {
    describe('When the best match is picked', () => {
      it('Then it should use the first candidate but flag it "closest"', () => {
        const entry = pickBestIgdbMatch('Civilisation 6', [
          buildIgdbGame({ id: 5, name: 'Sid Meier\'s Civilization VI' }),
        ])

        expect(entry).toMatchObject({ igdbId: 5, matchKind: 'closest' })
      })
    })
  })

  describe('Given an exact title that has no cover, and a different one that does', () => {
    describe('When the best match is picked', () => {
      it('Then covers are required, so it should fall back to "closest"', () => {
        const entry = pickBestIgdbMatch('Stray', [
          buildIgdbGame({ id: 1, name: 'Stray', cover: undefined }),
          buildIgdbGame({ id: 2, name: 'Stray Souls' }),
        ])

        expect(entry).toMatchObject({ igdbId: 2, matchKind: 'closest' })
      })
    })
  })

  describe('Given no candidates', () => {
    describe('When the best match is picked', () => {
      it('Then it should return undefined', () => {
        expect(pickBestIgdbMatch('Stray', [])).toBeUndefined()
      })
    })
  })
})
