import type { SyncReport } from '../../types/covers/sync-report'
import { formatSyncReport } from './format-sync-report'

function buildReport(overrides: Partial<SyncReport> = {}): SyncReport {
  return {
    matched: [],
    notFound: [],
    failed: [],
    alreadyMatched: 0,
    unknownRefreshSlugs: [],
    unusedOverrideSlugs: [],
    sharedCovers: [],
    staleCoverSlugs: [],
    ...overrides,
  }
}

describe('Testing formatSyncReport report:SyncReport', () => {
  describe('Given a run that matched nothing new and found nothing wrong', () => {
    let text: string | null = null

    describe('When the report is formatted', () => {
      beforeEach(() => {
        text = formatSyncReport(buildReport({ alreadyMatched: 61 }))
      })

      afterEach(() => {
        text = null
      })

      it('Then it should show the counts', () => {
        expect(text).toContain('- Matched: 0')
        expect(text).toContain('- Already matched: 61')
      })

      it('And it should have no problem sections', () => {
        expect(text).not.toContain('###')
      })
    })
  })

  describe('Given every kind of finding', () => {
    const report = buildReport({
      matched: [
        { slug: 'stray', igdbName: 'Stray', igdbId: 1, matchKind: 'exact' },
        {
          slug: 'civilisation-6',
          igdbName: 'Civilization VI',
          igdbId: 2,
          matchKind: 'closest',
        },
      ],
      notFound: ['intergalactic'],
      failed: [{ slug: 'halo', reason: 'GET x failed with HTTP 500' }],
      unknownRefreshSlugs: ['ghost'],
      unusedOverrideSlugs: ['old-game'],
      sharedCovers: [{ igdbId: 9, slugs: ['silent-hill', 'silent-hill-2'] }],
      staleCoverSlugs: ['renamed-game'],
    })
    let text: string | null = null

    describe('When the report is formatted', () => {
      beforeEach(() => {
        text = formatSyncReport(report)
      })

      afterEach(() => {
        text = null
      })

      it('Then only the closest match should be listed for review', () => {
        expect(text).toContain('Needs review')
        expect(text).toContain('`civilisation-6` matched "Civilization VI"')
        expect(text).not.toContain('`stray` matched')
      })

      it('And the review hint should say how to override and refresh', () => {
        expect(text).toContain('config/igdb-overrides.yaml')
        expect(text).toContain('yarn art:fetch --refresh civilisation-6')
      })

      it('And it should point to yarn art:search for finding the right id', () => {
        expect(text).toContain('yarn art:search "<game name>"')
        expect(text).toContain('find its id with `yarn art:search`')
      })

      it('And it should warn when two entries share an IGDB game', () => {
        expect(text).toContain(
          '`silent-hill` and `silent-hill-2` both use IGDB id 9'
        )
      })

      it('And it should say which stale covers to delete', () => {
        expect(text).toContain('`renamed-game`: delete its entry')
      })

      it('And it should list not-found, failed, unknown and unused slugs', () => {
        expect(text).toContain('`intergalactic`')
        expect(text).toContain('`halo`: GET x failed with HTTP 500')
        expect(text).toContain('Unknown slugs given to --refresh')
        expect(text).toContain('Overrides that match no game')
      })
    })
  })
})
