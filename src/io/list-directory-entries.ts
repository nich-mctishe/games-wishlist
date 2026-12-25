import { readdir } from 'node:fs/promises'
import type { DirectoryEntry } from '../types/project/directory-entry'

export async function listDirectoryEntries(
  directory: string
): Promise<DirectoryEntry[]> {
  const entries = await readdir(directory, { withFileTypes: true })

  return entries.map((entry) => ({
    name: entry.name,
    isDirectory: entry.isDirectory(),
  }))
}
