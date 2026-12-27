import type { GameWithArt } from '../../types/wishlist/game-with-art'
import { buildGame } from '../../testing/build-game'
import { attachCoverArt } from './attach-cover-art'

describe('Testing attachCoverArt games:Game[] manifest:ArtManifest imageBaseUrl:string', () => {
  describe('Given "stray" has art in the manifest and "halo" does not, with image host "https://images.test"', () => {
    const games = [buildGame({ slug: 'stray' }), buildGame({ slug: 'halo' })]
    const manifest = {
      stray: {
        igdbId: 1,
        igdbName: 'Stray',
        imageId: 'co1',
        matchKind: 'exact' as const,
      },
    }
    let result: GameWithArt[] | null = null

    describe('When the art is attached', () => {
      beforeEach(() => {
        result = attachCoverArt(games, manifest, 'https://images.test')
      })

      afterEach(() => {
        result = null
      })

      it('Then "stray" should link straight to its IGDB cover', () => {
        expect(result![0].artUrl)
          .toBe('https://images.test/t_cover_big/co1.jpg')
      })

      it('And "halo" should have no art URL at all', () => {
        expect('artUrl' in result![1]).toBe(false)
      })

      it('And the input games should not be mutated', () => {
        expect('artUrl' in games[0]).toBe(false)
      })
    })
  })

  describe('Given an empty manifest', () => {
    describe('When the art is attached', () => {
      it('Then every game should come back unchanged', () => {
        const games = [buildGame()]

        expect(attachCoverArt(games, {}, '')).toEqual(games)
      })
    })
  })
})
