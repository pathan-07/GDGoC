import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/leaderboard': {
        target: 'https://script.google.com/macros/s/AKfycbzaCGSo7_ijXKib_wfO6EmHbEtxDMXQeS5Mzk7M1_JHBWhZY5c-yFEBoeP0QOMEBWlY/exec',
        changeOrigin: true,
        rewrite: () => '',
      }
    }
  }
})
