/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { contentPlugin } from './scripts/content-plugin.ts'

// The site is served from https://iareb.github.io/Elements/ (the path follows the
// repository's name, capital E included)
export default defineConfig({
  base: '/Elements/',
  // contentPlugin checks the lessons and gives them to the app as 'virtual:content'
  plugins: [react(), contentPlugin()],
  test: {
    include: ['src/**/*.test.ts'],
  },
})
