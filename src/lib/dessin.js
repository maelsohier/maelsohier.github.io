// Dessin ASCII d'un fichier de contenu (.md) : tout ce qui suit l'en-tête --- … ---, espaces de début de ligne compris.
// (Astro rogne le début du texte de l'entrée, ce qui décalerait les dessins : on relit donc le fichier lui-même.)
import { readFileSync } from 'node:fs';

export function dessin(entree) {
  const brut = readFileSync(entree.filePath, 'utf8').replace(/\r\n/g, '\n');
  return brut.replace(/^---\n[\s\S]*?\n---\n/, '').replace(/^\n+/, '').replace(/\s+$/, '');
}
