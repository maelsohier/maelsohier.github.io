import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    // Three.js forme à lui seul un fichier d'environ 550 Ko (≈ 140 Ko compressé), chargé à part : pas d'alerte pour lui.
    chunkSizeWarningLimit: 700,
  },
});
