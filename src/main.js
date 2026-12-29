/* Point d’entrée : le CSS est chargé par index.html, les scripts s’exécutent dans cet ordre (le cœur d’abord). */
import './js/site.js';
import './js/projets.js';
import './js/pellicule.js';
import './js/animations.js';
import './js/defilement.js';
import './js/globe.js';
/* Lettres 3D du nom (Three.js, lourd : chargé à part) : le titre normal reste affiché tant qu'elles ne sont pas prêtes. */
import('./js/lettres3d.js');
