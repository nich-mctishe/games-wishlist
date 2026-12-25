import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

export async function writeBinaryFile(
  filePath: string,
  content: Uint8Array
): Promise<void> {
  await mkdir(path.dirname(filePath), { recursive: true })
  await writeFile(filePath, content)
}
