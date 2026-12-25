import type { z } from 'zod'
import type { timeToBeatSchema } from '../../schemas/time-to-beat-schema'

export type TimeToBeat = z.infer<typeof timeToBeatSchema>
