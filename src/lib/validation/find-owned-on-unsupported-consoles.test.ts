import { buildGame } from '../../testing/build-game'
import { buildWishlist } from '../../testing/build-wishlist'
import { findOwnedOnUnsupportedConsoles } from
  './find-owned-on-unsupported-consoles'

describe('Testing findOwnedOnUnsupportedConsoles wishlist:Wishlist', () => {
  describe('Given a game on ["ps5"] that is owned on "mac"', () => {
    const wishlist = buildWishlist({
      games: [
        buildGame({
          slug: 'stray',
          consoles: ['ps5'],
          owned: true,
          ownedOn: ['mac'],
        }),
      ],
    })

    describe('When the wishlist is checked', () => {
      it('Then it should report that "mac" is not one of its consoles', () => {
        expect(findOwnedOnUnsupportedConsoles(wishlist)).toEqual([{
          code: 'owned-on-unsupported-console',
          path: 'games[0].ownedOn[0]',
          message: '"stray" is owned on "mac", which is not one of its consoles',
        }])
      })
    })
  })

  describe('Given games that are owned only on their own consoles, or not at all', () => {
    const wishlist = buildWishlist({
      games: [
        buildGame({ slug: 'one', owned: true, ownedOn: ['ps5'] }),
        buildGame({ slug: 'two' }),
      ],
    })

    describe('When the wishlist is checked', () => {
      it('Then it should report nothing', () => {
        expect(findOwnedOnUnsupportedConsoles(wishlist)).toEqual([])
      })
    })
  })
})
