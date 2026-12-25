import { loadEnvironmentFile } from '../src/io/load-environment-file'
import { runSearchCoverArt } from '../src/services/run-search-cover-art'

// Entry point only: all behaviour lives in src/services and is unit tested.
loadEnvironmentFile('.env.local')

process.exitCode = await runSearchCoverArt(
  process.argv.slice(2),
  process.env,
  process.cwd(),
  console.log
)
