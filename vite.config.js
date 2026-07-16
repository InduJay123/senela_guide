import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/chat': {
        target: 'https://vmi3413917.contaboserver.net',
        changeOrigin: true,
        rewrite: (path) =>
          path.replace(/^\/api\/chat/, '/webhook/website-personal-guide/chat'),
      },
    },
  },
})