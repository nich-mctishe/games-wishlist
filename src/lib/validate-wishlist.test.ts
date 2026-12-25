import type { ValidationIssue } from '../types/validation-issue'
import { buildConsole } from '../testing/build-console'
import { buildGame } from '../testing/build-game'
import { buildWishlist } from '../testing/build-wishlist'
import { validateWishlist } from './validate-wishlist'

describe('Testing validateWishlist wishlist:Wishlist', () => {
  describe('Given a consistent wishlist', () => {
    const wishlist = buildWishlist({
      consoles: [
        buildConsole({ slug: 'ps5', owned: false }),
        buildConsole({ name: 'Mac', slug: 'mac', owned: true }),
      ],
      games: [
        buildGame({ slug: 'stray', consoles: ['ps5', 'mac'] }),
        buildGame({
          slug: 'alien',
          consoles: ['mac'],
          owned: true,
          ownedOn: ['mac'],
        }),
      ],
    })

    describe('When it is validated', () => {
      it('Then it should report no issues', () => {
        expect(validateWishlist(wishlist)).toEqual([])
      })
    })
  })

  describe('Given a wishlist that breaks several rules at once', () => {
    const wishlist = buildWishlist({
      games: [
        buildGame({ slug: 'one', consoles: ['dreamcast'] }),
        buildGame({ slug: 'one', owned: true }),
        buildGame({ slug: 'three', owned: false, ownedOn: ['ps5'] }),
      ],
    })
    let issues: ValidationIssue[] | null = null

    describe('When it is validated', () => {
      beforeEach(() => {
        issues = validateWishlist(wishlist)
      })

      afterEach(() => {
        issues = null
      })

      it('Then it should combine the findings of every rule', () => {
        expect(new Set(issues!.map(({ code }) => code))).toEqual(new Set([
          'duplicate-slug',
          'unknown-console',
          'owned-without-owned-on',
          'owned-on-without-owned',
          'owned-on-unowned-console',
        ]))
      })
    })
  })
})
