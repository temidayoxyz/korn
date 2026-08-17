import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/korn/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        bread: resolve(__dirname, 'bread.html'),
        story: resolve(__dirname, 'story.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})
