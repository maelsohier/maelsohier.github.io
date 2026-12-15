import { defineConfig } from 'astro/config';

export default defineConfig({
  // Adresse du site en ligne (GitHub Pages, publié par .github/workflows/deploy.yml).
  site: 'https://maelsohier.github.io',
  // HTML gardé tel quel : les espaces entre balises comptent (menu, paragraphe découpé mot à mot).
  compressHTML: false,
  // Les dessins ASCII des projets sont des blocs ``` : pas de coloration syntaxique, le texte reste tel quel.
  markdown: { syntaxHighlight: false },
  vite: {
    build: {
      // Three.js forme à lui seul un fichier d'environ 550 Ko (≈ 140 Ko compressé), chargé à part : pas d'alerte pour lui.
      chunkSizeWarningLimit: 700,
    },
  },
});
