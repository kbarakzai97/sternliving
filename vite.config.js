import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Served from the cPanel domain root.
  base: '/',
  plugins: [react()],
  
})
