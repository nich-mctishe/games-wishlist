import type { z } from 'zod'
import type { ValidationIssue } from '../../types/validation/validation-issue'

export function convertSchemaIssues(
  schemaIssues: z.core.$ZodIssue[]
): ValidationIssue[] {
  return schemaIssues.map((schemaIssue) => ({
    code: 'schema' as const,
    path: schemaIssue.path
      .map((segment, index) =>
        typeof segment === 'number'
          ? `[${segment}]`
          : `${index === 0 ? '' : '.'}${String(segment)}`
      )
      .join(''),
    message: schemaIssue.message,
  }))
}
