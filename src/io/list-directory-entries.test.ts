import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import {
  createTemporaryDirectory,
  removeTemporaryDirectory,
} from '../testing/create-temporary-directory'
import { listDirectoryEntries } from './list-directory-entries'

describe('Testing listDirectoryEntries directory:string', () => {
  describe('Given a directory holding one file and one folder', () => {
    let directory: string | null = null

    beforeEach(async () => {
      directory = await createTemporaryDirectory()
      await writeFile(path.join(directory, 'file.ts'), '')
      await mkdir(path.join(directory, 'folder'))
    })

    afterEach(async () => {
      await removeTemporaryDirectory(directory!)
      directory = null
    })

    describe('When its entries are listed', () => {
      it('Then each should say whether it is a directory', async () => {
        const entries = await listDirectoryEntries(directory!)

        expect(entries).toEqual(expect.arrayContaining([
          { name: 'file.ts', isDirectory: false },
          { name: 'folder', isDirectory: true },
        ]))
        expect(entries).toHaveLength(2)
      })
    })
  })

  describe('Given a directory that does not exist', () => {
    describe('When its entries are listed', () => {
      it('Then it should reject', async () => {
        await expect(listDirectoryEntries('/no/such/directory')).rejects
          .toThrow()
      })
    })
  })
})
