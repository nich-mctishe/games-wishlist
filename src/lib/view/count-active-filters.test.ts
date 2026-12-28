import { DEFAULT_VIEW_OPTIONS } from './default-view-options'
import { countActiveFilters } from './count-active-filters'

describe('Testing countActiveFilters options:ViewOptions', () => {
  describe('Given the default options', () => {
    describe('When the active filters are counted', () => {
      it('Then there should be none', () => {
        expect(countActiveFilters(DEFAULT_VIEW_OPTIONS)).toBe(0)
      })
    })
  })

  describe('Given a console, the library and a different sort', () => {
    describe('When the active filters are counted', () => {
      it('Then each should count once', () => {
        expect(countActiveFilters({
          ...DEFAULT_VIEW_OPTIONS,
          console: 'ps5',
          ownership: 'library',
          sortBy: 'played',
        })).toBe(3)
      })
    })
  })

  describe('Given only an hours to beat band', () => {
    describe('When the active filters are counted', () => {
      it('Then it should count once', () => {
        expect(countActiveFilters({
          ...DEFAULT_VIEW_OPTIONS,
          hoursToBeat: '50-or-more',
        })).toBe(1)
      })
    })
  })

  describe('Given only a search term and an open game', () => {
    describe('When the active filters are counted', () => {
      it('Then neither should count', () => {
        expect(countActiveFilters({
          ...DEFAULT_VIEW_OPTIONS,
          searchTerm: 'zelda',
          game: 'stray',
        })).toBe(0)
      })
    })
  })
})
