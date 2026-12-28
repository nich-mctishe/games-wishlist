import { readOptionalTextFile } from '../io/read-optional-text-file'
import { parseIgdbOverrides } from '../lib/covers/parse-igdb-overrides'
import type { OptionalTextFileReader } from '../types/project/file-readers'
import type { IgdbOverrides } from '../types/igdb/igdb-overrides'

export async function loadIgdbOverrides(
  igdbOverridesFile: string,
  readFile: OptionalTextFileReader = readOptionalTextFile
): Promise<IgdbOverrides> {
  const text = await readFile(igdbOverridesFile)

  return text === undefined ? {} : parseIgdbOverrides(text)
}
