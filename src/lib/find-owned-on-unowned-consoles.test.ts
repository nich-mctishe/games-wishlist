import { buildGame } from '../testing/build-game'
import { buildWishlist } from '../testing/build-wishlist'
import { findOwnedOnUnownedConsoles } from './find-owned-on-unowned-consoles'

describe('Testing findOwnedOnUnownedConsoles wishlist:Wishlist', () => {
  describe('Given a game owned on "ps5", a console marked as not owned', () => {
    const wishlist = buildWishlist({
      games: [
        buildGame({
          slug: 'stray',
          consoles: ['ps5', 'mac'],
          owned: true,
          ownedOn: ['ps5'],
        }),
      ],
    })

    describe('When the wishlist is checked', () => {
      it('Then it should report that the console is not owned', () => {
        expect(findOwnedOnUnownedConsoles(wishlist)).toEqual([{
          code: 'owned-on-unowned-console',
          path: 'games[0].ownedOn[0]',
          message: '"stray" is owned on "ps5", but that console ' +
            'is not marked as owned',
        }])
      })
    })
  })

  describe('Given a game owned on "mac", a console marked as owned', () => {
    const wishlist = buildWishlist({
      games: [
        buildGame({
          consoles: ['mac'],
          owned: true,
          ownedOn: ['mac'],
        }),
      ],
    })

    describe('When the wishlist is checked', () => {
      it('Then it should report nothing', () => {
        expect(findOwnedOnUnownedConsoles(wishlist)).toEqual([])
      })
    })
  })

  describe('Given a game owned on a console that is not defined at all', () => {
    const wishlist = buildWishlist({
      games: [
        buildGame({
          consoles: ['dreamcast'],
          owned: true,
          ownedOn: ['dreamcast'],
        }),
      ],
    })

    describe('When the wishlist is checked', () => {
      it('Then it leaves that to the unknown-console check', () => {
        expect(findOwnedOnUnownedConsoles(wishlist)).toEqual([])
      })
    })
  })
})
