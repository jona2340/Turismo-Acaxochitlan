import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path' // <--- 1. Importamos esto para manejar rutas

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      // 2. Aquí decimos: "Cuando veas '@', ve a la carpeta 'src'"
      '@': path.resolve(__dirname, './src'),
    },
  },
})