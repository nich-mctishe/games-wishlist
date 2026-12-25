import type { SyncReport } from '../types/sync-report'
import { buildArtFileName } from './build-art-file-name'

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
  const searchHint =
    'List the alternatives with `yarn art:search "<game name>"`.'

  return [
    '## Cover art sync',
    '',
    `- Downloaded: ${report.downloaded.length}`,
    `- Already cached: ${report.alreadyCached}`,
    `- Not found: ${report.notFound.length}`,
    `- Failed: ${report.failed.length}`,
    ...section('Needs review (closest match, not exact)', needsReview.length > 0
      ? [searchHint, ...needsReview]
      : []),
    ...section(
      'No cover found on IGDB',
      report.notFound.map((slug) =>
        `- \`${slug}\`: find its id with \`yarn art:search\` and add it to ` +
        'config/igdb-overrides.yaml'
      )
    ),
    ...section(
      'Failed',
      report.failed.map(({ slug, reason }) => `- \`${slug}\`: ${reason}`)
    ),
    ...section(
      'The same IGDB game is used by more than one entry',
      report.sharedCovers.map(({ igdbId, slugs }) =>
        `- ${slugs.map((slug) => `\`${slug}\``).join(' and ')} both use ` +
        `IGDB id ${igdbId}. At least one is probably wrong.`
      )
    ),
    ...section(
      'Covers for games no longer on the wishlist',
      report.staleCoverSlugs.map((slug) =>
        `- \`${slug}\`: delete public/art/${buildArtFileName(slug)} and its ` +
        'entry in config/art-manifest.json'
      )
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
