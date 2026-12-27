
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  preview: {
    allowedHosts: [
      'talented-solace-production-c6e653b5.up.railway.app'
    ]
  }
})
