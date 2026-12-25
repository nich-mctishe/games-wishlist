import type { ValidationIssue } from '../../types/validation/validation-issue'
import { InvalidWishlistError } from './invalid-wishlist-error'

describe('Testing InvalidWishlistError issues:ValidationIssue[]', () => {
  describe('Given two validation issues', () => {
    const issues: ValidationIssue[] = [
      { code: 'schema', path: 'games', message: 'bad' },
      { code: 'duplicate-slug', path: 'games[1].slug', message: 'again' },
    ]
    let error: InvalidWishlistError | null = null

    describe('When the error is constructed', () => {
      beforeEach(() => {
        error = new InvalidWishlistError(issues)
      })

      afterEach(() => {
        error = null
      })

      it('Then it should be an Error with a counted message', () => {
        expect(error).toBeInstanceOf(Error)
        expect(error!.message).toBe('The wishlist has 2 problem(s)')
      })

      it('And it should expose the issues and its own name', () => {
        expect(error!.issues).toBe(issues)
        expect(error!.name).toBe('InvalidWishlistError')
      })
    })
  })
})
