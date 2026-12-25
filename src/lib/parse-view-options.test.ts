import { buildConsole } from '../testing/build-console'
import type { ViewOptions } from '../types/view-options'
import { parseViewOptions } from './parse-view-options'

const consoles = [
  buildConsole({ slug: 'ps5' }),
  buildConsole({ name: 'Mac', slug: 'mac' }),
]

describe('Testing parseViewOptions searchParams:URLSearchParams consoles:Console[]', () => {
  describe('Given an empty query string', () => {
    let options: ViewOptions | null = null

    describe('When the options are parsed', () => {
      beforeEach(() => {
        options = parseViewOptions(new URLSearchParams(''), consoles)
      })

      afterEach(() => {
        options = null
      })

      it('Then it should be the default view', () => {
        expect(options).toEqual({
          console: 'all',
          searchTerm: '',
          hideOwned: false,
          sortBy: 'name',
        })
      })
    })
  })

  describe('Given a query selecting ps5, searching "zelda", hiding owned and sorting by played', () => {
    describe('When the options are parsed', () => {
      it('Then every value should be picked up', () => {
        expect(parseViewOptions(
          new URLSearchParams('console=ps5&q=zelda&hideOwned=1&sort=played'),
          consoles
        )).toEqual({
          console: 'ps5',
          searchTerm: 'zelda',
          hideOwned: true,
          sortBy: 'played',
        })
      })
    })
  })

  describe('Given hideOwned=true', () => {
    describe('When the options are parsed', () => {
      it('Then "true" should also switch it on', () => {
        expect(parseViewOptions(
          new URLSearchParams('hideOwned=true'),
          consoles
        ).hideOwned).toBe(true)
      })
    })
  })

  describe('Given hand-edited nonsense: an unknown console, a bad sort, hideOwned=maybe', () => {
    describe('When the options are parsed', () => {
      it('Then it should fall back to the defaults instead of failing', () => {
        expect(parseViewOptions(
          new URLSearchParams('console=dreamcast&sort=price&hideOwned=maybe'),
          consoles
        )).toEqual({
          console: 'all',
          searchTerm: '',
          hideOwned: false,
          sortBy: 'name',
        })
      })
    })
  })

  describe('Given console=all explicitly', () => {
    describe('When the options are parsed', () => {
      it('Then it should stay on all consoles', () => {
        expect(parseViewOptions(
          new URLSearchParams('console=all'),
          consoles
        ).console).toBe('all')
      })
    })
  })
})
