import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/LUFFY/',  // Replace with your actual repo name
  plugins: [react()],
})
