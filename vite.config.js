import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'https://monoxide-reexamine-washstand.ngrok-free.dev',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => `/new${path}`,
        headers: {
          'ngrok-skip-browser-warning': 'true',
        },
      },
    },
  },
})