import mh4gf from '@mh4gf/eslint-config'

// biome-ignore lint/style/noDefaultExport: ESLint flat config requires default export
export default [
  {
    ignores: ['eslint.config.js', 'vitest.config.ts', 'dist/**', 'coverage/**'],
  },
  ...mh4gf.configs.recommended,
  ...mh4gf.configs.typescript,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
]
