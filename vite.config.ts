import { existsSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { SITE_URL } from './src/config/site'

// https://vitejs.dev/config/
export default defineConfig({
  // Déduit de SITE_URL : « /Rayen_houaidi/ » sur GitHub Pages, « / » sur un domaine personnel.
  base: new URL(SITE_URL).pathname,
  define: {
    // La vidéo n'est affichée que si le fichier est présent (voir README).
    __HAS_DALENDA_VIDEO__: JSON.stringify(
      !process.env.SANS_VIDEO && existsSync(new URL('./public/dalanda.mp4', import.meta.url)),
    ),
  },
  plugins: [react()],
})
