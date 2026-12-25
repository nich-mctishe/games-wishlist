import { z } from 'zod'

const hoursSchema = z.number().int().positive()

// Whole hours, rounded from IGDB's seconds. Any of the three may be missing,
// because players report different things for different games.
export const timeToBeatSchema = z.strictObject({
  quickRunHours: hoursSchema.optional(),
  normalPaceHours: hoursSchema.optional(),
  completionistHours: hoursSchema.optional(),
  reportCount: z.number().int().positive().optional(),
})
