import { readFile } from 'node:fs/promises'
import path from 'node:path'
import {
  createTemporaryDirectory,
  removeTemporaryDirectory,
} from '../testing/create-temporary-directory'
import { writeTextFile } from './write-text-file'

describe('Testing writeTextFile filePath:string content:string', () => {
  describe('Given a nested path whose folders do not exist yet', () => {
    let directory: string | null = null

    beforeEach(async () => {
      directory = await createTemporaryDirectory()
    })

    afterEach(async () => {
      await removeTemporaryDirectory(directory!)
      directory = null
    })

    describe('When text is written', () => {
      it('Then it should create the folders and the file', async () => {
        const filePath = path.join(directory!, 'a', 'b', 'c.txt')

        await writeTextFile(filePath, 'saved')

        await expect(readFile(filePath, 'utf8')).resolves.toBe('saved')
      })
    })
  })
})
