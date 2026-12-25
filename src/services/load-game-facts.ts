import { readOptionalTextFile } from '../io/read-optional-text-file'
import { parseGameFacts } from '../lib/parse-game-facts'
import type { OptionalTextFileReader } from '../types/file-readers'
import type { GameFacts } from '../types/game-facts'

export async function loadGameFacts(
  gameFactsFile: string,
  readFile: OptionalTextFileReader = readOptionalTextFile
): Promise<GameFacts> {
  const text = await readFile(gameFactsFile)

  return text === undefined ? {} : parseGameFacts(text)
}
