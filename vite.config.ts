import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Caminhos relativos: o mesmo build funciona na Netlify, Vercel ou GitHub Pages.
  base: './',
  plugins: [react()],
  server: { port: 5190 },
  preview: { port: 5191 },
})