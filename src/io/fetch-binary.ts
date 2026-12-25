import { describeRequestLocation } from './describe-request-location'
import { HttpRequestError } from './http-request-error'

export async function fetchBinary(url: string): Promise<Uint8Array> {
  const response = await fetch(url)

  if (!response.ok) {
    throw new HttpRequestError(
      'GET',
      describeRequestLocation(url),
      response.status
    )
  }

  return new Uint8Array(await response.arrayBuffer())
}
