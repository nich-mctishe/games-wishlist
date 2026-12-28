import { buildConsole } from '../../testing/build-console'
import { DEFAULT_VIEW_OPTIONS } from './default-view-options'
import { parseViewOptions } from './parse-view-options'
import { serializeViewOptions } from './serialize-view-options'

describe('Testing serializeViewOptions options:ViewOptions', () => {
  describe('Given the default options', () => {
    describe('When they are serialized', () => {
      it('Then there should be no query string at all', () => {
        expect(serializeViewOptions(DEFAULT_VIEW_OPTIONS)).toBe('')
      })
    })
  })

  describe('Given every option changed, including a search with special characters', () => {
    const options = {
      console: 'ps5',
      searchTerm: 'zelda & link',
      ownership: 'library' as const,
      hoursToBeat: '25-to-50' as const,
      game: 'stray',
      sortBy: 'owned' as const,
    }
    let query: string | null = null

    describe('When they are serialized', () => {
      beforeEach(() => {
        query = serializeViewOptions(options)
      })

      afterEach(() => {
        query = null
      })

      it('Then it should start with ? and include every changed option', () => {
        expect(query).toBe(
          '?console=ps5&q=zelda+%26+link&show=library&hours=25-to-50' +
          '&game=stray&sort=owned'
        )
      })

      it('And parsing it back should give the same options', () => {
        expect(parseViewOptions(
          new URLSearchParams(query!),
          [buildConsole({ slug: 'ps5' })]
        )).toEqual(options)
      })
    })
  })

  describe('Given only the hours to beat changed', () => {
    describe('When they are serialized', () => {
      it('Then only that option should appear', () => {
        expect(serializeViewOptions({
          ...DEFAULT_VIEW_OPTIONS,
          hoursToBeat: 'under-10',
        })).toBe('?hours=under-10')
      })
    })
  })

  describe('Given only the sort order changed', () => {
    describe('When they are serialized', () => {
      it('Then only that option should appear', () => {
        expect(serializeViewOptions({
          ...DEFAULT_VIEW_OPTIONS,
          sortBy: 'played',
        })).toBe('?sort=played')
      })
    })
  })
})
