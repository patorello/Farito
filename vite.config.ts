import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { aliases } from './aliases'

// Vite configuration.
// The app is always served at http://localhost:3000.
// With strictPort on, if port 3000 is taken Vite stops and says so, instead of
// starting on a different port without telling anyone.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // '@/components' points to src/components (aliases.ts).
  resolve: { alias: aliases },
  server: {
    port: 3000,
    strictPort: true,
  },
  preview: {
    port: 3000,
    strictPort: true,
  },
})
