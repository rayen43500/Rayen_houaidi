import { existsSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { SITE_URL } from './src/config/site'

// https://vitejs.dev/config/
export default defineConfig({
  // Déduit de SITE_URL : « /Rayen_houaidi/ » sur GitHub Pages, « / » sur un domaine personnel.
  // Cloudflare (WORKERS_CI) sert toujours le site à la racine.
  base: process.env.WORKERS_CI ? '/' : new URL(SITE_URL).pathname,
  define: {
    // La vidéo n'est affichée que si le fichier est présent (voir README).
    __HAS_DALENDA_VIDEO__: JSON.stringify(
      !process.env.SANS_VIDEO && existsSync(new URL('./public/dalanda.mp4', import.meta.url)),
    ),
  },
  plugins: [react()],
})
