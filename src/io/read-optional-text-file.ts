import { readTextFile } from './read-text-file'

export async function readOptionalTextFile(
  filePath: string
): Promise<string | undefined> {
  try {
    return await readTextFile(filePath)
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return undefined
    }

    throw error
  }
}
