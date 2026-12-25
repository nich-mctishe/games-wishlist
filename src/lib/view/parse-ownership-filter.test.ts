import { parseOwnershipFilter } from './parse-ownership-filter'

describe('Testing parseOwnershipFilter searchParams:URLSearchParams', () => {
  describe('Given show=library', () => {
    describe('When it is parsed', () => {
      it('Then it should be the library', () => {
        expect(parseOwnershipFilter(new URLSearchParams('show=library')))
          .toBe('library')
      })
    })
  })

  describe('Given show=wishlist', () => {
    describe('When it is parsed', () => {
      it('Then it should be the wishlist', () => {
        expect(parseOwnershipFilter(new URLSearchParams('show=wishlist')))
          .toBe('wishlist')
      })
    })
  })

  describe('Given an older shared link with hideOwned=1 or hideOwned=true', () => {
    describe('When it is parsed', () => {
      it('Then it should still mean the wishlist', () => {
        expect(parseOwnershipFilter(new URLSearchParams('hideOwned=1')))
          .toBe('wishlist')
        expect(parseOwnershipFilter(new URLSearchParams('hideOwned=true')))
          .toBe('wishlist')
      })
    })
  })

  describe('Given both show=library and the older hideOwned=1', () => {
    describe('When it is parsed', () => {
      it('Then the newer show value should win', () => {
        expect(parseOwnershipFilter(
          new URLSearchParams('show=library&hideOwned=1')
        )).toBe('library')
      })
    })
  })

  describe('Given nonsense such as show=everything or hideOwned=maybe', () => {
    describe('When it is parsed', () => {
      it('Then it should fall back to showing everything', () => {
        expect(parseOwnershipFilter(
          new URLSearchParams('show=everything&hideOwned=maybe')
        )).toBe('all')
      })
    })
  })

  describe('Given an empty query string', () => {
    describe('When it is parsed', () => {
      it('Then it should show everything', () => {
        expect(parseOwnershipFilter(new URLSearchParams(''))).toBe('all')
      })
    })
  })
})
