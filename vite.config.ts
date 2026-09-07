import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  preview: {
    allowedHosts: [
      'h2h-aku1.onrender.com',
      'h2hlovetits.in',
      'www.h2hlovetits.in',
    ],
  },
})