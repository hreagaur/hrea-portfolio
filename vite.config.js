import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    // Vite's own hashed files go to /_app/ so they never mix with your images in /assets/
    assetsDir: '_app',
  },
})
