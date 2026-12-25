import { buildConsole } from '../../testing/build-console'
import type { ViewOptions } from '../../types/view/view-options'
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
          ownership: 'all',
          game: '',
          sortBy: 'name',
        })
      })
    })
  })

  describe('Given a query selecting ps5, searching "zelda", showing the library and sorting by played', () => {
    describe('When the options are parsed', () => {
      it('Then every value should be picked up', () => {
        expect(parseViewOptions(
          new URLSearchParams('console=ps5&q=zelda&show=library&game=stray&sort=played'),
          consoles
        )).toEqual({
          console: 'ps5',
          searchTerm: 'zelda',
          ownership: 'library',
          game: 'stray',
          sortBy: 'played',
        })
      })
    })
  })

  describe('Given an older link with hideOwned=1', () => {
    describe('When the options are parsed', () => {
      it('Then it should still show only the wishlist', () => {
        expect(parseViewOptions(
          new URLSearchParams('hideOwned=1'),
          consoles
        ).ownership).toBe('wishlist')
      })
    })
  })

  describe('Given hand-edited nonsense: an unknown console, a bad sort, show=everything', () => {
    describe('When the options are parsed', () => {
      it('Then it should fall back to the defaults instead of failing', () => {
        expect(parseViewOptions(
          new URLSearchParams('console=dreamcast&sort=price&show=everything'),
          consoles
        )).toEqual({
          console: 'all',
          searchTerm: '',
          ownership: 'all',
          game: '',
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
