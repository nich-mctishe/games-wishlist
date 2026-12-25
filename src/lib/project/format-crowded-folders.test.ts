import { formatCrowdedFolders } from './format-crowded-folders'

describe('Testing formatCrowdedFolders crowdedFolders:CrowdedFolder[] limit:number', () => {
  describe('Given two crowded folders and a limit of 20', () => {
    describe('When they are formatted', () => {
      it('Then it should state the limit and list each folder with its count', () => {
        expect(formatCrowdedFolders([
          { folder: 'src/lib', fileCount: 72 },
          { folder: 'src/types', fileCount: 27 },
        ], 20)).toBe([
          'Too many files in one folder (limit 20, tests not counted). ' +
          'Split each into subfolders by theme:',
          '  - src/lib: 72 files',
          '  - src/types: 27 files',
        ].join('\n'))
      })
    })
  })
})
