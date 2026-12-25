import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Chemins relatifs : le site fonctionne aussi dans le sous-dossier /Portofolio/ de GitHub Pages.
  base: './',
  plugins: [react()],
})
