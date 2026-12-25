import { loadEnvironmentFile } from '../src/io/load-environment-file'
import { runFetchCoverArt } from '../src/services/run-fetch-cover-art'

// Entry point only: all behaviour lives in src/services and is unit tested.
loadEnvironmentFile('.env.local')

process.exitCode = await runFetchCoverArt(
  process.argv.slice(2),
  process.env,
  process.cwd(),
  console.log
)
