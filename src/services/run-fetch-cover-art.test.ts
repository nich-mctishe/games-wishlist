import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { buildIgdbGame } from '../testing/build-igdb-game'
import {
  createTemporaryDirectory,
  removeTemporaryDirectory,
} from '../testing/create-temporary-directory'
import { validWishlistYaml } from '../testing/valid-wishlist-yaml'
import { writeProjectFiles } from '../testing/write-project-files'
import type { IgdbClient } from '../types/igdb/igdb-client'
import type { RunFetchCoverArtDependencies } from './run-fetch-cover-art'
import { runFetchCoverArt } from './run-fetch-cover-art'

const credentials = {
  IGDB_CLIENT_ID: 'id',
  IGDB_CLIENT_SECRET: 'secret',
  IGDB_REQUEST_DELAY_MILLISECONDS: '0',
}

function buildDependencies(
  clientOverrides: Partial<IgdbClient> = {}
): RunFetchCoverArtDependencies {
  return {
    createClient: () => ({
      authenticate: vi.fn(async () => undefined),
      searchByName: vi.fn(async (name: string) => [
        buildIgdbGame({ id: 5, name, cover: { image_id: 'co5' } }),
      ]),
      findById: vi.fn(),
      findTimesToBeat: vi.fn(),
      findByIds: vi.fn(),
      ...clientOverrides,
    }),
    pause: vi.fn(async () => undefined),
  }
}

describe('Testing runFetchCoverArt argumentList environment workingDirectory log dependencies', () => {
  describe('Given a project with two games and no matches yet', () => {
    let directory: string | null = null
    let dependencies: RunFetchCoverArtDependencies | null = null
    const log = vi.fn()

    beforeEach(async () => {
      directory = await createTemporaryDirectory()
      dependencies = buildDependencies()
      await writeProjectFiles(directory, {
        'config/wishlist.yaml': validWishlistYaml,
      })
    })

    afterEach(async () => {
      await removeTemporaryDirectory(directory!)
      directory = null
      dependencies = null
    })

    describe('When the art is fetched', () => {
      it('Then it should exit 0 and record a match for both', async () => {
        await expect(
          runFetchCoverArt([], credentials, directory!, log, dependencies!)
        ).resolves.toBe(0)

        const manifest = JSON.parse(await readFile(
          path.join(directory!, 'config/art-manifest.json'),
          'utf8'
        ))

        expect(manifest.stray.imageId).toBe('co5')
        expect(manifest.alien.imageId).toBe('co5')
      })

      it('And it should write a sorted manifest and print a report', async () => {
        await runFetchCoverArt([], credentials, directory!, log, dependencies!)

        const manifest = JSON.parse(await readFile(
          path.join(directory!, 'config/art-manifest.json'),
          'utf8'
        ))

        expect(Object.keys(manifest)).toEqual(['alien', 'stray'])
        expect(log.mock.calls[0][0]).toContain('- Matched: 2')
      })

      it('And a second run should ask IGDB about nothing and leave the manifest alone', async () => {
        await runFetchCoverArt([], credentials, directory!, log, dependencies!)

        const before = await readFile(
          path.join(directory!, 'config/art-manifest.json'),
          'utf8'
        )
        const searchByName = vi.fn()
        const second = buildDependencies({ searchByName })

        await expect(
          runFetchCoverArt([], credentials, directory!, log, second)
        ).resolves.toBe(0)
        expect(searchByName).not.toHaveBeenCalled()
        await expect(readFile(
          path.join(directory!, 'config/art-manifest.json'),
          'utf8'
        )).resolves.toBe(before)
      })
    })

    describe('When one game is refreshed by slug', () => {
      it('Then it should be queried again even though it is matched', async () => {
        await runFetchCoverArt([], credentials, directory!, log, dependencies!)

        const searchByName = vi.fn(async (name: string) => [
          buildIgdbGame({ id: 6, name, cover: { image_id: 'co6' } }),
        ])
        const second = buildDependencies({ searchByName })

        await runFetchCoverArt(
          ['--refresh', 'stray'],
          credentials,
          directory!,
          log,
          second
        )

        expect(searchByName).toHaveBeenCalledTimes(1)
      })
    })
  })

  describe('Given the IGDB credentials are missing', () => {
    describe('When the art is fetched', () => {
      it('Then it should exit 1 naming the variables, without touching IGDB', async () => {
        const log = vi.fn()
        const dependencies = buildDependencies()
        const createClient = vi.spyOn(dependencies, 'createClient')

        await expect(
          runFetchCoverArt([], {}, '/nowhere', log, dependencies)
        ).resolves.toBe(1)
        expect(log.mock.calls[0][0]).toContain('IGDB_CLIENT_ID')
        expect(createClient).not.toHaveBeenCalled()
      })
    })
  })

  describe('Given a bad argument', () => {
    describe('When the art is fetched', () => {
      it('Then it should exit 1 and explain', async () => {
        const log = vi.fn()

        await expect(
          runFetchCoverArt(['--nope'], credentials, '/nowhere', log)
        ).resolves.toBe(1)
        expect(log.mock.calls[0][0]).toContain('Unknown argument: --nope')
      })
    })
  })

  describe('Given the credentials are rejected by Twitch', () => {
    let directory: string | null = null

    beforeEach(async () => {
      directory = await createTemporaryDirectory()
      await writeProjectFiles(directory, {
        'config/wishlist.yaml': validWishlistYaml,
      })
    })

    afterEach(async () => {
      await removeTemporaryDirectory(directory!)
      directory = null
    })

    describe('When the art is fetched', () => {
      it('Then it should fail once, early, and write nothing', async () => {
        const log = vi.fn()
        const searchByName = vi.fn()
        const dependencies = buildDependencies({
          authenticate: vi.fn().mockRejectedValue(
            new Error('POST https://auth.test/token failed with HTTP 403')
          ),
          searchByName,
        })

        await expect(
          runFetchCoverArt([], credentials, directory!, log, dependencies)
        ).resolves.toBe(1)
        expect(log).toHaveBeenCalledTimes(1)
        expect(log.mock.calls[0][0]).toContain('HTTP 403')
        expect(searchByName).not.toHaveBeenCalled()
      })
    })
  })

  describe('Given IGDB fails for one game', () => {
    let directory: string | null = null

    beforeEach(async () => {
      directory = await createTemporaryDirectory()
      await writeProjectFiles(directory, {
        'config/wishlist.yaml': validWishlistYaml,
      })
    })

    afterEach(async () => {
      await removeTemporaryDirectory(directory!)
      directory = null
    })

    describe('When the art is fetched', () => {
      it('Then it should keep the good one, record the manifest and exit 1', async () => {
        const dependencies = buildDependencies({
          searchByName: vi.fn()
            .mockRejectedValueOnce(new Error('HTTP 500'))
            .mockImplementation(async (name: string) => [
              buildIgdbGame({ id: 7, name, cover: { image_id: 'co7' } }),
            ]),
        })

        await expect(runFetchCoverArt(
          [],
          credentials,
          directory!,
          vi.fn(),
          dependencies
        )).resolves.toBe(1)

        const manifest = JSON.parse(await readFile(
          path.join(directory!, 'config/art-manifest.json'),
          'utf8'
        ))

        expect(Object.keys(manifest)).toEqual(['alien'])
      })
    })
  })
})
