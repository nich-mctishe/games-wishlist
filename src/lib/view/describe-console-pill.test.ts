import { describeConsolePill } from './describe-console-pill'

describe('Testing describeConsolePill pill:GameConsolePill gameOwnedHere:boolean', () => {
  describe('Given the game is owned on an owned console', () => {
    describe('When the pill is described', () => {
      it('Then it should say the game is owned here', () => {
        expect(describeConsolePill(
          { slug: 'ps4', label: 'PlayStation 4', consoleOwned: true },
          true
        )).toBe('PlayStation 4: you own this game here')
      })
    })
  })

  describe('Given the game is owned on a console that is only on the wishlist', () => {
    describe('When the pill is described', () => {
      it('Then it should still say the game is owned here', () => {
        expect(describeConsolePill(
          { slug: 'ps5', label: 'PlayStation 5 (wishlist)', consoleOwned: false },
          true
        )).toBe('PlayStation 5 (wishlist): you own this game here')
      })
    })
  })

  describe('Given an owned console and a game that is not owned there', () => {
    describe('When the pill is described', () => {
      it('Then it should say the console is owned but the game is not', () => {
        expect(describeConsolePill(
          { slug: 'android', label: 'Android', consoleOwned: true },
          false
        )).toBe('Android: you have the console, not this game')
      })
    })
  })

  describe('Given a wishlist console and a game that is not owned there', () => {
    describe('When the pill is described', () => {
      it('Then it should be the console label alone', () => {
        expect(describeConsolePill(
          { slug: 'ps5', label: 'PlayStation 5 (wishlist)', consoleOwned: false },
          false
        )).toBe('PlayStation 5 (wishlist)')
      })
    })
  })
})
