import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './', // WAJIB: Biar index.html nemu file JS di XAMPP
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  }
})