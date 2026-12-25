import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import {
  createTemporaryDirectory,
  removeTemporaryDirectory,
} from '../testing/create-temporary-directory'
import { readOptionalTextFile } from './read-optional-text-file'

describe('Testing readOptionalTextFile filePath:string', () => {
  describe('Given a temporary directory with one file', () => {
    let directory: string | null = null

    beforeEach(async () => {
      directory = await createTemporaryDirectory()
      await writeFile(path.join(directory, 'a.txt'), 'present')
      await mkdir(path.join(directory, 'folder'))
    })

    afterEach(async () => {
      await removeTemporaryDirectory(directory!)
      directory = null
    })

    describe('When an existing file is read', () => {
      it('Then it should return its text', async () => {
        await expect(readOptionalTextFile(path.join(directory!, 'a.txt')))
          .resolves.toBe('present')
      })
    })

    describe('When a missing file is read', () => {
      it('Then it should resolve to undefined', async () => {
        await expect(readOptionalTextFile(path.join(directory!, 'no.txt')))
          .resolves.toBeUndefined()
      })
    })

    describe('When a directory is read as if it were a file', () => {
      it('Then it should rethrow the unexpected error', async () => {
        await expect(readOptionalTextFile(path.join(directory!, 'folder')))
          .rejects.toMatchObject({ code: 'EISDIR' })
      })
    })
  })
})
