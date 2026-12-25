import { buildIgdbGame } from '../../testing/build-igdb-game'
import { collectIgdbPlatforms } from './collect-igdb-platforms'

describe('Testing collectIgdbPlatforms game:IgdbGame', () => {
  describe('Given a game with an Android port and a PS5 remaster', () => {
    describe('When its platforms are collected', () => {
      it('Then it should combine all of them once', () => {
        expect(collectIgdbPlatforms(buildIgdbGame({
          platforms: [48, 14],
          ports: [{ platforms: [34, 14] }],
          remasters: [{ platforms: [167] }],
        }))).toEqual([48, 14, 34, 167])
      })
    })
  })

  describe('Given a game whose related releases list no platforms', () => {
    describe('When its platforms are collected', () => {
      it('Then it should keep only its own', () => {
        expect(collectIgdbPlatforms(buildIgdbGame({
          platforms: [6],
          ports: [{}],
        }))).toEqual([6])
      })
    })
  })

  describe('Given a game with no platform information at all', () => {
    describe('When its platforms are collected', () => {
      it('Then it should be empty', () => {
        expect(collectIgdbPlatforms(buildIgdbGame())).toEqual([])
      })
    })
  })
})
