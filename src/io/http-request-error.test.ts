import { HttpRequestError } from './http-request-error'

describe('Testing HttpRequestError method:string location:string status:number', () => {
  describe('Given a failed GET to a location with status 503', () => {
    describe('When the error is constructed', () => {
      it('Then it should describe the request and carry the status', () => {
        const error = new HttpRequestError('GET', 'https://example.test/a', 503)

        expect(error.message).toBe(
          'GET https://example.test/a failed with HTTP 503'
        )
        expect(error.status).toBe(503)
        expect(error.name).toBe('HttpRequestError')
        expect(error).toBeInstanceOf(Error)
      })
    })
  })
})
