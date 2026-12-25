import { convertTimeToBeat } from './convert-time-to-beat'

describe('Testing convertTimeToBeat row:IgdbTimeToBeat', () => {
  describe('Given all three durations in seconds and a count', () => {
    describe('When it is converted', () => {
      it('Then it should round each to whole hours and keep the count', () => {
        expect(convertTimeToBeat({
          game_id: 1,
          hastily: 36000,
          normally: 47000,
          completely: 80000,
          count: 12,
        })).toEqual({
          quickRunHours: 10,
          normalPaceHours: 13,
          completionistHours: 22,
          reportCount: 12,
        })
      })
    })
  })

  describe('Given only a normal pace that is under an hour', () => {
    describe('When it is converted', () => {
      it('Then it should read as one hour, not zero, and have no other fields', () => {
        expect(convertTimeToBeat({ game_id: 1, normally: 1200 }))
          .toEqual({ normalPaceHours: 1 })
      })
    })
  })

  describe('Given a row with no usable duration', () => {
    describe('When it is converted', () => {
      it('Then it should return nothing', () => {
        expect(convertTimeToBeat({ game_id: 1, count: 3, hastily: 0 }))
          .toBeUndefined()
      })
    })
  })
})
