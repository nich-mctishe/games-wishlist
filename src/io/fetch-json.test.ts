import type { Mock } from 'vitest'
import { buildFetchResponse } from '../testing/build-fetch-response'
import { fetchJson } from './fetch-json'
import { HttpRequestError } from './http-request-error'

describe('Testing fetchJson url:string requestOptions:RequestInit', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  describe('Given a server that answers 200 with {"ok":true}', () => {
    let fetchMock: Mock | null = null

    beforeEach(() => {
      fetchMock = vi.fn().mockResolvedValue(buildFetchResponse({ ok: true }))
      vi.stubGlobal('fetch', fetchMock)
    })

    afterEach(() => {
      fetchMock = null
    })

    describe('When JSON is fetched with a POST body', () => {
      it('Then it should return the parsed body and pass the options on', async () => {
        const body = await fetchJson('https://x.test/a', {
          method: 'POST',
          body: 'q',
        })

        expect(body).toEqual({ ok: true })
        expect(fetchMock).toHaveBeenCalledWith(
          'https://x.test/a',
          { method: 'POST', body: 'q' }
        )
      })
    })
  })

  describe('Given a server that answers 429 for a URL containing a secret', () => {
    beforeEach(() => {
      vi.stubGlobal('fetch', vi.fn().mockResolvedValue(
        buildFetchResponse({}, 429)
      ))
    })

    describe('When JSON is fetched', () => {
      it('Then it should reject with an HttpRequestError that hides the query', async () => {
        const request = fetchJson('https://x.test/a?secret=abc', {
          method: 'POST',
        })

        await expect(request).rejects.toBeInstanceOf(HttpRequestError)
        await expect(request).rejects.toThrow('POST https://x.test/a failed')
        await expect(request).rejects.not.toThrow(/secret/)
      })
    })
  })

  describe('Given no request options and a failing server', () => {
    beforeEach(() => {
      vi.stubGlobal('fetch', vi.fn().mockResolvedValue(
        buildFetchResponse({}, 500)
      ))
    })

    describe('When JSON is fetched', () => {
      it('Then the error should say GET', async () => {
        await expect(fetchJson('https://x.test/a'))
          .rejects.toThrow('GET https://x.test/a')
      })
    })
  })
})
