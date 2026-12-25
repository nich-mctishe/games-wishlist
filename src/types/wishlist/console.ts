import type { z } from 'zod'
import type { consoleSchema } from '../../schemas/console-schema'

export type Console = z.infer<typeof consoleSchema>
