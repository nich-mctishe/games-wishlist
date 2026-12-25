import { loadEnvironmentFile } from '../src/io/load-environment-file'
import { runFetchGameFacts } from '../src/services/run-fetch-game-facts'

// Entry point only: all behaviour lives in src/services and is unit tested.
loadEnvironmentFile('.env.local')

process.exitCode = await runFetchGameFacts(
  process.env,
  process.cwd(),
  console.log
)
