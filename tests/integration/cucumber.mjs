const cucumberConfiguration = {
  paths: ['tests/integration/features/**/*.feature'],
  import: [
    'tests/integration/support/**/*.ts',
    'tests/integration/steps/**/*.ts',
  ],
  format: ['progress', 'summary'],
  publishQuiet: true,
}

export default cucumberConfiguration
