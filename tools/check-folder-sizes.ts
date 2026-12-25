import { runCheckFolderSizes } from '../src/services/run-check-folder-sizes'

// Entry point only: all behaviour lives in src/services and is unit tested.
process.exitCode = await runCheckFolderSizes(process.cwd(), console.log)
