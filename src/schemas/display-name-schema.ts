import { z } from 'zod'

export const displayNameSchema = z
  .string()
  .min(1, 'must not be empty')
  .refine(
    (value) => value === value.trim(),
    'must not start or end with whitespace'
  )
  .refine(
    (value) => !value.includes('\\'),
    'must not contain a backslash'
  )
