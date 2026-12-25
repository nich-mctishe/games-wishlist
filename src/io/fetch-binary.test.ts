import { buildFetchResponse } from '../testing/build-fetch-response'
import { fetchBinary } from './fetch-binary'
import { HttpRequestError } from './http-request-error'

describe('Testing fetchBinary url:string', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  describe('Given a server that answers with the bytes 1, 2, 3', () => {
    beforeEach(() => {
      vi.stubGlobal('fetch', vi.fn().mockResolvedValue(
        buildFetchResponse(new Uint8Array([1, 2, 3]))
      ))
    })

    describe('When the binary is fetched', () => {
      it('Then it should return those bytes', async () => {
        expect([...(await fetchBinary('https://x.test/a.jpg'))])
          .toEqual([1, 2, 3])
      })
    })
  })

  describe('Given a server that answers 404', () => {
    beforeEach(() => {
      vi.stubGlobal('fetch', vi.fn().mockResolvedValue(
        buildFetchResponse({}, 404)
      ))
    })

    describe('When the binary is fetched', () => {
      it('Then it should reject with an HttpRequestError', async () => {
        const request = fetchBinary('https://x.test/a.jpg?token=abc')

        await expect(request).rejects.toBeInstanceOf(HttpRequestError)
        await expect(request).rejects.toThrow(
          'GET https://x.test/a.jpg failed with HTTP 404'
        )
      })
    })
  })
})
