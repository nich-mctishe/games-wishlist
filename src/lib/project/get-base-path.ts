// Next inlines NEXT_PUBLIC_BASE_PATH (set from BASE_PATH in next.config.ts)
// wherever this exact expression appears, in server and client code alike.
export function getBasePath(): string {
  return process.env.NEXT_PUBLIC_BASE_PATH ?? ''
}
