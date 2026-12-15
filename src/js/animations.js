/* Animations GSAP + ScrollTrigger : entrée de l’accueil, apparitions au défilement, phrase du contact, vitesse de la bande de montagnes. */
import { gsap, ScrollTrigger } from './gsap.js';
(function(){
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var E='power3.out';
/* accueil : entrée orchestrée + léger parallaxe du portrait */
function heroIn(){
gsap.from('.hero .b .m,.hero .b .btn,.hero .b .lk',{opacity:0,y:18,duration:.8,ease:E,stagger:.08,delay:.55});
gsap.from('.portrait',{opacity:0,y:40,duration:1.2,ease:E,delay:.35});
}
var H0=document.documentElement;
if(H0.classList.contains('gating')){var mo=new MutationObserver(function(){if(!H0.classList.contains('gating')){mo.disconnect();heroIn()}});mo.observe(H0,{attributes:true,attributeFilter:['class']})}else heroIn();
gsap.to('.portrait',{yPercent:-7,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
/* apparitions au défilement (une seule fois) */
[['#formation .cd','#formation'],['#experiences .je','#experiences'],['#projets .rw','#projets'],['#photo .fr','#photo'],['.ab .kv span','.ab'],['#english .gl-b','#english']].forEach(function(g){
var els=gsap.utils.toArray(g[0]);if(!els.length)return;
gsap.from(els,{opacity:0,y:36,duration:.9,ease:E,stagger:.09,scrollTrigger:{trigger:g[1],start:'top 82%',once:true}})});
gsap.utils.toArray('.sh h2').forEach(function(h){gsap.from(h,{opacity:0,y:40,duration:1,ease:E,scrollTrigger:{trigger:h,start:'top 90%',once:true}})});
/* contact : la grande phrase se révèle ligne par ligne, puis les icônes. Les lignes sont mesurées au dernier moment, le texte d'origine est remis ensuite. */
(function(){var h=document.querySelector('.ct h2'),ic=gsap.utils.toArray('#contact .cl li');if(!h)return;var txt=h.textContent;
gsap.set(h,{autoAlpha:0});gsap.set(ic,{opacity:0,y:22});gsap.set('#contact>p',{opacity:0});
ScrollTrigger.create({trigger:h,start:'top 78%',once:true,onEnter:function(){
h.innerHTML=txt.split(' ').map(function(w){return '<span>'+w+'</span>'}).join(' ');
var L=[],y=null;[].forEach.call(h.children,function(s){if(y===null||Math.abs(s.offsetTop-y)>8){L.push([]);y=s.offsetTop}L[L.length-1].push(s.textContent)});
h.innerHTML=L.map(function(l){return '<span class="cln"><span>'+l.join(' ')+'</span></span>'}).join(' ');
gsap.timeline().set(h,{autoAlpha:1}).to('#contact>p',{opacity:1,duration:.6},0)
.from(h.querySelectorAll('.cln>span'),{yPercent:112,duration:1.25,ease:'power4.out',stagger:.16,onComplete:function(){h.textContent=txt;gsap.set(h,{clearProps:'all'})}},.1)
.to(ic,{opacity:1,y:0,duration:.8,ease:E,stagger:.08,clearProps:'all'},.85)}})})();
/* bande de montagnes : la vitesse suit celle du défilement */
var mq=document.querySelector('.mq');
if(mq){mq.style.animation='none';var mt=gsap.to(mq,{xPercent:-50,duration:70,ease:'none',repeat:-1});
ScrollTrigger.create({start:0,end:'max',onUpdate:function(self){var t=1+Math.min(8,Math.abs(self.getVelocity())/300);
gsap.to(mt,{timeScale:t,duration:.25,overwrite:true,onComplete:function(){gsap.to(mt,{timeScale:1,duration:1.2})}})}})}
addEventListener('load',function(){ScrollTrigger.refresh()});
})();
