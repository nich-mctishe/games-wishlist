import { readFile } from 'node:fs/promises'
import path from 'node:path'
import {
  createTemporaryDirectory,
  removeTemporaryDirectory,
} from '../testing/create-temporary-directory'
import { writeBinaryFile } from './write-binary-file'

describe('Testing writeBinaryFile filePath:string content:Uint8Array', () => {
  describe('Given a nested path whose folders do not exist yet', () => {
    let directory: string | null = null

    beforeEach(async () => {
      directory = await createTemporaryDirectory()
    })

    afterEach(async () => {
      await removeTemporaryDirectory(directory!)
      directory = null
    })

    describe('When bytes are written', () => {
      it('Then the file should contain exactly those bytes', async () => {
        const filePath = path.join(directory!, 'art', 'cover.jpg')

        await writeBinaryFile(filePath, new Uint8Array([1, 2, 3, 255]))

        expect([...(await readFile(filePath))]).toEqual([1, 2, 3, 255])
      })
    })
  })
})
