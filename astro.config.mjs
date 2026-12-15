import { defineConfig } from 'astro/config';

export default defineConfig({
  // HTML gardé tel quel : les espaces entre balises comptent (menu, paragraphe découpé mot à mot).
  compressHTML: false,
  vite: {
    build: {
      // Three.js forme à lui seul un fichier d'environ 550 Ko (≈ 140 Ko compressé), chargé à part : pas d'alerte pour lui.
      chunkSizeWarningLimit: 700,
    },
  },
});
