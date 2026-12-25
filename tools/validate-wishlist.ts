import { runValidateWishlist } from '../src/services/run-validate-wishlist'

// Entry point only: all behaviour lives in src/services and is unit tested.
process.exitCode = await runValidateWishlist(
  process.env,
  process.cwd(),
  console.log
)
