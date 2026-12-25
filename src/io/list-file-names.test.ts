import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import {
  createTemporaryDirectory,
  removeTemporaryDirectory,
} from '../testing/create-temporary-directory'
import { listFileNames } from './list-file-names'

describe('Testing listFileNames directory:string', () => {
  describe('Given a folder with two files and a sub-folder', () => {
    let directory: string | null = null

    beforeEach(async () => {
      directory = await createTemporaryDirectory()
      await writeFile(path.join(directory, 'one.jpg'), '')
      await writeFile(path.join(directory, 'two.jpg'), '')
      await mkdir(path.join(directory, 'nested'))
    })

    afterEach(async () => {
      await removeTemporaryDirectory(directory!)
      directory = null
    })

    describe('When the folder is listed', () => {
      it('Then it should return only the file names', async () => {
        expect((await listFileNames(directory!)).sort())
          .toEqual(['one.jpg', 'two.jpg'])
      })
    })

    describe('When a folder that does not exist is listed', () => {
      it('Then it should return an empty list', async () => {
        await expect(listFileNames(path.join(directory!, 'nope')))
          .resolves.toEqual([])
      })
    })

    describe('When a file is listed as if it were a folder', () => {
      it('Then it should rethrow the unexpected error', async () => {
        await expect(listFileNames(path.join(directory!, 'one.jpg')))
          .rejects.toMatchObject({ code: 'ENOTDIR' })
      })
    })
  })
})
