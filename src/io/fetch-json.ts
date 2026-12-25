import { describeRequestLocation } from './describe-request-location'
import { HttpRequestError } from './http-request-error'

export async function fetchJson(
  url: string,
  requestOptions: RequestInit = {}
): Promise<unknown> {
  const response = await fetch(url, requestOptions)

  if (!response.ok) {
    throw new HttpRequestError(
      requestOptions.method ?? 'GET',
      describeRequestLocation(url),
      response.status
    )
  }

  return response.json()
}
