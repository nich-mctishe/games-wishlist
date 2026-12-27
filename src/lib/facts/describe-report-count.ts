export function describeReportCount(
  reportCount: number | undefined
): string | undefined {
  if (!reportCount) {
    return undefined
  }

  return `Based on ${reportCount} player ${
    reportCount === 1 ? 'report' : 'reports'
  }`
}
