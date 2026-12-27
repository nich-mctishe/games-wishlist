import type { ConsoleAvailabilityReport } from '../../types/availability/console-availability-report'
import { formatConsoleAvailabilityReport } from './format-console-availability-report'

const build = (
  overrides: Partial<ConsoleAvailabilityReport> = {}
): ConsoleAvailabilityReport => ({
  mode: 'report',
  checked: 10,
  changes: [{ slug: 'anno-1800', name: 'Anno 1800', add: ['pc'], remove: ['mac'] }],
  withoutIgdbMatch: 2,
  withoutPlatformInformation: 1,
  ...overrides,
})

describe('Testing formatConsoleAvailabilityReport report', () => {
  describe('Given a report-only run with changes', () => {
    describe('When it is formatted', () => {
      it('Then it should list what would change and how to apply it', () => {
        const text = formatConsoleAvailabilityReport(build())

        expect(text).toContain('- Games checked: 10')
        expect(text).toContain('- Skipped, no IGDB match yet (run yarn art:fetch): 2')
        expect(text).toContain('- Skipped, IGDB lists no platforms: 1')
        expect(text).toContain('`anno-1800` (Anno 1800): add pc; IGDB does not list mac')
        expect(text).toContain('yarn availability --apply')
      })
    })
  })

  describe('Given a run that added consoles but kept the rest', () => {
    describe('When it is formatted', () => {
      it('Then it should say what was added and that the other was kept', () => {
        const text = formatConsoleAvailabilityReport(build({ mode: 'add' }))

        expect(text).toContain('added pc; IGDB does not list mac (kept)')
        expect(text).not.toContain('Nothing was changed')
      })
    })
  })

  describe('Given a run that also removed consoles', () => {
    describe('When it is formatted', () => {
      it('Then it should say what was added and removed', () => {
        expect(formatConsoleAvailabilityReport(build({ mode: 'add-and-remove' })))
          .toContain('added pc; removed mac')
      })
    })
  })

  describe('Given a change that only adds', () => {
    describe('When it is formatted', () => {
      it('Then it should not mention removals', () => {
        const text = formatConsoleAvailabilityReport(build({
          changes: [{ slug: 'a', name: 'A', add: ['pc'], remove: [] }],
        }))

        expect(text).toContain('`a` (A): add pc')
        expect(text).not.toContain('; IGDB does not list')
      })
    })
  })

  describe('Given a change that only flags a console and adds none', () => {
    describe('When it is formatted', () => {
      it('Then it should not mention adding anything', () => {
        const text = formatConsoleAvailabilityReport(build({
          changes: [{ slug: 'a', name: 'A', add: [], remove: ['mac'] }],
        }))

        expect(text).toContain('`a` (A): IGDB does not list mac')
        expect(text).not.toContain('(A): add')
      })
    })
  })

  describe('Given nothing to change', () => {
    describe('When it is formatted', () => {
      it('Then it should show the counts and no changes section', () => {
        const text = formatConsoleAvailabilityReport(build({ changes: [] }))

        expect(text).toContain('- With suggested changes: 0')
        expect(text).not.toContain('### Changes')
      })
    })
  })
})
