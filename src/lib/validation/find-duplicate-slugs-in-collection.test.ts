import type { ValidationIssue } from '../../types/validation/validation-issue'
import { findDuplicateSlugsInCollection } from
  './find-duplicate-slugs-in-collection'

describe('Testing findDuplicateSlugsInCollection collectionName:string items:Slugged[]', () => {
  describe('Given games with the slugs "halo", "stray" and "halo"', () => {
    const items = [{ slug: 'halo' }, { slug: 'stray' }, { slug: 'halo' }]
    let issues: ValidationIssue[] | null = null

    describe('When the collection is checked', () => {
      beforeEach(() => {
        issues = findDuplicateSlugsInCollection('games', items)
      })

      afterEach(() => {
        issues = null
      })

      it('Then it should report exactly one issue', () => {
        expect(issues).toHaveLength(1)
      })

      it('And it should point at the second "halo" and name the first', () => {
        expect(issues![0]).toEqual({
          code: 'duplicate-slug',
          path: 'games[2].slug',
          message: 'slug "halo" is already used by games[0]',
        })
      })
    })
  })

  describe('Given games with only unique slugs', () => {
    const items = [{ slug: 'halo' }, { slug: 'stray' }]
    let issues: ValidationIssue[] | null = null

    describe('When the collection is checked', () => {
      beforeEach(() => {
        issues = findDuplicateSlugsInCollection('games', items)
      })

      afterEach(() => {
        issues = null
      })

      it('Then it should report nothing', () => {
        expect(issues).toEqual([])
      })
    })
  })

  describe('Given an empty collection', () => {
    describe('When the collection is checked', () => {
      it('Then it should report nothing', () => {
        expect(findDuplicateSlugsInCollection('games', [])).toEqual([])
      })
    })
  })
})
