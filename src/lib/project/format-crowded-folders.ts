import type { CrowdedFolder } from '../../types/project/crowded-folder'

export function formatCrowdedFolders(
  crowdedFolders: CrowdedFolder[],
  limit: number
): string {
  return [
    `Too many files in one folder (limit ${limit}, tests not counted). ` +
    'Split each into subfolders by theme:',
    ...crowdedFolders.map(({ folder, fileCount }) =>
      `  - ${folder}: ${fileCount} files`
    ),
  ].join('\n')
}
