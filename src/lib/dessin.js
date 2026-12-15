// Dessin ASCII d'un fichier de contenu (.md), espaces de début de ligne compris.
// Projets : le premier bloc ``` … ``` sous l'en-tête. Études : tout ce qui suit l'en-tête --- … ---.
// (Astro rogne le début du texte de l'entrée, ce qui décalerait les dessins : on relit donc le fichier lui-même.)
import { readFileSync } from 'node:fs';

export function dessin(entree) {
  const corps = readFileSync(entree.filePath, 'utf8').replace(/\r\n/g, '\n').replace(/^---\n[\s\S]*?\n---\n/, '');
  const bloc = corps.match(/^```[^\n]*\n([\s\S]*?)\n```/m);
  return (bloc ? bloc[1] : corps).replace(/^\n+/, '').replace(/\s+$/, '');
}
