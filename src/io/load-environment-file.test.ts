import { writeFile } from 'node:fs/promises'
import path from 'node:path'
import {
  createTemporaryDirectory,
  removeTemporaryDirectory,
} from '../testing/create-temporary-directory'
import { loadEnvironmentFile } from './load-environment-file'

describe('Testing loadEnvironmentFile filePath:string', () => {
  describe('Given an env file defining a new and an already-set variable', () => {
    let directory: string | null = null

    beforeEach(async () => {
      directory = await createTemporaryDirectory()
      await writeFile(
        path.join(directory, '.env.local'),
        'WISHLIST_TEST_NEW=from-file\nWISHLIST_TEST_SET=from-file\n'
      )
      process.env.WISHLIST_TEST_SET = 'from-real-environment'
    })

    afterEach(async () => {
      await removeTemporaryDirectory(directory!)
      directory = null
      delete process.env.WISHLIST_TEST_NEW
      delete process.env.WISHLIST_TEST_SET
    })

    describe('When the file is loaded', () => {
      it('Then it should report that it loaded and add the new variable', () => {
        expect(loadEnvironmentFile(path.join(directory!, '.env.local')))
          .toBe(true)
        expect(process.env.WISHLIST_TEST_NEW).toBe('from-file')
      })

      it('And a variable already in the environment should win', () => {
        loadEnvironmentFile(path.join(directory!, '.env.local'))

        expect(process.env.WISHLIST_TEST_SET).toBe('from-real-environment')
      })
    })

    describe('When a file that does not exist is loaded', () => {
      it('Then it should report false and change nothing', () => {
        expect(loadEnvironmentFile(path.join(directory!, 'absent'))).toBe(false)
      })
    })
  })
})
