export type ValidationIssueCode =
  | 'syntax'
  | 'schema'
  | 'duplicate-slug'
  | 'unknown-console'
  | 'repeated-console'
  | 'owned-without-owned-on'
  | 'owned-on-without-owned'
  | 'owned-on-unsupported-console'

export type ValidationIssue = {
  code: ValidationIssueCode
  path: string
  message: string
}
