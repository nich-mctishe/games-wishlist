import type { ConsoleAvailabilityChange } from '../../types/availability/console-availability-change'
import type {
  AvailabilityMode,
  ConsoleAvailabilityReport,
} from '../../types/availability/console-availability-report'

function describeChange(
  { slug, name, add, remove }: ConsoleAvailabilityChange,
  mode: AvailabilityMode
): string {
  const parts: string[] = []

  if (add.length > 0) {
    parts.push(`${mode === 'report' ? 'add' : 'added'} ${add.join(', ')}`)
  }

  if (remove.length > 0) {
    parts.push(
      mode === 'add-and-remove'
        ? `removed ${remove.join(', ')}`
        : `IGDB does not list ${remove.join(', ')}` +
          (mode === 'add' ? ' (kept)' : '')
    )
  }

  return `- \`${slug}\` (${name}): ${parts.join('; ')}`
}

export function formatConsoleAvailabilityReport(
  report: ConsoleAvailabilityReport
): string {
  const lines = [
    '## Console availability (from IGDB)',
    '',
    `- Games checked: ${report.checked}`,
    `- With suggested changes: ${report.changes.length}`,
    `- Skipped, no IGDB match yet (run yarn art:fetch): ${report.withoutIgdbMatch}`,
    `- Skipped, IGDB lists no platforms: ${report.withoutPlatformInformation}`,
  ]

  if (report.changes.length > 0) {
    lines.push(
      '',
      '### Changes',
      ...report.changes.map((change) => describeChange(change, report.mode))
    )
  }

  if (report.mode === 'report' && report.changes.length > 0) {
    lines.push(
      '',
      'Nothing was changed. `yarn availability --apply` adds the missing ' +
      'consoles; add `--prune` to remove the ones IGDB does not list too.'
    )
  }

  return lines.join('\n')
}
