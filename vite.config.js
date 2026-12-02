import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Portfolio frontend (5173) -> ASP.NET admin/API (5271)
      '/api': {
        target: 'http://localhost:5271',
        changeOrigin: true,
      },
      '/Admin': {
        target: 'http://localhost:5271',
        changeOrigin: true,
      },
      '/css': {
        target: 'http://localhost:5271',
        changeOrigin: true,
      },
    },
  },
})
