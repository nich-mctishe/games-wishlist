import path from 'node:path'
import { fetchBinary } from '../io/fetch-binary'
import { listFileNames } from '../io/list-file-names'
import { pauseFor } from '../io/pause-for'
import { writeBinaryFile } from '../io/write-binary-file'
import { writeTextFile } from '../io/write-text-file'
import { formatSyncReport } from '../lib/format-sync-report'
import { parseCommandLineArguments } from '../lib/parse-command-line-arguments'
import { readIgdbSettings } from '../lib/read-igdb-settings'
import { resolveProjectPaths } from '../lib/resolve-project-paths'
import { serializeArtManifest } from '../lib/serialize-art-manifest'
import type { IgdbClient } from '../types/igdb-client'
import type { IgdbSettings } from '../types/igdb-settings'
import { createIgdbClient } from './create-igdb-client'
import { loadArtManifest } from './load-art-manifest'
import { loadIgdbOverrides } from './load-igdb-overrides'
import { loadWishlist } from './load-wishlist'
import { syncCoverArt } from './sync-cover-art'

export type RunFetchCoverArtDependencies = {
  createClient: (settings: IgdbSettings) => IgdbClient
  downloadImage: (url: string) => Promise<Uint8Array>
  pause: (milliseconds: number) => Promise<void>
}

const realDependencies: RunFetchCoverArtDependencies = {
  createClient: (settings) => createIgdbClient(settings),
  downloadImage: fetchBinary,
  pause: pauseFor,
}

// Returns the process exit code: 1 when any game failed, else 0.
export async function runFetchCoverArt(
  argumentList: string[],
  environment: Record<string, string | undefined>,
  workingDirectory: string,
  log: (line: string) => void,
  dependencies: RunFetchCoverArtDependencies = realDependencies
): Promise<number> {
  try {
    const { refreshSlugs } = parseCommandLineArguments(argumentList)
    const settings = readIgdbSettings(environment)
    const paths = resolveProjectPaths(environment, workingDirectory)
    const client = dependencies.createClient(settings)

    const [wishlist, manifest, overrides, existingFileNames] =
      await Promise.all([
        loadWishlist(paths.wishlistFile),
        loadArtManifest(paths.artManifestFile),
        loadIgdbOverrides(paths.igdbOverridesFile),
        listFileNames(paths.artDirectory),
      ])

    const result = await syncCoverArt(
      {
        games: wishlist.games,
        consoles: wishlist.consoles,
        manifest,
        overrides,
        existingFileNames,
        refreshSlugs,
        imageBaseUrl: settings.imageBaseUrl,
      },
      {
        client,
        downloadImage: dependencies.downloadImage,
        saveImage: (fileName, content) =>
          writeBinaryFile(path.join(paths.artDirectory, fileName), content),
        pause: () => dependencies.pause(settings.requestDelayMilliseconds),
      }
    )

    if (result.report.downloaded.length > 0) {
      await writeTextFile(
        paths.artManifestFile,
        serializeArtManifest(result.manifest)
      )
    }

    log(formatSyncReport(result.report))

    return result.report.failed.length > 0 ? 1 : 0
  } catch (error) {
    log(`Cover art sync could not run: ${(error as Error).message}`)

    return 1
  }
}
