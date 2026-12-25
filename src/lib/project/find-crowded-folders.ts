import type { CrowdedFolder } from '../../types/project/crowded-folder'
import type { FolderListing } from '../../types/project/folder-listing'
import { isTestFile } from './is-test-file'

export function findCrowdedFolders(
  listings: FolderListing[],
  limit: number
): CrowdedFolder[] {
  return listings
    .map(({ folder, fileNames }) => ({
      folder,
      fileCount: fileNames.filter((name) => !isTestFile(name)).length,
    }))
    .filter(({ fileCount }) => fileCount > limit)
    .sort((first, second) => second.fileCount - first.fileCount)
}
