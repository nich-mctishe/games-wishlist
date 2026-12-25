import { writeFile } from 'node:fs/promises'
import path from 'node:path'
import {
  createTemporaryDirectory,
  removeTemporaryDirectory,
} from '../testing/create-temporary-directory'
import { readTextFile } from './read-text-file'

describe('Testing readTextFile filePath:string', () => {
  describe('Given a file containing "hello wishlist"', () => {
    let directory: string | null = null

    beforeEach(async () => {
      directory = await createTemporaryDirectory()
      await writeFile(path.join(directory, 'a.txt'), 'hello wishlist')
    })

    afterEach(async () => {
      await removeTemporaryDirectory(directory!)
      directory = null
    })

    describe('When the file is read', () => {
      it('Then it should return its text', async () => {
        await expect(readTextFile(path.join(directory!, 'a.txt')))
          .resolves.toBe('hello wishlist')
      })
    })

    describe('When a file that does not exist is read', () => {
      it('Then it should reject with ENOENT', async () => {
        await expect(readTextFile(path.join(directory!, 'missing.txt')))
          .rejects.toMatchObject({ code: 'ENOENT' })
      })
    })
  })
})
