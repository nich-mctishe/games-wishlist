import { existsSync } from 'node:fs'

// Loads KEY=value pairs from a git-ignored file such as .env.local. Real
// environment variables already set (for example CI secrets) take precedence.
export function loadEnvironmentFile(filePath: string): boolean {
  if (!existsSync(filePath)) {
    return false
  }

  process.loadEnvFile(filePath)

  return true
}
