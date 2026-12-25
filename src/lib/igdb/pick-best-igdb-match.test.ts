import type { ArtManifestEntry } from '../../types/covers/art-manifest-entry'
import { buildIgdbGame } from '../../testing/build-igdb-game'
import { pickBestIgdbMatch } from './pick-best-igdb-match'

const PS5 = 167

describe('Testing pickBestIgdbMatch gameName candidates wantedPlatformIds', () => {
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

  describe('Given a title that differs only by roman or arabic numerals', () => {
    describe('When the best match is picked', () => {
      it('Then it should count as exact', () => {
        const entry = pickBestIgdbMatch('Final Fantasy 7 Rebirth', [
          buildIgdbGame({ name: 'Final Fantasy VII Rebirth' }),
        ])

        expect(entry?.matchKind).toBe('exact')
      })
    })
  })

  describe('Given no exact title, only a different one with a cover', () => {
    describe('When the best match is picked', () => {
      it('Then it should use the best candidate but flag it "closest"', () => {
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

  describe('Given candidates without any cover', () => {
    describe('When the best match is picked', () => {
      it('Then it should find nothing', () => {
        expect(pickBestIgdbMatch('Stray', [
          buildIgdbGame({ cover: undefined }),
        ])).toBeUndefined()
      })
    })
  })

  describe('Given no candidates at all', () => {
    describe('When the best match is picked', () => {
      it('Then it should find nothing', () => {
        expect(pickBestIgdbMatch('Stray', [])).toBeUndefined()
      })
    })
  })

  describe('Given a bundle with the exact title and a playable game with a near title', () => {
    describe('When the best match is picked', () => {
      it('Then it should choose the playable game, flagged "closest"', () => {
        const entry = pickBestIgdbMatch('Pokemon Scarlet and Violet', [
          buildIgdbGame({
            id: 1,
            name: 'Pokemon Scarlet and Violet',
            game_type: { type: 'Bundle' },
          }),
          buildIgdbGame({
            id: 2,
            name: 'Pokemon Scarlet',
            game_type: { type: 'Main Game' },
          }),
        ])

        expect(entry).toMatchObject({ igdbId: 2, matchKind: 'closest' })
      })
    })
  })

  describe('Given the exact title but released only on other platforms', () => {
    describe('When the best match is picked for the PS5', () => {
      it('Then it should be used but flagged "closest"', () => {
        const entry = pickBestIgdbMatch(
          'Silent Hill',
          [buildIgdbGame({ id: 9, name: 'Silent Hill', platforms: [7] })],
          [PS5]
        )

        expect(entry).toMatchObject({ igdbId: 9, matchKind: 'closest' })
      })
    })
  })

  describe('Given the exact title released on the wanted platform', () => {
    describe('When the best match is picked for the PS5', () => {
      it('Then it should be exact', () => {
        const entry = pickBestIgdbMatch(
          'Silent Hill 2',
          [
            buildIgdbGame({ id: 1, name: 'Silent Hill 2', platforms: [9] }),
            buildIgdbGame({ id: 2, name: 'Silent Hill 2', platforms: [PS5] }),
          ],
          [PS5]
        )

        expect(entry).toMatchObject({ igdbId: 2, matchKind: 'exact' })
      })
    })
  })
})
