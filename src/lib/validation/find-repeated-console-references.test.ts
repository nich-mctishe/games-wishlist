import type { ValidationIssue } from '../../types/validation/validation-issue'
import { buildGame } from '../../testing/build-game'
import { buildWishlist } from '../../testing/build-wishlist'
import { findRepeatedConsoleReferences } from
  './find-repeated-console-references'

describe('Testing findRepeatedConsoleReferences wishlist:Wishlist', () => {
  describe('Given a game that lists "ps5" twice in consoles and in ownedOn', () => {
    const wishlist = buildWishlist({
      games: [
        buildGame({
          slug: 'stray',
          consoles: ['ps5', 'ps5'],
          owned: true,
          ownedOn: ['ps5', 'ps5'],
        }),
      ],
    })
    let issues: ValidationIssue[] | null = null

    describe('When the wishlist is checked', () => {
      beforeEach(() => {
        issues = findRepeatedConsoleReferences(wishlist)
      })

      afterEach(() => {
        issues = null
      })

      it('Then it should report the second occurrence of each', () => {
        expect(issues!.map(({ path }) => path)).toEqual([
          'games[0].consoles[1]',
          'games[0].ownedOn[1]',
        ])
      })
    })
  })

  describe('Given a game with distinct consoles and no ownedOn', () => {
    describe('When the wishlist is checked', () => {
      it('Then it should report nothing', () => {
        expect(findRepeatedConsoleReferences(buildWishlist())).toEqual([])
      })
    })
  })
})
