import { theme } from './theme'

// createTheme's return type does not describe the CSS-variables fields that
// exist at runtime when cssVariables is enabled.
type CssVariablesTheme = {
  colorSchemes: { light?: unknown, dark?: unknown }
  colorSchemeSelector: string
}

describe('Testing theme', () => {
  describe('Given the application theme', () => {
    const cssVariablesTheme = theme as unknown as CssVariablesTheme

    describe('When its colour schemes are inspected', () => {
      it('Then both light and dark should be available', () => {
        expect(cssVariablesTheme.colorSchemes.light).toBeDefined()
        expect(cssVariablesTheme.colorSchemes.dark).toBeDefined()
      })

      it('And it should follow the operating system setting through CSS', () => {
        expect(cssVariablesTheme.colorSchemeSelector).toBe('media')
      })
    })
  })
})
