import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { buildIgdbGame } from '../testing/build-igdb-game'
import {
  createTemporaryDirectory,
  removeTemporaryDirectory,
} from '../testing/create-temporary-directory'
import { validWishlistYaml } from '../testing/valid-wishlist-yaml'
import { writeProjectFiles } from '../testing/write-project-files'
import type { IgdbClient } from '../types/igdb-client'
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
    downloadImage: vi.fn(async () => new Uint8Array([7, 7])),
    pause: vi.fn(async () => undefined),
  }
}

describe('Testing runFetchCoverArt argumentList environment workingDirectory log dependencies', () => {
  describe('Given a project with two games and no art', () => {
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
      it('Then it should exit 0 and write both images', async () => {
        await expect(
          runFetchCoverArt([], credentials, directory!, log, dependencies!)
        ).resolves.toBe(0)

        const image = await readFile(
          path.join(directory!, 'public/art/stray.jpg')
        )

        expect([...image]).toEqual([7, 7])
        await expect(readFile(path.join(directory!, 'public/art/alien.jpg')))
          .resolves.toBeDefined()
      })

      it('And it should write a sorted manifest and print a report', async () => {
        await runFetchCoverArt([], credentials, directory!, log, dependencies!)

        const manifest = JSON.parse(await readFile(
          path.join(directory!, 'config/art-manifest.json'),
          'utf8'
        ))

        expect(Object.keys(manifest)).toEqual(['alien', 'stray'])
        expect(log.mock.calls[0][0]).toContain('- Downloaded: 2')
      })

      it('And a second run should download nothing and leave the manifest alone', async () => {
        await runFetchCoverArt([], credentials, directory!, log, dependencies!)

        const before = await readFile(
          path.join(directory!, 'config/art-manifest.json'),
          'utf8'
        )
        const second = buildDependencies()

        await expect(
          runFetchCoverArt([], credentials, directory!, log, second)
        ).resolves.toBe(0)
        expect(second.downloadImage).not.toHaveBeenCalled()
        await expect(readFile(
          path.join(directory!, 'config/art-manifest.json'),
          'utf8'
        )).resolves.toBe(before)
      })
    })

    describe('When one game is refreshed by slug', () => {
      it('Then it should be queried again even though it is cached', async () => {
        await runFetchCoverArt([], credentials, directory!, log, dependencies!)

        const second = buildDependencies()

        await runFetchCoverArt(
          ['--refresh', 'stray'],
          credentials,
          directory!,
          log,
          second
        )

        expect(second.downloadImage).toHaveBeenCalledTimes(1)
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
        const dependencies = buildDependencies({
          authenticate: vi.fn().mockRejectedValue(
            new Error('POST https://auth.test/token failed with HTTP 403')
          ),
        })

        await expect(
          runFetchCoverArt([], credentials, directory!, log, dependencies)
        ).resolves.toBe(1)
        expect(log).toHaveBeenCalledTimes(1)
        expect(log.mock.calls[0][0]).toContain('HTTP 403')
        expect(dependencies.downloadImage).not.toHaveBeenCalled()
      })
    })
  })

  describe('Given one image download fails', () => {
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
        const dependencies = buildDependencies()

        dependencies.downloadImage = vi.fn()
          .mockRejectedValueOnce(new Error('HTTP 500'))
          .mockResolvedValue(new Uint8Array([1]))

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
