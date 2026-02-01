import { defineConfig } from 'vitest/config'

// biome-ignore lint/style/noDefaultExport: Vitest config requires default export
export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
    },
  },
})
