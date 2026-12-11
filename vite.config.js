import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  envDir: 'src',
  server: {
    proxy: {
      '/api/auth': 'http://127.0.0.1:8000',
      '/api/prospecting': 'http://127.0.0.1:8000',
      '/api': 'http://127.0.0.1:3001',
    },
  },
})
