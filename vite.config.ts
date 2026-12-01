import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuración de Vite.
// La app siempre se sirve en http://localhost:3000.
// Con strictPort activado, si el puerto 3000 está ocupado Vite corta y avisa,
// en lugar de arrancar en otro puerto sin decir nada.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    strictPort: true,
  },
  preview: {
    port: 3000,
    strictPort: true,
  },
})
