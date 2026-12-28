import { parseHoursToBeatFilter } from './parse-hours-to-beat-filter'

describe('Testing parseHoursToBeatFilter searchParams:URLSearchParams', () => {
  describe('Given hours=25-to-50', () => {
    describe('When the filter is parsed', () => {
      it('Then it should be that band', () => {
        expect(parseHoursToBeatFilter(new URLSearchParams('hours=25-to-50')))
          .toBe('25-to-50')
      })
    })
  })

  describe('Given no hours at all', () => {
    describe('When the filter is parsed', () => {
      it('Then it should be any length', () => {
        expect(parseHoursToBeatFilter(new URLSearchParams(''))).toBe('any')
      })
    })
  })

  describe('Given hand-edited nonsense', () => {
    describe('When the filter is parsed', () => {
      it('Then it should be any length instead of failing', () => {
        expect(parseHoursToBeatFilter(new URLSearchParams('hours=forever')))
          .toBe('any')
      })
    })
  })
})
