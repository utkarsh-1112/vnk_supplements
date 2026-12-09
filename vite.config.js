import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': '/src' } },
  server: {
    port: 5173,
    // Backend teammate: point this at your API server so /api/* works without CORS
    proxy: { '/api': { target: 'http://localhost:5000', changeOrigin: true } },
  },
})
