import type { ValidationIssue } from '../../types/validation/validation-issue'

type Slugged = { slug: string }

export function findDuplicateSlugsInCollection(
  collectionName: string,
  items: Slugged[]
): ValidationIssue[] {
  const firstIndexBySlug = new Map<string, number>()
  const issues: ValidationIssue[] = []

  items.forEach((item, index) => {
    const firstIndex = firstIndexBySlug.get(item.slug)

    if (firstIndex === undefined) {
      firstIndexBySlug.set(item.slug, index)

      return
    }

    issues.push({
      code: 'duplicate-slug',
      path: `${collectionName}[${index}].slug`,
      message: `slug "${item.slug}" is already used by ` +
        `${collectionName}[${firstIndex}]`,
    })
  })

  return issues
}
