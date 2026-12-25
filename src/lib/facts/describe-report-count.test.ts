import { describeReportCount } from './describe-report-count'

describe('Testing describeReportCount reportCount:number', () => {
  describe('Given twelve reports', () => {
    describe('When it is described', () => {
      it('Then it should say so in the plural', () => {
        expect(describeReportCount(12)).toBe('Based on 12 player reports')
      })
    })
  })

  describe('Given a single report', () => {
    describe('When it is described', () => {
      it('Then it should be singular', () => {
        expect(describeReportCount(1)).toBe('Based on 1 player report')
      })
    })
  })

  describe('Given no count', () => {
    describe('When it is described', () => {
      it('Then there should be nothing to say', () => {
        expect(describeReportCount(undefined)).toBeUndefined()
      })
    })
  })
})
