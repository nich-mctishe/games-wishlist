import { buildIgdbSettings } from '../testing/build-igdb-settings'
import { createIgdbClient } from './create-igdb-client'

describe('Testing createIgdbClient settings fetchJsonImplementation', () => {
  describe('Given a fake network that issues a token and returns games', () => {
    const fetchJson = vi.fn(async (url: string) =>
      url.endsWith('/token')
        ? { access_token: 'tok' }
        : [{ id: 1, name: 'Stray', cover: { image_id: 'co1' } }]
    )

    describe('When two searches are made on one client', () => {
      it('Then the token should be requested only once', async () => {
        const client = createIgdbClient(buildIgdbSettings(), fetchJson)

        await client.searchByName('Stray')
        await client.findById(1)

        const tokenCalls = fetchJson.mock.calls
          .filter(([url]) => url.endsWith('/token'))

        expect(tokenCalls).toHaveLength(1)
      })

      it('And searching by name should send a search query', async () => {
        const client = createIgdbClient(buildIgdbSettings(), fetchJson)

        await client.searchByName('Stray')

        const [, options] = fetchJson.mock.calls.at(-1) as unknown as
          [string, { body: string }]

        expect(options.body).toContain('search "Stray"')
      })

      it('And finding by id should send an id query', async () => {
        const client = createIgdbClient(buildIgdbSettings(), fetchJson)

        await client.findById(42)

        const [, options] = fetchJson.mock.calls.at(-1) as unknown as
          [string, { body: string }]

        expect(options.body).toContain('where id = 42;')
      })
    })

    describe('When several games are found by id', () => {
      it('Then it should send one query listing every id', async () => {
        const client = createIgdbClient(buildIgdbSettings(), fetchJson)

        await client.findByIds([4, 5, 6])

        const [, options] = fetchJson.mock.calls.at(-1) as unknown as
          [string, { body: string }]

        expect(options.body).toContain('where id = (4,5,6);')
      })
    })

    describe('When the client is only authenticated', () => {
      it('Then it should request a token and make no IGDB query', async () => {
        fetchJson.mockClear()

        await createIgdbClient(buildIgdbSettings(), fetchJson).authenticate()

        expect(fetchJson).toHaveBeenCalledTimes(1)
      })
    })
  })

  describe('Given a Twitch token request that fails', () => {
    const fetchJson = vi.fn().mockRejectedValue(new Error('HTTP 401'))

    describe('When the client authenticates', () => {
      it('Then it should reject with that failure', async () => {
        await expect(
          createIgdbClient(buildIgdbSettings(), fetchJson).authenticate()
        ).rejects.toThrow('HTTP 401')
      })
    })
  })

  describe('Given a fake network that answers time-to-beat queries', () => {
    const fetchJson = vi.fn(async (url: string) =>
      url.endsWith('/token')
        ? { access_token: 'tok' }
        : [{ game_id: 4, normally: 7200 }]
    )

    describe('When times to beat are found for several games', () => {
      it('Then it should query game_time_to_beats once with every id and return the rows', async () => {
        const client = createIgdbClient(buildIgdbSettings(), fetchJson)

        await expect(client.findTimesToBeat([4, 5]))
          .resolves.toEqual([{ game_id: 4, normally: 7200 }])

        const [url, options] = fetchJson.mock.calls.at(-1) as unknown as
          [string, { body: string }]

        expect(url).toBe('https://api.test/v4/game_time_to_beats')
        expect(options.body).toContain('where game_id = (4,5);')
      })
    })
  })
})
