import type { SyncReport } from '../types/sync-report'

function section(title: string, lines: string[]): string[] {
  return lines.length === 0 ? [] : ['', `### ${title}`, ...lines]
}

export function formatSyncReport(report: SyncReport): string {
  const needsReview = report.downloaded
    .filter(({ matchKind }) => matchKind === 'closest')
    .map(({ slug, igdbName, igdbId }) =>
      `- \`${slug}\` matched "${igdbName}" (IGDB id ${igdbId}). If wrong, ` +
      `set \`${slug}: <correct id>\` in config/igdb-overrides.yaml and ` +
      `run \`yarn art:fetch --refresh ${slug}\`.`
    )

  return [
    '## Cover art sync',
    '',
    `- Downloaded: ${report.downloaded.length}`,
    `- Already cached: ${report.alreadyCached}`,
    `- Not found: ${report.notFound.length}`,
    `- Failed: ${report.failed.length}`,
    ...section('Needs review (closest match, not exact)', needsReview),
    ...section(
      'No cover found on IGDB',
      report.notFound.map((slug) =>
        `- \`${slug}\`: add an id to config/igdb-overrides.yaml`
      )
    ),
    ...section(
      'Failed',
      report.failed.map(({ slug, reason }) => `- \`${slug}\`: ${reason}`)
    ),
    ...section(
      'Unknown slugs given to --refresh',
      report.unknownRefreshSlugs.map((slug) => `- \`${slug}\``)
    ),
    ...section(
      'Overrides that match no game',
      report.unusedOverrideSlugs.map((slug) => `- \`${slug}\``)
    ),
  ].join('\n')
}
