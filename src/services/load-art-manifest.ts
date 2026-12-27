import { readOptionalTextFile } from '../io/read-optional-text-file'
import { parseArtManifest } from '../lib/covers/parse-art-manifest'
import type { OptionalTextFileReader } from '../types/project/file-readers'
import type { ArtManifest } from '../types/covers/art-manifest'

export async function loadArtManifest(
  artManifestFile: string,
  readFile: OptionalTextFileReader = readOptionalTextFile
): Promise<ArtManifest> {
  const text = await readFile(artManifestFile)

  return text === undefined ? {} : parseArtManifest(text)
}
