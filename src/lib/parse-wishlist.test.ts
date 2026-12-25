import { InvalidWishlistError } from './invalid-wishlist-error'
import { parseWishlist } from './parse-wishlist'

describe('Testing parseWishlist value:unknown', () => {
  describe('Given a well-formed wishlist object', () => {
    const value = {
      consoles: [{ name: 'Mac', slug: 'mac', owned: true }],
      games: [{
        name: 'Alien: Isolation',
        slug: 'alien-isolation',
        consoles: ['mac'],
        owned: true,
        ownedOn: ['mac'],
        played: false,
      }],
    }

    describe('When it is parsed', () => {
      it('Then it should return the same data', () => {
        expect(parseWishlist(value)).toEqual(value)
      })
    })
  })

  describe('Given a game with a misspelled key "playd" and a bad slug "Bad Slug"', () => {
    const value = {
      consoles: [{ name: 'Mac', slug: 'mac', owned: true }],
      games: [{
        name: 'Alien',
        slug: 'Bad Slug',
        consoles: ['mac'],
        owned: false,
        playd: false,
      }],
    }

    describe('When it is parsed', () => {
      it('Then it should throw an InvalidWishlistError listing every issue', () => {
        expect(() => parseWishlist(value)).toThrow(InvalidWishlistError)

        try {
          parseWishlist(value)
        } catch (error) {
          const paths = (error as InvalidWishlistError).issues
            .map(({ path }) => path)

          expect(paths).toContain('games[0].slug')
          expect(paths).toContain('games[0]')
        }
      })
    })
  })

  describe('Given a name with a trailing backslash', () => {
    const value = {
      consoles: [{ name: 'Mac', slug: 'mac', owned: true }],
      games: [{
        name: 'Anno 1800\\',
        slug: 'anno-1800',
        consoles: ['mac'],
        owned: false,
        played: false,
      }],
    }

    describe('When it is parsed', () => {
      it('Then it should reject the name', () => {
        expect(() => parseWishlist(value)).toThrow(InvalidWishlistError)
      })
    })
  })

  describe('Given something that is not an object', () => {
    describe('When it is parsed', () => {
      it('Then it should throw', () => {
        expect(() => parseWishlist(null)).toThrow(InvalidWishlistError)
      })
    })
  })
})
