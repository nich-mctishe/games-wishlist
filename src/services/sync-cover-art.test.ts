import type { CoverArtPorts } from '../types/covers/cover-art-ports'
import { buildConsole } from '../testing/build-console'
import { buildGame } from '../testing/build-game'
import { buildIgdbGame } from '../testing/build-igdb-game'
import type { SyncCoverArtResult } from './sync-cover-art'
import { syncCoverArt } from './sync-cover-art'

const cachedEntry = {
  igdbId: 3,
  igdbName: 'Cached',
  imageId: 'co3',
  matchKind: 'exact' as const,
}

function buildPorts(overrides: Partial<CoverArtPorts> = {}): CoverArtPorts {
  return {
    client: {
      authenticate: vi.fn(async () => undefined),
      searchByName: vi.fn(async (name: string) => [
        buildIgdbGame({ id: name.length, name, cover: { image_id: 'co1' } }),
      ]),
      findById: vi.fn(),
      findTimesToBeat: vi.fn(),
      findByIds: vi.fn(),
    },
    pause: vi.fn(async () => undefined),
    ...overrides,
  }
}

const baseInput = {
  games: [] as ReturnType<typeof buildGame>[],
  consoles: [] as ReturnType<typeof buildConsole>[],
  manifest: {},
  overrides: {},
  refreshSlugs: [] as string[],
}

