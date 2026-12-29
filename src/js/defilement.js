/* Défilement fluide (Lenis), synchronisé avec ScrollTrigger ; démarre après la porte d’entrée. */
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap.js';
(function(){
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var H=document.documentElement;
function init(){
var lenis=new Lenis({lerp:.1,smoothWheel:true});window.__lenis=lenis;
lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0);
/* ancres du menu : défilement lissé */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;
var h=a.getAttribute('href');if(h.length<2)return;var t=document.querySelector(h);if(!t)return;
e.preventDefault();lenis.scrollTo(t,{offset:t.__off?t.__off():-70,duration:1.3});history.replaceState(null,'',h)})}
if(H.classList.contains('gating')){var mo=new MutationObserver(function(){if(!H.classList.contains('gating')){mo.disconnect();init()}});mo.observe(H,{attributes:true,attributeFilter:['class']})}else init();
})();
