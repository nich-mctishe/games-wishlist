import { z } from 'zod'

export const twitchTokenResponseSchema = z.object({
  access_token: z.string().min(1),
})