describe('Testing syncCoverArt input ports', () => {
  describe('Given one matched game and two new games', () => {
    const input = {
      ...baseInput,
      games: [
        buildGame({ name: 'Cached', slug: 'cached' }),
        buildGame({ name: 'Stray', slug: 'stray' }),
        buildGame({ name: 'Halo', slug: 'halo' }),
      ],
      manifest: { cached: cachedEntry },
    }
    const ports = buildPorts()
    let result: SyncCoverArtResult | null = null

    describe('When the art is synced', () => {
      beforeEach(async () => {
        result = await syncCoverArt(input, ports)
      })

      afterEach(() => {
        result = null
      })

      it('Then only the new games should be matched', () => {
        expect(result!.report.matched.map(({ slug }) => slug))
          .toEqual(['stray', 'halo'])
      })

      it('And the matched game should be counted but never queried', () => {
        expect(result!.report.alreadyMatched).toBe(1)
        expect(ports.client.searchByName).not.toHaveBeenCalledWith('Cached')
      })

      it('And the manifest should gain the new entries and keep the old', () => {
        expect(Object.keys(result!.manifest).sort())
          .toEqual(['cached', 'halo', 'stray'])
      })

      it('And it should pause between IGDB queries but not before the first', () => {
        expect(ports.pause).toHaveBeenCalledTimes(1)
      })

      it('And the input manifest should not be mutated', () => {
        expect(Object.keys(input.manifest)).toEqual(['cached'])
      })
    })
  })

  describe('Given a refresh request for a matched game plus an unknown slug', () => {
    const ports = buildPorts()
    const input = {
      ...baseInput,
      games: [buildGame({ name: 'Stray', slug: 'stray' })],
      manifest: { stray: cachedEntry },
      refreshSlugs: ['stray', 'ghost'],
    }
    let result: SyncCoverArtResult | null = null

    describe('When the art is synced', () => {
      beforeEach(async () => {
        result = await syncCoverArt(input, ports)
      })

      afterEach(() => {
        result = null
      })

      it('Then it should ask IGDB about it again', () => {
        expect(ports.client.searchByName).toHaveBeenCalledWith('Stray')
        expect(result!.report.matched).toHaveLength(1)
      })

      it('And it should report the unknown slug', () => {
        expect(result!.report.unknownRefreshSlugs).toEqual(['ghost'])
      })
    })
  })

  describe('Given an override for a game and one for a game that does not exist', () => {
    const findById = vi.fn().mockResolvedValue([
      buildIgdbGame({ id: 77, name: 'Civ VI', cover: { image_id: 'co77' } }),
    ])
    const ports = buildPorts({
      client: {
        authenticate: vi.fn(async () => undefined),
        searchByName: vi.fn(),
        findById,
        findTimesToBeat: vi.fn(),
        findByIds: vi.fn(),
      },
    })
    const input = {
      ...baseInput,
      games: [buildGame({ name: 'Civilisation 6', slug: 'civilisation-6' })],
      overrides: { 'civilisation-6': 77, retired: 5 },
    }

    describe('When the art is synced', () => {
      it('Then it should use the override and flag the unused one', async () => {
        const { report, manifest } = await syncCoverArt(input, ports)

        expect(manifest['civilisation-6'].matchKind).toBe('override')
        expect(report.unusedOverrideSlugs).toEqual(['retired'])
      })
    })
  })

  describe('Given IGDB has nothing for one game and errors for another', () => {
    const input = {
      ...baseInput,
      games: [
        buildGame({ name: 'Nothing', slug: 'nothing' }),
        buildGame({ name: 'Broken', slug: 'broken' }),
        buildGame({ name: 'Fine', slug: 'fine' }),
      ],
    }
    let result: SyncCoverArtResult | null = null

    describe('When the art is synced', () => {
      beforeEach(async () => {
        // Fresh ports each time: the one-shot rejection must not be shared.
        result = await syncCoverArt(input, buildPorts({
          client: {
            authenticate: vi.fn(async () => undefined),
            searchByName: vi.fn(async (name: string) => {
              if (name === 'Broken') {
                throw new Error('HTTP 500')
              }

              return name === 'Nothing' ? [] : [buildIgdbGame({ name })]
            }),
            findById: vi.fn(),
            findTimesToBeat: vi.fn(),
            findByIds: vi.fn(),
          },
        }))
      })

      afterEach(() => {
        result = null
      })

      it('Then the missing cover should be reported as not found', () => {
        expect(result!.report.notFound).toEqual(['nothing'])
      })

      it('And the failure should be recorded without stopping the run', () => {
        expect(result!.report.failed)
          .toEqual([{ slug: 'broken', reason: 'HTTP 500' }])
        expect(result!.report.matched.map(({ slug }) => slug))
          .toEqual(['fine'])
      })

      it('And a failed game should not enter the manifest', () => {
        expect(Object.keys(result!.manifest)).toEqual(['fine'])
      })
    })
  })

  describe('Given every game is already matched', () => {
    const ports = buildPorts()
    const input = {
      ...baseInput,
      games: [buildGame({ slug: 'cached' })],
      manifest: { cached: cachedEntry },
    }

    describe('When the art is synced', () => {
      it('Then it should not even request an IGDB token', async () => {
        await syncCoverArt(input, ports)

        expect(ports.client.authenticate).not.toHaveBeenCalled()
      })
    })
  })

  describe('Given two new games', () => {
    const input = {
      ...baseInput,
      games: [
        buildGame({ name: 'One', slug: 'one' }),
        buildGame({ name: 'Two', slug: 'two' }),
      ],
    }

    describe('When the art is synced', () => {
      it('Then it should authenticate exactly once, before any query', async () => {
        const ports = buildPorts()

        await syncCoverArt(input, ports)

        expect(ports.client.authenticate).toHaveBeenCalledTimes(1)
        expect(vi.mocked(ports.client.authenticate).mock.invocationCallOrder[0])
          .toBeLessThan(
            vi.mocked(ports.client.searchByName).mock.invocationCallOrder[0]
          )
      })
    })

    describe('When the credentials are rejected', () => {
      it('Then the whole sync should fail once rather than once per game', async () => {
        const ports = buildPorts()

        vi.mocked(ports.client.authenticate)
          .mockRejectedValue(new Error('HTTP 403'))

        await expect(syncCoverArt(input, ports)).rejects.toThrow('HTTP 403')
        expect(ports.client.searchByName).not.toHaveBeenCalled()
      })
    })
  })

  describe('Given no games at all', () => {
    describe('When the art is synced', () => {
      it('Then it should report nothing to do', async () => {
        const { report } = await syncCoverArt(baseInput, buildPorts())

        expect(report.matched).toEqual([])
        expect(report.alreadyMatched).toBe(0)
      })
    })
  })

  describe('Given a PS5 game and IGDB results for two platforms', () => {
    const input = {
      ...baseInput,
      games: [buildGame({ name: 'Silent Hill 2', slug: 'silent-hill-2', consoles: ['ps5'] })],
      consoles: [buildConsole({ slug: 'ps5', igdbPlatformIds: [167] })],
    }
    let ports = buildPorts()

    describe('When the art is synced', () => {
      beforeEach(async () => {
        ports = buildPorts()
        vi.mocked(ports.client.searchByName).mockResolvedValue([
          buildIgdbGame({ id: 1, name: 'Silent Hill 2', platforms: [9] }),
          buildIgdbGame({ id: 2, name: 'Silent Hill 2', platforms: [167] }),
        ])
        await syncCoverArt(input, ports)
      })

      it('Then the release on the console\'s platform should be chosen', () => {
        expect(ports.client.searchByName).toHaveBeenCalledWith('Silent Hill 2')
        expect(ports.client.searchByName).toHaveBeenCalledTimes(1)
      })

      it('And the report should record it as an exact match', async () => {
        const result = await syncCoverArt(input, ports)

        expect(result.report.matched[0]).toMatchObject({
          igdbId: 2,
          matchKind: 'exact',
        })
      })
    })
  })

  describe('Given two games that resolve to one IGDB game and a stale manifest entry', () => {
    const input = {
      ...baseInput,
      games: [
        buildGame({ name: 'Same', slug: 'one' }),
        buildGame({ name: 'Same', slug: 'two' }),
      ],
      manifest: { gone: cachedEntry },
    }

    describe('When the art is synced', () => {
      it('Then the report should flag the shared cover and the stale one', async () => {
        const result = await syncCoverArt(input, buildPorts())

        expect(result.report.sharedCovers)
          .toEqual([{ igdbId: 4, slugs: ['one', 'two'] }])
        expect(result.report.staleCoverSlugs).toEqual(['gone'])
      })
    })
  })
})
