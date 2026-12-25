import { buildGame } from '../../testing/build-game'
import { buildWishlist } from '../../testing/build-wishlist'
import { findOwnedGamesWithoutOwnedOn } from
  './find-owned-games-without-owned-on'

describe('Testing findOwnedGamesWithoutOwnedOn wishlist:Wishlist', () => {
  describe('Given an owned game with no ownedOn and one with an empty ownedOn', () => {
    const wishlist = buildWishlist({
      games: [
        buildGame({ slug: 'one', owned: true }),
        buildGame({ slug: 'two', owned: true, ownedOn: [] as never }),
      ],
    })

    describe('When the wishlist is checked', () => {
      it('Then it should report both games', () => {
        expect(
          findOwnedGamesWithoutOwnedOn(wishlist).map(({ path }) => path)
        ).toEqual(['games[0].ownedOn', 'games[1].ownedOn'])
      })
    })
  })

  describe('Given an owned game with ownedOn and an unowned game without it', () => {
    const wishlist = buildWishlist({
      games: [
        buildGame({ slug: 'one', owned: true, ownedOn: ['ps5'] }),
        buildGame({ slug: 'two', owned: false }),
      ],
    })

    describe('When the wishlist is checked', () => {
      it('Then it should report nothing', () => {
        expect(findOwnedGamesWithoutOwnedOn(wishlist)).toEqual([])
      })
    })
  })
})
