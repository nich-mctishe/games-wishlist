import type { ValidationIssue } from '../../types/validation/validation-issue'

export class InvalidWishlistError extends Error {
  readonly issues: ValidationIssue[]

  constructor(issues: ValidationIssue[]) {
    super(`The wishlist has ${issues.length} problem(s)`)
    this.name = 'InvalidWishlistError'
    this.issues = issues
  }
}
