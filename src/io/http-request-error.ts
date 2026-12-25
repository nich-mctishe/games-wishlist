export class HttpRequestError extends Error {
  readonly status: number

  constructor(method: string, location: string, status: number) {
    super(`${method} ${location} failed with HTTP ${status}`)
    this.name = 'HttpRequestError'
    this.status = status
  }
}
