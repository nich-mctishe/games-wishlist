export function buildFetchResponse(
  body: unknown,
  status = 200
): Response {
  return new Response(
    body instanceof Uint8Array ? (body as BodyInit) : JSON.stringify(body),
    { status }
  )
}
