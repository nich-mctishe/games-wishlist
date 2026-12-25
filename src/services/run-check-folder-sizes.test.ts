import type { DirectoryEntry } from '../types/project/directory-entry'
import { runCheckFolderSizes } from './run-check-folder-sizes'

const file = (name: string): DirectoryEntry => ({ name, isDirectory: false })
const folder = (name: string): DirectoryEntry => ({ name, isDirectory: true })
const files = (count: number) =>
  Array.from({ length: count }, (_, index) => file(`f${index}.ts`))

// An in-memory disk: path -> entries. A path that is absent behaves like a
// folder that does not exist.
function fakeDisk(tree: Record<string, DirectoryEntry[]>) {
  return async (directory: string): Promise<DirectoryEntry[]> => {
    const entries = tree[directory.replace('/project/', '')]

    if (!entries) {
      throw Object.assign(new Error('no such folder'), { code: 'ENOENT' })
    }

    return entries
  }
}

describe('Testing runCheckFolderSizes workingDirectory log readEntries', () => {
  describe('Given every folder is within the limit', () => {
    describe('When the folders are checked', () => {
      it('Then it should exit 0 and say so', async () => {
        const log = vi.fn()

        await expect(runCheckFolderSizes('/project', log, fakeDisk({
          'src': [...files(20), folder('lib'), folder('node_modules')],
          'src/lib': files(3),
          tests: [],
          tools: files(1),
        }))).resolves.toBe(0)
        expect(log).toHaveBeenCalledWith(
          'Every folder has 20 source files or fewer'
        )
      })
    })
  })

  describe('Given a nested folder with 21 source files', () => {
    describe('When the folders are checked', () => {
      it('Then it should exit 1 naming the folder and its count', async () => {
        const log = vi.fn()

        await expect(runCheckFolderSizes('/project', log, fakeDisk({
          'src': [folder('lib')],
          'src/lib': files(21),
          tests: [],
          tools: [],
        }))).resolves.toBe(1)
        expect(log.mock.calls[0][0]).toContain('src/lib: 21 files')
      })
    })
  })

  describe('Given a project with only a src folder', () => {
    describe('When the folders are checked', () => {
      it('Then the missing folders should be skipped', async () => {
        await expect(runCheckFolderSizes('/project', vi.fn(), fakeDisk({
          'src': files(2),
        }))).resolves.toBe(0)
      })
    })
  })

  describe('Given a folder that cannot be read', () => {
    describe('When the folders are checked', () => {
      it('Then it should exit 1 and say why', async () => {
        const log = vi.fn()
        const readEntries = vi.fn().mockRejectedValue(
          Object.assign(new Error('permission denied'), { code: 'EACCES' })
        )

        await expect(runCheckFolderSizes('/project', log, readEntries))
          .resolves.toBe(1)
        expect(log).toHaveBeenCalledWith(
          'Could not check the folder sizes: permission denied'
        )
      })
    })
  })

  describe('Given the real file system and the real project', () => {
    describe('When the folders are checked', () => {
      it('Then this repository should be within the limit', async () => {
        await expect(runCheckFolderSizes(process.cwd(), vi.fn()))
          .resolves.toBe(0)
      })
    })
  })
})
