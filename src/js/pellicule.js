/* Pellicule : le défilement vertical fait avancer le film ; glisser (souris, doigt, pavé tactile) reste possible et les deux restent synchronisés.
   Mouvement réduit ou écran trop bas : bande horizontale simple. */
import { ScrollTrigger } from './gsap.js';
(function(){
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var sec=document.getElementById('photo'),fl=document.getElementById('film'),fr=[].slice.call(fl.children),n=fr.length,hd=document.querySelector('header'),mq=matchMedia('(min-height:560px)');if(!n)return;
var pin=document.createElement('div');pin.className='pin';while(sec.firstChild)pin.appendChild(sec.firstChild);sec.appendChild(pin);
var tip=pin.querySelector('.sh>p.m'),tip0=tip.textContent,pf=pin.querySelector('.perf'),pf2=pf.cloneNode();pf2.className='perf p2';pin.appendChild(pf2);
tip.innerHTML='<span aria-hidden="true">défile ou glisse · <b>01</b> / '+two(n)+'</span>';var num=tip.querySelector('b');
var on=0,mx=0,run=0,hh=0,want=0,cur=-1;
function two(i){return(i<10?'0':'')+i}
function size(){if(!on||!sec.offsetHeight)return;hh=hd.offsetHeight;sec.style.setProperty('--hh',hh+'px');mx=fl.scrollWidth-fl.clientWidth;run=Math.round(mx*.9);sec.style.setProperty('--run',run+'px');upd()}
function upd(){if(!on||run<=0)return;var r=sec.getBoundingClientRect();if(!r.height||r.top>innerHeight||r.bottom<0)return;
var p=Math.max(0,Math.min(1,(hh-r.top)/run)),i,k=0,d,bd=1e9,f;want=p*mx;if(Math.abs(fl.scrollLeft-want)>.5)fl.scrollLeft=want;
sec.style.setProperty('--fx',(-want).toFixed(1)+'px');
/* photo active : la plus proche d'un point qui glisse du bord gauche au bord droit avec la progression */
f=want+p*fl.clientWidth;for(i=0;i<n;i++){d=Math.abs(fr[i].offsetLeft-fl.offsetLeft+fr[i].offsetWidth*p-f);if(d<bd){bd=d;k=i}}
if(k!==cur){cur=k;fr.forEach(function(e,j){e.classList.toggle('on',j===k)});num.textContent=two(k+1)}}
/* film déplacé à la main : la page suit */
fl.addEventListener('scroll',function(){if(!on||mx<=0||Math.abs(fl.scrollLeft-want)<3)return;want=fl.scrollLeft;var y=sec.getBoundingClientRect().top+scrollY-hh+want/mx*run;
if(window.__lenis)__lenis.scrollTo(y,{immediate:true,force:true});else scrollTo({top:y,behavior:'instant'})},{passive:true});
function mode(){on=mq.matches;sec.classList.toggle('reel',on);if(on){if(num.parentNode.parentNode!==tip){tip.textContent='';tip.appendChild(num.parentNode)}}else{tip.textContent=tip0;cur=-1}size();dispatchEvent(new Event('resize'));ScrollTrigger.refresh()}
sec.__off=function(){return 90-hd.offsetHeight};
mq.addEventListener('change',mode);addEventListener('scroll',upd,{passive:true});addEventListener('resize',size);addEventListener('load',size);mode();
})();
