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
})
