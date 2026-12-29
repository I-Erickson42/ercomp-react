import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './',            // відносні шляхи: сайт працює в підтеці репозиторію
  build: {
    outDir: 'docs',       // GitHub Pages публікує теку /docs гілки main
    emptyOutDir: true,
  },
})
