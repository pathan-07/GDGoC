import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/leaderboard': {
        target: 'https://script.google.com/macros/s/AKfycbw-V-UQE-5YdTwYGPc2mNb-XivYFKHhDbNoAOzLYxxnasbgJMK2bXhi2zBBIDxAOKM7/exec',
        changeOrigin: true,
        rewrite: () => '',
      }
    }
  }
})
