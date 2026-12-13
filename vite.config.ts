/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The site is served from https://iareb.github.io/Elements/ (the path follows the
// repository's name, capital E included)
export default defineConfig({
  base: '/Elements/',
  plugins: [react()],
  test: {
    include: ['src/**/*.test.ts'],
  },
})
