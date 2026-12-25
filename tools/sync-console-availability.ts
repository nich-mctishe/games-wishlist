import { loadEnvironmentFile } from '../src/io/load-environment-file'
import { runSyncConsoleAvailability } from '../src/services/run-sync-console-availability'

// Entry point only: all behaviour lives in src/services and is unit tested.
loadEnvironmentFile('.env.local')

process.exitCode = await runSyncConsoleAvailability(
  process.argv.slice(2),
  process.env,
  process.cwd(),
  console.log
)
