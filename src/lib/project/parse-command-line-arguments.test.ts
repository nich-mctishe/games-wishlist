import { parseCommandLineArguments } from './parse-command-line-arguments'

describe('Testing parseCommandLineArguments argumentList:string[]', () => {
  describe('Given no arguments', () => {
    describe('When they are parsed', () => {
      it('Then nothing is to be refreshed', () => {
        expect(parseCommandLineArguments([])).toEqual({ refreshSlugs: [] })
      })
    })
  })

  describe.each([
    ['--refresh=stray,halo', ['--refresh=stray,halo']],
    ['--refresh stray,halo', ['--refresh', 'stray,halo']],
    ['repeated --refresh', ['--refresh', 'stray', '--refresh=halo']],
  ])('Given %s', (_description, argumentList) => {
    describe('When they are parsed', () => {
      it('Then both slugs should be collected', () => {
        expect(parseCommandLineArguments(argumentList).refreshSlugs)
          .toEqual(['stray', 'halo'])
      })
    })
  })

  describe.each([
    ['an unknown flag', ['--force'], 'Unknown argument: --force'],
    ['a flag that merely starts with --refresh', ['--refreshing=a'],
      'Unknown argument: --refreshing=a'],
    ['--refresh with nothing after it', ['--refresh'],
      '--refresh needs one or more game slugs'],
    ['--refresh= with an empty value', ['--refresh='],
      '--refresh needs one or more game slugs'],
  ])('Given %s', (_description, argumentList, message) => {
    describe('When they are parsed', () => {
      it('Then it should throw a helpful message', () => {
        expect(() => parseCommandLineArguments(argumentList))
          .toThrow(message)
      })
    })
  })
})
