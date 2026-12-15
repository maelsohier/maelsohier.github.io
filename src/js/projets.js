/* Projets en scène : la liste reste à l’écran pendant qu’on défile, le projet actif s’allume et son dessin ASCII se trace.
   Fonctionne avec n’importe quel nombre de <li class="rw">. Mouvement réduit ou écran trop bas : la liste simple reste en place. */
import { ScrollTrigger } from './gsap.js';
(function(){
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var sec=document.getElementById('projets'),rows=[].slice.call(sec.querySelectorAll('.rw')),n=rows.length,mq=matchMedia('(min-width:761px) and (min-height:560px),(min-height:620px)');if(!n)return;
var pin=document.createElement('div');pin.className='pin';while(sec.firstChild)pin.appendChild(sec.firstChild);sec.appendChild(pin);
var pl=document.createElement('div');pl.className='pl';pl.setAttribute('aria-hidden','true');
pl.innerHTML='<div class="m"><b></b><span></span></div><div class="pz"><pre></pre></div><div class="m"><span></span><span></span></div>';pin.appendChild(pl);
var pre=pl.querySelector('pre'),T=pl.querySelectorAll('.m b,.m span'),cur=-1,last='',on=0;
function two(i){return(i<10?'0':'')+i}
var A=rows.map(function(r,i){var m=r.querySelectorAll('span.m'),L=r.querySelector('.g').textContent.replace(/\s+$/,'').split('\n'),w=Math.max.apply(0,L.map(function(l){return l.length}));
r.addEventListener('click',function(){if(on)go(i)});
return{l:L.map(function(l){while(l.length<w)l+=' ';return l}),w:w,h:L.length,code:m[0].textContent,tag:m[1]?m[1].textContent:'',file:m[2]?m[2].textContent:''}});
pin.style.setProperty('--n',n);pl.style.setProperty('--cw',Math.max.apply(0,A.map(function(a){return a.w})));pl.style.setProperty('--ch',Math.max.apply(0,A.map(function(a){return a.h})));
function go(i){var r=sec.getBoundingClientRect(),y=r.top+scrollY+(r.height-pin.offsetHeight)*(i+.6)/n;if(window.__lenis)__lenis.scrollTo(y,{duration:1.1});else scrollTo({top:y,behavior:'smooth'})}
/* p : 0 → 1, part du dessin déjà tracée, de gauche à droite avec un front irrégulier */
function art(a,p){var s='',i,j,f=p*(a.w+3);for(j=0;j<a.h;j++){for(i=0;i<a.w;i++)s+=i+((j*7+i*3)%4)*.75<f?a.l[j][i]:' ';s+='\n'}return s}
function upd(){if(!on)return;var r=sec.getBoundingClientRect();if(!r.height||r.top>innerHeight||r.bottom<0)return;
var run=r.height-pin.offsetHeight,x=-r.top/run*n,i=Math.max(0,Math.min(n-1,Math.floor(x))),t=x-i;
if(i===0)t=Math.max(0,(t+.35)/1.35); /* le premier dessin commence avant que la scène se fixe */
if(i!==cur){cur=i;rows.forEach(function(e,k){e.classList.toggle('on',k===i)});T[0].textContent='[ '+A[i].file+' ]';T[1].textContent=A[i].code;T[2].textContent=A[i].tag;T[3].textContent=two(i+1)+' / '+two(n)}
var s=art(A[i],Math.min(1,t/.55));if(s!==last){last=s;pre.textContent=s}}
/* arrivée depuis le menu : la scène est fixée et le premier dessin tracé */
sec.__off=function(){return on?90+sec.offsetHeight*.1:-70};
function mode(){on=mq.matches;sec.classList.toggle('stg',on);upd();dispatchEvent(new Event('resize'));ScrollTrigger.refresh()}
mq.addEventListener('change',mode);addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);mode();
})();
