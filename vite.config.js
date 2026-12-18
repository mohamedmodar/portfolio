import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // three.js is loaded on demand for the hero, so a large lazy chunk is expected
  build: { chunkSizeWarningLimit: 700 },
})
