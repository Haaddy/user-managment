import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/auth': 'http://localhost:3000',
      '/users': {
        target: 'http://localhost:3000',
        bypass(req) {
          // документный переход/обновление → отдать SPA
          if (req.headers.accept?.includes('text/html')) {
            return '/index.html'
          }
          // fetch-запросы (Accept: */*) → проксировать на бэкенд
        },
      },
    },
  },
})