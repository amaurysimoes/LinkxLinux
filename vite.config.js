import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// base: o site no GitHub Pages fica em https://amaurysimoes.github.io/LnkLinux/
export default defineConfig({
  plugins: [react()],
  base: '/LnkLinux/',
})
