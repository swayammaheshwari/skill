import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Served from https://<user>.github.io/skill/ on GitHub Pages.
export default defineConfig({
  base: '/skill/',
  plugins: [react()],
})
