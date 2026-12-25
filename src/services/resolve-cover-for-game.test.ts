import type { ArtManifestEntry } from '../types/covers/art-manifest-entry'
import { buildGame } from '../testing/build-game'
import { buildIgdbGame } from '../testing/build-igdb-game'
import { resolveCoverForGame } from './resolve-cover-for-game'

describe('Testing resolveCoverForGame game overrideId client', () => {
  describe('Given no override and IGDB finds the exact title', () => {
    const client = {
      searchByName: vi.fn().mockResolvedValue([
        buildIgdbGame({ id: 9, name: 'Stray', cover: { image_id: 'co9' } }),
      ]),
      findById: vi.fn(),
    }
    let entry: ArtManifestEntry | undefined

    describe('When the cover is resolved', () => {
      beforeEach(async () => {
        entry = await resolveCoverForGame(
          buildGame({ name: 'Stray' }),
          undefined,
          client
        )
      })

      afterEach(() => {
        entry = undefined
      })

      it('Then it should search by the game name', () => {
        expect(client.searchByName).toHaveBeenCalledWith('Stray')
        expect(client.findById).not.toHaveBeenCalled()
      })

      it('And it should return an exact match', () => {
        expect(entry).toMatchObject({ igdbId: 9, matchKind: 'exact' })
      })
    })
  })

  describe('Given an override id 77 and IGDB knows it', () => {
    const client = {
      searchByName: vi.fn(),
      findById: vi.fn().mockResolvedValue([
        buildIgdbGame({
          id: 77,
          name: 'Sid Meier\'s Civilization VI',
          cover: { image_id: 'co77' },
        }),
      ]),
    }

    describe('When the cover is resolved', () => {
      it('Then it should look up by id and never search', async () => {
        const entry = await resolveCoverForGame(
          buildGame({ name: 'Civilisation 6' }),
          77,
          client
        )

        expect(client.findById).toHaveBeenCalledWith(77)
        expect(client.searchByName).not.toHaveBeenCalled()
        expect(entry).toEqual({
          igdbId: 77,
          igdbName: 'Sid Meier\'s Civilization VI',
          imageId: 'co77',
          matchKind: 'override',
        })
      })
    })
  })

  describe('Given an override id whose game has no cover, or does not exist', () => {
    const client = {
      searchByName: vi.fn(),
      findById: vi.fn()
        .mockResolvedValueOnce([buildIgdbGame({ cover: undefined })])
        .mockResolvedValueOnce([]),
    }

    describe('When the cover is resolved', () => {
      it('Then it should return undefined for both rather than guess', async () => {
        const game = buildGame()

        await expect(resolveCoverForGame(game, 5, client))
          .resolves.toBeUndefined()
        await expect(resolveCoverForGame(game, 6, client))
          .resolves.toBeUndefined()
      })
    })
  })

  describe('Given a bundle that IGDB lists before the game, on a wanted platform', () => {
    const client = {
      searchByName: vi.fn().mockResolvedValue([
        buildIgdbGame({
          id: 1,
          name: 'Stray Collection',
          game_type: { type: 'Bundle' },
        }),
        buildIgdbGame({
          id: 2,
          name: 'Stray',
          game_type: { type: 'Main Game' },
          platforms: [167],
        }),
      ]),
      findById: vi.fn(),
    }

    describe('When the cover is resolved with the PS5 platform id', () => {
      it('Then it should choose the game, not the bundle', async () => {
        const entry = await resolveCoverForGame(
          buildGame({ name: 'Stray' }),
          undefined,
          client,
          [167]
        )

        expect(entry).toMatchObject({ igdbId: 2, matchKind: 'exact' })
      })
    })
  })
})
