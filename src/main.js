/* Point d’entrée : le CSS est chargé par index.html, les scripts s’exécutent dans cet ordre (le cœur d’abord). */
import './js/site.js';
import './js/projets.js';
import './js/pellicule.js';
import './js/animations.js';
import './js/defilement.js';
import './js/globe.js';
/* Relief 3D chargé à part (Three.js pèse lourd) : le reste de la page est utilisable sans l’attendre.
   trail3d.js rattrape l’état de la page trail s’il arrive après elle (window.__trailPts, window.__smp). */
import('./js/trail3d.js');
/* Lettres 3D du nom (Three.js aussi) : le titre normal reste affiché tant qu'elles ne sont pas prêtes. */
import('./js/lettres3d.js');
