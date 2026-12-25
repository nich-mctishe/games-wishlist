import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { parse } from 'yaml'
import { buildIgdbGame } from '../testing/build-igdb-game'
import {
  createTemporaryDirectory,
  removeTemporaryDirectory,
} from '../testing/create-temporary-directory'
import { writeProjectFiles } from '../testing/write-project-files'
import type { IgdbClient } from '../types/igdb/igdb-client'
import { runSyncConsoleAvailability } from './run-sync-console-availability'

const environment: Record<string, string | undefined> = {
  IGDB_CLIENT_ID: 'id',
  IGDB_CLIENT_SECRET: 'secret',
}

const wishlist = `consoles:
  - { name: PC, slug: pc, owned: false, igdbPlatformIds: [6] }
  - { name: Mac, slug: mac, owned: true, igdbPlatformIds: [14] }
games:
  - { name: Anno, slug: anno, consoles: [mac], owned: false, played: false }
  - { name: Stray, slug: stray, consoles: [pc], owned: false, played: false }
  - { name: Unmatched, slug: unmatched, consoles: [pc], owned: false, played: false }
`
const manifest = JSON.stringify({
  anno: { igdbId: 1, igdbName: 'Anno', imageId: 'a', matchKind: 'exact' },
  stray: { igdbId: 2, igdbName: 'Stray', imageId: 's', matchKind: 'exact' },
})

describe('Testing runSyncConsoleAvailability argumentList environment workingDirectory log', () => {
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
      findTimesToBeat: vi.fn(),
      findByIds: vi.fn().mockResolvedValue([
        buildIgdbGame({ id: 1, platforms: [6] }),
        buildIgdbGame({ id: 2 }),
      ]),
    }
  })

  afterEach(async () => {
    await removeTemporaryDirectory(directory!)
    directory = null
  })

  const run = (argumentList: string[], env = environment) =>
    runSyncConsoleAvailability(
      argumentList,
      env,
      directory!,
      (line) => lines.push(line),
      { createClient: () => client }
    )
  const readWishlist = async () =>
    parse(await readFile(path.join(directory!, 'config/wishlist.yaml'), 'utf8'))

  describe('Given IGDB lists Anno on PC only and knows nothing about Stray\'s platforms', () => {
    describe('When the check is run with no arguments', () => {
      it('Then it should report the change and edit nothing', async () => {
        expect(await run([])).toBe(0)

        const text = lines.join('\n')

        expect(text).toContain('`anno` (Anno): add pc; IGDB does not list mac')
        expect(text).toContain('Skipped, no IGDB match yet (run yarn art:fetch): 1')
        expect(text).toContain('Skipped, IGDB lists no platforms: 1')
        expect((await readWishlist()).games[0].consoles).toEqual(['mac'])
      })

      it('And it should ask IGDB once for all matched games', async () => {
        await run([])

        expect(client.findByIds).toHaveBeenCalledTimes(1)
        expect(client.findByIds).toHaveBeenCalledWith([1, 2])
      })
    })

    describe('When the check is run with --apply', () => {
      it('Then it should add the console and keep the other', async () => {
        await run(['--apply'])

        expect((await readWishlist()).games[0].consoles).toEqual(['mac', 'pc'])
      })
    })

    describe('When the check is run with --apply --prune', () => {
      it('Then it should add the console and remove the other', async () => {
        await run(['--apply', '--prune'])

        expect((await readWishlist()).games[0].consoles).toEqual(['pc'])
      })
    })
  })

  describe('Given the only Mac release is listed as a port of the main entry', () => {
    describe('When the check is run', () => {
      it('Then the Mac should count as available, not be flagged', async () => {
        vi.mocked(client.findByIds).mockResolvedValue([
          buildIgdbGame({
            id: 1,
            platforms: [6],
            ports: [{ platforms: [14] }],
          }),
          buildIgdbGame({ id: 2, platforms: [6] }),
        ])

        await run([])

        expect(lines.join('\n')).toContain('`anno` (Anno): add pc')
        expect(lines.join('\n')).not.toContain('IGDB does not list mac')
      })
    })
  })

  describe('Given IGDB agrees with the wishlist everywhere', () => {
    describe('When the check is run with --apply', () => {
      it('Then it should leave the file untouched', async () => {
        vi.mocked(client.findByIds).mockResolvedValue([
          buildIgdbGame({ id: 1, platforms: [14] }),
          buildIgdbGame({ id: 2, platforms: [6] }),
        ])

        await run(['--apply'])

        expect(await readFile(
          path.join(directory!, 'config/wishlist.yaml'),
          'utf8'
        )).toBe(wishlist)
      })
    })
  })

  describe('Given a bad argument', () => {
    describe('When the check is run', () => {
      it('Then it should explain and fail without calling IGDB', async () => {
        expect(await run(['--prune'])).toBe(1)
        expect(lines.join('\n')).toContain('--prune only works together')
        expect(client.findByIds).not.toHaveBeenCalled()
      })
    })
  })

  describe('Given missing credentials', () => {
    describe('When the check is run', () => {
      it('Then it should name the variables and fail', async () => {
        expect(await run([], {})).toBe(1)
        expect(lines.join('\n')).toContain('IGDB_CLIENT_ID')
      })
    })
  })

  describe('Given no games have been matched yet', () => {
    describe('When the check is run', () => {
      it('Then it should not call IGDB and report all as skipped', async () => {
        await writeProjectFiles(directory!, { 'config/art-manifest.json': '{}' })

        expect(await run([])).toBe(0)
        expect(client.findByIds).not.toHaveBeenCalled()
        expect(lines.join('\n')).toContain('no IGDB match yet (run yarn art:fetch): 3')
      })
    })
  })
})
