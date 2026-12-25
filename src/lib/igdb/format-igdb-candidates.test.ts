import { buildConsole } from '../../testing/build-console'
import { buildIgdbGame } from '../../testing/build-igdb-game'
import { formatIgdbCandidates } from './format-igdb-candidates'

const consoles = [
  buildConsole({ slug: 'ps5', igdbPlatformIds: [167] }),
  buildConsole({ slug: 'mac', igdbPlatformIds: [14] }),
  buildConsole({ slug: 'unmapped' }),
]

describe('Testing formatIgdbCandidates candidates consoles', () => {
  describe('Given a game released in 2025 on a PS5 and a Mac', () => {
    describe('When it is formatted', () => {
      it('Then it should show id, title, type, year and the consoles', () => {
        const [line] = formatIgdbCandidates([buildIgdbGame({
          id: 305006,
          name: 'Civilization VII',
          game_type: { type: 'Main Game' },
          first_release_date: 1738800000,
          platforms: [167, 14, 6],
        })], consoles)

        expect(line).toBe(
          '305006  Civilization VII  [Main Game, 2025]  ps5, mac'
        )
      })
    })
  })

  describe('Given a game with no type, date or matching platform', () => {
    describe('When it is formatted', () => {
      it('Then it should say what is unknown', () => {
        const [line] = formatIgdbCandidates([buildIgdbGame({
          id: 1,
          name: 'Old Game',
          platforms: [7],
        })], consoles)

        expect(line).toBe(
          '1  Old Game  [unknown type, no release date]  none of your consoles'
        )
      })
    })
  })

  describe('Given no candidates', () => {
    describe('When they are formatted', () => {
      it('Then there should be no lines', () => {
        expect(formatIgdbCandidates([], consoles)).toEqual([])
      })
    })
  })
})
