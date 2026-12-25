import { buildIgdbSettings } from '../testing/build-igdb-settings'
import { requestTwitchToken } from './request-twitch-token'

describe('Testing requestTwitchToken settings fetchJsonImplementation', () => {
  describe('Given Twitch answers with an access token', () => {
    const fetchJson = vi.fn().mockResolvedValue({
      access_token: 'token-123',
      expires_in: 5000,
      token_type: 'bearer',
    })

    describe('When a token is requested', () => {
      it('Then it should return the token', async () => {
        await expect(requestTwitchToken(buildIgdbSettings(), fetchJson))
          .resolves.toBe('token-123')
      })

      it('And it should POST the credentials in the body, not the URL', async () => {
        await requestTwitchToken(buildIgdbSettings(), fetchJson)

        const [url, options] = fetchJson.mock.calls[0]

        expect(url).toBe('https://auth.test/token')
        expect(options.method).toBe('POST')
        expect(options.body).toContain('client_secret=client-secret')
        expect(options.body).toContain('grant_type=client_credentials')
      })
    })
  })

  describe('Given Twitch answers with something unexpected', () => {
    const fetchJson = vi.fn().mockResolvedValue({ message: 'nope' })

    describe('When a token is requested', () => {
      it('Then it should reject rather than return undefined', async () => {
        await expect(requestTwitchToken(buildIgdbSettings(), fetchJson))
          .rejects.toThrow()
      })
    })
  })
})
