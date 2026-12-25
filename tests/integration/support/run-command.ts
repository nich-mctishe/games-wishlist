import { spawn } from 'node:child_process'
import path from 'node:path'

export type CommandResult = {
  exitCode: number
  output: string
}

const repositoryRoot = path.resolve(import.meta.dirname, '../../..')
const tsxExecutable = path.join(repositoryRoot, 'node_modules/.bin/tsx')

// Runs one of the real CLI entry points in its own process. The environment
// is built from scratch so nothing from the developer's shell, such as real
// IGDB credentials, can leak into a test.
export async function runCommand(
  scriptName: string,
  argumentList: string[],
  workingDirectory: string,
  environment: Record<string, string>
): Promise<CommandResult> {
  const child = spawn(
    tsxExecutable,
    [path.join(repositoryRoot, 'tools', scriptName), ...argumentList],
    {
      cwd: workingDirectory,
      env: { PATH: process.env.PATH ?? '', ...environment } as unknown as
        NodeJS.ProcessEnv,
    }
  )
  let output = ''

  child.stdout.on('data', (chunk) => (output += chunk))
  child.stderr.on('data', (chunk) => (output += chunk))

  const exitCode = await new Promise<number>((resolve) =>
    child.on('close', (code) => resolve(code ?? 1))
  )

  return { exitCode, output }
}

export { repositoryRoot }
