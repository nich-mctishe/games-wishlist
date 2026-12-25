import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { buildIgdbGame } from '../testing/build-igdb-game'
import {
  createTemporaryDirectory,
  removeTemporaryDirectory,
} from '../testing/create-temporary-directory'
import { writeProjectFiles } from '../testing/write-project-files'
import type { IgdbClient } from '../types/igdb/igdb-client'
import { runFetchGameFacts } from './run-fetch-game-facts'

const environment: Record<string, string | undefined> = {
  IGDB_CLIENT_ID: 'id',
  IGDB_CLIENT_SECRET: 'secret',
}
const wishlist = `consoles:
  - { name: PC, slug: pc, owned: false }
games:
  - { name: Stray, slug: stray, consoles: [pc], owned: false, played: false }
  - { name: Unmatched, slug: unmatched, consoles: [pc], owned: false, played: false }
`
const manifest = JSON.stringify({
  stray: { igdbId: 2, igdbName: 'Stray', imageId: 's', matchKind: 'exact' },
})

describe('Testing runFetchGameFacts environment workingDirectory log', () => {
  let directory: string | null = null
  let lines: string[] = []
  let client: IgdbClient

  beforeEach(async () => {
    directory = await createTemporaryDirectory()
    await writeProjectFiles(directory, {
      'config/wishlist.yaml': wishlist,
      'config/art-manifest.json': manifest,
    })
    lines = []
    client = {
      authenticate: vi.fn(),
      searchByName: vi.fn(),
      findById: vi.fn(),
      findTimesToBeat: vi.fn().mockResolvedValue([
        { game_id: 2, normally: 21600, count: 4 },
      ]),
      findByIds: vi.fn().mockResolvedValue([
        buildIgdbGame({
          id: 2,
          summary: 'A cat in a city.',
          genres: [{ name: 'Adventure' }],
        }),
      ]),
    }
  })

  afterEach(async () => {
    await removeTemporaryDirectory(directory!)
    directory = null
  })

  const run = (env = environment) =>
    runFetchGameFacts(env, directory!, (line) => lines.push(line), {
      createClient: () => client,
    })
  const readFacts = async () => JSON.parse(await readFile(
    path.join(directory!, 'config/game-facts.json'),
    'utf8'
  ))

  describe('Given a matched game with no saved summary', () => {
    describe('When the summaries are fetched', () => {
      it('Then it should save the summary and time to beat and report it', async () => {
        expect(await run()).toBe(0)
        expect(await readFacts()).toEqual({
          stray: {
            igdbId: 2,
            summary: 'A cat in a city.',
            genres: ['Adventure'],
            timeToBeat: { normalPaceHours: 6, reportCount: 4 },
          },
        })
        expect(lines.join('\n')).toContain('1 updated, 0 already complete')
      })
    })

    describe('When they are fetched twice', () => {
      it('Then the second run should not ask IGDB again', async () => {
        await run()
        await run()

        expect(client.findByIds).toHaveBeenCalledTimes(1)
      })
    })
  })

  describe('Given no IGDB credentials', () => {
    describe('When the summaries are fetched', () => {
      it('Then it should fail and say which setting is missing', async () => {
        expect(await run({})).toBe(1)
        expect(lines.join('\n')).toContain('IGDB_CLIENT_ID')
      })
    })
  })
})
