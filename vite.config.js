import { defineConfig } from 'vite'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Keep index.html as the approved Launching Soon page.
// The full homepage is available only through the separate review entry.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(process.cwd(), 'index.html'),
        homepagePreview: resolve(process.cwd(), 'homepage-preview.html'),
      },
    },
  },
})
