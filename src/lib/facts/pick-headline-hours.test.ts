import { pickHeadlineHours } from './pick-headline-hours'

describe('Testing pickHeadlineHours timeToBeat:TimeToBeat', () => {
  describe('Given all three figures', () => {
    describe('When the headline is picked', () => {
      it('Then it should be the normal pace', () => {
        expect(pickHeadlineHours({
          quickRunHours: 10,
          normalPaceHours: 13,
          completionistHours: 22,
        })).toBe(13)
      })
    })
  })

  describe('Given only a quick run and a completionist figure', () => {
    describe('When the headline is picked', () => {
      it('Then it should be the quick run', () => {
        expect(pickHeadlineHours({
          quickRunHours: 10,
          completionistHours: 22,
        })).toBe(10)
      })
    })
  })

  describe('Given only a completionist figure', () => {
    describe('When the headline is picked', () => {
      it('Then it should be that figure', () => {
        expect(pickHeadlineHours({ completionistHours: 22 })).toBe(22)
      })
    })
  })

  describe('Given no time to beat at all', () => {
    describe('When the headline is picked', () => {
      it('Then there should be none', () => {
        expect(pickHeadlineHours(undefined)).toBeUndefined()
      })
    })
  })
})
