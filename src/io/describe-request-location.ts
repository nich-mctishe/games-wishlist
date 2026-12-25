// Query strings and credentials never belong in error messages or logs.
export function describeRequestLocation(url: string): string {
  const { origin, pathname } = new URL(url)

  return `${origin}${pathname}`
}
