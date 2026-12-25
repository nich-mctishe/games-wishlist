import { buildIgdbSettings } from '../testing/build-igdb-settings'
import { queryIgdbGames } from './query-igdb-games'

describe('Testing queryIgdbGames settings accessToken query fetchJsonImplementation', () => {
  describe('Given IGDB answers with one game', () => {
    const fetchJson = vi.fn().mockResolvedValue([
      { id: 7, name: 'Stray', cover: { id: 1, image_id: 'co7' } },
      { id: 8, name: 'No Cover' },
    ])

    describe('When games are queried', () => {
      it('Then it should return them without the extra cover fields', async () => {
        await expect(
          queryIgdbGames(buildIgdbSettings(), 'tok', 'query;', fetchJson)
        ).resolves.toEqual([
          { id: 7, name: 'Stray', cover: { image_id: 'co7' } },
          { id: 8, name: 'No Cover' },
        ])
      })

      it('And it should POST the query with the Client-ID and bearer token', async () => {
        await queryIgdbGames(buildIgdbSettings(), 'tok', 'query;', fetchJson)

        expect(fetchJson).toHaveBeenCalledWith('https://api.test/v4/games', {
          method: 'POST',
          headers: {
            'Client-ID': 'client-id',
            Authorization: 'Bearer tok',
            'Content-Type': 'text/plain',
          },
          body: 'query;',
        })
      })
    })
  })

  describe('Given IGDB answers with a malformed body', () => {
    const fetchJson = vi.fn().mockResolvedValue({ error: 'x' })

    describe('When games are queried', () => {
      it('Then it should reject', async () => {
        await expect(
          queryIgdbGames(buildIgdbSettings(), 'tok', 'q', fetchJson)
        ).rejects.toThrow()
      })
    })
  })
})
