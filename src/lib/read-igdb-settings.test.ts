import type { IgdbSettings } from '../types/igdb-settings'
import { readIgdbSettings } from './read-igdb-settings'

describe('Testing readIgdbSettings environment:Environment', () => {
  describe('Given only the two required credentials', () => {
    let settings: IgdbSettings | null = null

    describe('When the settings are read', () => {
      beforeEach(() => {
        settings = readIgdbSettings({
          IGDB_CLIENT_ID: 'id',
          IGDB_CLIENT_SECRET: 'secret',
        })
      })

      afterEach(() => {
        settings = null
      })

      it('Then it should carry the credentials', () => {
        expect(settings).toMatchObject({ clientId: 'id', clientSecret: 'secret' })
      })

      it('And it should default to the real Twitch, IGDB and image hosts', () => {
        expect(settings).toMatchObject({
          tokenUrl: 'https://id.twitch.tv/oauth2/token',
          apiUrl: 'https://api.igdb.com/v4',
          imageBaseUrl: 'https://images.igdb.com/igdb/image/upload',
        })
      })

      it('And it should wait 300 milliseconds between requests', () => {
        expect(settings!.requestDelayMilliseconds).toBe(300)
      })
    })
  })

  describe('Given every setting supplied, with a delay of 0', () => {
    const environment = {
      IGDB_CLIENT_ID: 'id',
      IGDB_CLIENT_SECRET: 'secret',
      IGDB_TOKEN_URL: 'http://localhost:1/token',
      IGDB_API_URL: 'http://localhost:1/api',
      IGDB_IMAGE_BASE_URL: 'http://localhost:1/images',
      IGDB_REQUEST_DELAY_MILLISECONDS: '0',
    }

    describe('When the settings are read', () => {
      it('Then it should use every supplied value', () => {
        expect(readIgdbSettings(environment)).toEqual({
          clientId: 'id',
          clientSecret: 'secret',
          tokenUrl: 'http://localhost:1/token',
          apiUrl: 'http://localhost:1/api',
          imageBaseUrl: 'http://localhost:1/images',
          requestDelayMilliseconds: 0,
        })
      })
    })
  })

  describe('Given both credentials are missing', () => {
    describe('When the settings are read', () => {
      it('Then it should throw naming both variables but no values', () => {
        expect(() => readIgdbSettings({}))
          .toThrow('IGDB_CLIENT_ID, IGDB_CLIENT_SECRET')
      })
    })
  })

  describe('Given only the secret is missing', () => {
    describe('When the settings are read', () => {
      it('Then it should name just that variable', () => {
        expect(() => readIgdbSettings({ IGDB_CLIENT_ID: 'id' }))
          .toThrow(/IGDB_CLIENT_SECRET$/)
      })
    })
  })

  describe.each(['abc', '-5', '1.5'])('Given a delay of "%s"', (delay) => {
    describe('When the settings are read', () => {
      it('Then it should throw a clear error', () => {
        expect(() => readIgdbSettings({
          IGDB_CLIENT_ID: 'id',
          IGDB_CLIENT_SECRET: 'secret',
          IGDB_REQUEST_DELAY_MILLISECONDS: delay,
        })).toThrow('IGDB_REQUEST_DELAY_MILLISECONDS must be a whole number')
      })
    })
  })
})
