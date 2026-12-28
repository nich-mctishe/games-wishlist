import { listTimeToBeatFigures } from './list-time-to-beat-figures'

describe('Testing listTimeToBeatFigures timeToBeat:TimeToBeat', () => {
  describe('Given all three figures', () => {
    describe('When the figures are listed', () => {
      it('Then they should run from the quick run to everything', () => {
        expect(listTimeToBeatFigures({
          quickRunHours: 10,
          normalPaceHours: 13,
          completionistHours: 22,
        })).toEqual([
          { label: 'Quick run', hours: 10 },
          { label: 'Normal pace', hours: 13 },
          { label: 'Everything', hours: 22 },
        ])
      })
    })
  })

  describe('Given only a normal pace', () => {
    describe('When the figures are listed', () => {
      it('Then only that one should be listed', () => {
        expect(listTimeToBeatFigures({ normalPaceHours: 13, reportCount: 4 }))
          .toEqual([{ label: 'Normal pace', hours: 13 }])
      })
    })
  })
})
