import type { ValidationIssue } from '../../types/validation/validation-issue'
import { buildGame } from '../../testing/build-game'
import { buildWishlist } from '../../testing/build-wishlist'
import { findUnknownConsoleReferences } from './find-unknown-console-references'

describe('Testing findUnknownConsoleReferences wishlist:Wishlist', () => {
  describe('Given a game whose consoles and ownedOn use an undefined slug "dreamcast"', () => {
    const wishlist = buildWishlist({
      games: [
        buildGame({
          slug: 'sonic',
          consoles: ['ps5', 'dreamcast'],
          owned: true,
          ownedOn: ['dreamcast'],
        }),
      ],
    })
    let issues: ValidationIssue[] | null = null

    describe('When the wishlist is checked', () => {
      beforeEach(() => {
        issues = findUnknownConsoleReferences(wishlist)
      })

      afterEach(() => {
        issues = null
      })

      it('Then it should report both references with their paths', () => {
        expect(issues!.map(({ path }) => path)).toEqual([
          'games[0].consoles[1]',
          'games[0].ownedOn[0]',
        ])
      })

      it('And the message should name the game and the console', () => {
        expect(issues![0].message).toBe(
          '"sonic" refers to console "dreamcast", ' +
          'which is not defined in consoles'
        )
      })
    })
  })

  describe('Given a game that only uses defined consoles', () => {
    describe('When the wishlist is checked', () => {
      it('Then it should report nothing', () => {
        expect(findUnknownConsoleReferences(buildWishlist())).toEqual([])
      })
    })
  })
})
