import { buildIgdbSettings } from '../testing/build-igdb-settings'
import { queryIgdbTimeToBeats } from './query-igdb-time-to-beats'

describe('Testing queryIgdbTimeToBeats settings accessToken query fetchJsonImplementation', () => {
  describe('Given IGDB answers with one row', () => {
    const fetchJson = vi.fn().mockResolvedValue([
      { id: 1, game_id: 7, hastily: 36000, normally: 46800, count: 12 },
    ])

    describe('When times to beat are queried', () => {
      it('Then it should return the row without the extra fields', async () => {
        await expect(
          queryIgdbTimeToBeats(buildIgdbSettings(), 'tok', 'query;', fetchJson)
        ).resolves.toEqual([
          { game_id: 7, hastily: 36000, normally: 46800, count: 12 },
        ])
      })

      it('And it should POST to game_time_to_beats with the Client-ID and bearer token', async () => {
        await queryIgdbTimeToBeats(buildIgdbSettings(), 'tok', 'query;', fetchJson)

        expect(fetchJson).toHaveBeenCalledWith(
          'https://api.test/v4/game_time_to_beats',
          {
            method: 'POST',
            headers: {
              'Client-ID': 'client-id',
              Authorization: 'Bearer tok',
              'Content-Type': 'text/plain',
            },
            body: 'query;',
          }
        )
      })
    })
  })

  describe('Given IGDB answers with a malformed body', () => {
    describe('When times to beat are queried', () => {
      it('Then it should fail loudly', async () => {
        await expect(queryIgdbTimeToBeats(
          buildIgdbSettings(),
          'tok',
          'query;',
          vi.fn().mockResolvedValue({ error: 'x' })
        )).rejects.toThrow()
      })
    })
  })
})
