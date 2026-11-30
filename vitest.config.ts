import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    include: ['tests/**/*.ts', 'src/**/*.spec.ts'],
    exclude: ['**/node_modules/**', 'tmp/**', '**/*.util.ts']
  }
})
