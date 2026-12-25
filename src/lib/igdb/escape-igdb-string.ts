export function escapeIgdbString(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/"/g, '\\"')
}
