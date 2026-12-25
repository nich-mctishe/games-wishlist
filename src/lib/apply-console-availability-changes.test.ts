import { parse } from 'yaml'
import { applyConsoleAvailabilityChanges } from './apply-console-availability-changes'

const yamlText = `# my wishlist
consoles:
  - { name: PC, slug: pc, owned: false }
games:
  # the city builder
  - name: Anno 1800
    slug: anno-1800
    consoles:
      - mac
    owned: false
    played: false
  - { name: Stray, slug: stray, consoles: [ps5], owned: false, played: false }
`
const consolesOf = (text: string, slug: string): string[] =>
  parse(text).games.find((game: { slug: string }) => game.slug === slug)
    .consoles

describe('Testing applyConsoleAvailabilityChanges yamlText changes shouldRemove', () => {
  describe('Given a console to add and one to remove', () => {
    const change = { slug: 'anno-1800', name: 'Anno 1800', add: ['pc'], remove: ['mac'] }

    describe('When the changes are applied without removal', () => {
      it('Then the console should be added and the other kept', () => {
        expect(consolesOf(
          applyConsoleAvailabilityChanges(yamlText, [change], false),
          'anno-1800'
        )).toEqual(['mac', 'pc'])
      })
    })

    describe('When the changes are applied with removal', () => {
      it('Then the console should be added and the other removed', () => {
        expect(consolesOf(
          applyConsoleAvailabilityChanges(yamlText, [change], true),
          'anno-1800'
        )).toEqual(['pc'])
      })
    })

    describe('When the changes are applied', () => {
      it('Then comments and untouched games should be preserved', () => {
        const result = applyConsoleAvailabilityChanges(yamlText, [change], true)

        expect(result).toContain('# my wishlist')
        expect(result).toContain('# the city builder')
        expect(consolesOf(result, 'stray')).toEqual(['ps5'])
      })
    })
  })

  describe('Given a game written in flow style', () => {
    describe('When a console is added', () => {
      it('Then the list should be updated', () => {
        expect(consolesOf(
          applyConsoleAvailabilityChanges(yamlText, [
            { slug: 'stray', name: 'Stray', add: ['pc'], remove: [] },
          ], false),
          'stray'
        )).toEqual(['ps5', 'pc'])
      })
    })
  })

  describe('Given a change that would leave a game with no console', () => {
    describe('When the changes are applied with removal', () => {
      it('Then that game should be left as it was', () => {
        expect(consolesOf(
          applyConsoleAvailabilityChanges(yamlText, [
            { slug: 'stray', name: 'Stray', add: [], remove: ['ps5'] },
          ], true),
          'stray'
        )).toEqual(['ps5'])
      })
    })
  })

  describe('Given a change for a slug that is not in the file', () => {
    describe('When the changes are applied', () => {
      it('Then the file should be unchanged in content', () => {
        const result = applyConsoleAvailabilityChanges(yamlText, [
          { slug: 'missing', name: 'Missing', add: ['pc'], remove: [] },
        ], true)

        expect(parse(result)).toEqual(parse(yamlText))
      })
    })
  })

  describe('Given text with no games list', () => {
    describe('When the changes are applied', () => {
      it('Then it should fail clearly', () => {
        expect(() => applyConsoleAvailabilityChanges('consoles: []', [], false))
          .toThrow('The wishlist has no games list')
      })
    })
  })
})
