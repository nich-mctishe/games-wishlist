import { buildIgdbGame } from '../../testing/build-igdb-game'
import { rankIgdbCandidates } from './rank-igdb-candidates'

const PS5 = 167
const PC = 6

const rankedNames = (
  name: string,
  candidates: ReturnType<typeof buildIgdbGame>[],
  platforms: number[] = []
) => rankIgdbCandidates(name, candidates, platforms)
  .map(({ candidate }) => candidate.name)

describe('Testing rankIgdbCandidates gameName candidates wantedPlatformIds', () => {
  describe('Given a bundle and DLC that appear before the game itself', () => {
    describe('When they are ranked', () => {
      it('Then the playable game should come first', () => {
        expect(rankedNames('Civilization VII', [
          buildIgdbGame({ name: 'Civilization VII Pack', game_type: { type: 'DLC' } }),
          buildIgdbGame({ name: 'Civilization VII Bundle', game_type: { type: 'Bundle' } }),
          buildIgdbGame({ name: 'Civilization VII', game_type: { type: 'Main Game' } }),
        ])[0]).toBe('Civilization VII')
      })
    })
  })

  describe('Given the same title released on different platforms', () => {
    const candidates = [
      buildIgdbGame({ id: 1, name: 'Silent Hill 2', platforms: [9, 12] }),
      buildIgdbGame({ id: 2, name: 'Silent Hill 2', platforms: [PS5, PC] }),
    ]

    describe('When ranked for the PS5', () => {
      it('Then the PS5 release should come first', () => {
        expect(rankIgdbCandidates('Silent Hill 2', candidates, [PS5])[0]
          .candidate.id).toBe(2)
      })
    })
  })

  describe('Given a full release and a mobile port of the same game', () => {
    const port = buildIgdbGame({ id: 1, name: 'Alien: Isolation', platforms: [34] })
    const full = buildIgdbGame({
      id: 2,
      name: 'Alien: Isolation',
      platforms: [48, 14, 6],
    })

    describe('When ranked for the PS4, Mac and Android', () => {
      it('Then the release covering more of them should come first', () => {
        expect(rankIgdbCandidates('Alien Isolation', [port, full], [48, 14, 34])[0]
          .candidate.id).toBe(2)
      })
    })
  })

  describe('Given the wanted title and a longer edition of it', () => {
    describe('When they are ranked', () => {
      it('Then the shorter, base title should come first', () => {
        expect(rankedNames('GTA 6', [
          buildIgdbGame({ name: 'Grand Theft Auto VI: Ultimate Edition' }),
          buildIgdbGame({ name: 'Grand Theft Auto VI' }),
        ])[0]).toBe('Grand Theft Auto VI')
      })
    })
  })

  describe('Given titles that start with the wanted one and ones that do not', () => {
    describe('When they are ranked', () => {
      it('Then titles starting with it should come first', () => {
        expect(rankedNames('Silent Hill', [
          buildIgdbGame({ name: 'A Different Game' }),
          buildIgdbGame({ name: 'Silent Hill: Origins' }),
        ])[0]).toBe('Silent Hill: Origins')
      })
    })
  })

  describe('Given candidates that tie on everything', () => {
    describe('When they are ranked', () => {
      it('Then IGDB\'s own order should be kept', () => {
        expect(rankedNames('Game', [
          buildIgdbGame({ id: 1, name: 'Game' }),
          buildIgdbGame({ id: 2, name: 'Game' }),
        ])).toHaveLength(2)
        expect(rankIgdbCandidates('Game', [
          buildIgdbGame({ id: 1, name: 'Game' }),
          buildIgdbGame({ id: 2, name: 'Game' }),
        ], []).map(({ candidate }) => candidate.id)).toEqual([1, 2])
      })
    })
  })
})
