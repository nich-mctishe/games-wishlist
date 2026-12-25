import nextCoreWebVitals from 'eslint-config-next/core-web-vitals'
import nextTypescript from 'eslint-config-next/typescript'
import stylistic from '@stylistic/eslint-plugin'
import unicorn from 'eslint-plugin-unicorn'

const eslintConfiguration = [
  {
    ignores: [
      '.next/**',
      'out/**',
      'coverage/**',
      'node_modules/**',
      'next-env.d.ts',
      '.yarn/**',
    ],
  },
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    files: ['**/*.{js,mjs,ts,tsx}'],
    plugins: {
      '@stylistic': stylistic,
      unicorn,
    },
    rules: {
      '@stylistic/indent': ['error', 2],
      '@stylistic/max-len': ['error', {
        code: 80,
        ignoreUrls: true,
        ignoreComments: true,
        ignoreStrings: true,
        ignoreTemplateLiterals: true,
      }],
      '@stylistic/semi': ['error', 'never'],
      '@stylistic/quotes': ['error', 'single', { avoidEscape: true }],
      '@stylistic/jsx-quotes': ['error', 'prefer-double'],
      '@stylistic/padding-line-between-statements': [
        'error',
        { blankLine: 'always', prev: '*', next: 'return' },
      ],
      'unicorn/filename-case': ['error', { case: 'kebabCase' }],
      // Spell every name out in full (see .claude/rules/coding-standards.md).
      'id-denylist': ['error',
        'e', 'err', 'evt', 'cb', 'fn', 'idx', 'i', 'j', 'k', 'btn', 'msg',
        'req', 'res', 'ctx', 'tmp', 'val', 'arr', 'obj', 'str', 'num', 'opts',
        'cfg', 'conf', 'src', 'dest', 'dir', 'len', 'curr',
        'elem', 'el', 'dep', 'deps', 'pkg', 'param', 'attr', 'func', 'util',
        'utils', 'lib', 'init', 'ret', 'resp', 'doc', 'txt', 'pos', 'tbl',
      ],
    },
  },
  {
    // One-off scripts and configs may use default exports and CommonJS-style
    // naming imposed by their tools.
    files: ['*.config.{js,mjs,ts}', 'vitest.setup.ts'],
    rules: {
      'unicorn/filename-case': 'off',
    },
  },
]

export default eslintConfiguration
