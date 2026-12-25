import { parseAvailabilityArguments } from './parse-availability-arguments'

describe('Testing parseAvailabilityArguments argumentList', () => {
  describe.each([
    [[], 'report'],
    [['--apply'], 'add'],
    [['--apply', '--prune'], 'add-and-remove'],
    [['--prune', '--apply'], 'add-and-remove'],
  ])('Given %j', (argumentList, expected) => {
    describe('When they are parsed', () => {
      it(`Then the mode should be ${expected}`, () => {
        expect(parseAvailabilityArguments(argumentList)).toBe(expected)
      })
    })
  })

  describe('Given --prune on its own', () => {
    describe('When they are parsed', () => {
      it('Then it should refuse, because pruning needs --apply', () => {
        expect(() => parseAvailabilityArguments(['--prune']))
          .toThrow('--prune only works together with --apply')
      })
    })
  })

  describe('Given an unknown argument', () => {
    describe('When they are parsed', () => {
      it('Then it should name the argument', () => {
        expect(() => parseAvailabilityArguments(['--force']))
          .toThrow('Unknown argument: --force')
      })
    })
  })
})
