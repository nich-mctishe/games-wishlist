import type { ValidationIssue } from '../../types/validation/validation-issue'
import { buildConsole } from '../../testing/build-console'
import { buildGame } from '../../testing/build-game'
import { buildWishlist } from '../../testing/build-wishlist'
import { findDuplicateSlugs } from './find-duplicate-slugs'

describe('Testing findDuplicateSlugs wishlist:Wishlist', () => {
  describe('Given a repeated console slug and a repeated game slug', () => {
    const wishlist = buildWishlist({
      consoles: [
        buildConsole({ slug: 'ps5' }),
        buildConsole({ slug: 'ps5' }),
      ],
      games: [
        buildGame({ slug: 'stray' }),
        buildGame({ slug: 'stray' }),
      ],
    })
    let issues: ValidationIssue[] | null = null

    describe('When the wishlist is checked', () => {
      beforeEach(() => {
        issues = findDuplicateSlugs(wishlist)
      })

      afterEach(() => {
        issues = null
      })

      it('Then it should report the console and the game duplicates', () => {
        expect(issues!.map(({ path }) => path)).toEqual([
          'consoles[1].slug',
          'games[1].slug',
        ])
      })
    })
  })

  describe('Given a wishlist with no repeated slugs', () => {
    describe('When the wishlist is checked', () => {
      it('Then it should report nothing', () => {
        expect(findDuplicateSlugs(buildWishlist())).toEqual([])
      })
    })
  })
})
