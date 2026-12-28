import { buildGame } from '../../testing/build-game'
import { buildWishlist } from '../../testing/build-wishlist'
import { findOwnedOnWithoutOwned } from './find-owned-on-without-owned'

describe('Testing findOwnedOnWithoutOwned wishlist:Wishlist', () => {
  describe('Given an unowned game that has ownedOn ["ps5"]', () => {
    const wishlist = buildWishlist({
      games: [buildGame({ slug: 'stray', owned: false, ownedOn: ['ps5'] })],
    })

    describe('When the wishlist is checked', () => {
      it('Then it should report the contradiction', () => {
        expect(findOwnedOnWithoutOwned(wishlist)).toEqual([{
          code: 'owned-on-without-owned',
          path: 'games[0].ownedOn',
          message: '"stray" has ownedOn but is not marked as owned',
        }])
      })
    })
  })

  describe('Given an owned game with ownedOn and an unowned game without', () => {
    const wishlist = buildWishlist({
      games: [
        buildGame({ slug: 'one', owned: true, ownedOn: ['ps5'] }),
        buildGame({ slug: 'two' }),
      ],
    })

    describe('When the wishlist is checked', () => {
      it('Then it should report nothing', () => {
        expect(findOwnedOnWithoutOwned(wishlist)).toEqual([])
      })
    })
  })
})
