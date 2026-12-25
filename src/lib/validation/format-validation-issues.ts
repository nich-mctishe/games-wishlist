import type { ValidationIssue } from '../../types/validation/validation-issue'

export function formatValidationIssues(issues: ValidationIssue[]): string {
  return issues
    .map((issue) => `  - ${issue.path}: ${issue.message} [${issue.code}]`)
    .join('\n')
}
