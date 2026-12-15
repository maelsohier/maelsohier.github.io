/* GSAP + ScrollTrigger, enregistré une seule fois pour toutes les parties (comme le faisait le chargement par CDN). */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };
