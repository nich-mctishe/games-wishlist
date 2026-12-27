import path from 'node:path'
import { listDirectoryEntries } from '../io/list-directory-entries'
import { findCrowdedFolders } from '../lib/project/find-crowded-folders'
import { formatCrowdedFolders } from '../lib/project/format-crowded-folders'
import { MAX_FILES_PER_FOLDER } from '../lib/project/max-files-per-folder'
import type { DirectoryEntry } from '../types/project/directory-entry'
import type { FolderListing } from '../types/project/folder-listing'

const CHECKED_ROOTS = ['src', 'tests', 'tools']
const SKIPPED_FOLDERS = new Set(['node_modules', '.next', 'out'])

type ReadEntries = (directory: string) => Promise<DirectoryEntry[]>

async function listFolders(
  workingDirectory: string,
  folder: string,
  readEntries: ReadEntries
): Promise<FolderListing[]> {
  const entries = await readEntries(path.join(workingDirectory, folder))
  const subfolders = entries
    .filter(({ isDirectory, name }) =>
      isDirectory && !SKIPPED_FOLDERS.has(name)
    )
    .map(({ name }) => `${folder}/${name}`)
  const nested = await Promise.all(subfolders.map((subfolder) =>
    listFolders(workingDirectory, subfolder, readEntries)
  ))

  return [
    {
      folder,
      fileNames: entries.filter(({ isDirectory }) => !isDirectory)
        .map(({ name }) => name),
    },
    ...nested.flat(),
  ]
}

// Returns the process exit code: 0 when no folder holds more source files
// than the limit, else 1.
export async function runCheckFolderSizes(
  workingDirectory: string,
  log: (line: string) => void,
  readEntries: ReadEntries = listDirectoryEntries
): Promise<number> {
  try {
    const listings = (await Promise.all(CHECKED_ROOTS.map(async (root) => {
      try {
        return await listFolders(workingDirectory, root, readEntries)
      } catch (error) {
        // A project without one of the folders has nothing to check there.
        if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
          return []
        }

        throw error
      }
    }))).flat()
    const crowdedFolders = findCrowdedFolders(listings, MAX_FILES_PER_FOLDER)

    if (crowdedFolders.length > 0) {
      log(formatCrowdedFolders(crowdedFolders, MAX_FILES_PER_FOLDER))

      return 1
    }

    log(`Every folder has ${MAX_FILES_PER_FOLDER} source files or fewer`)

    return 0
  } catch (error) {
    log(`Could not check the folder sizes: ${(error as Error).message}`)

    return 1
  }
}
