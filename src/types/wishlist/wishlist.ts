import type { z } from 'zod'
import type { wishlistSchema } from '../../schemas/wishlist-schema'

export type Wishlist = z.infer<typeof wishlistSchema>
