import path from 'node:path'
import { buildIgdbGame } from '../testing/build-igdb-game'
import {
  createTemporaryDirectory,
  removeTemporaryDirectory,
} from '../testing/create-temporary-directory'
import { validWishlistYaml } from '../testing/valid-wishlist-yaml'
import { writeProjectFiles } from '../testing/write-project-files'
import type { IgdbClient } from '../types/igdb/igdb-client'
import { runSearchCoverArt } from './run-search-cover-art'

const environment: Record<string, string | undefined> = {
  IGDB_CLIENT_ID: 'id',
  IGDB_CLIENT_SECRET: 'secret',
}

describe('Testing runSearchCoverArt argumentList environment workingDirectory log', () => {
  let directory: string | null = null
  let lines: string[] = []
  let client: IgdbClient

  beforeEach(async () => {
    directory = await createTemporaryDirectory()
    await writeProjectFiles(directory, { 'config/wishlist.yaml': validWishlistYaml })
    lines = []
    client = {
      authenticate: vi.fn(),
      findById: vi.fn(),
      findTimesToBeat: vi.fn(),
      findByIds: vi.fn(),
      searchByName: vi.fn().mockResolvedValue([
        buildIgdbGame({ id: 7, name: 'Stray', platforms: [167] }),
      ]),
    }
  })

  afterEach(async () => {
    await removeTemporaryDirectory(directory!)
    directory = null
  })

  const run = (argumentList: string[], env = environment) =>
    runSearchCoverArt(
      argumentList,
      env,
      directory!,
      (line) => lines.push(line),
      { createClient: () => client }
    )

  describe('Given the name "Stray" and a working IGDB', () => {
    describe('When the search is run', () => {
      it('Then it should list the candidates and succeed', async () => {
        expect(await run(['Stray'])).toBe(0)
        expect(lines.join('\n')).toContain('7  Stray')
        expect(lines.join('\n')).toContain('igdb-overrides.yaml')
        expect(client.searchByName).toHaveBeenCalledWith('Stray')
      })
    })
  })

  describe('Given a name given as several words', () => {
    describe('When the search is run', () => {
      it('Then the words should be joined into one search', async () => {
        await run(['Silent', 'Hill'])

        expect(client.searchByName).toHaveBeenCalledWith('Silent Hill')
      })
    })
  })

  describe('Given no name', () => {
    describe('When the search is run', () => {
      it('Then it should show the usage and fail without calling IGDB', async () => {
        expect(await run([])).toBe(1)
        expect(lines.join('\n')).toContain('Usage: yarn art:search')
        expect(client.searchByName).not.toHaveBeenCalled()
      })
    })
  })

  describe('Given a name IGDB does not know', () => {
    describe('When the search is run', () => {
      it('Then it should say so and still succeed', async () => {
        vi.mocked(client.searchByName).mockResolvedValue([])

        expect(await run(['Nothing'])).toBe(0)
        expect(lines.join('\n')).toContain('no game with a cover matching')
      })
    })
  })

  describe('Given missing credentials', () => {
    describe('When the search is run', () => {
      it('Then it should explain which variables are missing and fail', async () => {
        expect(await run(['Stray'], {})).toBe(1)
        expect(lines.join('\n')).toContain('IGDB_CLIENT_ID')
      })
    })
  })

  describe('Given a working directory with no wishlist', () => {
    describe('When the search is run', () => {
      it('Then it should fail with a message', async () => {
        const empty = path.join(directory!, 'nowhere')

        expect(await runSearchCoverArt(['x'], environment, empty, (line) =>
          lines.push(line), { createClient: () => client })).toBe(1)
        expect(lines.join('\n')).toContain('could not run')
      })
    })
  })
})
