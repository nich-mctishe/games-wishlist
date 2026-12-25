import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

// Writes { 'relative/path': 'content' } under a directory, creating folders.
export async function writeProjectFiles(
  directory: string,
  files: Record<string, string>
): Promise<void> {
  for (const [relativePath, content] of Object.entries(files)) {
    const filePath = path.join(directory, relativePath)

    await mkdir(path.dirname(filePath), { recursive: true })
    await writeFile(filePath, content)
  }
}
